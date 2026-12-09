import {
  GradeLevel,
  LessonSection,
  LessonVideoSlide,
  TextbookChapter,
  VisualDiagramType,
  WeekPlan,
  WeeklyLessonContent,
} from '../types';

export const TEXTBOOK_CHAPTERS: TextbookChapter[] = [
  // 5. SINIF DERS KİTABI
  {
    id: 'tb-5-1',
    grade: 5,
    unitNumber: 1,
    title: 'Ünite 1: Bilişim Teknolojileri, Donanım ve Dosya Yönetimi',
    subtitle: 'MEB 5. Sınıf BTY Ders Kitabı · Temel Sistem Bilgisi',
    diagramType: 'hardware',
    summary:
      'Bilginin toplanması, işlenmesi, saklanması ve iletilmesini sağlayan tüm araçlar bilişim teknolojilerini oluşturur. Bu ünitede bilgisayarın fiziksel parçaları (donanım), programları (yazılım), veri kapasite birimleri ve sağlıklı bilgisayar kullanımı ele alınır.',
    didYouKnow:
      'İlk genel amaçlı elektronik bilgisayar ENIAC (1946) yaklaşık 30 ton ağırlığındaydı ve bir sınıf büyüklüğünde yer kaplıyordu; bugün cebimizdeki akıllı telefonlar ondan milyonlarca kat daha hızlı işlem yapar.',
    sections: [
      {
        heading: '1.1 Donanım ve Yazılım İlişkisi',
        body: 'Bilgisayarda elle tutulup gözle görülebilen fiziksel parçalara donanım; bu donanımların ne yapacağını belirleyen komutlar topluluğuna yazılım denir. Donanımlar iç (anakart, işlemci CPU, RAM, sabit disk/SSD) ve dış (klavye, fare, monitör, yazıcı) olarak ikiye ayrılır.',
        example: 'Giriş Birimi (Klavye) -> İşlem Birimi (CPU & RAM) -> Çıkış Birimi (Monitör) -> Depolama (SSD).',
      },
      {
        heading: '1.2 Bellek Ölçü Birimleri ve Dosya Uzantıları',
        body: 'Bilgisayardaki en küçük bilgi birimi Bit (0 veya 1), 8 bit ise 1 Byte’tır. Sırasıyla KB, MB, GB ve TB olarak büyür (her basamak 1024 kat artar). Dosya adının sonundaki uzantılar (.docx, .pptx, .jpg, .mp3, .mp4) dosyanın hangi türde olduğunu gösterir.',
        example: 'odev.docx (Metin) · sunum.pptx (Sunu) · afis.png (Görsel) · muzik.mp3 (Ses)',
      },
      {
        heading: '1.3 Ergonomi ve Dijital Denge',
        body: 'Ekran göz hizasında, kollar dirsekten 90 derece açıyla ve sırt dik olmalıdır. Her 20 dakikada bir 20 saniye uzağa bakmak (20-20-20 kuralı) göz sağlığını korur.',
      },
    ],
    keyTerms: [
      { term: 'CPU (İşlemci)', definition: 'Bilgisayarın tüm aritmetik ve mantıksal işlemlerini yürüten beynidir.' },
      { term: 'RAM (Geçici Bellek)', definition: 'Açık programların verilerini geçici tutar; elektrik kesilince silinir.' },
      { term: 'Dosya Uzantısı', definition: 'Noktadan sonra gelen ve dosyanın türünü belirten 3-4 harflik koddur.' },
    ],
    reviewQuestions: [
      { q: 'Bilgisayar kapatıldığında RAM içindeki verilere ne olur?', a: 'RAM geçici bellek olduğu için veriler silinir; kalıcı saklama için SSD/HDD kullanılmalıdır.' },
      { q: 'Bir fotoğraf dosyasının uzantısına iki örnek veriniz.', a: '.jpg (.jpeg) ve .png en yaygın görsel dosya uzantılarıdır.' },
    ],
  },
  {
    id: 'tb-5-2',
    grade: 5,
    unitNumber: 2,
    title: 'Ünite 2: Etik, Dijital Vatandaşlık ve Bilgi Güvenliği',
    subtitle: 'MEB 5. Sınıf BTY Ders Kitabı · Güvenli İnternet',
    diagramType: 'security',
    summary:
      'Çevrimiçi ortamda hak ve sorumluluklarını bilen bireylere dijital vatandaş denir. Telif haklarına saygı, güçlü parola oluşturma, zararlı yazılımlardan korunma ve siber zorbalıkla mücadele bu ünitenin temelidir.',
    didYouKnow:
      'Sadece küçük harflerden oluşan 6 karakterli bir parola saniyeler içinde kırılabilirken; büyük-küçük harf, rakam ve sembol içeren 12 karakterli bir parolanın kırılması yüzyıllar sürebilir.',
    sections: [
      {
        heading: '2.1 Bilişim Etiği ve Telif Hakları',
        body: 'İnternetten alınan her metin, görsel veya müzik eseri bir emeğin ürünüdür. Başkasına ait çalışmayı izinsiz kopyalamamak ve mutlaka kaynakça göstermek gerekir. Creative Commons (CC) lisansları eser sahibinin izin sınırlarını belirtir.',
      },
      {
        heading: '2.2 Güçlü Parola ve Siber Zorbalık',
        body: 'Doğum tarihi, ad-soyad veya 123456 gibi tahmin edilebilir parolalar kullanılmamalıdır. Çevrimiçi ortamda rahatsız edici bir mesajla karşılaşıldığında "Dur - Cevap Verme - Kanıt Sakla - Engelle ve Yetişkine Bildir" kuralı uygulanır.',
        example: 'Zayıf: ali2014  |  Güçlü: K1tap*Okumak!85',
      },
    ],
    keyTerms: [
      { term: 'Dijital Ayak İzi', definition: 'İnternette yaptığımız paylaşımlar, aramalar ve yorumların bıraktığı kalıcı izlerdir.' },
      { term: 'Siber Zorbalık', definition: 'Dijital araçlar üzerinden bir kişiye kasıtlı olarak zarar verme veya küçük düşürme davranışıdır.' },
    ],
    reviewQuestions: [
      { q: 'Güçlü bir parola hangi dört ögeyi içermelidir?', a: 'Büyük harf, küçük harf, rakam ve özel sembol (!, *, #, ?) ve en az 8-12 karakter.' },
    ],
  },
  {
    id: 'tb-5-3',
    grade: 5,
    unitNumber: 3,
    title: 'Ünite 3: Bilgisayar Ağları, Arama Teknikleri ve Ürün Oluşturma',
    subtitle: 'MEB 5. Sınıf BTY Ders Kitabı · İletişim ve Dijital İçerik',
    diagramType: 'network',
    summary:
      'Bilgisayarların birbirleriyle veri paylaşmak için kablolu veya kablosuz bağlanmasıyla bilgisayar ağları (LAN, WAN) oluşur. İnternette doğru bilgiye arama operatörleriyle ulaşılır ve kelime işlemci/sunum yazılımlarıyla dijital ürünler üretilir.',
    didYouKnow:
      'Arama motorunda kelimeleri tırnak içine almak ("iklim değişikliği"), yalnızca kelimelerin birebir aynı sırayla geçtiği sayfaları listeler.',
    sections: [
      {
        heading: '3.1 Ağ Türleri ve IP Adresi',
        body: 'Aynı bina veya laboratuvardaki cihazları bağlayan ağa Yerel Alan Ağı (LAN), şehirler ve ülkeler arası dev ağa Geniş Alan Ağı (WAN) denir. Her cihaz ağda IP adresi ile tanınır ve modem/yönlendirici (router) paketleri hedefe iletir.',
      },
      {
        heading: '3.2 Etkili Sunum ve Kelime İşlemci',
        body: 'Kelime işlemcide başlık hiyerarşisi, paragraf hizalama ve tablo araçları kullanılır. Sunumlarda slayt başına az metin (5x5 kuralı), okunaklı yazı boyutu ve konuyu destekleyen görseller tercih edilir.',
      },
    ],
    keyTerms: [
      { term: 'IP Adresi', definition: 'Ağa bağlı her cihazın veri alışverişi için sahip olduğu benzersiz sayısal kimliktir.' },
      { term: 'Arama Operatörü', definition: 'Aramaları daraltmak için kullanılan tırnak (" "), eksi (-) ve site: gibi özel ifadelerdir.' },
    ],
    reviewQuestions: [
      { q: 'Sadece devlet okullarına ait sitelerde arama yapmak için hangi operatör kullanılır?', a: 'site:meb.k12.tr veya site:gov.tr operatörü kullanılır.' },
    ],
  },
  {
    id: 'tb-5-4',
    grade: 5,
    unitNumber: 4,
    title: 'Ünite 4: Problem Çözme, Akış Şeması ve Blok Kodlama',
    subtitle: 'MEB 5. Sınıf BTY Ders Kitabı · Algoritmik Düşünme',
    diagramType: 'flowchart',
    summary:
      'Bir problemi çözmek için izlenen açık, sıralı ve sonlu adımlara algoritma denir. Algoritmalar akış şeması sembolleriyle görselleştirilir; ardından Scratch/mBlock gibi blok tabanlı ortamlarda doğrusal, döngü ve koşul yapılarıyla programa dönüştürülür.',
    didYouKnow:
      'Algoritma kelimesi, 9. yüzyılda yaşamış büyük matematikçi El-Hârizmî’nin adının Latince telaffuzundan (Algoritmi) gelmektedir.',
    sections: [
      {
        heading: '4.1 Akış Şeması Temel Sembolleri',
        body: 'Elips: Başla / Bitir. Paralelkenar: Girdi / Çıktı (Oku, Yaz). Dikdörtgen: İşlem (Hesapla, Ata). Eşkenar Dörtgen (Elmas): Karar / Koşul (Evet - Hayır dallanması).',
        example: 'Başla -> Notu Oku -> Not >= 50 mi? (Evet -> "Geçti" Yaz | Hayır -> "Tekrar Et" Yaz) -> Bitir.',
      },
      {
        heading: '4.2 Blok Kodlamada Döngü ve Koşul',
        body: 'Tekrarlanan hareketler "Defa Tekrarla" veya "Sürekli Tekrarla" bloklarıyla kısaltılır. Oyun içi etkileşimler ise "Eğer - İse - Değilse" karar bloklarıyla yazılır.',
      },
    ],
    keyTerms: [
      { term: 'Algoritma', definition: 'Bir problemi çözmek veya hedefe ulaşmak için tanımlanan sıralı mantıksal adımlardır.' },
      { term: 'Hata Ayıklama (Debugging)', definition: 'Programdaki mantık veya yazım hatalarını bulup düzeltme sürecidir.' },
    ],
    reviewQuestions: [
      { q: 'Akış şemasında karar verme (Evet/Hayır) işlemi hangi şekil ile gösterilir?', a: 'Eşkenar dörtgen (baklava dilimi) sembolü ile gösterilir.' },
    ],
  },

  // 6. SINIF DERS KİTABI
  {
    id: 'tb-6-1',
    grade: 6,
    unitNumber: 1,
    title: 'Ünite 1: İşletim Sistemleri, Siber Savunma ve Hesap Tablosu',
    subtitle: 'MEB 6. Sınıf BTY Ders Kitabı · Sistem ve Veri Analizi',
    diagramType: 'spreadsheet',
    summary:
      'İşletim sistemi, kullanıcı ile donanım arasındaki köprüdür. Bu ünitede yerli/açık kaynak Pardus işletim sistemi, oltalama (phishing) saldırılarına karşı savunma, iki aşamalı doğrulama (2FA) ve elektronik tablolama formülleri öğrenilir.',
    didYouKnow:
      'TÜBİTAK tarafından geliştirilen Pardus işletim sistemi açık kaynak kodludur; yani kaynak kodları incelenebilir, geliştirilebilir ve lisans ücreti olmadan okullarda güvenle kullanılabilir.',
    sections: [
      {
        heading: '1.1 Oltalama (Phishing) ve 2FA Güvenliği',
        body: 'Saldırganlar banka veya okul gibi görünerek sahte bağlantılarla parola çalmaya çalışır. Alan adını dikkatle kontrol etmek ve İki Aşamalı Doğrulama (2FA) açmak hesapları korur.',
      },
      {
        heading: '1.2 Elektronik Tablolarda Formül ve Grafik',
        body: 'Hücre adresi sütun harfi ve satır numarasıyla (B3 gibi) ifade edilir. Tüm formüller eşittir (=) işaretiyle başlar: =TOPLA(B2:B6), =ORTALAMA(B2:B6), =EĞER(C2>=50;"Geçti";"Kaldı").',
        example: '=ORTALAMA(C2:C5) formülü C2, C3, C4 ve C5 hücrelerinin aritmetik ortalamasını verir.',
      },
    ],
    keyTerms: [
      { term: 'Açık Kaynak Yazılım', definition: 'Kaynak kodu herkesin incelemesine ve geliştirmesine açık olan yazılım türüdür.' },
      { term: 'Hücre', definition: 'Elektronik tabloda satır ve sütunun kesiştiği veri kutusudur.' },
    ],
    reviewQuestions: [
      { q: 'Bir elektronik tabloda formül yazmaya her zaman hangi işaretle başlanır?', a: 'Eşittir (=) işareti ile başlanır.' },
    ],
  },
  {
    id: 'tb-6-2',
    grade: 6,
    unitNumber: 2,
    title: 'Ünite 2: İkili Sayı Sistemi (Binary), ASCII ve Piksel Sanatı',
    subtitle: 'MEB 6. Sınıf BTY Ders Kitabı · Dijital Veri Temsili',
    diagramType: 'binary',
    summary:
      'Bilgisayarlar yalnızca iki elektriksel durumu (açık = 1, kapalı = 0) anlar. Tüm sayılar, harfler (ASCII) ve görseller (piksel matrisleri) 0 ve 1 bit dizileriyle temsil edilir.',
    didYouKnow:
      'Ekranda gördüğünüz her harf bir sayıdır: Büyük "A" harfinin ASCII sayısal karşılığı 65, ikili sistemdeki karşılığı ise 01000001’dir.',
    sections: [
      {
        heading: '2.1 İkili Sistemden Onluk Sisteme Dönüşüm',
        body: '8 bitlik bir sayıda sağdan sola basamak ağırlıkları 1, 2, 4, 8, 16, 32, 64, 128 şeklindedir. Değeri 1 olan basamakların ağırlıkları toplanarak onluk sayı elde edilir.',
        example: '00010101 = 16 + 4 + 1 = 21',
      },
      {
        heading: '2.2 Piksellerle Görüntü Kodlama',
        body: 'Dijital görseller piksel adı verilen minik karelerden oluşur. Siyah-beyaz bir resimde 0 beyaz, 1 siyah pikseli temsil eder; renkli görsellerde ise her piksel Kırmızı-Yeşil-Mavi (RGB) değerleri taşır.',
      },
    ],
    keyTerms: [
      { term: 'Bit ve Byte', definition: 'En küçük veri birimi 1 Bit (0 veya 1); 8 Bit ise 1 Byte’tır.' },
      { term: 'Piksel', definition: 'Dijital bir görüntüyü oluşturan en küçük renkli nokta/kare birimidir.' },
    ],
    reviewQuestions: [
      { q: 'İkili sistemde 00001101 sayısı onluk sistemde kaça eşittir?', a: '8 + 4 + 1 = 13 sayısına eşittir.' },
    ],
  },
  {
    id: 'tb-6-3',
    grade: 6,
    unitNumber: 3,
    title: 'Ünite 3: Bloktan Metne Geçiş (Python), Yapay Zeka ve Robotik',
    subtitle: 'MEB 6. Sınıf BTY Ders Kitabı · Programlama ve Gelecek Teknolojileri',
    diagramType: 'python',
    summary:
      'Bu bölümde Scratch’te listeler, ikiz oluşturma ve özel bloklar pekiştirildikten sonra Python programlama diline geçiş yapılır. Ayrıca yapay zekâda veri yanlılığı, Arduino/sensör mantığı ve temel HTML/CSS web tasarımı işlenir.',
    didYouKnow:
      'Python dili adını bir yılandan değil, kurucusu Guido van Rossum’un çok sevdiği "Monty Python" komedi grubundan almıştır.',
    sections: [
      {
        heading: '3.1 Python’da Girdi-Çıktı ve Karar Yapıları',
        body: 'print() ekrana çıktı verir, input() kullanıcıdan metin alır. Koşullu ifadeler if, elif ve else ile yazılır; Python’da bloklar süslü parantezle değil, 4 boşlukluk girinti (indentation) ile ayrılır.',
        example: 'yas = int(input("Yaşınız: "))\nif yas >= 12:\n    print("Robotik kulübüne katılabilirsin!")',
      },
      {
        heading: '3.2 Robotik Sistemlerde Algıla-İşle-Tepki Ver',
        body: 'Sensörler çevreden veri alır (mesafe, ışık, nem), mikrodenetleyici kodu çalıştırır ve aktüatörler (LED, buzzer, servo motor) fiziksel tepki üretir.',
      },
    ],
    keyTerms: [
      { term: 'Girinti (Indentation)', definition: 'Python’da bir kod bloğunun hangi koşul veya döngüye ait olduğunu belirleyen satır başı boşluğudur.' },
      { term: 'Veri Yanlılığı (Bias)', definition: 'Eğitim verisi tek taraflı veya eksik olduğunda yapay zekâ modelinin hatalı karar vermesidir.' },
    ],
    reviewQuestions: [
      { q: 'Python’da kullanıcıdan alınan metni tam sayıya çevirmek için hangi fonksiyon kullanılır?', a: 'int() fonksiyonu kullanılır.' },
    ],
  },

  // 7. SINIF KİTAP VE EKSTRA MÜFREDAT İÇERİĞİ
  {
    id: 'tb-7-1',
    grade: 7,
    unitNumber: 1,
    title: 'Modül 1: Algoritma Verimliliği, Python Listeler, Sözlükler ve Fonksiyonlar',
    subtitle: '7. Sınıf İleri Yazılım ve Veri Yapıları Kaynak Kitabı',
    diagramType: 'python',
    summary:
      '7. sınıfta kod yazmanın ötesine geçilerek algoritmaların hız ve verimliliği (Doğrusal Arama vs İkili Arama) karşılaştırılır. Python’da listeler, sözlük (dict) yapıları, metin metotları ve değer döndüren fonksiyonlar (def / return) öğrenilir.',
    didYouKnow:
      '1 milyon sıralı kayıt içinde Doğrusal Arama en kötü durumda 1.000.000 adım sürerken, İkili Arama (Binary Search) en fazla 20 adımda sonuca ulaşır!',
    sections: [
      {
        heading: '1.1 Python Listeler ve Sözlükler',
        body: 'Listeler sıralı eleman koleksiyonlarıdır (notlar = [80, 90, 75]). Sözlükler ise anahtar-değer eşleşmesi tutar (sozluk = {"CPU": "İşlemci", "RAM": "Geçici Bellek"}) ve hızlı arama sağlar.',
      },
      {
        heading: '1.2 Modüler Fonksiyonlar (def & return)',
        body: 'Tekrarlanan hesaplamaları def ile fonksiyon haline getirmek kodu okunabilir ve hatasız yapar.',
        example: 'def dikdortgen_alan(en, boy):\n    return en * boy\nprint(dikdortgen_alan(5, 8))',
      },
    ],
    keyTerms: [
      { term: 'Sözde Kod (Pseudocode)', definition: 'Belirli bir programlama diline bağlı kalmadan algoritmayı sade insan diliyle ifade etme biçimidir.' },
      { term: 'Dictionary (Sözlük)', definition: 'Anahtar ve değer çiftlerini saklayan hızlı veri yapısıdır.' },
    ],
    reviewQuestions: [
      { q: 'Bir fonksiyondan hesaplanan sonucu çağıran yere geri göndermek için hangi anahtar kelime kullanılır?', a: 'return anahtar kelimesi kullanılır.' },
    ],
  },
  {
    id: 'tb-7-2',
    grade: 7,
    unitNumber: 2,
    title: 'Modül 2: Kriptoloji, Arduino IoT Sistemleri ve Makine Öğrenmesi',
    subtitle: '7. Sınıf Siber Güvenlik, Robotik ve Yapay Zeka Kitabı',
    diagramType: 'robotics',
    summary:
      'Sezar şifrelemeden modern HTTPS güvenliğine, breadboard üzerinde Ohm yasası ve ultrasonik/LDR sensör kurulumundan makine öğrenmesinde eğitim-test verisi ayrımına ve istem (prompt) mühendisliğine uzanan uygulamalı bölüm.',
    didYouKnow:
      'HC-SR04 ultrasonik sensörü yarasa ve yunusların ekolokasyon yöntemine benzer şekilde insan kulağının duyamadığı 40 kHz ses dalgalarıyla mesafe ölçer.',
    sections: [
      {
        heading: '2.1 Sezar Şifreleme ve ASCII Kodlama',
        body: 'Her harfin ASCII kodu ord() ile alınır, kaydırma anahtarı eklenir ve chr() ile tekrar harfe dönüştürülür. HTTPS ise ağ trafiğini şifreleyerek dinlenmesini önler.',
      },
      {
        heading: '2.2 Gözetimli Öğrenme ve İstem Mühendisliği',
        body: 'Makine öğrenmesi modeli "eğitim verisi" ile öğrenir, hiç görmediği "test verisi" ile sınanır. Üretken yapay zekâdan kaliteli yanıt almak için Rol + Bağlam + Görev + Kısıt formülüyle istem yazılır.',
      },
    ],
    keyTerms: [
      { term: 'Kriptografi', definition: 'Bilginin yetkisiz kişilerce okunmasını engellemek için şifrelenmesi bilimidir.' },
      { term: 'Eğitim / Test Verisi', definition: 'Modelin öğrenmesi için kullanılan veri seti ile başarısını ölçen ayrı veri setidir.' },
    ],
    reviewQuestions: [
      { q: 'Etkili bir istem (prompt) yazarken hangi dört bileşene yer verilmelidir?', a: 'Rol, Bağlam, Görev ve Kısıtlar (format/uzunluk).' },
    ],
  },

  // 8. SINIF KİTAP VE EKSTRA MÜFREDAT İÇERİĞİ
  {
    id: 'tb-8-1',
    grade: 8,
    unitNumber: 1,
    title: 'Modül 1: Yazılım Yaşam Döngüsü, Python OOP, JSON ve Veritabanları',
    subtitle: '8. Sınıf İleri Yazılım Mühendisliği ve Veri Bilimi Kitabı',
    diagramType: 'web',
    summary:
      '8. sınıfta profesyonel yazılım geliştirme süreçleri (SDLC), hata yakalama (try-except), Nesne Tabanlı Programlama (class/object), JSON veri alışverişi, API mantığı ve ilişkisel veritabanı (Primary Key, SQL SELECT-WHERE) kavramları işlenir.',
    didYouKnow:
      'Dünyadaki internet sitelerinin ve mobil uygulamaların büyük çoğunluğu arka planda verileri birbirine JSON (JavaScript Object Notation) formatında taşır.',
    sections: [
      {
        heading: '1.1 Nesne Tabanlı Programlama (OOP) ve Hata Yönetimi',
        body: 'Gerçek dünya varlıkları class şablonlarıyla modellenir. Beklenmedik kullanıcı girişlerinde programın çökmesini engellemek için try-except blokları kullanılır.',
        example: 'class Ogrenci:\n    def __init__(self, ad, sinif):\n        self.ad = ad\n        self.sinif = sinif',
      },
      {
        heading: '1.2 İlişkisel Veritabanı ve SQL Sezgisi',
        body: 'Veriler tekrar etmeden ayrı tablolarda tutulur ve Birincil Anahtar (Primary Key) ile bağlanır. SELECT ad FROM ogrenciler WHERE sinif = 8 komutuyla filtrelenir.',
      },
    ],
    keyTerms: [
      { term: 'SDLC', definition: 'Yazılımın analiz, tasarım, kodlama, test ve bakım yaşam döngüsüdür.' },
      { term: 'Primary Key', definition: 'Bir veritabanı tablosundaki her satırı benzersiz kılan kimlik sütunudur.' },
    ],
    reviewQuestions: [
      { q: 'Kullanıcı sayı yerine metin girdiğinde Python programının çökmesini hangi yapı önler?', a: 'try - except hata yakalama bloğu.' },
    ],
  },
  {
    id: 'tb-8-2',
    grade: 8,
    unitNumber: 2,
    title: 'Modül 2: Yapay Sinir Ağları, Siber Savunma, PWM Robotik ve Capstone',
    subtitle: '8. Sınıf Yapay Zeka Mühendisliği, Güvenlik ve Bitirme Projesi',
    diagramType: 'ai',
    summary:
      'Doğal Dil İşleme (NLP), matris tabanlı bilgisayarla görme, çok katmanlı yapay sinir ağları, Hash özetleme güvenliği, PWM motor kontrolü, çoklu sensör füzyonu ve TEKNOFEST/TÜBİTAK standartlarında bitirme projesi geliştirme rehberi.',
    didYouKnow:
      'SHA-256 özetleme (hash) algoritmasında parolanızdaki tek bir nokta bile değişse çıkan 64 karakterlik özet tamamen değişir; buna "çığ etkisi" denir.',
    sections: [
      {
        heading: '2.1 Yapay Sinir Ağları ve Sorumlu YZ',
        body: 'Yapay nöronlar girdileri ağırlıklarla çarparak toplar ve eşik değerini geçerse karar üretir. Otonom sistemlerde şeffaflık, insan denetimi ve veri gizliliği vazgeçilmezdir.',
      },
      {
        heading: '2.2 PWM Kontrolü ve Sensör Füzyonu',
        body: 'PWM (Darbe Genişlik Modülasyonu) dijital pinlerden 0-255 arası ortalama güç üreterek motor hızı ve LED parlaklığını hassas biçimde ayarlar.',
      },
    ],
    keyTerms: [
      { term: 'Hash (Özetleme)', definition: 'Veriyi tek yönlü olarak sabit uzunlukta benzersiz bir özete dönüştüren güvenlik işlemidir.' },
      { term: 'PWM', definition: 'Sinyalin açık/kapalı kalma oranını değiştirerek hız veya parlaklık kontrolü sağlayan tekniktir.' },
    ],
    reviewQuestions: [
      { q: 'Şifreleme ile Hash (özetleme) arasındaki temel fark nedir?', a: 'Şifreleme anahtarla geri çözülebilir; Hash ise tek yönlüdür ve geri döndürülemez.' },
    ],
  },
];

