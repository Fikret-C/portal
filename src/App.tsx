import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Brain,
  ChevronRight,
  Code2,
  Cpu,
  Download,
  FileCheck2,
  Gamepad2,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  QrCode,
  Sun,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {
  ActiveView,
  AuthUser,
  CommunityMaterial,
  DailyQuote,
  ForumPost,
  GameScoreEntry,
  GradeLevel,
  QrPayload,
} from './types';
import { getTodayQuote } from './data/quotes';
import { INITIAL_FORUM_POSTS, INITIAL_MATERIALS } from './data/community';
import AuthScreen from './components/AuthScreen';
import DashboardView from './components/DashboardView';
import CurriculumView from './components/CurriculumView';
import TextbookView from './components/TextbookView';
import ActivitiesView from './components/ActivitiesView';
import AiWorkshopView from './components/AiWorkshopView';
import RoboticsLabView from './components/RoboticsLabView';
import TestsMaarifView from './components/TestsMaarifView';
import GamesHubView from './components/GamesHubView';
import CommunityForumView from './components/CommunityForumView';
import QrShareModal from './components/QrShareModal';

const STORAGE_KEYS = {
  USER: 'bp_user_v1',
  THEME: 'bp_theme_v1',
  MATERIALS: 'bp_materials_v1',
  POSTS: 'bp_posts_v1',
  SCORES: 'bp_scores_v1',
  QUOTE: 'bp_custom_quote_v1',
};

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or privacy restrictions
  }
}

