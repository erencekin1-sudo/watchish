---
name: Watchish
description: Her soru kendi ünite rengini taşıyan, ders kitabı üniteleri gibi düzenlenmiş video quiz arayüzü.
colors:
  ink: "#14213d"
  ink-soft: "#3d4b6b"
  ground: "#eaf0ff"
  card: "#ffffff"
  line: "#cfd8f5"
  line-hover: "#aebcf0"
  ultramarine: "#2347c5"
  ultramarine-deep: "#1a38a3"
  stage-night: "#0b1226"
  correct: "#0b7a3a"
  correct-wash: "#e6f6ec"
  wrong: "#c92a37"
  wrong-wash: "#fff0f1"
  wrong-line: "#f0b5ba"
  unit-orange: "#ff8a1f"
  unit-orange-tint: "#ffe6cc"
  unit-green: "#0b7a3a"
  unit-green-tint: "#d6efdf"
  unit-rose: "#b8329e"
  unit-rose-tint: "#f4d9ee"
  unit-yellow: "#ffc933"
  unit-yellow-tint: "#fff0c2"
  unit-violet: "#6d3fd1"
  unit-violet-tint: "#e5dcf8"
typography:
  headline:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "clamp(24px, 6.4vw, 34px)"
    fontWeight: 900
    lineHeight: 1.15
  title:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "clamp(20px, 5.2vw, 26px)"
    fontWeight: 900
    lineHeight: 1.25
  body:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.45
  option:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.45
  label:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 800
    lineHeight: 1.45
rounded:
  sm: "12px"
  md: "16px"
  lg: "22px"
  band: "28px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "20px"
  xl: "28px"
components:
  header-band:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.card}"
    rounded: "{rounded.band}"
    padding: "14px 0 26px"
  unit-tab:
    backgroundColor: "{colors.unit-orange-tint}"
    textColor: "{colors.ink}"
    rounded: "14px"
    height: "46px"
  question-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px 18px 18px"
  option-row:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "58px"
  option-row-correct:
    backgroundColor: "{colors.correct-wash}"
    textColor: "{colors.ink}"
  option-row-wrong:
    backgroundColor: "{colors.wrong-wash}"
    textColor: "{colors.ink}"
  button-primary:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.card}"
    rounded: "{rounded.md}"
    padding: "0 28px"
    height: "58px"
  button-primary-hover:
    backgroundColor: "{colors.ultramarine-deep}"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.card}"
    textColor: "{colors.wrong}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "44px"
  panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px 18px"
---

# Design System: Watchish

## Overview

**Creative North Star: "Ders Kitabı Üniteleri"**

