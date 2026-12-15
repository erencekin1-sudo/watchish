# Antigravity için talimat: dinleme anlama quiz'i hazırla

> Kullanmadan önce aşağıdaki **GİRDİLER** bölümünü doldur, sonra bu dosyanın tamamını Antigravity'e yapıştır.

## GİRDİLER (sen doldur)

- VIDEO: `<<videonun bilgisayardaki tam dosya yolu YA DA YouTube bağlantısı>>`
- QUIZ_TITLE: `<<ör. SpongeBob: Help Wanted>>`
- SORU_DİLİ: `İngilizce` (soru ve şıklar basit İngilizce; "dönüt" yani ok/bad metinleri Türkçe)
- SINIF_DÜZEYİ: 5. sınıf, İngilizce A1-A2 (Türkiye'de ilkokul/ortaokul)
- SORU_SAYISI: 6 (5 ile 6 arası olabilir)
- ÇIKTI_KLASÖRÜ: `./quiz-cikti/`

## GÖREV

Aşağıdaki videonun **söylenenlerini zaman damgalı yazıya dök**, hikâyeyi anla ve 5. sınıf öğrencisi için **dinleme anlama soruları** hazırla. Çıktı, Watchish adlı quiz uygulamasının "İçe aktar" düğmesiyle yüklenebilen bir `.json` dosyası olacak. Sorular videonun belirli saniyesinde videoyu durdurup öğrenciye sorulur: öğrenci o cümleyi yeni duymuştur, anlayıp anlamadığı yoklanır.

## KESİN KURALLAR (sorular)

1. **Kelime sorusu yok.** "X ne demek?", "Hangisi X'in eş anlamlısı?", boşluk doldurma, hecele, çeviri sorusu sorma. Sadece hikâyede **ne olduğunu, kimin ne yaptığını, neden yaptığını, ne hissettiğini, ne söylediğini, bundan sonra ne olabileceğini** yokla.
2. Cevap **yalnızca dinleyerek** bulunabilmeli. Genel bilgiyle, şıklara bakıp elemeyle ya da sadece resme bakarak doğru çıkmamalı.
3. Her sorunun **tek ve tartışmasız bir doğru cevabı** olsun. Yanlış şıklar mantıklı görünsün ama transkripte göre açıkça yanlış olsun. Şıklardan ikisi "doğru sayılabilir" olmasın.
4. Her soruda **3 şık** (en fazla 4). Şıklar kısa olsun (en çok 8 kelime). **Doğru şık hep aynı sırada olmasın**: A, B, C dağılımı dengeli olsun.
5. **Dil düzeyi A1-A2:** kısa cümle, bilinen kelimeler, deyim yok. Bir şıkkı anlamak için ekstra kelime bilmek gerekmesin.
6. Sorular **videonun tamamına yayılsın**; hepsi başta ya da sonda toplanmasın. Ardışık iki soru arasında en az 25 saniye olsun.
7. Soru, **cevabı içeren cümle bittikten hemen sonra** çıksın. `time` = o cümlenin **son kelimesinin bitişi + 0,3 sn**. Kelime zamanı kullan (aşağıdaki teknik notlara bak). Karakter hâlâ konuşuyorsa ya da cümle yarım kalmışsa durma.
8. **Spoiler yok:** soru, henüz duymadığı bir olayı ima etmesin.
9. Çocuğa uygun, nazik dil. Soru metni en çok 300, şık en çok 200, dönüt en çok 300 karakter.
10. **Dönütler Türkçe:**
    - `ok` (doğru dönütü): 1 cümle. Neden doğru olduğunu videodaki ifadeye dayandırarak söyle.
    - `bad` (yanlış dönütü): 1 cümle. Cevabı **söyleme**; hangi cümleye/kısma yeniden dikkat etmesi gerektiğine **ipucu ver**.

## ÇIKTI BİÇİMİ (`help-wanted-quiz.json` gibi tek dosya)

```json
{
  "title": "QUIZ_TITLE",
  "questions": [
    {
      "time": 42.8,
      "q": "Why is Squidward angry?",
      "options": ["Option A", "Option B", "Option C"],
      "correct": 1,
      "ok": "Doğru! ... diyor.",
      "bad": "Tekrar dinle: ... cümlesine dikkat et."
    }
  ]
}
```

- `time`: saniye, ondalıklı olabilir (örn. 42.8). Sorular `time`'a göre artan sırada.
- `correct`: doğru şıkkın **0'dan başlayan** sırası.
- Şık sayısı 2-10, hiçbiri boş olmasın. Başka alan ekleme.

## ÇIKTILAR (hepsini ÇIKTI_KLASÖRÜ'ne yaz)

1. `transcript.txt`: her satır `[başlangıç-bitiş] cümle` biçiminde, saniye cinsinden.
2. `quiz.json`: yukarıdaki biçimde.
3. `kontrol-raporu.md`: her soru için (a) hangi cümleye dayandığı (transkriptten alıntı ve saniyesi), (b) neden tek doğru cevap olduğu, (c) neden kelime sorusu olmadığı.
4. `notlar.md`: aşağıdaki "NOT TUT" bölümü.

## DOĞRULAMA (teslimden önce yap)

- JSON'u bir betikle denetle: geçerli JSON mu, `time` artan mı, `correct` şık aralığında mı, her `q`/şık/dönüt uzunluk sınırında mı, `time` video süresinden küçük mü.
- **Kör cevaplama testi:** doğru cevabı görmeden, yalnızca transkripte bakarak her soruyu cevapla. Bulduğun cevap `correct` ile uyuşmuyorsa ya da emin olamıyorsan o soruyu yeniden yaz.
- Her `time` için o saniyede transkriptte cümlenin gerçekten bittiğini kontrol et.

## TEKNİK NOTLAR (bu Mac'te yaşanan tuzaklar)

- **Önce sesin olup olmadığını doğrula.** YouTube'daki videonun sesi 2 dakikadan sonra sessiz çıktı (muhtemelen telif nedeniyle kısılmış). Yazıya dökmeden önce ses dosyasında 10 saniyelik pencerelerle ses düzeyine (RMS) bak. Bir yerde sürekli sessizlik varsa dur ve bana bildir, o kısımdan soru üretme.
- Python bu Mac'te CA sertifikası bulamıyor (`CERTIFICATE_VERIFY_FAILED`). Çözüm: `pip install certifi`, sonra `export SSL_CERT_FILE=$(python -c "import certifi;print(certifi.where())")`. Sertifika doğrulamasını **kapatma**.
- `yt-dlp` gerekiyorsa: sanal ortamda kur, `--js-runtimes node` ile çalıştır. Çerez/hesap kullanma. İndirdiklerini geçici bir klasöre koy.
- Whisper `small.en` + kelime zamanı bu makinede (yalnızca CPU) 8 dakikalık ses için 20 dakikadan uzun sürdü. Daha hızlı seçenekler: Apple Silicon'da `mlx-whisper` ya da `whisper.cpp`, ya da `faster-whisper`. Cümle sonu için **kelime zamanı** (`word_timestamps`) gerekli.
- Videoyu zaten uygulamaya yüklediğim dosyayla **aynı dosyadan** yazıya dök. Başka bir kaynaktan (örn. YouTube) alıp saniyeleri kullanırsan baştaki kesikler yüzünden saniyeler kayar. Kayma varsa `notlar.md`'ye kayma miktarını yaz.

## NOT TUT (uygulamayı geliştirmeme yardım et)

Çalışırken **her sürtünme noktasını** `notlar.md`'ye yaz: "şunu yapmak için şu kadar uğraştım, uygulama şunu yapsa kolay olurdu". Özellikle:
- Doğru saniyeyi bulmak, cümlenin bittiği ana nokta atışı yapmak ne kadar zordu?
- Transkript elde etmek ve zamanlarla eşlemek için hangi dış araçlara ihtiyaç duydun?
- Soru yazarken (özellikle çocuğa uygun dilde, şık dengesi, dönüt) hangi işleri el ile ve tekrar tekrar yaptın?
- Videonun sesinde, uzunluğunda ya da biçiminde sorun çıktı mı?
- Bir öğretmenin bunu elle yapması nerelerde zorlanır?

Sonra bunları öncelik sırasıyla (en çok zaman kazandıracak olan başta) "uygulamaya eklenebilecek özellikler" listesi olarak yaz. Her madde: ne, neden, kabaca ne kadar iş.

## YAPMA

- Canlı siteye girme, şifre isteme, hiçbir şey yayınlama, uygulamanın kodunu değiştirme. Yalnızca yukarıdaki dosyaları üret.
- Videonun kendisini kopyalama/paylaşma; yalnızca yazıya dökmek için geçici kullan, işin bitince geçici ses dosyalarını sil.

## TESLİM

İş bitince bana şunu söyle: kaç soru yazdın, her sorunun `time`'ı ve tek satırlık özeti, kör cevaplama testinde kaç soru uyuştu, ve `notlar.md`'deki en önemli 3 öneri.