function safeRemoveItem(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage restrictions
  }
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = safeGetItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(() => loadJson<AuthUser | null>(STORAGE_KEYS.USER, null));
  const [dark, setDark] = useState<boolean>(() => safeGetItem(STORAGE_KEYS.THEME) === 'dark');
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(() => user?.grade || 5);
  const [lessonTargetWeek, setLessonTargetWeek] = useState<number>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [quote, setQuote] = useState<DailyQuote>(() =>
    loadJson<DailyQuote>(STORAGE_KEYS.QUOTE, getTodayQuote())
  );
  const [materials, setMaterials] = useState<CommunityMaterial[]>(() =>
    loadJson<CommunityMaterial[]>(STORAGE_KEYS.MATERIALS, INITIAL_MATERIALS)
  );
  const [posts, setPosts] = useState<ForumPost[]>(() =>
    loadJson<ForumPost[]>(STORAGE_KEYS.POSTS, INITIAL_FORUM_POSTS)
  );
  const [scores, setScores] = useState<GameScoreEntry[]>(() =>
    loadJson<GameScoreEntry[]>(STORAGE_KEYS.SCORES, [])
  );
  const [qrPayload, setQrPayload] = useState<QrPayload | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
    safeSetItem(STORAGE_KEYS.THEME, dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.MATERIALS, JSON.stringify(materials));
  }, [materials]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.SCORES, JSON.stringify(scores));
  }, [scores]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.QUOTE, JSON.stringify(quote));
  }, [quote]);

  const handleLogin = (loggedUser: AuthUser) => {
    setUser(loggedUser);
    if (loggedUser.grade) setSelectedGrade(loggedUser.grade);
    safeSetItem(STORAGE_KEYS.USER, JSON.stringify(loggedUser));
    setActiveView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    safeRemoveItem(STORAGE_KEYS.USER);
    setMobileMenuOpen(false);
  };

  const navigate = (view: ActiveView, grade?: GradeLevel, week?: number) => {
    if (grade) setSelectedGrade(grade);
    if (week) setLessonTargetWeek(week);
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveScore = (game: string, score: number) => {
    if (!user) return;
    const entry: GameScoreEntry = {
      player: user.name,
      game,
      score,
      date: new Date().toLocaleDateString('tr-TR'),
    };
    setScores((prev) => [entry, ...prev].slice(0, 30));
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      quote,
      materials,
      posts,
      scores,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bilisimpusula-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (Array.isArray(data.materials)) setMaterials(data.materials);
        if (Array.isArray(data.posts)) setPosts(data.posts);
        if (Array.isArray(data.scores)) setScores(data.scores);
        if (data.quote?.text) setQuote(data.quote);
      } catch {
        // Invalid backup JSON ignored safely
      }
    };
    reader.readAsText(file);
  };

  if (!user) {
    return <AuthScreen initialQuote={quote} onLogin={handleLogin} />;
  }

  const sidebarItems: { id: ActiveView; label: string; icon: typeof Home }[] = [
    { id: 'dashboard', label: 'Ana Sayfa', icon: Home },
    { id: 'curriculum', label: '36 Hafta Planlar', icon: BookOpen },
    { id: 'textbook', label: 'Ders Kitabı & Anlatımlar', icon: BookMarked },
    { id: 'activities', label: 'Uygulama Örnekleri', icon: Code2 },
    { id: 'ai-workshop', label: 'Yapay Zeka Atölyesi', icon: Brain },
    { id: 'robotics', label: 'Robotik Kodlama', icon: Cpu },
    { id: 'tests', label: 'Testler & Maarif', icon: FileCheck2 },
    { id: 'games', label: 'Eğitsel Oyunlar', icon: Gamepad2 },
    { id: 'community', label: 'Materyal Havuzu', icon: Users },
    { id: 'forum', label: 'Öğretmen Forumu', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Brand Title */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menüyü aç"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-white"
            >
              BilişimPusula
            </button>
          </div>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {[
              { id: 'dashboard', label: 'Genel Bakış' },
              { id: 'curriculum', label: 'Sınıf Müfredatı', match: ['curriculum', 'textbook', 'activities'] },
              { id: 'ai-workshop', label: 'YZ & Robotik', match: ['ai-workshop', 'robotics'] },
              { id: 'tests', label: 'Sınav & Oyun', match: ['tests', 'games'] },
              { id: 'community', label: 'Topluluk', match: ['community', 'forum'] },
            ].map((item) => {
              const isActive = item.match
                ? item.match.includes(activeView)
                : activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id as ActiveView)}
                  className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-blue-700 font-semibold text-blue-700 dark:border-blue-400 dark:text-blue-400'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                setQrPayload({
                  title: 'BilişimPusula Platform Paylaşımı',
                  subtitle: `${selectedGrade}. Sınıf Bilişim Teknolojileri ve Yazılım`,
                  url: window.location.href,
                })
              }
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <QrCode className="h-4 w-4" />
              <span>QR Paylaş</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout Container */}
      <div className="mx-auto flex max-w-[1440px]">
        {/* Sidebar (Desktop Fixed + Mobile Drawer) */}
        <aside
          className={`no-print fixed inset-y-0 left-0 z-30 w-72 transform border-r border-slate-200 bg-white pt-20 pb-6 transition-transform duration-200 lg:static lg:block lg:w-68 lg:shrink-0 lg:translate-x-0 lg:pt-6 dark:border-slate-800 dark:bg-slate-900 ${
            mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col justify-between px-4">
            <div className="space-y-6 overflow-y-auto">
              {/* User Account Info */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {user.role === 'teacher' ? 'Öğretmen Hesabı' : 'Öğrenci Hesabı'}
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                  {user.name}
                </p>
              </div>

              {/* Dedicated Grade Menus */}
              <div>
                <p className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Sınıf Ders Menüleri (36 Hafta)
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {([5, 6, 7, 8] as GradeLevel[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => navigate('curriculum', g)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                        activeView === 'curriculum' && selectedGrade === g
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <span>{g}. Sınıf</span>
                      <ChevronRight className="h-3.5 w-3.5 opacity-70" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Platform Modules */}
              <div>
                <p className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Platform Modülleri
                </p>
                <nav className="mt-2 space-y-1">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeView === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigate(item.id)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Bottom Controls: Theme, JSON Backup, Logout */}
            <div className="mt-6 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setDark((d) => !d)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  <span>{dark ? 'Açık Tema' : 'Koyu Tema'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportBackup}
                  title="Verileri JSON Yedekle"
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  title="JSON Yedekten Yükle"
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Upload className="h-3.5 w-3.5" />
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportBackup}
                  className="hidden"
                />
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 dark:border-slate-800 dark:text-red-400 dark:hover:bg-red-950/30"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Güvenli Çıkış</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Backdrop for Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-20 bg-slate-950/40 lg:hidden"
            aria-hidden="true"
          />
        )}

        {/* Main Viewport */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {activeView === 'dashboard' && (
            <DashboardView
              user={user}
              selectedGrade={selectedGrade}
              quote={quote}
              onChangeQuote={setQuote}
              onNavigate={navigate}
              onShareQr={setQrPayload}
              materialsCount={materials.length}
              postsCount={posts.length}
            />
          )}

          {activeView === 'curriculum' && (
            <CurriculumView
              user={user}
              selectedGrade={selectedGrade}
              onSelectGrade={setSelectedGrade}
              onShareQr={setQrPayload}
              onOpenLesson={(g, w) => navigate('textbook', g, w)}
            />
          )}

          {activeView === 'textbook' && (
            <TextbookView
              selectedGrade={selectedGrade}
              onSelectGrade={setSelectedGrade}
              initialWeek={lessonTargetWeek}
              onShareQr={setQrPayload}
              onOpenPlan={(g) => navigate('curriculum', g)}
            />
          )}

          {activeView === 'activities' && (
            <ActivitiesView selectedGrade={selectedGrade} onShareQr={setQrPayload} />
          )}

          {activeView === 'ai-workshop' && <AiWorkshopView onShareQr={setQrPayload} />}

          {activeView === 'robotics' && <RoboticsLabView onShareQr={setQrPayload} />}

          {activeView === 'tests' && (
            <TestsMaarifView
              user={user}
              selectedGrade={selectedGrade}
              onSelectGrade={setSelectedGrade}
              onShareQr={setQrPayload}
            />
          )}

          {activeView === 'games' && (
            <GamesHubView
              user={user}
              scores={scores}
              onSaveScore={handleSaveScore}
              onShareQr={setQrPayload}
            />
          )}

          {(activeView === 'community' || activeView === 'forum') && (
            <CommunityForumView
              mode={activeView}
              user={user}
              materials={materials}
              posts={posts}
              onAddMaterial={(mat) =>
                setMaterials((prev) => [
                  {
                    ...mat,
                    id: `mat-${Date.now()}`,
                    likes: 1,
                    downloads: 0,
                    createdAt: new Date().toLocaleDateString('tr-TR'),
                    shareCode: `BP-MAT-${Math.floor(100 + Math.random() * 899)}`,
                  },
                  ...prev,
                ])
              }
              onLikeMaterial={(id) =>
                setMaterials((prev) =>
                  prev.map((m) => (m.id === id ? { ...m, likes: m.likes + 1 } : m))
                )
              }
              onDownloadMaterial={(id) =>
                setMaterials((prev) =>
                  prev.map((m) => (m.id === id ? { ...m, downloads: m.downloads + 1 } : m))
                )
              }
              onAddPost={(p) =>
                setPosts((prev) => [
                  {
                    ...p,
                    id: `post-${Date.now()}`,
                    createdAt: 'Az önce',
                    solved: false,
                    likes: 0,
                    replies: [],
                  },
                  ...prev,
                ])
              }
              onReplyPost={(postId, content) =>
                setPosts((prev) =>
                  prev.map((p) =>
                    p.id === postId
                      ? {
                          ...p,
                          replies: [
                            ...p.replies,
                            {
                              id: `rep-${Date.now()}`,
                              author: user.name,
                              role: user.role,
                              content,
                              createdAt: 'Az önce',
                            },
                          ],
                        }
                      : p
                  )
                )
              }
              onToggleSolved={(postId) =>
                setPosts((prev) =>
                  prev.map((p) => (p.id === postId ? { ...p, solved: !p.solved } : p))
                )
              }
              onShareQr={setQrPayload}
            />
          )}

          {/* Clean Editorial Footer */}
          <footer className="no-print mt-12 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>BilişimPusula · Ortaokul Bilişim Teknolojileri ve Yazılım Öğretmen Platformu</span>
              <span>GitHub Pages & Bağımsız Alan Adı Uyumlu Statik Mimari</span>
            </div>
          </footer>
        </main>
      </div>

      {/* Global QR Modal */}
      <QrShareModal payload={qrPayload} onClose={() => setQrPayload(null)} />
    </div>
  );
}
