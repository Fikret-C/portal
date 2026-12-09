import { FormEvent, useState } from 'react';
import { BookOpen, GraduationCap, Lock, MonitorSmartphone, Quote, RefreshCw, ShieldCheck, User } from 'lucide-react';
import { AuthUser, DailyQuote, GradeLevel } from '../types';
import { DAILY_QUOTES } from '../data/quotes';
import heroImg from '../assets/images/hero_bty_studio_1796822332766.jpg';

interface AuthScreenProps {
  initialQuote: DailyQuote;
  onLogin: (user: AuthUser) => void;
}

export default function AuthScreen({ initialQuote, onLogin }: AuthScreenProps) {
  const [tab, setTab] = useState<'teacher' | 'student'>('teacher');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentGrade, setStudentGrade] = useState<GradeLevel>(5);
  const [error, setError] = useState('');
  const [quote, setQuote] = useState<DailyQuote>(initialQuote);
  const [imgFailed, setImgFailed] = useState(false);

  const cycleQuote = () => {
    const idx = DAILY_QUOTES.findIndex((q) => q.id === quote.id);
    setQuote(DAILY_QUOTES[(idx + 1) % DAILY_QUOTES.length]);
  };

  const handleTeacherSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (username.trim().toLowerCase() === 'ogretmen' && password.trim() === '1234') {
      onLogin({
        role: 'teacher',
        name: 'Bilişim Öğretmeni',
        schoolName: 'Ortaokul Bilişim Teknolojileri Laboratuvarı',
      });
    } else {
      setError('Kullanıcı adı veya parola hatalı. (Kullanıcı adı: ogretmen · Şifre: 1234)');
    }
  };

  const handleStudentSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmed = studentName.trim();
    if (trimmed.length < 2) {
      setError('Lütfen en az 2 karakterden oluşan adınızı ve soyadınızı yazınız.');
      return;
    }
    onLogin({
      role: 'student',
      name: trimmed,
      grade: studentGrade,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-[1440px] lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                BilişimPusula
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Ortaokul 5–8. Sınıf · Maarif Modeli
              </span>
            </div>

            <div className="mt-10 max-w-2xl">
              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-5xl dark:text-white">
                Bilişim Teknolojileri ve Yazılım Öğretmen Platformu
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                5, 6, 7 ve 8. sınıflar için güncel Türkiye Yüzyılı Maarif Modeli doğrultusunda 36 haftalık yıllık ve ders planları, yapay zeka & robotik kodlama laboratuvarları, beceri temelli testler, eğitsel oyunlar ve öğretmen topluluğu tek merkezde.
              </p>
            </div>

            {/* Hero Visual Container */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
              {!imgFailed ? (
                <div className="relative aspect-16/9 w-full">
                  <img
                    src={heroImg}
                    alt="Ortaokul Bilişim Teknolojileri ve Robotik Kodlama Laboratuvarı"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3 text-white">
                    <div className="text-sm font-medium">
                      36 Haftalık Planlar · Yapay Zeka Atölyesi · Robotik Simülatör · QR Paylaşım
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex aspect-16/9 w-full flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 p-8 text-center dark:from-slate-900 dark:to-slate-950">
                  <MonitorSmartphone className="h-12 w-12 text-blue-700 dark:text-blue-400" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Bilgisayar ve Mobil Uyumlu Etkileşimli Bilişim Stüdyosu
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Daily Quote Block */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400" />
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Günün Anlamlı Sözü · {quote.theme}
                  </p>
                  <p className="mt-1.5 font-display text-base font-medium text-slate-900 dark:text-slate-100">
                    “{quote.text}”
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    — {quote.author}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={cycleQuote}
                title="Yeni söz göster"
                aria-label="Yeni söz göster"
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sign-In Column */}
        <div className="flex flex-col justify-center border-t border-slate-200 bg-white p-6 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-14 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto w-full max-w-md">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Platforma Giriş Yapın
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Öğretmen yönetim paneli veya öğrenci çalışma alanı ile devam edin.
            </p>

            {/* Role Selector Tabs */}
            <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  setTab('teacher');
                  setError('');
                }}
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  tab === 'teacher'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Öğretmen Girişi</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('student');
                  setError('');
                }}
                className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  tab === 'student'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                <span>Öğrenci Girişi</span>
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                {error}
              </div>
            )}

            {tab === 'teacher' ? (
              <form onSubmit={handleTeacherSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="teacher-username"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Kullanıcı Adı
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="teacher-username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="ogretmen"
                      autoComplete="username"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="teacher-password"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Ana Şifre
                  </label>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="teacher-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••"
                      autoComplete="current-password"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                  Varsayılan öğretmen giriş bilgileri: Kullanıcı adı{' '}
                  <strong className="font-mono text-slate-900 dark:text-slate-200">ogretmen</strong>, şifre{' '}
                  <strong className="font-mono text-slate-900 dark:text-slate-200">1234</strong>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Öğretmen Panelini Aç
                </button>
              </form>
            ) : (
              <form onSubmit={handleStudentSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Adın ve Soyadın
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="student-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Örn: Zeynep Demir"
                      className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Sınıf Düzeyin
                  </span>
                  <div className="mt-1.5 grid grid-cols-4 gap-2">
                    {([5, 6, 7, 8] as GradeLevel[]).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setStudentGrade(g)}
                        className={`rounded-lg border py-2.5 text-sm font-semibold transition-colors ${
                          studentGrade === g
                            ? 'border-blue-700 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {g}. Sınıf
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                  Öğrenci girişiyle etkinliklere, yapay zeka & robotik laboratuvarına, testlere ve eğitsel oyunlara şifresiz katılabilirsin.
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Öğrenci Olarak Başla
                </button>
              </form>
            )}

            <div className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0 text-slate-400" />
                <span>Telefon, tablet ve akıllı tahta ekranlarına tam uyumludur.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
