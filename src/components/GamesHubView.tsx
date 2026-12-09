import { useEffect, useMemo, useState } from 'react';
import { Award, Binary, Bot, Gamepad2, Play, QrCode, RotateCcw, ShieldAlert, Shuffle } from 'lucide-react';
import { AuthUser, GameScoreEntry, QrPayload } from '../types';

interface GamesHubViewProps {
  user: AuthUser;
  scores: GameScoreEntry[];
  onSaveScore: (game: string, score: number) => void;
  onShareQr: (payload: QrPayload) => void;
}

type GameId = 'robot' | 'binary' | 'phishing' | 'memory';

// Game 1 Levels: 5x5 Grid (0=empty, 1=wall, 2=goal)
const ROBOT_LEVELS = [
  {
    name: 'Seviye 1: İlk Adım',
    start: { x: 0, y: 4, dir: 0 }, // dir: 0=Right, 1=Down, 2=Left, 3=Up
    grid: [
      [0, 0, 0, 0, 2],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 1, 0, 1, 0],
      [0, 0, 0, 0, 0],
    ],
  },
  {
    name: 'Seviye 2: Engelleri Aş',
    start: { x: 0, y: 2, dir: 0 },
    grid: [
      [0, 0, 1, 0, 2],
      [0, 1, 1, 0, 1],
      [0, 0, 0, 0, 0],
      [1, 1, 0, 1, 0],
      [0, 0, 0, 0, 0],
    ],
  },
  {
    name: 'Seviye 3: Labirent Rotası',
    start: { x: 0, y: 4, dir: 3 },
    grid: [
      [0, 0, 0, 1, 2],
      [0, 1, 0, 1, 0],
      [0, 1, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
    ],
  },
];

const PHISHING_CASES = [
  {
    id: 'p1',
    sender: 'destek@guvenli-banka-giris-tr.xyz',
    subject: 'ACİL: Hesabınız 2 saat içinde kapatılacak!',
    body: 'Sayın müşterimiz, hesabınızı doğrulamak için hemen kart bilgilerinizi ve şifrenizi bu bağlantıya girin.',
    isPhishing: true,
    reason: 'Sahte alan adı (.xyz), aciliyet baskısı ve kart/şifre talebi tipik oltalama (phishing) işaretidir.',
  },
  {
    id: 'p2',
    sender: 'kutuphane@okul.k12.tr',
    subject: 'Ödünç Kitap İade Hatırlatması',
    body: 'Merhaba, ödünç aldığınız "Algoritma Dünyası" kitabının iade süresi Cuma günü dolmaktadır. Kütüphane görevlisine teslim edebilirsiniz.',
    isPhishing: false,
    reason: 'Resmi .k12.tr adresi, parola veya bağlantı talebi yok, normal bilgilendirme.',
  },
  {
    id: 'p3',
    sender: 'hediye-merkezi@bedava-elmas-oyun.com',
    subject: 'Tebrikler! 10.000 Elmas Kazandınız',
    body: 'Ödülünüzü yüklemek için oyun kullanıcı adınızı ve e-posta şifrenizi aşağıdaki forma yazınız.',
    isPhishing: true,
    reason: 'Gerçek oyun firmaları asla e-posta şifrenizi istemez.',
  },
  {
    id: 'p4',
    sender: 'bilisim@meb.gov.tr',
    subject: 'TÜBİTAK Bilim Fuarı Başvuru Takvimi',
    body: 'Proje özeti teslim tarihleri okul panosunda ve resmi okul web sitesinde yayınlanmıştır.',
    isPhishing: false,
    reason: 'Resmi .gov.tr alan adı ve kişisel veri istemeyen duyuru içeriği.',
  },
  {
    id: 'p5',
    sender: 'kargo-takip@ptt-teslimat-ucreti.info',
    subject: 'Adres eksikliği nedeniyle 18 TL ödeme gerekli',
    body: 'Kargonuzun teslim edilmesi için ekteki linkten kredi kartı ile 18 TL doğrulama ödemesi yapın.',
    isPhishing: true,
    reason: 'Sahte kargo domaini (.info) ve küçük tutarlı sahte ödeme tuzağı.',
  },
];

