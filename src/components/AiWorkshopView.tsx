import { useMemo, useState } from 'react';
import { Brain, CheckCircle2, GitBranch, MessageSquare, Plus, QrCode, Sparkles, AlertTriangle } from 'lucide-react';
import { QrPayload } from '../types';
import aiDiagramImg from '../assets/images/module_ai_workshop_1796822332088.jpg';

interface AiWorkshopViewProps {
  onShareQr: (payload: QrPayload) => void;
}

interface TrainingSample {
  id: string;
  text: string;
  label: 'Güvenli' | 'Riskli / Spam';
}

const INITIAL_SAMPLES: TrainingSample[] = [
  { id: 's1', text: 'Ders programı yarın 09:00 laboratuvarda başlayacak', label: 'Güvenli' },
  { id: 's2', text: 'Fen ödevi sunum dosyasını sınıf klasörüne ekledim', label: 'Güvenli' },
  { id: 's3', text: 'Okul kütüphanesi kitap iade tarihi cuma günüdür', label: 'Güvenli' },
  { id: 's4', text: 'Tebrikler bedava 5000 altın kazandın hemen şifreni gir', label: 'Riskli / Spam' },
  { id: 's5', text: 'Acil hesabın kapatılacak hemen bu linke tıkla kart numarası yaz', label: 'Riskli / Spam' },
  { id: 's6', text: 'Ücretsiz tablet çekilişi için telefon ve parola gönder', label: 'Riskli / Spam' },
];

const ETHICS_SCENARIOS = [
  {
    id: 'e1',
    title: 'Senaryo 1: Ev Ödevi ve Üretken Yapay Zeka',
    prompt: 'Bir öğrenci araştırma ödevinin tamamını bir yapay zeka sohbet aracına yazdırıp hiç okumadan ve kaynak göstermeden kendi çalışması gibi teslim ediyor.',
    question: 'Bu durumda hangi etik ilkeler ihlal edilmiştir? Öğrenci yapay zekayı nasıl doğru kullanabilirdi?',
    guidance: 'Akademik dürüstlük ve telif/kaynak gösterme ilkeleri ihlal edilmiştir. Doğru kullanım: Yapay zekadan taslak başlık önerisi alıp bilgileri güvenilir kaynaklardan doğrulamak, kendi cümleleriyle yazmak ve yapay zekadan yararlandığını belirtmektir.',
  },
  {
    id: 'e2',
    title: 'Senaryo 2: Eğitim Verisinde Yanlılık (Bias)',
    prompt: 'Bir okul kulübü öğrenci projelerini değerlendiren otomatik bir model eğitiyor; ancak geçmiş yıllardan sadece robotik projelerini "yüksek puanlı" olarak sisteme yüklüyor.',
    question: 'Tasarım veya yazılım projesi geliştiren öğrencilere ne gibi bir haksızlık oluşur?',
    guidance: 'Model veri yanlılığı nedeniyle tasarım ve yazılım projelerine haksız düşük puan verir. Çözüm: Her kategoriye ait dengeli örnekler yüklemek ve nihai kararı insan öğretmene bırakmaktır.',
  },
  {
    id: 'e3',
    title: 'Senaryo 3: Kişisel Veri ve Mahremiyet',
    prompt: 'Bir kullanıcı sınıf listesini (öğrenci ad-soyad ve telefon numaraları dahil) özet çıkarması için herkese açık bir yapay zeka aracına yapıştırıyor.',
    question: 'Buradaki gizlilik riski nedir?',
    guidance: 'Kişisel Verilerin Korunması (KVKK) ihlal edilir; girilen veriler model eğitiminde saklanabilir. Gerçek isimler yerine "Öğrenci A, Öğrenci B" şeklinde anonimleştirme yapılmalıdır.',
  },
];

