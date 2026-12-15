// Watchish Worker: API + R2 (video) + D1 (quiz ve sonuçlar). Sayfa public/ klasöründen sunulur.
const MAX_BODY = 64 * 1024, MAX_RESULTS = 5000, MAX_QUIZZES = 200;
const REPLAY_MAX = 3; // soru başına tekrar dinleme hakkı
const PART_MAX = 32 * 1024 * 1024, PARTS_MAX = 100; // video parça sınırları (istemci 16 MB'lık parça yollar)

class HttpError extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }
const need = (cond, msg, status) => { if (!cond) throw new HttpError(msg, status); };
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: {
  "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
const sid = v => typeof v === "string" ? v : ""; // istemciden gelen kimlik: yalnızca metin
const newId = n => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(n)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const now = () => Date.now() / 1000;

// Tablolar ilk istekte kendiliğinden oluşur (ayrı bir kurulum adımı yok)
let schema;
const ensureSchema = env => schema ??= env.DB.batch([
  env.DB.prepare("CREATE TABLE IF NOT EXISTS quizzes (id TEXT PRIMARY KEY, data TEXT NOT NULL, created INTEGER NOT NULL)"),
  env.DB.prepare("CREATE TABLE IF NOT EXISTS results (id TEXT PRIMARY KEY, quiz_id TEXT NOT NULL, data TEXT NOT NULL, started INTEGER NOT NULL)"),
  env.DB.prepare("CREATE INDEX IF NOT EXISTS results_quiz ON results(quiz_id)"),
]).catch(e => { schema = null; throw e; });

async function getQuiz(env, id) {
  const r = await env.DB.prepare("SELECT data FROM quizzes WHERE id=?").bind(id).first();
  return r ? { ...JSON.parse(r.data), id } : null;
}
const putQuiz = (env, q) => env.DB.prepare("INSERT INTO quizzes (id,data,created) VALUES (?1,?2,?3) ON CONFLICT(id) DO UPDATE SET data=?2")
  .bind(q.id, JSON.stringify(q), Math.floor(now())).run();
async function getResult(env, id) {
  const r = await env.DB.prepare("SELECT quiz_id, data FROM results WHERE id=?").bind(id).first();
  return r ? { id, quizId: r.quiz_id, ...JSON.parse(r.data) } : null;
}
const putResult = (env, { id, quizId, ...rest }) => env.DB.prepare("INSERT INTO results (id,quiz_id,data,started) VALUES (?1,?2,?3,?4) ON CONFLICT(id) DO UPDATE SET data=?3")
  .bind(id, quizId, JSON.stringify(rest), Math.floor(rest.started)).run();

async function isTeacher(req, env) {
  const given = req.headers.get("x-teacher");
  if (!env.TEACHER_PASS || !given) return false; // şifre tanımlı değilse kimse öğretmen olamaz
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([given, env.TEACHER_PASS].map(s => crypto.subtle.digest("SHA-256", enc.encode(s))));
  return crypto.subtle.timingSafeEqual(a, b);
}

async function readJson(req, max = MAX_BODY) {
  const t = await req.text();
  need(t.length <= max, "İstek çok büyük", 413);
  let d; try { d = t ? JSON.parse(t) : {}; } catch { throw new HttpError("Geçersiz istek"); }
  need(d && typeof d === "object" && !Array.isArray(d), "Geçersiz istek");
  return d;
}

function cleanTitle(t) {
  const s = String(t ?? "").trim().slice(0, 80);
  need(s, "Quiz başlığı gerekli");
  return s;
}
function cleanQuiz(d) {
  const title = cleanTitle(d.title);
  need(Array.isArray(d.questions) && d.questions.length <= 100, "Geçersiz soru listesi");
  const questions = d.questions.map((q, i) => {
    const t = Number(q?.time), text = String(q?.q ?? "").trim().slice(0, 300), c = q?.correct;
    const options = Array.isArray(q?.options) ? q.options.map(o => String(o).trim().slice(0, 200)) : [];
    need(t >= 0 && t <= 86400 && text && options.length >= 2 && options.length <= 10 && options.every(Boolean) &&
      Number.isInteger(c) && c >= 0 && c < options.length, `Soru ${i + 1}: metin, 2-10 şık, geçerli doğru şık ve saniye gerekli`);
    return { time: t, q: text, options, correct: c, ok: String(q.ok || "Doğru!").slice(0, 300), bad: String(q.bad || "Tekrar dene.").slice(0, 300) };
  }).sort((a, b) => a.time - b.time);
  return { title, questions };
}
const checkKey = k => { need(/^v\/[\w-]{16}$/.test(sid(k)), "Geçersiz video anahtarı"); return k; };

async function video(req, env, qid) {
  await ensureSchema(env);
  const quiz = await getQuiz(env, qid);
  need(quiz?.video, "Video yok", 404);
  const ranged = req.headers.has("range");
  let obj;
  try { obj = await env.VIDEOS.get(quiz.video, ranged ? { range: req.headers } : undefined); }
  catch { return new Response(null, { status: 416 }); }
  need(obj, "Video yok", 404);
  const h = new Headers();
  obj.writeHttpMetadata(h);
  h.set("etag", obj.httpEtag); h.set("accept-ranges", "bytes"); h.set("x-content-type-options", "nosniff");
  h.set("cache-control", "private, max-age=86400"); // adres her yüklemede ?v= ile değiştiği için eski kopya kalmaz
  let status = 200, len = obj.size;
  const r = obj.range;
  if (ranged && r) {
    const start = r.suffix != null ? obj.size - r.suffix : r.offset ?? 0;
    len = r.suffix != null ? r.suffix : r.length ?? obj.size - start;
    status = 206;
    h.set("content-range", `bytes ${start}-${start + len - 1}/${obj.size}`);
  }
  h.set("content-length", String(len));
  return new Response(obj.body, { status, headers: h });
}

async function captionsFile(env, qid) {
  await ensureSchema(env);
  const quiz = await getQuiz(env, qid);
  need(quiz?.captions, "Altyazı yok", 404);
  return new Response(quiz.captions.vtt, { headers: { "content-type": "text/vtt; charset=utf-8", "cache-control": "private, max-age=3600", "x-content-type-options": "nosniff" } });
}

async function api(req, env, url) {
  await ensureSchema(env);
  const p = url.pathname, qs = url.searchParams, m = req.method;
  const teacher = await isTeacher(req, env);
  const needTeacher = () => need(teacher, "Öğretmen şifresi gerekli", 401);

  if (p === "/api/login" && m === "POST") { needTeacher(); return json({ ok: true }); }

  if (p === "/api/quiz" && m === "GET") {
    const quiz = await getQuiz(env, qs.get("id") || "");
    need(quiz, "Quiz bulunamadı", 404);
    if (teacher && qs.get("full") === "1") { const { captions, ...rest } = quiz; return json({ ...rest, captionsName: captions?.name || "" }); } // altyazı metni listede dönmez
    // Öğrenciye doğru cevap ve dönütler gönderilmez; kontrol sunucuda yapılır
    return json({ id: quiz.id, title: quiz.title, videoV: quiz.video ? quiz.video.slice(2) : "", capV: quiz.captions ? String(quiz.captions.v) : "",
      questions: quiz.questions.map(({ time, q, options }) => ({ time, q, options })) });
  }

  if (p === "/api/quizzes" && m === "GET") {
    needTeacher();
    const { results } = await env.DB.prepare("SELECT id, data, (SELECT COUNT(*) FROM results WHERE quiz_id = quizzes.id) AS n FROM quizzes ORDER BY created DESC").all();
    return json(results.map(r => { const d = JSON.parse(r.data); return { id: r.id, title: d.title, count: d.questions.length, attempts: r.n, hasVideo: !!d.video }; }));
  }

  if (p === "/api/quizzes" && m === "POST") {
    needTeacher();
    const title = cleanTitle((await readJson(req)).title);
    need((await env.DB.prepare("SELECT COUNT(*) AS n FROM quizzes").first()).n < MAX_QUIZZES, "Quiz sınırı doldu", 503);
    const id = newId(9);
    await putQuiz(env, { id, title, video: null, videoName: "", questions: [] });
    return json({ id });
  }

  if (p === "/api/quiz" && m === "PUT") {
    needTeacher();
    const old = await getQuiz(env, qs.get("id") || "");
    need(old, "Quiz bulunamadı", 404);
    await putQuiz(env, { ...old, ...cleanQuiz(await readJson(req)) }); // video alanı korunur
    return json({ ok: true });
  }

  if (p === "/api/quiz" && m === "DELETE") {
    needTeacher();
    const quiz = await getQuiz(env, qs.get("id") || "");
    need(quiz, "Quiz bulunamadı", 404);
    await env.DB.batch([env.DB.prepare("DELETE FROM results WHERE quiz_id=?").bind(quiz.id), env.DB.prepare("DELETE FROM quizzes WHERE id=?").bind(quiz.id)]);
    if (quiz.video) await env.VIDEOS.delete(quiz.video);
    return json({ ok: true });
  }

  if (p === "/api/results" && m === "GET") {
    needTeacher();
    const { results } = await env.DB.prepare("SELECT id, data FROM results WHERE quiz_id=? ORDER BY started DESC").bind(qs.get("quiz") || "").all();
    return json(results.map(r => ({ id: r.id, ...JSON.parse(r.data) })));
  }

  if (p === "/api/results" && m === "DELETE") {
    needTeacher();
    await env.DB.prepare("DELETE FROM results WHERE quiz_id=?").bind(qs.get("quiz") || "").run();
    return json({ ok: true });
  }

  // ---- Video yükleme: büyük dosyalar için R2 çok parçalı yükleme ----
  if (p === "/api/upload/start" && m === "POST") {
    needTeacher();
    const d = await readJson(req);
    need(await getQuiz(env, sid(d.quiz)), "Quiz bulunamadı", 404);
    need(/^video\/(mp4|webm|quicktime|ogg)$/.test(sid(d.type)), "Desteklenen biçimler: MP4, WebM, MOV");
    const key = "v/" + newId(12);
    const mp = await env.VIDEOS.createMultipartUpload(key, { httpMetadata: { contentType: d.type } });
    return json({ key, uploadId: mp.uploadId });
  }

  if (p === "/api/upload/part" && m === "PUT") {
    needTeacher();
    const key = checkKey(qs.get("key")), n = Number(qs.get("n"));
    need(Number.isInteger(n) && n >= 1 && n <= PARTS_MAX, "Geçersiz parça");
    const buf = await req.arrayBuffer();
    need(buf.byteLength <= PART_MAX, "Parça çok büyük", 413);
    const part = await env.VIDEOS.resumeMultipartUpload(key, qs.get("uploadId") || "").uploadPart(n, buf);
    return json({ partNumber: part.partNumber, etag: part.etag });
  }

  if (p === "/api/upload/complete" && m === "POST") {
    needTeacher();
    const d = await readJson(req);
    const quiz = await getQuiz(env, sid(d.quiz));
    need(quiz, "Quiz bulunamadı", 404);
    const key = checkKey(d.key);
    need(Array.isArray(d.parts) && d.parts.length >= 1 && d.parts.length <= PARTS_MAX, "Geçersiz parça listesi");
    await env.VIDEOS.resumeMultipartUpload(key, sid(d.uploadId)).complete(d.parts.map(x => ({ partNumber: Number(x.partNumber), etag: String(x.etag) })));
    await putQuiz(env, { ...quiz, video: key, videoName: String(d.name ?? "").slice(0, 120) });
    if (quiz.video) await env.VIDEOS.delete(quiz.video); // eski video silinir
    return json({ ok: true });
  }

  if (p === "/api/upload" && m === "DELETE") { // yarım kalan yüklemeyi iptal et
    needTeacher();
    await env.VIDEOS.resumeMultipartUpload(checkKey(qs.get("key")), qs.get("uploadId") || "").abort();
    return json({ ok: true });
  }

  // ---- Altyazı (WebVTT): öğretmen yükler, öğrenci oynatıcıda açıp kapatır ----
  if (p === "/api/captions" && m === "PUT") {
    needTeacher();
    const quiz = await getQuiz(env, qs.get("id") || "");
    need(quiz, "Quiz bulunamadı", 404);
    const d = await readJson(req, 400 * 1024);
    const vtt = typeof d.vtt === "string" ? d.vtt : "";
    need(vtt.startsWith("WEBVTT") && vtt.length <= 300000, "Geçersiz altyazı (WEBVTT biçiminde ve en çok 300 KB olmalı)");
    await putQuiz(env, { ...quiz, captions: { vtt, name: String(d.name ?? "").slice(0, 120), v: Date.now() } });
    return json({ ok: true });
  }

  if (p === "/api/captions" && m === "DELETE") {
    needTeacher();
    const { captions, ...rest } = (await getQuiz(env, qs.get("id") || "")) ?? {};
    need(rest.id, "Quiz bulunamadı", 404);
    await putQuiz(env, rest);
    return json({ ok: true });
  }

  // ---- Öğrenci akışı: cevaplar sunucuda kontrol edilir ----
  if (p === "/api/start" && m === "POST") {
    const d = await readJson(req);
    const name = String(d.name ?? "").trim().slice(0, 60);
    need(name, "Ad gerekli");
    need(await getQuiz(env, sid(d.quiz)), "Quiz bulunamadı", 404);
    need((await env.DB.prepare("SELECT COUNT(*) AS n FROM results").first()).n < MAX_RESULTS, "Kayıt sınırı doldu", 503);
    const id = newId(9);
    await putResult(env, { id, quizId: d.quiz, name, started: now(), finished: false, answers: {} });
    return json({ attempt: id });
  }

  // Tekrar dinleme hakkı sunucuda sayılır; hak bitmeden doğru cevap hiçbir yoldan açılmaz
  if ((p === "/api/replay" || p === "/api/reveal") && m === "POST") {
    const d = await readJson(req);
    const aid = sid(d.attempt), preview = aid === "preview" && teacher;
    const r = preview ? null : await getResult(env, aid);
    need(preview || r, "Oturum bulunamadı, sayfayı yenile", 404);
    const quiz = await getQuiz(env, preview ? sid(d.quiz) : r.quizId);
    need(quiz, "Quiz bulunamadı", 404);
    const Q = Number.isInteger(d.qi) ? quiz.questions[d.qi] : null;
    need(Q, "Geçersiz soru");
    if (!r) return json(p === "/api/replay" ? { used: 0, left: REPLAY_MAX } : { correct: Q.correct, msg: Q.ok }); // önizleme: sayılmaz
    const a = r.answers[d.qi] ??= { q: Q.q, tries: 0, first: false, done: false, wrong: [], answer: Q.options[Q.correct] };
    a.replays ??= 0;
    if (p === "/api/replay") {
      need(!a.done, "Bu soru zaten tamamlandı");
      need(a.replays < REPLAY_MAX, "Tekrar dinleme hakkın bitti");
      a.replays++;
      await putResult(env, r);
      return json({ used: a.replays, left: REPLAY_MAX - a.replays });
    }
    need(a.replays >= REPLAY_MAX, "Cevap için önce tekrar dinleme haklarını kullan");
    if (!a.done) { a.done = true; a.first = false; a.revealed = true; await putResult(env, r); }
    return json({ correct: Q.correct, msg: Q.ok });
  }

  if (p === "/api/answer" && m === "POST") {
    const d = await readJson(req);
    const aid = sid(d.attempt), preview = aid === "preview" && teacher; // öğretmen önizlemesi kaydedilmez
    const r = preview ? null : await getResult(env, aid);
    need(preview || r, "Oturum bulunamadı, sayfayı yenile", 404);
    const quiz = await getQuiz(env, preview ? sid(d.quiz) : r.quizId);
    need(quiz, "Quiz bulunamadı", 404);
    const Q = quiz.questions[d.qi];
    need(Number.isInteger(d.qi) && Number.isInteger(d.choice) && Q && d.choice >= 0 && d.choice < Q.options.length, "Geçersiz soru veya şık");
    const right = d.choice === Q.correct;
    if (r) {
      const a = r.answers[d.qi] ??= { q: Q.q, tries: 0, first: false, done: false, wrong: [], answer: Q.options[Q.correct] };
      if (!a.done) {
        a.tries++;
        if (right) { a.done = true; a.first = a.tries === 1; }
        else if (a.wrong.length < 20) a.wrong.push(Q.options[d.choice]); // rapor için yanlış şıklar saklanır
        await putResult(env, r);
      }
    }
    return json({ right, msg: right ? Q.ok : Q.bad });
  }

  if (p === "/api/finish" && m === "POST") {
    const aid = sid((await readJson(req)).attempt);
    if (aid === "preview") return json({ preview: true });
    const r = await getResult(env, aid);
    need(r, "Oturum bulunamadı", 404);
    r.finished = true; r.finished_at = now();
    await putResult(env, r);
    const quiz = await getQuiz(env, r.quizId);
    return json({ score: Object.values(r.answers).filter(a => a.first).length, total: quiz.questions.length });
  }

  throw new HttpError("Bulunamadı", 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith("/video/") && req.method === "GET") return await video(req, env, url.pathname.slice(7));
      if (url.pathname.startsWith("/captions/") && req.method === "GET") return await captionsFile(env, url.pathname.slice(10));
      if (url.pathname.startsWith("/api/")) return await api(req, env, url);
      return env.ASSETS.fetch(req);
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message }, e.status);
      console.error(e);
      return json({ error: "Sunucu hatası" }, 500);
    }
  },
};
