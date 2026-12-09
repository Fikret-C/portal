import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  Image as ImageIcon,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LessonVideoSlide, VisualDiagramType } from '../types';
import hardwareImg from '../assets/images/textbook_hardware_diagram_1796849066063.jpg';
import networkSecurityImg from '../assets/images/textbook_network_security_1796849066192.jpg';
import algorithmCodingImg from '../assets/images/textbook_algorithm_coding_1796849066250.jpg';
import aiWorkshopImg from '../assets/images/module_ai_workshop_1796822332088.jpg';
import roboticsLabImg from '../assets/images/module_robotics_lab_1796822332456.jpg';
import heroStudioImg from '../assets/images/hero_bty_studio_1796822332766.jpg';

interface LessonMediaPlayerProps {
  title: string;
  subtitle: string;
  diagramType: VisualDiagramType;
  videoSlides: LessonVideoSlide[];
  didYouKnow?: string;
}

function resolveDiagramImage(type: VisualDiagramType): { src: string; alt: string; label: string } {
  switch (type) {
    case 'hardware':
    case 'files':
    case 'office':
      return {
        src: hardwareImg,
        alt: 'Bilgisayar donanım, bellek ve veri akış şeması',
        label: 'Sistem & Donanım Mimarisi Görseli',
      };
    case 'network':
    case 'security':
    case 'crypto':
      return {
        src: networkSecurityImg,
        alt: 'Bilgisayar ağları ve siber güvenlik mimarisi şeması',
        label: 'Ağ İletişimi & Siber Güvenlik Görseli',
      };
    case 'ai':
      return {
        src: aiWorkshopImg,
        alt: 'Yapay zeka eğitim ve karar modeli görseli',
        label: 'Yapay Zeka & Veri İşleme Görseli',
      };
    case 'robotics':
      return {
        src: roboticsLabImg,
        alt: 'Mikrodenetleyici, sensör ve robotik devre görseli',
        label: 'Robotik Kodlama & Elektronik Devre Görseli',
      };
    case 'flowchart':
    case 'blocks':
    case 'python':
    case 'binary':
    case 'spreadsheet':
    case 'web':
      return {
        src: algorithmCodingImg,
        alt: 'Algoritma, akış şeması ve yazılım geliştirme diyagramı',
        label: 'Algoritma, Akış Şeması & Kodlama Görseli',
      };
    case 'project':
    default:
      return {
        src: heroStudioImg,
        alt: 'Bilişim teknolojileri proje geliştirme laboratuvarı',
        label: 'Proje Tasarım & Laboratuvar Görseli',
      };
  }
}

