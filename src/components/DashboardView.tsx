import { useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Brain,
  Code2,
  Cpu,
  FileCheck2,
  Gamepad2,
  MessageSquare,
  QrCode,
  Quote,
  RefreshCw,
  Users,
} from 'lucide-react';
import { ActiveView, AuthUser, DailyQuote, GradeLevel, QrPayload } from '../types';
import { DAILY_QUOTES } from '../data/quotes';

interface DashboardViewProps {
  user: AuthUser;
  selectedGrade: GradeLevel;
  quote: DailyQuote;
  onChangeQuote: (q: DailyQuote) => void;
  onNavigate: (view: ActiveView, grade?: GradeLevel) => void;
  onShareQr: (payload: QrPayload) => void;
  materialsCount: number;
  postsCount: number;
}

export default function DashboardView({
  user,
  selectedGrade,
  quote,
  onChangeQuote,
  onNavigate,
  onShareQr,
  materialsCount,
  postsCount,
}: DashboardViewProps) {
  const [customQuoteMode, setCustomQuoteMode] = useState(false);
  const [customText, setCustomText] = useState('');
  const [customAuthor, setCustomAuthor] = useState('');

  const nextQuote = () => {
    const idx = DAILY_QUOTES.findIndex((q) => q.id === quote.id);
    onChangeQuote(DAILY_QUOTES[(idx + 1) % DAILY_QUOTES.length]);
  };

  const saveCustomQuote = () => {
    if (customText.trim().length < 5) return;
    onChangeQuote({
      id: `custom-${Date.now()}`,
      text: customText.trim(),
      author: customAuthor.trim() || user.name,
      theme: 'Öğretmen Notu',
    });
    setCustomText('');
    setCustomAuthor('');
    setCustomQuoteMode(false);
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Daily Quote Banner */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              {user.role === 'teacher' ? 'Öğretmen Yönetim Merkezi' : `${user.grade || selectedGrade}. Sınıf Öğrenci Alanı`}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold text-slate-900 text-balance sm:text-3xl dark:text-white">
              Hoş geldiniz, {user.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Ortaokul Bilişim Teknolojileri ve Yazılım dersi güncel öğretim programına göre hazırlanmış 36 haftalık planlar, etkileşimli yapay zeka & robotik modülleri, Maarif Modeli soruları ve eğitsel oyunlar kullanıma hazır.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('textbook', selectedGrade)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              <BookMarked className="h-4 w-4" />
              <span>Ders Kitabı & Video Anlatımlar</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('curriculum', selectedGrade)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <BookOpen className="h-4 w-4" />
              <span>{selectedGrade}. Sınıf 36 Hafta Planı</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onShareQr({
                  title: 'BilişimPusula Sınıf Erişimi',
                  subtitle: 'Öğrencilerin kendi isimleriyle bağlanacağı platform bağlantısı',
                  url: window.location.href,
                })
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <QrCode className="h-4 w-4" />
              <span>Sınıfla QR Paylaş</span>
            </button>
          </div>
        </div>

        {/* Daily Inspiring Quote Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Quote className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <span>Günün Anlamlı Sözü · {quote.theme}</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={nextQuote}
                title="Sözü değiştir"
                aria-label="Sözü değiştir"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              {user.role === 'teacher' && (
                <button
                  type="button"
                  onClick={() => setCustomQuoteMode((v) => !v)}
                  className="rounded-lg px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
                >
                  {customQuoteMode ? 'İptal' : 'Düzenle'}
                </button>
              )}
            </div>
          </div>

          {!customQuoteMode ? (
            <div className="my-4">
              <blockquote className="font-display text-lg leading-snug font-semibold text-slate-900 dark:text-white">
                “{quote.text}”
              </blockquote>
              <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                — {quote.author}
              </p>
            </div>
          ) : (
            <div className="my-3 space-y-2">
              <textarea
                rows={2}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Tahtada görünecek günün sözünü yazın..."
                className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customAuthor}
                  onChange={(e) => setCustomAuthor(e.target.value)}
                  placeholder="Yazar / Kaynak"
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={saveCustomQuote}
                  className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Kaydet
                </button>
              </div>
            </div>
          )}

          <div className="border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Her ders başlangıcında öğrencilerle paylaşılabilir ilham köşesi.
          </div>
        </div>
      </section>

      {/* Class Menus (5, 6, 7, 8) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Sınıf Düzeyine Göre Ders Menüleri (36 Hafta)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Her sınıf için ayrı müfredat, yıllık plan çıktısı ve haftalık etkinlik rehberi
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              grade: 5 as GradeLevel,
              focus: 'Donanım, Dijital Vatandaşlık, Akış Şeması & Scratch',
              hours: '72 Saat · 36 Hafta',
            },
            {
              grade: 6 as GradeLevel,
              focus: 'Binary, Hesap Tablosu, Python’a Geçiş, YZ & Robotik',
              hours: '72 Saat · 36 Hafta',
            },
            {
              grade: 7 as GradeLevel,
              focus: 'Python Veri Yapıları, Kriptoloji, Arduino Sensörler & Web',
              hours: '72 Saat · 36 Hafta',
            },
            {
              grade: 8 as GradeLevel,
              focus: 'OOP & JSON, Sinir Ağları, Siber Savunma & Bitirme Projesi',
              hours: '72 Saat · 36 Hafta',
            },
          ].map((item) => (
            <button
              key={item.grade}
              type="button"
              onClick={() => onNavigate('curriculum', item.grade)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-blue-600 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:hover:border-blue-500"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.grade}. Sınıf Bilişim
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.focus}
                </p>
              </div>
              <p className="mt-3 font-mono text-[11px] font-medium text-blue-700 dark:text-blue-400">
                {item.hours}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            view: 'textbook' as ActiveView,
            title: 'Ders Kitabı & Video Anlatımlar',
            desc: 'MEB kitap üniteleri ve 144 hafta için sesli-görüntülü, resimli konu anlatımları.',
            icon: BookMarked,
            meta: '5–8. Sınıf Kitap',
          },
          {
            view: 'activities' as ActiveView,
            title: 'Uygulama Örnekleri',
            desc: 'Algoritma, Scratch, Python, Web ve Dijital Güvenlik sınıf içi yönergeleri.',
            icon: Code2,
            meta: 'Kod & Etkinlik',
          },
          {
            view: 'ai-workshop' as ActiveView,
            title: 'Yapay Zeka Atölyesi',
            desc: 'Etkileşimli metin sınıflandırıcı eğitimi, karar ağacı ve istem mühendisliği.',
            icon: Brain,
            meta: 'Canlı Simülasyon',
          },
          {
            view: 'robotics' as ActiveView,
            title: 'Robotik Kodlama Labı',
            desc: 'Trafik lambası, HC-SR04 park sensörü ve sera servo motor devre simülatörü.',
            icon: Cpu,
            meta: 'Arduino & MicroPython',
          },
          {
            view: 'tests' as ActiveView,
            title: 'Maarif Modeli Testler',
            desc: 'Beceri temelli çoktan seçmeli sorular, açık uçlu rubrikler ve yazdırılabilir sınav.',
            icon: FileCheck2,
            meta: '5–8. Sınıf Soru Bankası',
          },
          {
            view: 'games' as ActiveView,
            title: 'Eğitsel Oyunlar Merkezi',
            desc: 'Algoritma Robotu, Binary Avcısı, Siber Dedektif ve Kavram Eşleştirme.',
            icon: Gamepad2,
            meta: '4 Oynanabilir Oyun',
          },
          {
            view: 'community' as ActiveView,
            title: 'Öğretmen Materyal Havuzu',
            desc: 'Paylaşılan ders planları, çalışma yaprakları ve QR kodlu dosya indirme.',
            icon: Users,
            meta: `${materialsCount} Paylaşılan Materyal`,
          },
          {
            view: 'forum' as ActiveView,
            title: 'Etkileşimli Öğretmen Forumu',
            desc: 'Maarif Modeli, robotik ve sınıf içi deneyim alışverişi için soru-cevap alanı.',
            icon: MessageSquare,
            meta: `${postsCount} Aktif Tartışma`,
          },
        ].map((mod) => {
          const Icon = mod.icon;
          return (
            <button
              key={mod.view}
              type="button"
              onClick={() => onNavigate(mod.view)}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-blue-700 dark:bg-slate-800 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {mod.meta}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                  {mod.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {mod.desc}
                </p>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
