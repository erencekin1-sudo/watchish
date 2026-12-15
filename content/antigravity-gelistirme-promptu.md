# Antigravity için talimat: Watchish'e "kaydetmeden önizleme" ve video iyileştirmeleri

> Bu dosyanın tamamını Antigravity'e yapıştır. Proje klasörü: `<proje-klasörü>`

## BAĞLAM

Watchish, öğretmenin yüklediği videoyu belirlenen saniyelerde durdurup öğrenciye çoktan seçmeli soru soran bir quiz uygulaması (Edpuzzle benzeri). Cloudflare Workers üzerinde çalışır.

- `public/index.html`: **tek dosyalık** arayüz (CSS + JS, kütüphanesiz, Türkçe). Öğrenci oynatıcısı ve öğretmen paneli aynı dosyada.
- `src/worker.js`: API (D1 veritabanı, R2 video deposu). Öğrenci doğru cevabı **görmez**; cevaplar `/api/answer` ile sunucuda kontrol edilir.
- `DESIGN.md` ve `PRODUCT.md`: görsel sistem ve ürün bilgisi. **Önce bunları oku**, arayüz kararları orada.
- `README.md`: yerel çalıştırma.

Yerel çalıştırma: `npm install` sonra `npm run dev` (adres `http://localhost:8787`). Yerel öğretmen şifresi `.dev.vars` dosyasındaki `TEACHER_PASS`. Yerel veri `.wrangler/` altında; sıfırlamak için o klasörü sil.

Önemli arayüz kavramları (`public/index.html` içinde):
- `video` (HTML5 `<video>`), `QUESTIONS` (öğrenci görünümü: `{time,q,options}`; doğru cevap **yok**), `done` (Set), `asking`, `attempt` (öğretmen oturumunda `"preview"`), `ask(i)`, `tick()`, `renderTabs()`, `loadQuiz()`, `gate()`, `api()`.
- Editör: `readDraft()` (formdaki **kaydedilmemiş** soruları verir: `{title, questions:[{time,q,options,correct,ok,bad}]}`), `drawEditor()`, soru satırı düğmeleri `.now` (saniyeyi al) ve `.try` (Önizle) `$("qlist").onclick` içinde.
- Sorular `/api/quiz?id=..&full=1` ile (öğretmen) tam hâliyle gelir; `PUT /api/quiz?id=..` ile kaydedilir.

## SORUN

Soru satırındaki **Önizle** düğmesi şu an yalnızca **kaydedilmiş** soruyu çalıştırır; ekrandaki taslak değişiklikler için "Önizlemek için önce soruları kaydet." der. Sebep: önizleme modunda bile `ask()` cevabı `/api/answer` ile sunucuya sorar ve sunucu **kayıtlı** quiz'e bakar. Öğretmen her küçük düzeltmeden sonra kaydedip denemek zorunda kalıyor.

## GÖREV A (zorunlu): kaydetmeden önizleme

**İstenen davranış**
1. Soru satırındaki **Önizle** ve yeni bir **"Tüm soruları önizle"** düğmesi (soru listesinin üstünde) formdaki **taslak** soruları kullansın. "Önce kaydet" uyarısı kalksın.
2. Taslak önizlemede cevap **tarayıcıda yerel** değerlendirilsin: `right = (secilenIndex === taslak.correct)`, geri bildirim taslaktaki `ok`/`bad` metni (boşsa sunucudaki gibi "Doğru!" / "Tekrar dene."). **Hiçbir `/api/answer`, `/api/start`, `/api/finish` çağrısı yapılmasın**; hiçbir sonuç kaydedilmesin.
3. Önizlemeden önce taslağı **doğrula** (sunucudaki `cleanQuiz` kurallarının istemci kopyası): soru metni dolu, 2-10 şık ve hiçbiri boş değil, `correct` şık aralığında, `time` 0-86400. Geçersizse önizlemeyi başlatma; sorunlu satırı ve nedenini `#msg` alanında göster (satır numarasıyla).
4. Tek soruyu önizlerken: o sorudan önceki sorular "bitmiş" sayılsın, video soru zamanının **6 sn öncesinden** oynasın (mevcut davranış korunsun). "Tümünü önizle" baştan başlasın.
5. Önizleme sırasında durum satırında (`#status`) açıkça **"Taslak önizleme: kaydedilmemiş sorular"** yazsın ve yanında **"Önizlemeyi bitir"** düğmesi olsun.
6. Önizlemeden çıkış (Önizlemeyi bitir, **Soruları kaydet**, başka panele geçiş, öğretmen çıkışı): taslak durumunu temizle ve `loadQuiz()` ile **kayıtlı** hâle dön (sekmeler, `QUESTIONS`, `done` sıfırlansın).
7. Taslak sorular zamana göre **sıralanarak** kullanılsın (sunucu kayıtta sıralıyor). Aynı saniyede iki soru varsa ikisi de sırayla sorulsun.
8. Öğrenci akışı **hiç değişmesin**. Taslak önizleme kodu yalnızca öğretmen oturumunda (`TOKEN` dolu) çalışsın; öğrenci yolunda `/api/answer` kullanımı aynı kalsın.

