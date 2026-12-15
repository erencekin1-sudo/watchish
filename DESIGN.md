---
name: Watchish
description: Kâğıt zeminde kömür ve kırmızı vurgulu, her soruya kendi ünite mürekkebini veren video quiz arayüzü (Learnish teması).
colors:
  charcoal: "#171e19"
  red: "#ca0013"
  paper: "#eeebe3"
  card: "#ffffff"
  island-light: "#dfe5df"
  island: "#b7c6c2"
  island-dark: "#4f6f68"
  correct: "#008744"
  wrong: "#b91c1c"
  unit-blue: "#0284c7"
  unit-amber: "#d97706"
  unit-purple: "#7e22ce"
  unit-pink: "#be185d"
  unit-island: "#4f6f68"
typography:
  family: "Nunito, system-ui, sans-serif"
rounded:
  card: "32px"
  option: "22px"
  button: "999px"
  stage: "26px"
---

# Design System: Watchish

Watchish, Learnish paletini kullanır: kâğıt zemin, kömür metin, kırmızı birincil eylem. Yerleşim Watchish'e özgüdür. Ürün ilkeleri için `PRODUCT.md`'ye bakın.

## Renkler

- **Kömür** (#171e19): metin, marka hapı, öğretmen dock'u.
- **Kırmızı** (#ca0013): birincil eylem ve marka dairesi.
- **Kâğıt** (#eeebe3): sayfa zemini. Kartlar beyazdır.
- **Ada çayı** (#b7c6c2 ve #dfe5df): çizgi ve çip.
- **Ünite mürekkepleri:** mavi #0284c7, kehribar #d97706, mor #7e22ce, pembe #be185d, ada çayı koyusu #4f6f68. Sorular bu beşin arasında döner. Kırmızı ve yeşil ünite rengi olmaz.
- **Anlamsal renkler:** doğru yeşili #008744, yanlış/silme kırmızısı #b91c1c. Yalnızca o anlamı taşır ve her zaman ikon (tik, çarpı) ve metinle birlikte verilir. Renk tek başına bilgi değildir.

**Ünite rengi kuralı:** ünite rengi yalnızca o soruya aittir (sekme, numara rozeti, kart çerçevesi, şık hover tonu). Kabuğa, birincil düğmeye ve panellere sızmaz.

## Tipografi

Tek aile: **Nunito** (değişken, kendi sunucumuzdan `/fonts/nunito-latin*.woff2`, geri dönüş `system-ui`). Hiyerarşi boyuttan çok ağırlıkla (400, 800, 900) kurulur. Büyük harfli, aralıklı küçük başlık (kicker) yoktur.

- Başlık: 900, `clamp(24px, 6.4vw, 34px)`.
- Soru metni: 900, `clamp(20px, 5.2vw, 26px)`.
- Gövde: 17px. Şık: 800, 18px. Etiket: 800, 15px.

## Yerleşim

Tek sütun, `min(792px, 100%)` genişlikte ortalı, 16 px yan boşluk, telefon önce. 720 px üstünde birincil düğme tam genişlikten en az 220 px'e geçer ve tablolar kart-satır görünümünden gerçek tabloya döner.

Dikey akış: kömür marka hapı ve büyük başlık, ünite sekmeleri, durum satırı, video, soru kartı. Birincil eylem kartın alt kenarında, başparmak bölgesindedir.

## Bileşenler

- **Video "sinema" kartı:** kömür çerçeveli (8 px halka), 26 px köşe, 16:9. Soru açıkken sahne kararır ve "Video durdu" hapı görünür.
- **Soru kartı:** beyaz, 32 px köşe, ünite renkli çerçeve. Solda ünite renginde numara rozeti.
- **Şık satırı:** tam genişlik, en az 58 px, 22 px köşe, solda harf rozeti (A, B, C). Hover'da ünite rengi. Doğru: yeşil çerçeve ve tik. Yanlış: kırmızı çerçeve ve çarpı.
- **Ünite sekmeleri:** soru sayısı kadar eşit sekme. Bitmiş sekme dolu ünite rengidir, şu anki sekme halkalı ve yükselmiştir, gelecek sekme açık tonlu ve çerçevelidir.
- **Düğmeler:** hap biçimli. Soru anındaki birincil düğme 58 px, diğer tüm hedefler en az 44 px.
- **Öğretmen dock'u:** kömür, yüzen araç çubuğu. Telefonda altta (başparmak bölgesi), masaüstünde sağ üstte.
- **Tablolar:** mobilde her satır kart olur (`data-label` ile etiketli), 720 px üstünde klasik tablo.
- **Yıkıcı eylemler:** ayrı bölgede, kesikli çizgiyle ayrılmış. Birincil eylemin yanında durmaz.
- **Tekrar dinle:** soru başına 3 hak (sunucuda sayılır). Düğmede kalan hak yazar. 3. dinlemeden sonra doğru şık otomatik açılır ve soru "ilk denemede doğru" sayılmaz.

## Gölge, hareket, ikonlar

- Gölgeler yumuşak, kömür tonlu ve tektir. Sert ofsetli ya da renkli parıltı yoktur. Odak halkası gölge değil 3 px düz çizgidir.
- Hareket kısadır ve `prefers-reduced-motion` altında tamamen kapanır.
- İkonlar tek çizgi ağırlıklı satır içi SVG'dir. Emoji ve glif ikon yoktur.

## Yapılacaklar ve yapılmayacaklar

- Doğru ve yanlışı hem renk hem ikonla göster.
- 44 px altında dokunma hedefi bırakma.
- Öğrenci tarafında doğru cevabı ya da cezalandırıcı kırmızı ekran gösterme. Yanlış dönüt öğretici kalır.
- İkinci yazı ailesi ekleme.

Kasıtlı sapma: kâğıt zemin, tasarım denetleyicisinde "cream-palette" uyarısı verir. Learnish paleti istek üzerine seçildi.