export default function AiWorkshopView({ onShareQr }: AiWorkshopViewProps) {
  const [activeTab, setActiveTab] = useState<'classifier' | 'tree' | 'prompt'>('classifier');
  const [samples, setSamples] = useState<TrainingSample[]>(INITIAL_SAMPLES);
  const [newText, setNewText] = useState('');
  const [newLabel, setNewLabel] = useState<'Güvenli' | 'Riskli / Spam'>('Güvenli');
  const [testInput, setTestInput] = useState('Ücretsiz ödül için şifreni gönder tıkla');

  // Decision Tree Simulator State
  const [hasInternet, setHasInternet] = useState(true);
  const [batteryLevel, setBatteryLevel] = useState(65);
  const [isTrustedSource, setIsTrustedSource] = useState(true);

  // Prompt Engineering Comparison State
  const [promptGoal, setPromptGoal] = useState<'algorithm' | 'robotics' | 'ethics'>('algorithm');
  const [revealedEthics, setRevealedEthics] = useState<Record<string, boolean>>({});

  // Simple Bag-of-Words Naive Bayes-like Score
  const prediction = useMemo(() => {
    const tokenize = (str: string) =>
      str
        .toLowerCase()
        .replace(/[^\wğüşıöç\s]/gi, '')
        .split(/\s+/)
        .filter((w) => w.length > 2);

    const safeWords: Record<string, number> = {};
    const spamWords: Record<string, number> = {};

    samples.forEach((s) => {
      const tokens = tokenize(s.text);
      tokens.forEach((t) => {
        if (s.label === 'Güvenli') safeWords[t] = (safeWords[t] || 0) + 1;
        else spamWords[t] = (spamWords[t] || 0) + 1;
      });
    });

    const inputTokens = tokenize(testInput);
    let safeScore = 0;
    let spamScore = 0;
    const matchedReasons: { word: string; tendency: 'Güvenli' | 'Riskli / Spam' }[] = [];

    inputTokens.forEach((t) => {
      const sCount = safeWords[t] || 0;
      const rCount = spamWords[t] || 0;
      if (sCount > rCount) {
        safeScore += sCount - rCount + 0.5;
        matchedReasons.push({ word: t, tendency: 'Güvenli' });
      } else if (rCount > sCount) {
        spamScore += rCount - sCount + 0.5;
        matchedReasons.push({ word: t, tendency: 'Riskli / Spam' });
      }
    });

    const total = safeScore + spamScore;
    if (total === 0) {
      return {
        label: 'Belirsiz (Yeni Kelimeler)' as const,
        confidence: 50,
        reasons: matchedReasons,
      };
    }

    const isSpam = spamScore > safeScore;
    const confidence = Math.min(98, Math.round(((isSpam ? spamScore : safeScore) / total) * 100));
    return {
      label: isSpam ? ('Riskli / Spam' as const) : ('Güvenli' as const),
      confidence,
      reasons: matchedReasons,
    };
  }, [samples, testInput]);

  const addTrainingSample = () => {
    if (newText.trim().length < 4) return;
    setSamples((prev) => [
      { id: `custom-${Date.now()}`, text: newText.trim(), label: newLabel },
      ...prev,
    ]);
    setNewText('');
  };

  // Decision tree result
  const treeOutcome = !hasInternet
    ? { status: 'Çevrimdışı Çalışma', detail: 'İnternet bağlantısı yok: Yerel Python / Scratch düzenleyicisini kullan.', tone: 'amber' }
    : batteryLevel < 15
    ? { status: 'Düşük Pil Uyarısı', detail: 'Pil %15 altında: Önce çalışmayı kaydet ve şarj cihazını bağla.', tone: 'red' }
    : !isTrustedSource
    ? { status: 'Güvenlik Engeli', detail: 'Kaynak doğrulanamadı: Dosyayı indirme, öğretmene danış.', tone: 'red' }
    : { status: 'Çalışmaya Hazır', detail: 'Tüm koşullar sağlandı: Çevrimiçi laboratuvar güvenle başlatılabilir.', tone: 'emerald' };

  const promptExamples = {
    algorithm: {
      weak: 'Bana döngüleri anlat.',
      strong: 'Sen 6. sınıf Bilişim Teknolojileri öğretmenisin. 12 yaşındaki öğrenciler için Python "for" döngüsünü günlük hayattan bir benzetmeyle anlat. En fazla 120 kelime kullan ve sonunda 3 satırlık bir kod örneği ver.',
      why: 'Rol tanımlama, hedef yaş grubu, kelime sınırı ve somut çıktı formatı belirtildiği için pedagojik açıdan çok daha net sonuç üretir.',
    },
    robotics: {
      weak: 'Arduino mesafe sensörü kodu yaz.',
      strong: 'Arduino Uno ve HC-SR04 ultrasonik sensör kullanarak 20 cm altında kırmızı LED yakan, 20 cm üstünde söndüren açıklamalı C++ kodu yaz. Trig pin 9, Echo pin 10, LED pin 4 olsun. Her satıra Türkçe açıklama ekle.',
      why: 'Donanım pin numaraları, eşik değeri ve Türkçe yorum zorunluluğu verildiği için sınıfta doğrudan uygulanabilir.',
    },
    ethics: {
      weak: 'Yapay zeka iyi midir kötü müdür?',
      strong: 'Ortaokul 7. sınıf münazara dersi için yapay zekanın eğitimde kullanımının 3 fırsatını ve 3 etik riskini (veri gizliliği, telif, yanlılık) karşılaştırmalı tablo olarak özetle.',
      why: 'Tek yönlü yorum yerine dengeli, yapılandırılmış ve ders kazanımına uygun tartışma çerçevesi çıkarır.',
    },
  }[promptGoal];

  return (
    <div className="space-y-6">
      {/* Header Strip */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Yapay Zeka ve Makine Öğrenmesi Atölyesi
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Öğrencilerin kendi verileriyle model eğitip karar ağaçlarını ve istem (prompt) mühendisliğini deneyimlediği etkileşimli laboratuvar.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onShareQr({
              title: 'Yapay Zeka Atölyesi',
              subtitle: 'Sınıflandırma, Karar Ağacı ve Etik Laboratuvarı',
              url: `${window.location.origin}${window.location.pathname}#ai-workshop`,
            })
          }
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <QrCode className="h-4 w-4" />
          <span>Atölyeyi QR Paylaş</span>
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setActiveTab('classifier')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
            activeTab === 'classifier'
              ? 'bg-blue-700 text-white'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Brain className="h-4 w-4" />
          <span>1. Veri ile Model Eğitimi</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('tree')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
            activeTab === 'tree'
              ? 'bg-blue-700 text-white'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <GitBranch className="h-4 w-4" />
          <span>2. Karar Ağacı Simülatörü</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('prompt')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
            activeTab === 'prompt'
              ? 'bg-blue-700 text-white'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <MessageSquare className="h-4 w-4" />
          <span>3. İstem (Prompt) & Etik</span>
        </button>
      </div>

      {/* Tab 1: Interactive Classifier */}
      {activeTab === 'classifier' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Training Dataset Side */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Adım A: Eğitim Verisi Ekle (Etiketleme)
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Yapay zeka örneklerden öğrenir. Aşağıdaki eğitim veri kümesine yeni mesaj örnekleri ekleyerek modelin tahminini nasıl etkilediğini görün.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="Örn: Yarın robotik kulübü saat 14:00'te..."
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <select
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value as 'Güvenli' | 'Riskli / Spam')}
                aria-label="Veri Etiketi"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="Güvenli">Güvenli</option>
                <option value="Riskli / Spam">Riskli / Spam</option>
              </select>
              <button
                type="button"
                onClick={addTrainingSample}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                <span>Veriye Ekle</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {samples.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
                  <span className="text-slate-700 dark:text-slate-300">{s.text}</span>
                  <span
                    className={`shrink-0 text-xs font-semibold ${
                      s.label === 'Güvenli'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Test Stage */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Adım B: Modeli Test Et (Canlı Tahmin)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Eğitim kümesinden hiç görmediği bir cümle yazın ve modelin kelime ağırlıklarına göre kararını izleyin.
            </p>

            <div>
              <label htmlFor="ai-test-input" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Test Edilecek Mesaj
              </label>
              <textarea
                id="ai-test-input"
                rows={3}
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Model Tahmini</span>
                <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                  Güven: %{prediction.confidence}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                {prediction.label === 'Güvenli' ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                )}
                <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {prediction.label}
                </span>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full transition-all duration-200 ${
                    prediction.label === 'Güvenli'
                      ? 'bg-emerald-600'
                      : prediction.label === 'Riskli / Spam'
                      ? 'bg-red-600'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${prediction.confidence}%` }}
                />
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Kararı Etkileyen Kelimeler:
                </p>
                {prediction.reasons.length > 0 ? (
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    {prediction.reasons.map((r, idx) => (
                      <span
                        key={`${r.word}-${idx}`}
                        className={
                          r.tendency === 'Güvenli'
                            ? 'font-mono text-emerald-700 dark:text-emerald-400'
                            : 'font-mono text-red-700 dark:text-red-400'
                        }
                      >
                        {r.word} ({r.tendency})
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-slate-500">
                    Eğitim verisiyle eşleşen ayırt edici kelime bulunamadı; bu kelimeyi yukarıdan eğiterek modele öğretebilirsiniz.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Decision Tree Simulator */}
      {activeTab === 'tree' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Karar Ağacı Koşullarını Değiştir
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Düğümlerdeki parametreleri değiştirerek karar ağacının hangi yaprağa ulaştığını gözlemleyin.
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  İnternet Bağlantısı Var mı?
                </span>
                <button
                  type="button"
                  onClick={() => setHasInternet((v) => !v)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    hasInternet
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {hasInternet ? 'Evet (Bağlı)' : 'Hayır (Yok)'}
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Cihaz Pil Yüzdesi</span>
                  <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                    %{batteryLevel}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={batteryLevel}
                  onChange={(e) => setBatteryLevel(Number(e.target.value))}
                  aria-label="Cihaz Pil Yüzdesi"
                  className="mt-2 w-full accent-blue-700"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Web Sitesi HTTPS / Güvenilir mi?
                </span>
                <button
                  type="button"
                  onClick={() => setIsTrustedSource((v) => !v)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isTrustedSource
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                  }`}
                >
                  {isTrustedSource ? 'Güvenilir' : 'Şüpheli'}
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              <img
                src={aiDiagramImg}
                alt="Karar Ağacı ve Makine Öğrenmesi Sınıflandırma Diyagramı"
                referrerPolicy="no-referrer"
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Canlı Karar Ağacı Akışı
              </h2>
              <div className="mt-6 space-y-4">
                {/* Node 1 */}
                <div
                  className={`rounded-xl border p-4 transition-colors ${
                    !hasInternet
                      ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30'
                      : 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Kök Düğüm 1 · İnternet Kontrolü</span>
                    <span>{hasInternet ? 'Doğru -> Devam' : 'Yanlış -> Dur'}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                    Eğer internet == Yok ise → Çevrimdışı Çalışma Moduna Geç
                  </p>
                </div>

                {/* Node 2 */}
                <div
                  className={`rounded-xl border p-4 transition-colors ${
                    !hasInternet
                      ? 'border-slate-200 opacity-45 dark:border-slate-800'
                      : batteryLevel < 15
                      ? 'border-red-500 bg-red-50/70 dark:bg-red-950/30'
                      : 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Düğüm 2 · Pil Düzeyi Kontrolü</span>
                    <span className="font-mono tabular-nums">Pil: %{batteryLevel}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                    Eğer pil &lt; %15 ise → Kaydet ve Şarj Uyarısı Ver
                  </p>
                </div>

                {/* Node 3 */}
                <div
                  className={`rounded-xl border p-4 transition-colors ${
                    !hasInternet || batteryLevel < 15
                      ? 'border-slate-200 opacity-45 dark:border-slate-800'
                      : !isTrustedSource
                      ? 'border-red-500 bg-red-50/70 dark:bg-red-950/30'
                      : 'border-emerald-600 bg-emerald-50/60 dark:bg-emerald-950/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Düğüm 3 · Kaynak Güvenliği</span>
                    <span>{isTrustedSource ? 'Doğrulandı' : 'Engellendi'}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                    Eğer kaynak == Güvenilir ise → Laboratuvarı Başlat
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Ağaç Sonucu (Yaprak Karar)</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {treeOutcome.status}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{treeOutcome.detail}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Prompt Engineering & Ethics */}
      {activeTab === 'prompt' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Etkili İstem (Prompt) Karşılaştırma Stüdyosu
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Rol + Bağlam + Görev + Kısıt formülüyle belirsiz istemleri nasıl nitelikli öğretim materyaline dönüştürebileceğimizi inceleyin.
                </p>
              </div>
              <div className="flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                {[
                  { id: 'algorithm', label: 'Algoritma' },
                  { id: 'robotics', label: 'Robotik' },
                  { id: 'ethics', label: 'Etik Münazara' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPromptGoal(item.id as 'algorithm' | 'robotics' | 'ethics')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      promptGoal === item.id
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-red-200 bg-red-50/40 p-4 dark:border-red-900/50 dark:bg-red-950/20">
                <p className="text-xs font-semibold text-red-700 dark:text-red-400">Zayıf / Belirsiz İstem</p>
                <p className="mt-2 font-mono text-sm text-slate-800 dark:text-slate-200">
                  “{promptExamples.weak}”
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Yapılandırılmış Güçlü İstem
                </p>
                <p className="mt-2 font-mono text-sm text-slate-800 dark:text-slate-200">
                  “{promptExamples.strong}”
                </p>
              </div>
            </div>
            <p className="mt-3 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
              <span>{promptExamples.why}</span>
            </p>
          </div>

          {/* Ethics Scenarios */}
          <div className="grid gap-4 md:grid-cols-3">
            {ETHICS_SCENARIOS.map((sc) => {
              const isOpen = !!revealedEthics[sc.id];
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {sc.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{sc.prompt}</p>
                    <p className="mt-3 text-xs font-semibold text-blue-700 dark:text-blue-400">
                      Sınıf Tartışma Sorusu: {sc.question}
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedEthics((prev) => ({ ...prev, [sc.id]: !prev[sc.id] }))
                      }
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {isOpen ? 'Rehber Değerlendirmeyi Gizle' : 'Etik Değerlendirme Rehberini Göster'}
                    </button>
                    {isOpen && (
                      <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                        {sc.guidance}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