**Tasarım kısıtları:** `DESIGN.md`'ye uy (renkler, Nunito, 44 px'ten küçük dokunma hedefi yok, kenarlık/gölge kuralları, SVG ikon seti: `i-*` sembolleri). Yasaklar: kutunun yan tarafına renkli şerit, emoji/unicode ikon, süs amaçlı bulanıklık/parlama, aynı boyda ikon+başlık+metin kart ızgarası. Yeni düğmeler mevcut `.btn` / `.primary` / `.danger` sınıflarını kullansın.

## GÖREV B (önerilen): yüklenen videoda sessiz bölüm uyarısı

Bu çalışma sırasında bir videonun sesinin 2 dakikadan sonra YouTube tarafından kısıldığını gördük; öğretmen bunu soru hazırlarken fark etti. **Video yüklendiğinde** (ve düzenleyici açıldığında "ses kontrolü" düğmesiyle) tarayıcıda ses düzeyini tara:
- Yaklaşım serbest ama **büyük dosyada tarayıcıyı dondurmasın**. 200 MB üzerinde taramayı atla ve "çok büyük, ses kontrolü yapılmadı" de. Web Audio API (`decodeAudioData`) ya da gizli `<video>` + `AudioContext` + `AnalyserNode` ile 10 saniyelik pencerelerde RMS ölç.
- Ardışık 20 sn'den uzun, neredeyse sessiz (örn. -50 dBFS altı) bir aralık bulursan editörde şu gibi bir uyarı çıkar: "1:58 - 4:15 arası ses çok düşük görünüyor. Bu aralıktan soru koymadan önce kontrol et." Uyarı bilgilendirme olsun, kaydetmeyi engellemesin.
- Hata olursa sessizce atla (özellik opsiyonel).

## GÖREV C (önerilen): soru saniyesindeki video karesi

Her soru satırında, `time` alanındaki saniyenin **küçük bir video karesi** görünsün (gizli ikinci `<video>` + `canvas`). Amaç: öğretmen "bu soru sadece resme bakarak çözülür mü?" kontrolünü tek bakışta yapsın (ör. ekranda cevap yazıyor mu). Süre değişince kare güncellensin; tarayıcı karesini alamazsa sessizce gizlensin. Performans: en çok bir kare/300 ms, sayfa donmasın.

## GÖREV D (isteğe bağlı, A-C bittikten sonra, ayrı değişiklik): yanlış cevapta "Tekrar dinle"

Öğrenci yanlış cevap verince geri bildirim alanında **"Bu kısmı tekrar dinle"** düğmesi çıksın: video, sorunun `time` değerinin 8 sn öncesinden `time`'a kadar oynasın, sonra soru kartına dönsün (soru yeniden açılsın, daha önce işaretlenen yanlış şık kapalı kalsın). Bunun için sunucu değişikliği gerekmiyor. Bunu A-C'yi bozmadan, ayrı bir bölüm olarak ekle ve `notlar.md`'de "isteğe bağlı eklendi" diye belirt.

## TEST (her görev için, teslimden önce)

Yerelde `npm run dev` ile çalıştır. Test videosu repoda yok: `ffmpeg -f lavfi -i testsrc=duration=30:size=640x360:rate=25 -f lavfi -i sine=duration=30 -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart /tmp/test.mp4` ile üret, uygulamaya yerel öğretmen girişiyle yükle (yalnızca yerel `localhost` sunucuya gir).

Görev A için en az şunları doğrula ve sonucu yaz:
- Bir soru metnini **kaydetmeden** değiştirip **Önizle**'ye bas: önizlemede **yeni** metin görünüyor.
- Doğru şık numarasını kaydetmeden değiştir: önizlemede yeni doğru şık kabul ediliyor, eskisi reddediliyor.
- Önizleme sırasında ağ isteklerine bak: `/api/answer`, `/api/start`, `/api/finish` **yok**.
- Önizlemeden sonra **Sonuçlar** panelinde yeni kayıt **oluşmamış**.
- Geçersiz taslakta (boş şık, `correct` aralık dışı) önizleme başlamıyor ve satır numaralı hata görünüyor.
- **Önizlemeyi bitir** ve **Soruları kaydet** sonrası kayıtlı hâle dönülüyor (sekmeler ve soru sayısı doğru).
- Öğretmen girişi yapmamış öğrenci akışı eskisi gibi çalışıyor (isim kapısı, soru anında durma, sunucu doğrulaması).
- 375 px genişlikte ve 1440 px genişlikte yeni düğmeler taşmıyor.

## YAPMA

- **Canlı siteye yayınlama (`npm run deploy` çalıştırma)**, canlı adrese girme, şifre isteme. Yalnızca yerel `localhost` sunucuda çalış; değişiklikleri incelemem için bırak.
- `src/worker.js` gerekmedikçe değiştirme (Görev A'da gerekmiyor). Değiştirirsen nedenini yaz.
- Öğrenciye doğru cevabı gösteren hiçbir yol ekleme.

## TESLİM

1. Değiştirdiğin dosyaların listesi ve her görev için tek paragraf özet.
2. Test sonuçları (yukarıdaki maddeler, geçti/kaldı).
3. Yapamadığın ya da yarım bıraktığın şeyler (varsa) ve nedeni.
4. Çalışırken yaşadığın sürtünmeler ve öneriler: `quiz-cikti/notlar.md` biçiminde kısa bir `gelistirme-notlari.md`.
