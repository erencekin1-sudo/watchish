# Product

## Platform

web

## Users

- **Öğrenci (birincil):** Öğretmenin hazırladığı videoyu izleyen çocuk. Bağlantı veliye WhatsApp/mesajla gelir, veli açar, öğrenci çoğunlukla **telefondan** izler ve cevaplar; veli yanında olabilir. Ekranı okuyan kişi çocuktur, bağlantıyı açan yetişkindir.
- **Öğretmen (yönetici):** Videoyu yükler, soruları ve soru anlarını belirler, bağlantıyı gönderir, öğrencilerin yanlışlarını Word/PDF rapor olarak alır. Genellikle bilgisayardan çalışır.

## Product Purpose

Edpuzzle'a kişisel bir alternatif: öğretmenin kendi bilgisayarından yüklediği video belirlenen saniyelerde durur, öğrenciye hazırlanmış soru sorulur, doğru/yanlış dönütü verilir ve video devam eder. Başarı: öğrenci videoyu sonuna kadar dikkatle izler, öğretmen kimin hangi soruda yanıldığını görür.

## Positioning

Öğretmenin kendi videosu, kendi sorusu, kendi bağlantısı: hesap açtırmadan, yalnızca bir bağlantıyla çalışır; öğrenci yalnızca adını yazar. Tek öğretmenin kullandığı küçük, kişisel bir araç; kurumsal bir platform değil.

## Operating Context

- Öğrenci akışı: bağlantı → ad soyad → video → soru anında durma → cevap/dönüt → devam → bitiş skoru.
- Öğretmen akışı: şifreyle giriş → quiz oluştur → video yükle → sorular → öğrenci bağlantısını kopyala → sonuçlar → Word/PDF rapor.
- Dağıtım: Cloudflare Workers (statik sayfa `public/index.html`, API ve R2/D1 aynı projede). Tek dosyalık HTML, derleme adımı yok.

## Capabilities and Constraints

- Arayüz dili Türkçe. Tek HTML dosyası, kütüphanesiz (rapor için .docx elle üretiliyor).
- Video tarayıcının kendi `<video>` oynatıcısıyla oynar; soru ekranı videonun üstünde açılır.
- iPhone'da video kendi tam ekranına geçerse sorular görünmez; bilinen sınır.
- Öğrenci doğru cevapları görmez; cevaplar sunucuda kontrol edilir (bu davranış korunmalı).
- Tekrar dinle: soru başına 3 hak, sunucuda sayılır. 3. dinlemeden sonra doğru şık açılır ve soru "ilk denemede doğru" sayılmaz.
- Öğrenci adı doğrulanmaz.

## Brand Commitments

Ad "Watchish". Görünüm Learnish paletini kullanır (ayrıntılar `DESIGN.md`'de). Logo yoktur, marka işareti kömür bir hap ve kırmızı bir daireden oluşur.

## Evidence on Hand

Gerçek içerik yok (örnek quiz ve test videoları yer tutucu). Kullanıcı yorumu, müşteri, sayı uydurulmayacak.

## Product Principles

1. Öğrenci için tek iş: izle, cevapla, devam et; soru anında hiçbir şey dikkati dağıtmamalı.
2. Telefon ve dokunma önce: büyük hedefler, tek elle kullanım, kısa metin.
3. Öğretmen için hız: bir quiz'i birkaç dakikada kurup bağlantıyı gönderebilmeli.
4. Yanlış cevap cezalandırıcı değil öğretici hissettirmeli.
5. Güven: velinin açtığı bağlantı ciddi ve güvenli görünmeli, hiçbir yerde oyuncak ya da reklam hissi olmamalı.

## Accessibility & Inclusion

Çocuk okuyucu ve küçük telefon ekranı: yüksek kontrast, okunaklı yazı boyutu, 44 px altında dokunma hedefi yok, klavye ve ekran okuyucu ile kullanılabilirlik, hareket azaltma tercihine saygı. Türkçe karakterler (İ, ı, ğ, ş) tüm yazı tiplerinde doğru görünmeli.