export function detectDiagramType(plan: WeekPlan): VisualDiagramType {
  const txt = `${plan.unit} ${plan.topic} ${plan.activityTitle}`.toLowerCase();
  if (txt.includes('yapay zeka') || txt.includes('makine') || txt.includes('sinir') || txt.includes('istem') || txt.includes('prompt') || txt.includes('nlp') || txt.includes('deepfake')) {
    return 'ai';
  }
  if (txt.includes('arduino') || txt.includes('robotik') || txt.includes('sensör') || txt.includes('servo') || txt.includes('mikrodenetleyici') || txt.includes('iot') || txt.includes('pwm') || txt.includes('breadboard')) {
    return 'robotics';
  }
  if (txt.includes('binary') || txt.includes('ikili') || txt.includes('piksel') || txt.includes('ascii')) {
    return 'binary';
  }
  if (txt.includes('tablolama') || txt.includes('formül') || txt.includes('grafik') || txt.includes('veritabanı') || txt.includes('sql')) {
    return 'spreadsheet';
  }
  if (txt.includes('sezar') || txt.includes('kripto') || txt.includes('şifreleme') || txt.includes('hash') || txt.includes('ctf')) {
    return 'crypto';
  }
  if (txt.includes('güvenlik') || txt.includes('parola') || txt.includes('zorbalık') || txt.includes('oltalama') || txt.includes('etik') || txt.includes('telif') || txt.includes('vatandaşlık') || txt.includes('saldırı')) {
    return 'security';
  }
  if (txt.includes('ağ') || txt.includes('internet') || txt.includes('arama') || txt.includes('e-posta') || txt.includes('api')) {
    return 'network';
  }
  if (txt.includes('html') || txt.includes('css') || txt.includes('web') || txt.includes('javascript') || txt.includes('erişilebilir')) {
    return 'web';
  }
  if (txt.includes('python') || txt.includes('oop') || txt.includes('try') || txt.includes('json') || txt.includes('sözlük')) {
    return 'python';
  }
  if (txt.includes('scratch') || txt.includes('blok') || txt.includes('kukla') || txt.includes('ikiz') || txt.includes('hata ayıklama')) {
    return 'blocks';
  }
  if (txt.includes('akış şeması') || txt.includes('algoritma') || txt.includes('problem') || txt.includes('sözde kod') || txt.includes('sıralama') || txt.includes('döngü') || txt.includes('değişken')) {
    return 'flowchart';
  }
  if (txt.includes('dosya') || txt.includes('klasör') || txt.includes('yedekleme') || txt.includes('işletim')) {
    return 'files';
  }
  if (txt.includes('donanım') || txt.includes('ergonomi')) {
    return 'hardware';
  }
  if (txt.includes('kelime işlemci') || txt.includes('sunum') || txt.includes('görsel işleme') || txt.includes('çoklu ortam')) {
    return 'office';
  }
  return 'project';
}