function InteractiveDiagram({ type }: { type: VisualDiagramType }) {
  const [selectedNode, setSelectedNode] = useState(0);
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 65 ('A')

  const binaryDecimal = useMemo(
    () => bits.reduce((acc, bit, idx) => acc + bit * Math.pow(2, 7 - idx), 0),
    [bits]
  );

  if (type === 'binary') {
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const asciiChar =
      binaryDecimal >= 32 && binaryDecimal <= 126
        ? String.fromCharCode(binaryDecimal)
        : 'Kontrol';
    return (
      <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Etkileşimli 8-Bit İkili (Binary) Dönüştürücü — Bitlere Tıklayın
          </p>
          <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
            Onluk: {binaryDecimal} · Karakter: {asciiChar}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {bits.map((bit, i) => (
            <button
              key={weights[i]}
              type="button"
              onClick={() =>
                setBits((prev) => prev.map((b, idx) => (idx === i ? (b === 1 ? 0 : 1) : b)))
              }
              className={`rounded-lg border p-2 text-center transition-colors ${
                bit === 1
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <div className="text-[10px] opacity-75">{weights[i]}</div>
              <div className="mt-0.5 font-mono text-base font-bold">{bit}</div>
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Açık olan (1) bitlerin basamak değerleri toplanarak onluk karşılık bulunur:{' '}
          {bits
            .map((b, i) => (b === 1 ? String(weights[i]) : null))
            .filter(Boolean)
            .join(' + ') || '0'}{' '}
          = {binaryDecimal}
        </p>
      </div>
    );
  }

  const schematics: Record<
    string,
    { heading: string; nodes: { title: string; role: string; shape: 'rect' | 'oval' | 'diamond' }[] }
  > = {
    hardware: {
      heading: 'Bilgisayar İşlem Döngüsü (Tıklayarak İnceleyin)',
      nodes: [
        { title: 'Giriş Birimleri', role: 'Klavye, fare, mikrofon ve kamera veriyi bilgisayara aktarır.', shape: 'rect' },
        { title: 'İşlemci (CPU)', role: 'Aritmetik ve mantıksal komutları milisaniyeler içinde yürütür.', shape: 'rect' },
        { title: 'RAM Bellek', role: 'Çalışan programların verilerini geçici olarak hızlı biçimde tutar.', shape: 'rect' },
        { title: 'Depolama & Çıkış', role: 'SSD kalıcı saklar; monitör ve hoparlör sonucu kullanıcıya sunar.', shape: 'rect' },
      ],
    },
    flowchart: {
      heading: 'Akış Şeması Temel Sembolleri',
      nodes: [
        { title: 'Elips (Başla/Bitir)', role: 'Algoritmanın başlangıç ve bitiş noktasını gösterir.', shape: 'oval' },
        { title: 'Paralelkenar (Giriş)', role: 'Kullanıcıdan veri okuma veya ekrana sonuç yazdırma adımıdır.', shape: 'rect' },
        { title: 'Dikdörtgen (İşlem)', role: 'Hesaplama, değer atama veya matematiksel işlem yapılır.', shape: 'rect' },
        { title: 'Eşkenar (Karar)', role: 'Evet/Hayır koşulunu sınar ve akışı iki kola ayırır.', shape: 'diamond' },
      ],
    },
    network: {
      heading: 'İnternet Veri Paketi Yolculuğu',
      nodes: [
        { title: 'İstemci Cihaz', role: 'Tarayıcıya adres yazıldığında HTTP/HTTPS isteği pakete dönüşür.', shape: 'rect' },
        { title: 'Modem & Router', role: 'Yerel ağdan gelen paketi en uygun yolla dış ağa yönlendirir.', shape: 'rect' },
        { title: 'DNS Sunucusu', role: 'Alan adını (ör. eba.gov.tr) sayısal IP adresine çevirir.', shape: 'rect' },
        { title: 'Hedef Sunucu', role: 'İstenen web sayfasını şifreli paketler halinde geri gönderir.', shape: 'rect' },
      ],
    },
    security: {
      heading: '4 Adımlı Dijital Güvenlik Kalkanı',
      nodes: [
        { title: 'Güçlü Parola', role: 'En az 12 karakter: büyük-küçük harf, rakam ve sembol birleşimi.', shape: 'rect' },
        { title: '2FA Doğrulama', role: 'Parola bilinse bile ikinci tek kullanımlık kod ile koruma sağlar.', shape: 'rect' },
        { title: 'HTTPS & Kilit', role: 'Tarayıcı ile site arasındaki veri trafiğinin şifrelendiğini gösterir.', shape: 'rect' },
        { title: 'Oltalama Kontrolü', role: 'Acil/ödül vaat eden şüpheli bağlantılara tıklamadan adresi denetle.', shape: 'rect' },
      ],
    },
    ai: {
      heading: 'Yapay Zeka Öğrenme Boru Hattı',
      nodes: [
        { title: '1. Veri Toplama', role: 'Etiketli metin, görsel veya ses örnekleri veri setinde toplanır.', shape: 'rect' },
        { title: '2. Temizleme', role: 'Hatalı veya eksik veriler ayıklanarak adil veri dengesi kurulur.', shape: 'rect' },
        { title: '3. Model Eğitimi', role: 'Algoritma verilerdeki örüntü ve kuralları matematiksel olarak öğrenir.', shape: 'rect' },
        { title: '4. Tahmin & Etik', role: 'Yeni veride tahmin üretir; doğruluk ve yanlılık açısından test edilir.', shape: 'rect' },
      ],
    },
    robotics: {
      heading: 'Robotik Girdi-İşlem-Çıktı Döngüsü',
      nodes: [
        { title: 'Sensör (Algıla)', role: 'Mesafe (HC-SR04), ışık (LDR) veya sıcaklık bilgisini okur.', shape: 'rect' },
        { title: 'Mikrodenetleyici', role: 'Arduino/Micro:bit kodu koşul ifadeleriyle (if/else) değerlendirir.', shape: 'rect' },
        { title: 'Eyleyici (Tepki Ver)', role: 'LED yakar, Buzzer ile uyarı verir veya Servo motoru döndürür.', shape: 'rect' },
        { title: 'Sürekli Döngü', role: 'loop() bloğu sayesinde ortamı saniyede defalarca yeniden ölçer.', shape: 'oval' },
      ],
    },
    web: {
      heading: 'Web Sayfası Katmanları & Kutu Modeli',
      nodes: [
        { title: 'HTML (İskelet)', role: 'Başlık (<h1>), paragraf (<p>), bağlantı (<a>) yapısını tanımlar.', shape: 'rect' },
        { title: 'CSS (Görünüm)', role: 'Renk, yazı tipi, iç boşluk (padding) ve dış boşluk (margin) verir.', shape: 'rect' },
        { title: 'JavaScript (Etkileşim)', role: 'Buton tıklaması ve form doğrulama gibi canlı davranışları yönetir.', shape: 'rect' },
        { title: 'Erişilebilirlik', role: 'Görsellere alt="" metni ekleyerek herkes için okunabilir kılar.', shape: 'rect' },
      ],
    },
  };

  const activeSchema =
    schematics[type] ||
    (type === 'crypto'
      ? schematics.security
      : type === 'files' || type === 'office'
        ? schematics.hardware
        : schematics.flowchart);

  const safeIdx = selectedNode < activeSchema.nodes.length ? selectedNode : 0;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
        {activeSchema.heading}
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {activeSchema.nodes.map((node, i) => (
          <button
            key={node.title}
            type="button"
            onClick={() => setSelectedNode(i)}
            className={`border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
              node.shape === 'oval' ? 'rounded-full text-center' : 'rounded-xl'
            } ${
              safeIdx === i
                ? 'border-blue-700 bg-blue-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {node.title}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <span className="font-semibold text-blue-700 dark:text-blue-400">
          {activeSchema.nodes[safeIdx].title}:{' '}
        </span>
        {activeSchema.nodes[safeIdx].role}
      </div>
    </div>
  );
}

export default function LessonMediaPlayer({
  title,
  subtitle,
  diagramType,
  videoSlides,
  didYouKnow,
}: LessonMediaPlayerProps) {
  const [tab, setTab] = useState<'video' | 'visual'>('video');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.25>(1);
  const timerRef = useRef<number | null>(null);

  const slides = useMemo(() => {
    if (videoSlides && videoSlides.length > 0) return videoSlides;
    return [
      {
        title,
        caption: subtitle,
        narration: subtitle,
        highlights: ['Konu özeti ve temel kavramlar'],
      },
    ];
  }, [videoSlides, title, subtitle]);

  const visualAsset = resolveDiagramImage(diagramType);

  const stopSpeech = () => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Speech API unsupported or blocked
    }
  };

  // Reset slide when lesson title changes
  useEffect(() => {
    setSlideIndex(0);
    setIsPlaying(false);
    stopSpeech();
  }, [title]);

  // Speak current slide when playing with voice enabled
  useEffect(() => {
    if (!isPlaying || !voiceEnabled || tab !== 'video') {
      stopSpeech();
      return;
    }
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const current = slides[slideIndex];
        if (current) {
          const utter = new SpeechSynthesisUtterance(`${current.title}. ${current.narration}`);
          utter.lang = 'tr-TR';
          utter.rate = playbackSpeed;
          window.speechSynthesis.speak(utter);
        }
      }
    } catch {
      // Ignore synthesis failure
    }
    return () => stopSpeech();
  }, [isPlaying, voiceEnabled, slideIndex, slides, playbackSpeed, tab]);

  // Auto-advance timer for video presentation mode
  useEffect(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (!isPlaying || tab !== 'video') return;

    const delayMs = playbackSpeed === 1.25 ? 4800 : 6500;
    timerRef.current = window.setTimeout(() => {
      setSlideIndex((prev) => {
        if (prev + 1 < slides.length) return prev + 1;
        setIsPlaying(false);
        return prev;
      });
    }, delayMs);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [isPlaying, slideIndex, slides.length, playbackSpeed, tab]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const currentSlide = slides[slideIndex] || slides[0];
  const progressPercent = Math.round(((slideIndex + 1) / slides.length) * 100);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {/* Media Player Header Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-blue-700 dark:text-blue-400">
            {subtitle}
          </p>
          <h2 className="truncate font-display text-sm font-bold text-slate-900 sm:text-base dark:text-white">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('video')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === 'video'
                ? 'bg-blue-700 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>Videolu Anlatım ({slides.length} Sahne)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTab('visual');
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === 'visual'
                ? 'bg-blue-700 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Resimli Şema</span>
          </button>
        </div>
      </div>

      {tab === 'video' ? (
        <div>
          {/* Video Canvas Stage */}
          <div className="relative overflow-hidden bg-slate-950 text-white">
            <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
              {/* Left Side: Animated Slide Content */}
              <div className="space-y-4 lg:col-span-7">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono font-semibold text-blue-400">
                    SAHNE {slideIndex + 1} / {slides.length}
                  </span>
                  <span>{isPlaying ? 'Oynatılıyor' : 'Hazır'}</span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {currentSlide.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-teal-300">{currentSlide.caption}</p>
                </div>

                <ul className="space-y-2">
                  {currentSlide.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 text-xs leading-relaxed text-slate-200 sm:text-sm"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {currentSlide.codeOrFormula && (
                  <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-emerald-300">
                    {currentSlide.codeOrFormula}
                  </pre>
                )}
              </div>

              {/* Right Side: Accompanying Educational Visual */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                  <img
                    src={visualAsset.src}
                    alt={visualAsset.alt}
                    className="h-44 w-full object-cover sm:h-52"
                  />
                  <div className="flex items-center justify-between px-3 py-2 text-[11px] text-slate-300">
                    <span>{visualAsset.label}</span>
                    <button
                      type="button"
                      onClick={() => setTab('visual')}
                      className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300"
                    >
                      <Eye className="h-3 w-3" />
                      <span>Şemayı Aç</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Subtitle / Narration Strip */}
            <div className="border-t border-slate-800 bg-slate-900/95 px-5 py-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
              <span className="mr-2 font-semibold text-blue-400">Anlatım:</span>
              {currentSlide.narration}
            </div>
          </div>

          {/* Progress Bar & Transport Controls */}
          <div className="space-y-3 border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
            {/* Clickable Scene Timeline */}
            <div className="grid grid-cols-4 gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  className="group text-left"
                >
                  <div
                    className={`h-1.5 w-full rounded-full transition-colors ${
                      idx <= slideIndex
                        ? 'bg-blue-700 dark:bg-blue-500'
                        : 'bg-slate-200 dark:bg-slate-800'
                    }`}
                  />
                  <span
                    className={`mt-1 block truncate text-[11px] ${
                      idx === slideIndex
                        ? 'font-semibold text-blue-700 dark:text-blue-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {idx + 1}. {s.title}
                  </span>
                </button>
              ))}
            </div>

            {/* Playback Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (slideIndex === slides.length - 1 && !isPlaying) {
                      setSlideIndex(0);
                    }
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isPlaying ? 'Duraklat' : 'Dersi Oynat'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                  disabled={slideIndex === 0}
                  aria-label="Önceki sahne"
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIndex((i) => Math.min(slides.length - 1, i + 1))}
                  disabled={slideIndex === slides.length - 1}
                  aria-label="Sonraki sahne"
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSlideIndex(0);
                    setIsPlaying(false);
                    stopSpeech();
                  }}
                  aria-label="Başa sar"
                  title="Başa sar"
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-500">%{progressPercent}</span>
                <button
                  type="button"
                  onClick={() => setPlaybackSpeed((s) => (s === 1 ? 1.25 : 1))}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {playbackSpeed}x
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceEnabled((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    voiceEnabled
                      ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  <span>{voiceEnabled ? 'Sesli Anlatım Açık' : 'Sesli Anlatım'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 p-5">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
            <div className="overflow-hidden rounded-xl border border-slate-200 lg:col-span-5 dark:border-slate-800">
              <img
                src={visualAsset.src}
                alt={visualAsset.alt}
                className="h-56 w-full object-cover"
              />
              <div className="bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                {visualAsset.label}
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              <InteractiveDiagram type={diagramType} />
              {didYouKnow && (
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  <span className="font-bold text-blue-700 dark:text-blue-400">
                    Görsel Bilgi Notu:{' '}
                  </span>
                  {didYouKnow}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