Watchish bir ders kitabının üniteleri gibi çalışır: her soru kendi rengini alır, çocuk nerede olduğunu o renkten bilir. Zemin soğuk menekşe-mavi (#eaf0ff), kabuk altı yuvarlatılmış ultramarin bir başlık bandı, içerik beyaz yuvarlak köşeli kartlar. Yazı baştan sona Nunito'dur, 800 ve 900 ağırlıkta, kalın ve yuvarlak.

Yoğunluk telefon-önce ve dokunma-önce: 44 px altında hedef yok, soru anında tek bir büyük birincil eylem. Öğretmen paneli aynı kabukta durur, aynı kartlar ve düğmelerle, yalnızca daha küçük (44 px) kontrollerle. Dekor yoktur; renk bilgi taşır (ünite, doğru, yanlış).

Yapı ürünün güven ilkesine bağlıdır (PRODUCT.md: "oyuncak ya da reklam hissi olmamalı"); ünite renkleri canlı ama yerleşimleri disiplinli kalır.

**Key Characteristics:**
- Beş renkli ünite döngüsü (turuncu, yeşil, pembe, sarı, mor) sekmeyi, sayı rozetini, kart çerçevesini ve hover tonunu sürer.
- Ultramarin yalnızca kabuk ve birincil eylem rengidir; ünite renkleriyle yarışmaz.
- Çizgi (stroke) ikonlar tek ağırlıkta, 2.5 ve vurgu için 3.2 px.
- Düz yüzeyler, tek yumuşak gölge, hareket kısa ve `prefers-reduced-motion` ile kapanır.

## Colors

Soğuk, mürekkep-lacivert metinli bir zemin üzerinde beş doygun ünite rengi ve iki anlamsal renk (doğru, yanlış).

### Primary
- **Ultramarin Bant** (#2347c5): başlık bandı, birincil düğme (Devam, Giriş yap, Kaydet), seçim ve odak rengi, `theme-color`. Hover'da Derin Ultramarin (#1a38a3).

### Secondary (ünite döngüsü)
Her ünite bir ana renk, bir `--on` metin rengi ve bir açık ton taşır. Ünite sırası `.u0` ile `.u4` arasında döner.
- **Turuncu Ünite** (#ff8a1f, açık #ffe6cc, üstünde mürekkep metin).
- **Orman Yeşili Ünite** (#0b7a3a, açık #d6efdf, üstünde beyaz).
- **Gül Pembe Ünite** (#b8329e, açık #f4d9ee, üstünde beyaz).
- **Sarı Ünite** (#ffc933, açık #fff0c2, üstünde mürekkep). Marka işareti kutusu da bu sarıdır.
- **Menekşe Ünite** (#6d3fd1, açık #e5dcf8, üstünde beyaz).

### Tertiary (anlamsal)
- **Doğru Yeşili** (#0b7a3a, zemin #e6f6ec): doğru şık, doğru dönütü, tamamlama işareti.
- **Yanlış Kırmızısı** (#c92a37, zemin #fff0f1, kenar #f0b5ba): yanlış şık, hata metni, yıkıcı eylem.

### Neutral
- **Mürekkep Lacivert** (#14213d): ana metin, odak halkası, sarı/turuncu üstü metin.
- **Soluk Mürekkep** (#3d4b6b): etiketler, ikincil metin, tablo başlıkları.
- **Menekşe-Mavi Zemin** (#eaf0ff): sayfa zemini, devre dışı rozet zemini.
- **Kart Beyazı** (#ffffff): kart, panel, şık ve girdi yüzeyi.
- **Soluk Çizgi** (#cfd8f5): çerçeve, ayırıcı, kesikli bölge çizgisi. Hover'da #aebcf0.
- **Sahne Gecesi** (#0b1226): video sahnesi.

### Named Rules
**The Unit Colour Rule.** Ünite rengi yalnızca o soruya aittir: sekme, numara rozeti, kart çerçevesi, şık hover tonu, soru satırı. Başka bir yere (kabuk, birincil düğme, panel) sızmaz.

**The Meaning-Not-Decoration Rule.** Yeşil ve kırmızı yalnızca doğru ve yanlış anlamı taşır; yeşil ünite (#0b7a3a) ile doğru yeşili aynı değerdir, bu yüzden doğru/yanlış dönütü her zaman ikon rozetiyle (tik, çarpı) birlikte verilir, renk tek başına bilgi değildir.

## Typography

**Display / Body / Label Font:** Nunito (değişken, ağırlık 200-1000, kendi sunucumuzdan `/fonts/nunito-latin*.woff2`, geri dönüş `system-ui, sans-serif`). Tek aile.

**Character:** Yuvarlak, sıcak, çocuğa okunur; ağırlıkla hiyerarşi kurulur, ikinci bir aile yoktur.

### Hierarchy
- **Headline** (900, clamp(24px, 6.4vw, 34px), 1.15): başlıktaki quiz adı, `text-wrap:balance`.
- **Title** (900, clamp(20px, 5.2vw, 26px), 1.25): soru metni. Panel başlığı 900, 22px.
- **Body** (400, 17px, 1.45): gövde metni ve girdiler (girdiler 700).
- **Option** (800, 18px): şık satırları. Birincil düğme 900, 19px.
- **Label** (800, 15px): form etiketleri, araç düğmeleri, ikincil düğmeler. Tablo başlığı 14px, ipucu 13-14px.

### Named Rules
**The Weight-Is-Hierarchy Rule.** Boyut aralığı dardır; ayrım 800/900 ağırlık ve renkle yapılır. Büyük harf, aralıklı küçük başlık (kicker) yoktur.

## Layout

Tek sütun, `min(792px, 100%)` genişlikte ortalanmış, 16 px yan boşluk. Mobil-önce; 720 px eşiğinde iki değişiklik olur: birincil düğme tam genişlikten 220 px asgari genişliğe geçer, tablo kart-satır görünümünden gerçek tabloya döner. Mobilde araç düğmeleri başlığın altında eşit genişlikte tek satıra yayılır.

Ritim 6, 10, 14, 16, 18, 20, 28 px adımlarıyla kurulur: şıklar arası 10, kart iç boşluğu 20/18, bölümler arası 16 ve 28. Dikey akış sırası: başlık bandı, ünite sekmeleri, durum satırı, 16:9 oynatıcı, soru kartı. Birincil eylem kartın alt kenarında ve başparmak bölgesindedir.

## Elevation & Depth

Hibrit ama sakin: yüzeyler tonal katmanla ayrılır (zemin, beyaz kart, çerçeve), derinlik tek bir gölge belirteciyle gelir.

### Shadow Vocabulary
- **Kart Gölgesi** (`box-shadow: 0 6px 18px rgba(0,0,0,.12)`): soru kartı, paneller, video sahnesi.
- **Eylem Gölgesi** (`box-shadow: 0 6px 14px rgba(0,0,0,.22)`): yalnızca büyük birincil Devam/Başla düğmesi.

### Named Rules
**The One Soft Shadow Rule.** Gölgeler yumuşak ve bulanıktır, sert ofsetli veya renkli gölge yoktur. Odak halkası gölge değil 3 px düz çizgidir.

## Shapes

Yuvarlak ve yumuşak: kartlar ve paneller 22 px, şık ve birincil düğme 16 px, girdi ve ikincil düğme 12-14 px, oynatıcı 20 px, başlık bandının alt köşeleri 28 px. Rozetler, numara ve tam ekran düğmesi tam daire, ipucu hapı 999 px. Ünite sekmeleri ders kitabı dili için üst köşeleri 14 px, alt köşeleri 4 px yuvarlaktır (dizin sekmesi silueti). Kalın çerçeve işaretidir: soru kartı ve şıklar 3 px, paneller 2 px, kesikli çerçeve (`dashed`) taslak ve yıkıcı bölgeyi ayırır.

## Components

### Başlık Bandı
Ultramarin bant, alt köşeler 28 px, içinde marka işareti (sarı yuvarlatılmış kutu, lacivert oynat üçgeni), Watchish adı (900, 20px), araç düğmeleri ve quiz başlığı. Araç düğmesi (`.tb`): yarı saydam beyaz zemin, 44 px, aktifken beyaz zemin ve ultramarin metin. Bant içinde odak halkası beyazdır.

### Ünite Sekmeleri
Soru sayısı kadar eşit sekme, 46 px yükseklik, azami 96 px. Gelecek: açık ton zemin, mürekkep rakam. Bitmiş: dolu ünite rengi. Şu anki: dolu ünite rengi artı 3 px mürekkep halka (3 px aralıklı). Geçişler 250 ms, `cubic-bezier(.16,1,.3,1)`.

### Soru Kartı
Beyaz, 3 px ünite rengi çerçeve, 22 px köşe, Kart Gölgesi. Üstte ünite renginde daire numara rozeti (38 px) ve 900 soru metni. Açılış `rise` animasyonu (300 ms, 14 px yukarı). Video açıkken sahne %45 parlaklığa iner ve "Video durdu" hapı görünür.

### Şık Satırı (harf rozetli)
Tam genişlik, en az 58 px, 3 px #cfd8f5 çerçeve, 16 px köşe, solda 34 px daire harf rozeti (A, B, C) gri-mavi zeminde. Hover: ünite renginde çerçeve ve açık ton. Doğru: yeşil çerçeve, yeşil zemin, rozet yeşil dolu tik. Yanlış: kırmızı çerçeve ve zemin, rozet kırmızı dolu çarpı. Devre dışı: soluk metin. Basınca 1 px aşağı.

### Birincil Düğme
Ultramarin, beyaz 900 19px metin, 58 px, 16 px köşe, Eylem Gölgesi, mobilde tam genişlik, 720 px üstünde en az 220 px. Hover Derin Ultramarin. Odak 3 px mürekkep halka.

### İkincil, Birincil-Küçük ve Yıkıcı Düğmeler (`.btn`)
44 px, 12 px köşe, 2 px çerçeve, 800 15px. Varsayılan beyaz; hover zemin tonu. `primary` ultramarin dolu. `danger` kırmızı metin ve #f0b5ba çerçeve, hover'da kırmızı zemin tonu ve kırmızı çerçeve. Devre dışı %55 opaklık.

### Paneller ve Girdiler
Öğretmen panelleri beyaz, 2 px #cfd8f5 çerçeveli, 22 px köşe. Girdiler 48 px, 2 px çerçeve, 12 px köşe; öğrenci kartındaki girdi 54 px, 3 px çerçeve. Odak: 3 px ultramarin halka ve çerçeve. Video yükleme kutusu kesikli çerçeveli, soru satırı ünite renginde dolu çerçeveli.

### Tablolar
Mobilde her satır 2 px çerçeveli kart olur, hücre etiketi `data-label` ile hücrenin üstüne gelir. 720 px üstünde klasik tablo: 14 px soluk başlık, 1 px ayırıcı, açık ton hap (pill).

### Yıkıcı Eylem Bölgesi
Sil düğmeleri ayrı bir bölgede, üstte 2 px kesikli çizgiyle ayrılmış ve sağa yaslanmış durur (`.danger-zone`, `.qfoot`, `td.danger-cell`). Yıkıcı eylem hiçbir zaman birincil eylemin yanında durmaz.

## Do's and Don'ts

### Do:
- **Do** her soruya döngüdeki ünite rengini ver ve sekme, rozet, çerçeve ile hover tonunu aynı rengten sür (#ff8a1f, #0b7a3a, #b8329e, #ffc933, #6d3fd1).
- **Do** her ünite rengi üzerinde belirtilen `--on` metin rengini kullan (turuncu ve sarıda mürekkep, diğerlerinde beyaz).
- **Do** her etkileşimli hedefi en az 44 px yap; soru anındaki birincil eylem 58 px.
- **Do** doğru ve yanlışı hem renk hem tik/çarpı ikonuyla göster.
- **Do** yıkıcı eylemleri kesikli çizgiyle ayrılmış ayrı bölgeye koy.
- **Do** `prefers-reduced-motion` altında tüm animasyonu kapat; odak halkası 3 px düz çizgi.

### Don't:
- **Don't** ultramarini ünite rengi gibi kullanma ya da ünite rengini kabuğa (başlık, panel) taşıma.
- **Don't** sert ofsetli, renkli veya çok katmanlı gölge ekleme; tek yumuşak gölge yeterli.
- **Don't** ikinci bir yazı ailesi, harf aralıklı büyük harfli küçük başlık (kicker) veya sistem display yazısı ekleme.
- **Don't** emoji ya da glif ikon kullanma; ikonlar tek çizgi ağırlıklı satır içi SVG'dir.
- **Don't** öğrenci tarafında doğru cevabı ya da puan baskısı yaratan cezalandırıcı kırmızı ekranlar gösterme; yanlış dönüt öğretici kalır.
- **Don't** 44 px altında dokunma hedefi ya da yalnızca renkle iletilen durum bırakma.

## Güzelleştirme turu (13 Aralık)

- Başlık bandı: ultramarin zemin, sağ altta beş ünite renginde geometrik şekil (daire, üçgen, yuvarlak kare, yarım daire); içerik sütununa hizalı, metnin üstüne binmez. Köşe yarıçapı 32 px.
- Ünite sekmeleri: sönük hâlde bile 2 px ünite renkli çerçeve; şu anki sekme 3 px yukarı yükselir. Açılışta sekmeler sırayla belirir (tek yazılı an).
- Video: beyaz "sayfa" çerçevesi (6 px) ve tek yumuşak, nötr gölge.
- Soru kartı: üstte ünite renginin açık tonu, alta doğru beyaz. Numara rozeti beyaz halkalı.
- Şık hover: harf rozeti ünite rengini alır. Gölgeler nötr siyah; renkli veya sıfır ofsetli parıltı yok.

## Learnish teması (15 Aralık) — bu bölüm yukarıdaki mavi/turuncu paletin yerine geçer

- Palet Learnish'ten: kömür #171e19 (metin, marka hapı, dock), kırmızı #ca0013 (birincil eylem, marka dairesi), kağıt #eeebe3 (zemin), ada çayı #b7c6c2 / #dfe5df (çizgi, çip), beyaz kartlar. Yazı yine Nunito.
- Ünite renkleri artık Learnish vurgu mürekkepleri: mavi #0284c7, kehribar #d97706, mor #7e22ce, pembe #be185d, ada çayı koyusu #4f6f68. Kırmızı ve yeşil ünite olmaz; yeşil #008744 yalnızca doğru, #b91c1c yalnızca yanlış/silme anlamı taşır (ikon ve metinle birlikte).
- Yerleşim Watchish'e özgü: kağıt zeminde kömür marka hapı ve büyük başlık; video kömür çerçeveli "sinema" kartı (8 px halka, 26 px köşe); soru kartı ünite renkli çerçeveli 32 px beyaz kart; öğretmen araçları kömür yüzen dock (telefonda altta başparmak bölgesinde, masaüstünde sağ üstte).
- Tekrar dinle: soru başına 3 hak (sunucuda sayılır); düğmede kalan hak yazar; 3. dinlemeden sonra doğru şık otomatik açılır ve soru "ilk denemede doğru" sayılmaz.
- Köşeler: kartlar 32, şıklar 22, düğmeler hap. Gölgeler kömür tonlu, yumuşak; renkli parıltı yok.
- Kasıtlı sapma: kağıt zemin dedektörde "cream-palette" uyarısı verir; Learnish paleti istek olarak seçildi.
