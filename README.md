# Watchish

Videoyu belirlenen saniyelerde durdurup soru soran, yanlışları kaydeden ve Word/PDF rapor veren quiz uygulaması.
Cloudflare üzerinde çalışır: **Worker** (sunucu) + **R2** (video deposu) + **D1** (quiz ve sonuçlar).

## Proje yapısı

| Yol | Ne işe yarar |
|---|---|
| `src/worker.js` | Sunucu: `/api`, `/video` ve `/captions` istekleri, R2 ve D1 erişimi |
| `public/` | Tek sayfalık arayüz (`index.html`) ve yazı tipleri (`fonts/`) |
| `wrangler.jsonc` | Cloudflare ayarı: Worker, R2 kovası (`VIDEOS`), D1 veritabanı (`DB`) |
| `.impeccable/` | Tasarım denetim aracının ayarı ve özetleri |
| `content/` | Quiz içeriğini hazırlatmak için Antigravity istemleri |
| `PRODUCT.md` | Ürünün kimin için ve nasıl çalıştığı |
| `DESIGN.md` | Görsel tasarım sistemi (Learnish teması) |

`.dev.vars` (yerel öğretmen şifresi) ve `.wrangler/` (yerel veri) repoya girmez, `.gitignore` bunları dışarıda tutar.

## Bilgisayarında dene

```bash
npm install
npm run dev        # http://localhost:8787
```

Yerel öğretmen şifresi `.dev.vars` dosyasındadır. Yerel veri `.wrangler/` klasöründe durur (silersen sıfırlanır).

## Yayına al (bir kez)

1. [dash.cloudflare.com](https://dash.cloudflare.com) üzerinde ücretsiz hesap aç. R2'yi kullanmak için panelden R2 bölümünü bir kez etkinleştirmen gerekir (ödeme yöntemi isteyebilir; ücretsiz kota içinde ücret çıkmaz).
2. Giriş yap: `npx wrangler login`
3. Öğretmen şifresini belirle (uzun ve rastgele olsun): `npx wrangler secret put TEACHER_PASS`
4. Yayınla: `npm run deploy` (R2 kovası ve D1 veritabanı ilk seferde senin hesabında otomatik oluşturulur)

Çıktıdaki `https://watchish.<hesabın>.workers.dev` adresi uygulamanın adresidir.

## Kullanım

1. Adrese git → **Öğretmen girişi** → şifre.
2. **Yeni quiz** → **Soruları düzenle** → videoyu yükle (MP4/WebM/MOV), videoyu istediğin saniyede durdurup **Şu anki saniye** ile soru zamanını al, soruları kaydet.
3. **Quizler** → **Öğrenci bağlantısı** → bağlantıyı velilere gönder.
4. Öğrenci videoyu izler. Soru anında video durur. Yanlış cevaptan sonra **Tekrar dinle** ile kısmı baştan izleyebilir (soru başına 3 hak). 3. dinlemeden sonra doğru şık açılır ve soru "ilk denemede doğru" sayılmaz.
5. **Sonuçlar** → her öğrenci için **Word** (.docx) veya **PDF** (yazdırma penceresinde "PDF olarak kaydet") rapor.

## Sınırlar

- Video en fazla yaklaşık 1,6 GB; yükleme tarayıcı sekmesi açıkken sürer, yarıda kesilirse baştan başlar.
- Altyazı dosyası (.vtt) isteğe bağlı olarak quiz'e eklenebilir (`/api/captions`); metin sunucuda saklanır, quiz listesinde dönmez.
- Öğrenci adı doğrulanmaz.
- Şifre denemelerine sınır yoktur; uzun rastgele şifre kullan.
- iPhone'da video kendi tam ekranında açılırsa sorular görünmez; "Tam ekran" düğmesi iPhone'da çalışmayabilir.
