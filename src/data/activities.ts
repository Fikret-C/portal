import { PracticeActivity } from '../types';

export const PRACTICE_ACTIVITIES: PracticeActivity[] = [
  {
    id: 'act-5-algoritma',
    grade: 5,
    category: 'Algoritma & Akış',
    title: 'Akıllı Çay Demleme ve Sandviç Robotu Algoritması',
    duration: '40 dk',
    summary: 'Günlük yaşam işlerini belirsizlik bırakmadan sıralı algoritma adımlarına dönüştürme etkinliği.',
    objectives: [
      'BTY.5.5.1 — Problemi küçük adımlara bölme (ayrıştırma)',
      'Net ve sırayla komut yazmanın önemini keşfetme',
    ],
    steps: [
      'Öğrenciler 3 kişilik gruplara ayrılır ve bir üyeyi "komutları harfiyen uygulayan robot" seçer.',
      'Diğer üyeler sadece "ileri git", "ekmeği al", "peyniri koy" gibi komutlarla sandviç hazırlama algoritması yazar.',
      '"Ekmeğin üstüne koy" yerine "poşeti aç" yazılmadığında yaşanan mantık hatası sınıfta tartışılır.',
      'Son aşamada en az adımlı ve hatasız algoritma akış şemasına dönüştürülür.',
    ],
    codeLanguage: 'Sözde Kod (Pseudocode)',
    codeSnippet: `BAŞLA
1. İki dilim ekmeği tabağa yan yana koy.
2. Buzdolabının kapağını aç.
3. Peynir paketini al ve ambalajı aç.
4. Bir dilim peyniri 1. ekmeğin üzerine yerleştir.
5. 2. ekmeği peynirin üzerine kapat.
BİTİR`,
    teacherNote: 'Bilgisayarsız Bilgisayar Bilimi (Unplugged CS) yöntemiyle laboratuvar dışı sınıflarda bile yüksek katılımla uygulanabilir.',
  },
  {
    id: 'act-5-scratch',
    grade: 5,
    category: 'Blok Kodlama',
    title: 'Scratch ile Kalem Eklentisi: Çokgen ve Yıldız Çizimi',
    duration: '40 dk',
    summary: 'Döngüler ve dış açı matematiğini birleştirerek Scratch sahnesinde geometrik desenler oluşturma.',
    objectives: [
      'BTY.5.6.3 — Döngü blokları ile kod tekrarını azaltma',
      'Dönüş açısı = 360 / kenar sayısı ilişkisini keşfetme',
    ],
    steps: [
      'Scratch sol alt köşedeki "Eklenti Ekle" bölümünden Kalem eklentisini aktif edin.',
      'Yeşil bayrağa tıklandığında sahneyi temizleyen "tümünü sil" ve "kalemi bastır" bloklarını ekleyin.',
      'Kare için 4 defa tekrarla içinde 100 adım git ve 90 derece dön bloklarını çalıştırın.',
      'Kenar sayısını değişken yapıp kullanıcının girdiği çokgeni çizen gelişmiş sürümü deneyin.',
    ],
    codeLanguage: 'Scratch Blok Mantığı',
    codeSnippet: `tıklandığında [Yeşil Bayrak]
tümünü sil
x: 0 y: 0 konumuna git
kalemi bastır
sor [Kaç kenarlı şekil çizelim?] ve bekle
(yanıt) defa tekrarla:
    80 adım git
    (360 / yanıt) derece sağa dön
    kalem rengini 15 artır`,
    teacherNote: 'Matematik dersi çokgenlerde dış açılar konusuyla eş zamanlı işlendiğinde kalıcı öğrenme sağlar.',
  },
  {
    id: 'act-6-binary',
    grade: 6,
    category: 'Veri & Ofis',
    title: 'Piksel Sanatı ve İkili (Binary) Sayı Kodlama',
    duration: '40 dk',
    summary: 'Siyah-beyaz dijital görsellerin 0 ve 1 bit dizileriyle bellekte nasıl saklandığını uygulamalı keşfetme.',
    objectives: [
      'BTY.6.4.1 — Onluk ve ikilik sayı sistemleri arası dönüşüm',
      'BTY.6.4.2 — Görsellerin piksellerle temsil edilmesi',
    ],
    steps: [
      '8x8 kareli bir ızgara kâğıdı dağıtın. Beyaz kareler 0, boyalı kareler 1 olarak tanımlanır.',
      'Her öğrenci 8x8 alanda kendi baş harfini veya basit bir kalp/roket simgesini çizer.',
      'Her satırı 8 bitlik ikili sayıya (örneğin 00111100 -> 60) çevirerek yanındaki arkadaşına sadece sayıları verir.',
      'Arkadaşı sayıları tekrar binary’e dönüştürerek gizli resmi ortaya çıkarır.',
    ],
    codeLanguage: 'Binary Piksel Örneği (Kalp)',
    codeSnippet: `Satır 1: 0 1 1 0 0 1 1 0  (Onluk: 102)
Satır 2: 1 1 1 1 1 1 1 1  (Onluk: 255)
Satır 3: 1 1 1 1 1 1 1 1  (Onluk: 255)
Satır 4: 0 1 1 1 1 1 1 0  (Onluk: 126)
Satır 5: 0 0 1 1 1 1 0 0  (Onluk: 60)
Satır 6: 0 0 0 1 1 0 0 0  (Onluk: 24)`,
    teacherNote: 'Öğrenciler tamamladıktan sonra platformdaki Binary Avcısı oyunuyla hız pratiği yapabilir.',
  },
  {
    id: 'act-6-python-turtle',
    grade: 6,
    category: 'Python',
    title: 'Python Turtle ile Geleneksel Motif ve Spiral Çizimi',
    duration: '40 dk',
    summary: 'Blok kodlamadan metin tabanlı Python programlamaya geçerken görsel dönüt veren renkli döngü uygulaması.',
    objectives: [
      'BTY.6.7.4 — Python for döngüleri ile tekrar işlemleri',
      'BTY.6.7.5 — Turtle modülü ile koordinat ve açı kontrolü',
    ],
    steps: [
      'turtle modülünü içe aktarın ve arka plan rengini koyu lacivert (#0F172A) yapın.',
      '4 renkli bir liste tanımlayın: ["cyan", "gold", "coral", "lightgreen"].',
      'for i in range(72): döngüsü içinde her adımda kalem rengini i % 4 ile değiştirip ilerleyin.',
      'Dönüş açısını 91 derece yaparak geometrik spiral etkisini gözlemleyin.',
    ],
    codeLanguage: 'Python',
    codeSnippet: `import turtle

t = turtle.Turtle()
t.speed(0)
turtle.bgcolor("#0f172a")
renkler = ["#38bdf8", "#fbbf24", "#34d399", "#f87171"]

for adim in range(90):
    t.pencolor(renkler[adim % 4])
    t.forward(adim * 3)
    t.right(91)

turtle.done()`,
    teacherNote: '90 yerine 91 veya 121 derece deneterek küçük açı değişimlerinin büyük görsel sonuçlarını tartışın.',
  },
  {
    id: 'act-7-sezar',
    grade: 7,
    category: 'Dijital Güvenlik',
    title: 'Python ile Sezar Şifreleme ve Kriptoloji Aracı',
    duration: '40 dk',
    summary: 'ASCII karakter kodları ve modüler aritmetik kullanarak metin şifreleme ve çözme algoritması yazma.',
    objectives: [
      'BTY.7.4.1 — Kriptografi temellerini kavrama',
      'Python fonksiyonları, string döngüleri ve ord()/chr() kullanımı',
    ],
    steps: [
      'Kullanıcıdan şifrelenecek mesajı ve kaydırma anahtarını (1-25) alın.',
      'Her harfin ASCII sırasını ord() ile bulup anahtar kadar kaydırın.',
      'Alfabenin sonunu aşmamak için % 26 mod alma işlemini uygulayın.',
      'Şifreli mesajları sınıfta eşleştirip anahtar olmadan kırma (brute force) denemesi yapın.',
    ],
    codeLanguage: 'Python',
    codeSnippet: `def sezar_sifrele(metin, anahtar):
    sonuc = ""
    for harf in metin.upper():
        if "A" <= harf <= "Z":
            yeni_kod = (ord(harf) - ord("A") + anahtar) % 26 + ord("A")
            sonuc += chr(yeni_kod)
        else:
            sonuc += harf
    return sonuc

mesaj = input("Gizli mesaj: ")
print("Şifreli:", sezar_sifrele(mesaj, 3))`,
    teacherNote: 'Türkçe karakterler (Ç, Ğ, İ, Ö, Ş, Ü) için özel bir alfabe dizesi tanımlanması ek görev olarak verilebilir.',
  },
  {
    id: 'act-7-arduino-park',
    grade: 7,
    category: 'Robotik & IoT',
    title: 'HC-SR04 Ultrasonik Sensör ile Akıllı Park Uyarı Sistemi',
    duration: '80 dk',
    summary: 'Mesafe ölçen ultrasonik sensör verisine göre üç kademeli LED ve buzzer uyarısı veren robotik devre.',
    objectives: [
      'BTY.7.5.3 — Ultrasonik sensör çalışma mantığı (Trig/Echo)',
      'Koşullu ifadelerle gerçek zamanlı uyarı sistemi kodlama',
    ],
    steps: [
      'HC-SR04 sensörünün VCC -> 5V, GND -> GND, Trig -> Pin 9, Echo -> Pin 10 bağlantılarını yapın.',
      'Ses dalgasının gidiş-dönüş süresini pulseIn() ile ölçüp 0.034 / 2 ile santimetreye çevirin.',
      'Mesafe > 50 cm ise Yeşil LED, 20-50 cm arası Sarı LED, < 20 cm ise Kırmızı LED + Buzzer çalıştırın.',
      'Platformdaki Robotik Kodlama Labı üzerinden devreyi canlı test edin.',
    ],
    codeLanguage: 'Arduino C++',
    codeSnippet: `const int trigPin = 9;
const int echoPin = 10;
const int kirmiziLed = 4;
const int buzzer = 6;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(kirmiziLed, OUTPUT);
  pinMode(buzzer, OUTPUT);
}

void loop() {
  digitalWrite(trigPin, LOW); delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long sure = pulseIn(echoPin, HIGH);
  int mesafe = sure * 0.034 / 2;

  if (mesafe < 20) {
    digitalWrite(kirmiziLed, HIGH);
    tone(buzzer, 1000, 150);
  } else {
    digitalWrite(kirmiziLed, LOW);
  }
  delay(200);
}`,
    teacherNote: 'Donanım eksiği olan sınıflarda BilişimPusula Robotik Lab simülatörü ile birebir aynı mantık çalıştırılabilir.',
  },
  {
    id: 'act-8-ai-classifier',
    grade: 8,
    category: 'Yapay Zeka',
    title: 'Sıfır Kütüphane ile Python Duygu / Spam Sınıflandırıcısı',
    duration: '40 dk',
    summary: 'Makine öğrenmesi ve Doğal Dil İşleme (NLP) mantığını Python sözlük ve ağırlık puanlamasıyla sıfırdan kodlama.',
    objectives: [
      'BTY.8.4.1 — Doğal dil işleme ve tokenleştirme mantığı',
      'Eğitim verisinden çıkarılan kelime ağırlıklarıyla tahmin yapma',
    ],
    steps: [
      'Olumlu (+1) ve olumsuz (-1) kelimeleri içeren bir puan sözlüğü hazırlayın.',
      'Kullanıcı cümlesini noktalama işaretlerinden temizleyip küçük harfe çevirin.',
      'Cümledeki her kelimeyi sözlükte arayarak toplam duygu skoru hesaplayın.',
      'İroni içeren cümlelerde (ör. "Harika, yine otobüsü kaçırdım!") neden yanıldığını tartışın.',
    ],
    codeLanguage: 'Python',
    codeSnippet: `kelime_puanlari = {
    "harika": 2, "güzel": 1, "teşekkür": 2, "başarılı": 2,
    "kötü": -2, "sorun": -1, "yavaş": -1, "berbat": -2
}

yorum = input("Yorumunuzu yazın: ").lower().split()
skor = sum(kelime_puanlari.get(k, 0) for k in yorum)

if skor > 0:
    print(f"Olumlu Yorum (Skor: {skor})")
elif skor < 0:
    print(f"Olumsuz Yorum (Skor: {skor})")
else:
    print("Nötr Yorum")`,
    teacherNote: 'Öğrenciler bu örnekten sonra Yapay Zeka Atölyesindeki etkileşimli sınıflandırıcıya kendi cümlelerini ekleyebilir.',
  },
  {
    id: 'act-8-web-flexbox',
    grade: 8,
    category: 'Web & Tasarım',
    title: 'HTML5 & CSS Flexbox ile Erişilebilir Okul Duyuru Kartları',
    duration: '40 dk',
    summary: 'Duyarlı (responsive) tasarım ve WCAG erişilebilirlik standartlarına uygun modern web bileşeni geliştirme.',
    objectives: [
      'BTY.8.7.1 — Semantik HTML ve kontrast kuralları',
      'Flexbox ile masaüstü ve mobilde uyumlu kart düzeni kurma',
    ],
    steps: [
      'Semantik <section> ve <article> etiketleriyle 3 duyuru kartı oluşturun.',
      'display: flex; flex-wrap: wrap; gap: 16px; kurallarıyla otomatik satır kırılımı sağlayın.',
      'Renk kontrast oranını (koyu yazı / açık zemin) test edin.',
      'Sayfayı daraltıp mobil görünümde kartların alt alta düzgün dizildiğini doğrulayın.',
    ],
    codeLanguage: 'HTML + CSS',
    codeSnippet: `<section style="display:flex; flex-wrap:wrap; gap:16px; font-family:sans-serif;">
  <article style="flex:1 1 240px; padding:20px; border:1px solid #cbd5e1; border-radius:12px;">
    <h3 style="margin:0 0 8px; color:#0f172a;">TÜBİTAK Bilim Fuarı</h3>
    <p style="margin:0; color:#475569;">Proje başvuruları 15 Mayıs tarihine kadar laboratuvarda alınacaktır.</p>
  </article>
  <article style="flex:1 1 240px; padding:20px; border:1px solid #cbd5e1; border-radius:12px;">
    <h3 style="margin:0 0 8px; color:#0f172a;">Robotik Kulübü Seçmeleri</h3>
    <p style="margin:0; color:#475569;">Çarşamba öğle arası Bilişim Sınıfında Arduino tanışma atölyesi vardır.</p>
  </article>
</section>`,
    teacherNote: 'Öğrenciler hazırladıkları sayfaları GitHub Pages üzerinden yayınlayıp QR kodla sınıfta paylaşabilir.',
  },
];