const DIAGRAM_EXTRA_INFO: Record<
  VisualDiagramType,
  {
    didYouKnow: string;
    codeSnippet: string;
    terms: { term: string; definition: string }[];
  }
> = {
  hardware: {
    didYouKnow: 'Modern bir işlemcinin içinde insan saç telinden binlerce kat ince milyarlarca transistör saniyede milyarlarca işlem gerçekleştirir.',
    codeSnippet: 'Girdi (Klavye/Fare) -> İşlem (CPU + RAM) -> Depolama (SSD) -> Çıktı (Monitör)',
    terms: [
      { term: 'Donanım', definition: 'Bilgisayarın fiziksel olarak dokunabildiğimiz tüm parçalarıdır.' },
      { term: 'Yazılım', definition: 'Donanımların görev yapmasını sağlayan program ve komutlardır.' },
    ],
  },
  files: {
    didYouKnow: 'Düzenli klasör hiyerarşisi ("Sınıf -> Ders -> Ünite") dosya arama süresini %80’e kadar azaltır ve veri kaybını önler.',
    codeSnippet: 'Masaüstü/\n └── 5_Sinif_Bilisim/\n      ├── 01_Sunumlar/proje.pptx\n      └── 02_Gorseller/afis.png',
    terms: [
      { term: 'Klasör (Dizin)', definition: 'Benzer türdeki veya aynı projeye ait dosyaları gruplayan dijital kaptır.' },
      { term: 'Yedekleme', definition: 'Verilerin olası silinme veya arızaya karşı ikinci bir ortamda saklanmasıdır.' },
    ],
  },
  security: {
    didYouKnow: 'Siber saldırıların %80’inden fazlası teknik açıklar yerine kullanıcıları kandırmaya çalışan sahte bağlantılar (sosyal mühendislik) ile başlar.',
    codeSnippet: 'Güvenlik Kuralı: Dur -> Bağlantıyı/Alan Adını Kontrol Et -> Kişisel Veri Verme -> Bildir',
    terms: [
      { term: 'Kişisel Veri', definition: 'Kimliği belirli veya belirlenebilir kişiye ait ad, telefon, adres ve parola bilgileridir.' },
      { term: 'Dijital Etik', definition: 'Çevrimiçi ortamlarda saygı, dürüstlük ve telif haklarına uygun davranma ilkeleridir.' },
    ],
  },
  network: {
    didYouKnow: 'İnternet üzerinden gönderdiğiniz tek bir fotoğraf bile küçük veri paketlerine bölünür ve yönlendiriciler (router) üzerinden farklı yollardan hedefe ulaşıp yeniden birleşir.',
    codeSnippet: 'Cihaz (192.168.1.12) -> Router (Modem) -> İnternet Omurgası (WAN) -> Hedef Sunucu',
    terms: [
      { term: 'LAN / WAN', definition: 'Yerel Alan Ağı (LAN) küçük alanları, Geniş Alan Ağı (WAN) şehir/ülke ağlarını bağlar.' },
      { term: 'Router (Yönlendirici)', definition: 'Veri paketlerinin hedefine en uygun yoldan ulaşmasını sağlayan ağ cihazıdır.' },
    ],
  },
  office: {
    didYouKnow: 'Etkili bir dijital sunumda izleyicinin ekrandaki uzun paragrafları okuması yerine konuşmacıyı dinleyebilmesi için slayt başına en fazla 5 satır önerilir.',
    codeSnippet: 'Tasarım İlkeleri: Kontrast + Hizalama + Yeterli Boşluk + Doğru Başlık Hiyerarşisi',
    terms: [
      { term: 'Hizalama', definition: 'Sayfadaki metin ve görsellerin düzenli bir eksene göre yerleştirilmesidir.' },
      { term: 'Çoklu Ortam', definition: 'Metin, görsel, ses ve videonun aynı dijital üründe birleştirilmesidir.' },
    ],
  },
  flowchart: {
    didYouKnow: 'İyi tasarlanmış bir algoritma ve akış şeması, kod yazmaya başlamadan önce mantık hatalarının %70’ini erkenden görmemizi sağlar.',
    codeSnippet: 'BAŞLA -> Girdiyi Oku -> EĞER Koşul Doğru İSE İşlem Yap -> DEĞİLSE Alternatife Git -> BİTİR',
    terms: [
      { term: 'Ayrıştırma', definition: 'Karmaşık bir problemi daha küçük ve çözülebilir alt parçalara bölme yöntemidir.' },
      { term: 'Koşul (Karar)', definition: 'Belirli bir şartın doğru veya yanlış olmasına göre akışı yönlendiren yapıdır.' },
    ],
  },
  blocks: {
    didYouKnow: 'Blok tabanlı programlama, sözdizimi (noktalı virgül, parantez) hatası yapma kaygısı olmadan doğrudan algoritma mantığını kurmayı öğretir.',
    codeSnippet: 'Yeşil Bayrağa Tıklandığında -> 4 defa tekrarla [ 100 adım git | 90 derece dön ]',
    terms: [
      { term: 'Döngü', definition: 'Belirli kod bloklarının istenen sayıda veya koşul sağlandıkça tekrarlanmasıdır.' },
      { term: 'Haber Salma', definition: 'Kuklalar ve sahneler arasında eş zamanlı mesaj tetikleme mekanizmasıdır.' },
    ],
  },
  binary: {
    didYouKnow: '8 bitin yan yana gelmesiyle oluşan 1 Byte, 0 ile 255 arasında tam 256 farklı sayısal değer ifade edebilir.',
    codeSnippet: '128 | 64 | 32 | 16 | 8 | 4 | 2 | 1\n  0 |  0 |  1 |  0 | 1 | 0 | 1 | 0  => 32 + 8 + 2 = 42',
    terms: [
      { term: 'İkili Sistem (Binary)', definition: 'Yalnızca 0 ve 1 rakamlarını kullanan 2 tabanlı sayı sistemidir.' },
      { term: 'ASCII', definition: 'Harf ve sembolleri bilgisayarın anlayacağı sayılara çeviren standart kod tablosudur.' },
    ],
  },
  spreadsheet: {
    didYouKnow: 'Elektronik tablolarda $A$1 şeklinde dolar işareti kullanıldığında formül aşağı kopyalansa bile hücre adresi sabit kalır (mutlak başvuru).',
    codeSnippet: '=TOPLA(B2:B10)  |  =ORTALAMA(B2:B10)  |  =EĞER(C2>=50;"Başarılı";"Geliştirilmeli")',
    terms: [
      { term: 'Formül / Fonksiyon', definition: 'Hücre verileri üzerinde otomatik hesaplama ve mantıksal analiz yapan ifadelerdir.' },
      { term: 'Birincil Anahtar', definition: 'Tablodaki her kaydı benzersiz tanımlayan numaradır.' },
    ],
  },
  python: {
    didYouKnow: 'Python hem ortaokulda ilk metin tabanlı dil olarak öğretilir hem de NASA, veri bilimi ve yapay zekâ araştırmalarında aktif olarak kullanılır.',
    codeSnippet: 'liste = [75, 88, 92]\nfor puan in liste:\n    if puan >= 85:\n        print(f"Tebrikler: {puan}")',
    terms: [
      { term: 'Değişken', definition: 'Program çalışırken veri saklamak için kullanılan isimlendirilmiş bellek alanıdır.' },
      { term: 'Fonksiyon (def)', definition: 'Belirli bir görevi yerine getiren yeniden kullanılabilir kod bloğudur.' },
    ],
  },
  crypto: {
    didYouKnow: 'Sezar şifrelemesi antik Roma’da askeri mesajları korumak için 3 harf kaydırma anahtarıyla kullanılmıştır.',
    codeSnippet: 'yeni_harf = (ord(harf) - ord("A") + anahtar) % 26 + ord("A")',
    terms: [
      { term: 'Şifreleme (Encryption)', definition: 'Açık metni yalnızca anahtara sahip kişilerin okuyabileceği gizli biçime çevirmektir.' },
      { term: 'Hash (Özetleme)', definition: 'Veriyi tek yönlü olarak sabit uzunlukta benzersiz imzaya dönüştürmektir.' },
    ],
  },
  ai: {
    didYouKnow: 'Yapay zekâ modelleri kendi başına "düşünmez"; insanlardan aldığı etiketli veya büyük veri kümelerindeki istatistiksel örüntüleri hesaplar.',
    codeSnippet: 'Veri Toplama -> Etiketleme -> Model Eğitimi -> Test & Doğruluk Ölçümü -> Etik Denetim',
    terms: [
      { term: 'Makine Öğrenmesi', definition: 'Açıkça kural yazılmadan verideki örüntülerden tahmin üreten yapay zekâ alanıdır.' },
      { term: 'İstem (Prompt)', definition: 'Üretken yapay zekâya görev, bağlam ve sınırları bildiren yönlendirme metnidir.' },
    ],
  },
  robotics: {
    didYouKnow: 'Her robotik sistem "Sensör (Algıla) -> Mikrodenetleyici (Karar Ver) -> Aktüatör (Tepki Ver)" kapalı döngüsüyle çalışır.',
    codeSnippet: 'if (mesafe < 20) { digitalWrite(LED, HIGH); tone(BUZZER, 1000); }',
    terms: [
      { term: 'Sensör (Algılayıcı)', definition: 'Işık, mesafe, sıcaklık veya nem gibi fiziksel büyüklükleri elektrik sinyaline çevirir.' },
      { term: 'Aktüatör (Eyleyici)', definition: 'Komutlara göre ışık, ses veya mekanik hareket üreten çıkış birimidir.' },
    ],
  },
  web: {
    didYouKnow: 'Bir web sayfasında HTML iskeleti, CSS görsel tasarımı (renk, düzen), JavaScript ise buton ve form gibi etkileşimleri yönetir.',
    codeSnippet: '<section class="kart">\n  <h2>Proje Başlığı</h2>\n  <p>Erişilebilir web içeriği</p>\n</section>',
    terms: [
      { term: 'Semantik HTML', definition: 'İçeriğin anlamını tarayıcı ve ekran okuyuculara net bildiren etiket yapısıdır.' },
      { term: 'Flexbox', definition: 'Öğeleri satır veya sütun ekseninde ekran boyutuna duyarlı hizalayan CSS düzenidir.' },
    ],
  },
  project: {
    didYouKnow: 'Başarılı teknoloji projelerinin ortak noktası doğrudan kodlamaya başlamak değil, önce gerçek bir kullanıcı ihtiyacını doğru tanımlamaktır.',
    codeSnippet: '1. Problem Tanımı -> 2. Tasarım & Akış -> 3. Prototip -> 4. Test & Hata Ayıklama -> 5. Sunum',
    terms: [
      { term: 'Prototip', definition: 'Bir fikrin çalışıp çalışmadığını test etmek için üretilen ilk çalışan modeldir.' },
      { term: 'Akran Değerlendirmesi', definition: 'Öğrencilerin birbirlerinin ürünlerine yapıcı ve ölçütlü geri bildirim vermesidir.' },
    ],
  },
};

