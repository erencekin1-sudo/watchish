---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: []
---

# Watchish arayüzü (öğrenci oynatıcı + öğretmen paneli)

Scope: public/index.html, tek sayfa. Mod: Operate (öğrenci izleyip cevaplar; öğretmen quiz kurar ve sonuç okur).
Audience/job: telefondan açan çocuk videoyu izler, soru anında durup cevaplar; öğretmen bilgisayardan quiz kurar, bağlantı gönderir, rapor indirir.
Constraints: tek HTML, kütüphanesiz, Türkçe; API/akış davranışı aynı kalır; öğrenci doğru cevabı görmez; 44 px altı dokunma hedefi yok; Nunito kendi sunucumuzdan (public/fonts).
Unresolved: yok.

## Direction contract

THESIS: Her soru, ders kitabındaki bir ünite gibi kendi rengini taşır; öğrenci nerede olduğunu renkten bilir. Reddedilen: mavi-beyaz, tek renkli, genel video quiz arayüzü.

OWN-WORLD: Gövde soğuk menekşe-mavi zemin (#eaf0ff), kabuk ultramarin başlık bandı (#2347c5) altı yuvarlak, beyaz yuvarlak köşeli kartlar, mürekkep lacivert metin (#14213d). Her soru kendi ünite rengini alır: turuncu, yeşil, pembe, sarı, mor döngüsü (sekme, rozet, kart çerçevesi). Yazı Nunito 800/900, kalın ve yuvarlak. Şıklar 3 px çerçeveli büyük satırlar, solda daire harf rozeti (A, B, C). İkonlar tek çizgi ağırlıklı çizilmiş SVG.

STORY: Veli bağlantıyı açar, çocuk adını yazar ve başlar. Video durunca ünite renginde bir soru kartı açılır; yanlışta kırmızı dönüt ve tekrar deneme, doğruda yeşil dönüt ve büyük Devam düğmesi gelir. Bitişte ilk denemede kaç doğru yaptığını görür. Öğretmen aynı kabukta Quizler, Soruları düzenle, Sonuçlar sekmeleriyle çalışır, Word/PDF raporu indirir.

FIRST VIEWPORT: Telefon 390 genişlik: ultramarin başlık bandı (Watchish adı, quiz başlığı), altında soru sayısı kadar renkli ünite sekmesi (biten tik, şu anki koyu halkalı, gelecek soluk), 16:9 yuvarlak videolu, video durunca altında ünite renginde çerçeveli soru kartı; birincil eylem (Başla / Devam) kartın alt kenarında, başparmak bölgesinde, tam genişlikte.

FORM: Ders Kitabı Üniteleri, kendi listemde 4. aday, seed:95263b76d11b18a7. Yükseltmeler: koyu konsolun yıkıcı eylem izolasyonu (Sil düğmeleri ayrı bölgede, çerçeveli), yıldız atlasının halkalı şu anki nesnesi (şu anki ünite sekmesi halkalı).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