const MEMORY_PAIRS = [
  { key: 'CPU', desc: 'Bilgisayarın işlemci beyni' },
  { key: 'RAM', desc: 'Geçici hızlı çalışma belleği' },
  { key: 'HTML', desc: 'Web sayfası iskelet dili' },
  { key: 'Python', desc: 'Metin tabanlı programlama dili' },
  { key: 'Binary', desc: '0 ve 1 ikili sayı sistemi' },
  { key: 'Algoritma', desc: 'Adım adım çözüm yolu' },
];

export default function GamesHubView({
  user,
  scores,
  onSaveScore,
  onShareQr,
}: GamesHubViewProps) {
  const [activeGame, setActiveGame] = useState<GameId>('robot');

  // --- GAME 1: ALGORITHM ROBOT ---
  const [levelIdx, setLevelIdx] = useState(0);
  const currentLevel = ROBOT_LEVELS[levelIdx];
  const [commands, setCommands] = useState<('FWD' | 'LEFT' | 'RIGHT')[]>([]);
  const [robotPos, setRobotPos] = useState(currentLevel.start);
  const [robotStatus, setRobotStatus] = useState<string>('Komutları sıraya ekle ve Çalıştır’a bas.');
  const [isRunningRobot, setIsRunningRobot] = useState(false);

  const resetRobot = (newLvl = levelIdx) => {
    setIsRunningRobot(false);
    setRobotPos(ROBOT_LEVELS[newLvl].start);
    setCommands([]);
    setRobotStatus('Komutları sıraya ekle ve Çalıştır’a bas.');
  };

  const runRobot = async () => {
    if (commands.length === 0 || isRunningRobot) return;
    setIsRunningRobot(true);
    let pos = { ...currentLevel.start };
    setRobotPos(pos);
    setRobotStatus('Robot hareket ediyor...');

    const dx = [1, 0, -1, 0];
    const dy = [0, 1, 0, -1];

    for (let i = 0; i < commands.length; i++) {
      await new Promise((r) => setTimeout(r, 260));
      const cmd = commands[i];
      if (cmd === 'LEFT') {
        pos = { ...pos, dir: (pos.dir + 3) % 4 };
      } else if (cmd === 'RIGHT') {
        pos = { ...pos, dir: (pos.dir + 1) % 4 };
      } else {
        const nx = pos.x + dx[pos.dir];
        const ny = pos.y + dy[pos.dir];
        if (nx < 0 || nx >= 5 || ny < 0 || ny >= 5 || currentLevel.grid[ny][nx] === 1) {
          setRobotStatus('Engele veya duvara çarpıldı! Komutları düzenleyip tekrar dene.');
          setIsRunningRobot(false);
          return;
        }
        pos = { ...pos, x: nx, y: ny };
      }
      setRobotPos({ ...pos });

      if (currentLevel.grid[pos.y][pos.x] === 2) {
        const earned = Math.max(50, 150 - commands.length * 5);
        setRobotStatus(`Tebrikler! Hedefe ${commands.length} komutta ulaştın (+${earned} puan).`);
        onSaveScore('Algoritma Robotu', earned);
        setIsRunningRobot(false);
        return;
      }
    }

    setRobotStatus('Komutlar bitti ama hedefe ulaşılamadı.');
    setIsRunningRobot(false);
  };

  // --- GAME 2: BINARY HUNTER ---
  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);
  const [binaryTarget, setBinaryTarget] = useState(() => Math.floor(Math.random() * 120) + 15);
  const [binaryScore, setBinaryScore] = useState(0);
  const [binaryStreak, setBinaryStreak] = useState(0);

  const currentBinarySum = useMemo(
    () => bits.reduce((acc, b, idx) => acc + b * Math.pow(2, 7 - idx), 0),
    [bits]
  );

  useEffect(() => {
    if (currentBinarySum === binaryTarget) {
      const gained = 25 + binaryStreak * 5;
      setBinaryScore((s) => s + gained);
      setBinaryStreak((st) => st + 1);
      onSaveScore('Binary Avcısı', binaryScore + gained);
      const t = setTimeout(() => {
        setBits([0, 0, 0, 0, 0, 0, 0, 0]);
        setBinaryTarget(Math.floor(Math.random() * 200) + 10);
      }, 600);
      return () => clearTimeout(t);
    }
  }, [currentBinarySum, binaryTarget, binaryScore, binaryStreak, onSaveScore]);

  // --- GAME 3: PHISHING DETECTIVE ---
  const [caseIdx, setCaseIdx] = useState(0);
  const [phishingScore, setPhishingScore] = useState(0);
  const [phishingFeedback, setPhishingFeedback] = useState<string | null>(null);

  const currentPhish = PHISHING_CASES[caseIdx];
  const answerPhishing = (guessIsPhishing: boolean) => {
    if (phishingFeedback) return;
    const correct = guessIsPhishing === currentPhish.isPhishing;
    if (correct) {
      const next = phishingScore + 20;
      setPhishingScore(next);
      onSaveScore('Siber Dedektif', next);
      setPhishingFeedback(`Doğru! +20 puan. ${currentPhish.reason}`);
    } else {
      setPhishingFeedback(`Dikkat! ${currentPhish.reason}`);
    }
  };

  // --- GAME 4: MEMORY MATCH ---
  interface CardItem {
    id: string;
    pairKey: string;
    text: string;
    flipped: boolean;
    matched: boolean;
  }

  const createShuffledDeck = (): CardItem[] => {
    const raw: CardItem[] = [];
    MEMORY_PAIRS.forEach((p) => {
      raw.push({ id: `${p.key}-k`, pairKey: p.key, text: p.key, flipped: false, matched: false });
      raw.push({ id: `${p.key}-d`, pairKey: p.key, text: p.desc, flipped: false, matched: false });
    });
    return raw.sort(() => Math.random() - 0.5);
  };

  const [deck, setDeck] = useState<CardItem[]>(createShuffledDeck);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const handleCardClick = (id: string) => {
    const clicked = deck.find((c) => c.id === id);
    if (!clicked || clicked.matched || clicked.flipped || selectedIds.length >= 2) return;

    const nextDeck = deck.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    const nextSelected = [...selectedIds, id];
    setDeck(nextDeck);
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setMoves((m) => m + 1);
      const [firstId, secondId] = nextSelected;
      const c1 = nextDeck.find((c) => c.id === firstId)!;
      const c2 = nextDeck.find((c) => c.id === secondId)!;
      if (c1.pairKey === c2.pairKey) {
        const matchedDeck = nextDeck.map((c) =>
          c.id === firstId || c.id === secondId ? { ...c, matched: true } : c
        );
        setDeck(matchedDeck);
        setSelectedIds([]);
        if (matchedDeck.every((c) => c.matched)) {
          onSaveScore('Kavram Eşleştirme', Math.max(40, 140 - moves * 6));
        }
      } else {
        setTimeout(() => {
          setDeck((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, flipped: false } : c
            )
          );
          setSelectedIds([]);
        }, 700);
      }
    }
  };

  const topScores = useMemo(() => [...scores].sort((a, b) => b.score - a.score).slice(0, 5), [scores]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Eğlendirici Bilişim Oyunları Merkezi
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Algoritma, ikili sayı sistemi, siber güvenlik ve bilişim kavramlarını oynayarak pekiştirin. Oyuncu: <strong className="text-slate-900 dark:text-white">{user.name}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onShareQr({
              title: 'BilişimPusula Eğitsel Oyunlar',
              subtitle: 'Algoritma Robotu, Binary Avcısı, Siber Dedektif',
              url: `${window.location.origin}${window.location.pathname}#games`,
            })
          }
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <QrCode className="h-4 w-4" />
          <span>Oyunları QR Paylaş</span>
        </button>
      </div>

      {/* Game Picker */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { id: 'robot', title: 'Algoritma Robotu', desc: 'Komut dizisiyle hedefe ulaş', icon: Bot },
          { id: 'binary', title: 'Binary Avcısı', desc: '8-bit anahtarlarla sayıyı bul', icon: Binary },
          { id: 'phishing', title: 'Siber Dedektif', desc: 'Sahte mesajları yakala', icon: ShieldAlert },
          { id: 'memory', title: 'Kavram Eşleştirme', desc: 'Terim ve tanımları eşleştir', icon: Shuffle },
        ].map((g) => {
          const Icon = g.icon;
          const active = activeGame === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGame(g.id as GameId)}
              className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                active
                  ? 'border-blue-700 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/40'
                  : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
              }`}
            >
              <Icon
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  active ? 'text-blue-700 dark:text-blue-400' : 'text-slate-500'
                }`}
              />
              <div>
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {g.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{g.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Game Area */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          {activeGame === 'robot' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {currentLevel.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{robotStatus}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {ROBOT_LEVELS.map((lvl, i) => (
                    <button
                      key={lvl.name}
                      type="button"
                      onClick={() => {
                        setLevelIdx(i);
                        resetRobot(i);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        levelIdx === i
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      S{i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* 5x5 Grid */}
                <div className="mx-auto grid w-full max-w-[280px] grid-cols-5 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-2.5 dark:border-slate-800 dark:bg-slate-950">
                  {currentLevel.grid.map((row, y) =>
                    row.map((cell, x) => {
                      const isRobot = robotPos.x === x && robotPos.y === y;
                      const arrows = ['→', '↓', '←', '↑'];
                      return (
                        <div
                          key={`${x}-${y}`}
                          className={`flex aspect-square items-center justify-center rounded-lg text-sm font-bold ${
                            cell === 1
                              ? 'bg-slate-700 text-slate-400 dark:bg-slate-800'
                              : cell === 2
                              ? 'bg-emerald-500 text-white'
                              : 'bg-white text-slate-400 dark:bg-slate-900'
                          }`}
                        >
                          {isRobot ? (
                            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-700 text-base text-white">
                              {arrows[robotPos.dir]}
                            </span>
                          ) : cell === 2 ? (
                            'HEDEF'
                          ) : null}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Controls */}
                <div className="flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Komut Blokları
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        disabled={isRunningRobot}
                        onClick={() => setCommands((c) => [...c, 'LEFT'])}
                        className="rounded-lg border border-slate-200 bg-slate-50 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        ↺ Sola Dön
                      </button>
                      <button
                        type="button"
                        disabled={isRunningRobot}
                        onClick={() => setCommands((c) => [...c, 'FWD'])}
                        className="rounded-lg border border-blue-200 bg-blue-50 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        ↑ İleri Git
                      </button>
                      <button
                        type="button"
                        disabled={isRunningRobot}
                        onClick={() => setCommands((c) => [...c, 'RIGHT'])}
                        className="rounded-lg border border-slate-200 bg-slate-50 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        ↻ Sağa Dön
                      </button>
                    </div>

                    <div className="mt-3 min-h-[84px] rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                      <p className="text-xs text-slate-500">Algoritma Kuyruğu ({commands.length} adım):</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-xs">
                        {commands.length === 0 ? (
                          <span className="text-slate-400">Henüz komut eklenmedi.</span>
                        ) : (
                          commands.map((c, idx) => (
                            <span
                              key={idx}
                              className="rounded bg-white px-2 py-0.5 text-slate-800 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700"
                            >
                              {c === 'FWD' ? 'İLERİ' : c === 'LEFT' ? 'SOL' : 'SAĞ'}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={runRobot}
                      disabled={isRunningRobot || commands.length === 0}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                    >
                      <Play className="h-4 w-4" />
                      <span>Algoritmayı Çalıştır</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => resetRobot(levelIdx)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeGame === 'binary' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    8-Bit Binary Sayı Avcısı
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Bit anahtarlarını (0 / 1) değiştirerek hedef onluk sayıyı oluşturun.
                  </p>
                </div>
                <div className="text-right font-mono text-sm tabular-nums">
                  <span className="text-slate-500">Puan: </span>
                  <strong className="text-blue-700 dark:text-blue-400">{binaryScore}</strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-800 dark:bg-slate-950">
                <div>
                  <p className="text-xs text-slate-500">Hedef Onluk Sayı</p>
                  <p className="mt-1 font-mono text-4xl font-bold tabular-nums text-blue-700 dark:text-blue-400">
                    {binaryTarget}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Senin Toplamın</p>
                  <p
                    className={`mt-1 font-mono text-4xl font-bold tabular-nums ${
                      currentBinarySum === binaryTarget
                        ? 'text-emerald-600'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {currentBinarySum}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {bits.map((bit, idx) => {
                  const weight = Math.pow(2, 7 - idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setBits((prev) => prev.map((b, i) => (i === idx ? (b === 0 ? 1 : 0) : b)))
                      }
                      className={`flex flex-col items-center rounded-xl border py-3 transition-colors ${
                        bit === 1
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                      }`}
                    >
                      <span className="font-mono text-xl font-bold tabular-nums">{bit}</span>
                      <span
                        className={`mt-1 font-mono text-[11px] tabular-nums ${
                          bit === 1 ? 'text-blue-100' : 'text-slate-400'
                        }`}
                      >
                        {weight}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeGame === 'phishing' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Siber Dedektif: Oltalama (Phishing) Avı
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Vaka {caseIdx + 1} / {PHISHING_CASES.length} · Puan: {phishingScore}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="border-b border-slate-200 pb-3 text-xs dark:border-slate-800">
                  <p className="text-slate-500">
                    Gönderen:{' '}
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-200">
                      {currentPhish.sender}
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    Konu: {currentPhish.subject}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {currentPhish.body}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => answerPhishing(false)}
                  className="rounded-lg border border-emerald-300 bg-emerald-50 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                  Güvenli İleti
                </button>
                <button
                  type="button"
                  onClick={() => answerPhishing(true)}
                  className="rounded-lg border border-red-300 bg-red-50 py-3 text-sm font-semibold text-red-800 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                >
                  Oltalama (Phishing) Tuzağı
                </button>
              </div>

              {phishingFeedback && (
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-sm text-slate-800 dark:text-slate-200">{phishingFeedback}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setPhishingFeedback(null);
                      setCaseIdx((i) => (i + 1) % PHISHING_CASES.length);
                    }}
                    className="shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    Sonraki Vaka
                  </button>
                </div>
              )}
            </div>
          )}

          {activeGame === 'memory' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Bilişim Kavram Eşleştirme
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Hamle Sayısı: <span className="font-mono font-semibold tabular-nums">{moves}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDeck(createShuffledDeck());
                    setSelectedIds([]);
                    setMoves(0);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Karıştır</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {deck.map((card) => {
                  const open = card.flipped || card.matched;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleCardClick(card.id)}
                      className={`flex min-h-[84px] items-center justify-center rounded-xl border p-2.5 text-center text-xs font-medium transition-colors ${
                        card.matched
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : open
                          ? 'border-blue-500 bg-blue-50 text-slate-900 dark:border-blue-600 dark:bg-blue-950/50 dark:text-white'
                          : 'border-slate-200 bg-slate-100 text-slate-500 hover:bg-slate-200 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {open ? card.text : <Gamepad2 className="h-5 w-5 opacity-50" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Scoreboard */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-600" />
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Sınıf Oyun Skor Tablosu
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Bu cihazdaki en yüksek oyun puanları otomatik kaydedilir.
          </p>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {topScores.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                Henüz kayıtlı skor yok. İlk oyunu tamamlayarak listeye adını yazdır!
              </p>
            ) : (
              topScores.map((s, idx) => (
                <div key={`${s.player}-${s.game}-${idx}`} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {idx + 1}. {s.player}
                    </p>
                    <p className="text-xs text-slate-500">{s.game} · {s.date}</p>
                  </div>
                  <span className="font-mono font-bold tabular-nums text-blue-700 dark:text-blue-400">
                    {s.score} p
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