export function getWeeklyLesson(grade: GradeLevel, plan: WeekPlan): WeeklyLessonContent {
  const diagramType = detectDiagramType(plan);
  const extra = DIAGRAM_EXTRA_INFO[diagramType];

  const introHook = `${plan.topic} konusu neden önemli? Günlük yaşamda kullandığımız dijital araçların arka planında çalışan "${plan.activityTitle}" senaryosunu birlikte keşfederek bu sorunun cevabını bulacağız.`;

  const sections: LessonSection[] = [
    {
      heading: '1. Temel Kavram ve Ders Kitabı Özeti',
      body: `${plan.unit} kapsamında ${plan.week}. haftada odak noktamız "${plan.topic}" konusudur. Güncel öğretim programı kazanımı (${plan.outcomeCode}) doğrultusunda: ${plan.outcomeText} Maarif Modeli beceri odağımız (${plan.maarifSkill}) öğrencinin bilgiyi ezberlemesi değil, gerçek yaşam bağlamında analiz edip uygulamasıdır.`,
      example: extra.codeSnippet,
    },
    {
      heading: `2. Adım Adım Görsel & Uygulamalı Anlatım: ${plan.activityTitle}`,
      body: `${plan.activityDescription} Bu etkinlik ${plan.methods} yöntemleriyle yürütülür ve sınıfta ${plan.materials} kullanılarak somutlaştırılır. Öğrenciler önce temel yapıyı kavrar, ardından kendi küçük değişikliklerini deneyerek sonucu gözlemler.`,
    },
    {
      heading: '3. Değerlendirme ve Dikkat Edilecek Noktalar',
      body: `Ders sonunda öğrenme sürecini takip etmek için "${plan.assessment}" yaklaşımı uygulanır. Konunun günlük hayattaki etkileri ve etik/güvenlik boyutları öğrencilerle kısaca tartışılır.`,
    },
  ];

  const videoSlides: LessonVideoSlide[] = [
    {
      title: `Sahne 1 · Konuya Giriş: ${plan.topic}`,
      caption: `${grade}. Sınıf · ${plan.week}. Hafta (${plan.dateRange})`,
      narration: `Merhaba! ${grade}. sınıf bilişim teknolojileri ve yazılım dersinin ${plan.week}. haftasına hoş geldiniz. Bu dersimizde ${plan.topic} konusunu öğreneceğiz. Hedefimiz: ${plan.outcomeText}`,
      highlights: [
        `Ünite: ${plan.unit}`,
        `Kazanım Kodu: ${plan.outcomeCode}`,
        `Maarif Becerisi: ${plan.maarifSkill}`,
      ],
    },
    {
      title: 'Sahne 2 · Görsel Şema ve Çalışma Mantığı',
      caption: 'Kavramsal modelleme ve sistem akışı',
      narration: `${plan.topic} konusunu anlamak için sistemin nasıl çalıştığına bakalım. ${extra.didYouKnow}`,
      highlights: extra.terms.map((t) => `${t.term}: ${t.definition}`),
      codeOrFormula: extra.codeSnippet,
    },
    {
      title: `Sahne 3 · Sınıf İçi Uygulama: ${plan.activityTitle}`,
      caption: 'Örnek senaryo ve adım adım etkinlik',
      narration: `Şimdi öğrendiklerimizi uygulamaya dönüştürelim. ${plan.activityDescription} Bu çalışmada ${plan.methods} yöntemlerini kullanıyoruz.`,
      highlights: [
        `Etkinlik: ${plan.activityTitle}`,
        `Araçlar: ${plan.materials}`,
        `Süre: ${plan.hours} Ders Saati`,
      ],
      codeOrFormula: extra.codeSnippet,
    },
    {
      title: 'Sahne 4 · Ders Özeti ve Kontrol Noktası',
      caption: 'Öğrendiklerimizi pekiştirelim',
      narration: `Harika! Bu hafta ${plan.topic} konusunu ve ${plan.activityTitle} uygulamasını tamamladık. Şimdi ders sonu kontrol sorusunu düşünerek öğrendiklerinizi test edebilirsiniz.`,
      highlights: [
        `Ölçme: ${plan.assessment}`,
        'Anahtar kavramları tekrar gözden geçir',
        'Uygulama örneğini deneyerek pekiştir',
      ],
    },
  ];

  return {
    grade,
    week: plan.week,
    unit: plan.unit,
    topic: plan.topic,
    outcomeCode: plan.outcomeCode,
    diagramType,
    introHook,
    didYouKnow: extra.didYouKnow,
    sections,
    keyTerms: extra.terms,
    checkpointQuestion: `"${plan.topic}" konusunda öğrendiğiniz temel kuralı "${plan.activityTitle}" etkinliği üzerinden bir cümleyle nasıl özetlersiniz?`,
    checkpointAnswer: `${plan.outcomeText} Bu amaçla sınıfta "${plan.activityTitle}" uygulaması yapılarak kavram somutlaştırılır.`,
    videoSlides,
  };
}
