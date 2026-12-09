import { useMemo, useState } from 'react';
import { BookOpen, Calendar, Download, Film, Printer, QrCode, Search, X } from 'lucide-react';
import { AuthUser, GradeLevel, QrPayload, WeekPlan } from '../types';
import { CURRICULUM_GRADE_5, CURRICULUM_GRADE_6 } from '../data/curriculum56';
import { CURRICULUM_GRADE_7, CURRICULUM_GRADE_8 } from '../data/curriculum78';

interface CurriculumViewProps {
  user: AuthUser;
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  onShareQr: (payload: QrPayload) => void;
  onOpenLesson?: (grade: GradeLevel, week: number) => void;
}

export default function CurriculumView({
  user,
  selectedGrade,
  onSelectGrade,
  onShareQr,
  onOpenLesson,
}: CurriculumViewProps) {
  const [termFilter, setTermFilter] = useState<'all' | 1 | 2>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeWeek, setActiveWeek] = useState<WeekPlan | null>(null);
  const [teacherDisplay, setTeacherDisplay] = useState(user.name || 'Bilişim Öğretmeni');
  const [schoolDisplay, setSchoolDisplay] = useState(user.schoolName || 'Ortaokul Bilişim Laboratuvarı');

  const gradeWeeks = useMemo(() => {
    const map: Record<GradeLevel, WeekPlan[]> = {
      5: CURRICULUM_GRADE_5,
      6: CURRICULUM_GRADE_6,
      7: CURRICULUM_GRADE_7,
      8: CURRICULUM_GRADE_8,
    };
    return map[selectedGrade];
  }, [selectedGrade]);

  const filteredWeeks = useMemo(() => {
    return gradeWeeks.filter((w) => {
      const termMatch = termFilter === 'all' || w.term === termFilter;
      const q = searchQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        w.topic.toLowerCase().includes(q) ||
        w.unit.toLowerCase().includes(q) ||
        w.outcomeCode.toLowerCase().includes(q) ||
        w.activityTitle.toLowerCase().includes(q);
      return termMatch && textMatch;
    });
  }, [gradeWeeks, termFilter, searchQuery]);

  const handleDownloadAnnualPlanDoc = () => {
    const rows = gradeWeeks
      .map(
        (w) => `
      <tr>
        <td style="border:1px solid #cbd5e1;padding:6px;">${w.week}. Hafta (${w.dateRange})</td>
        <td style="border:1px solid #cbd5e1;padding:6px;">${w.unit}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;"><b>${w.topic}</b></td>
        <td style="border:1px solid #cbd5e1;padding:6px;">${w.outcomeCode} - ${w.outcomeText}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;">${w.activityTitle}: ${w.activityDescription}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;">${w.methods}</td>
        <td style="border:1px solid #cbd5e1;padding:6px;">${w.assessment}</td>
      </tr>`
      )
      .join('');

    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" charset="utf-8">
      <head><meta charset="utf-8"><title>${selectedGrade}. Sınıf Yıllık Planı</title></head>
      <body style="font-family:Arial,sans-serif;font-size:12px;">
        <h2 style="text-align:center;">${schoolDisplay}</h2>
        <h3 style="text-align:center;">${selectedGrade}. SINIF BİLİŞİM TEKNOLOJİLERİ VE YAZILIM DERSİ 36 HAFTALIK YILLIK PLANI</h3>
        <p><b>Öğretmen:</b> ${teacherDisplay} &nbsp;|&nbsp; <b>Öğretim Programı:</b> Türkiye Yüzyılı Maarif Modeli Uyumlu</p>
        <table style="width:100%;border-collapse:collapse;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1px solid #cbd5e1;padding:6px;">Hafta / Tarih</th>
              <th style="border:1px solid #cbd5e1;padding:6px;">Ünite / Tema</th>
              <th style="border:1px solid #cbd5e1;padding:6px;">Konu</th>
              <th style="border:1px solid #cbd5e1;padding:6px;">Güncel Kazanım</th>
              <th style="border:1px solid #cbd5e1;padding:6px;">Uygulama / Etkinlik</th>
              <th style="border:1px solid #cbd5e1;padding:6px;">Yöntem & Teknik</th>
              <th style="border:1px solid #cbd5e1;padding:6px;">Ölçme Değerlendirme</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedGrade}-sinif-bty-yillik-plan-36-hafta.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header & Grade Menus */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {selectedGrade}. Sınıf 36 Haftalık Yıllık Plan ve Ders Planları
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Türkiye Yüzyılı Maarif Modeli doğrultusunda güncel kazanımlar, haftalık ders planları ve sınıf içi uygulama etkinlikleri.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            {onOpenLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(selectedGrade, 1)}
                className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-medium text-blue-800 hover:bg-blue-100 whitespace-nowrap dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
              >
                <Film className="h-4 w-4" />
                <span>Ders Kitabı & Anlatımlar</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadAnnualPlanDoc}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-800 whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>Yıllık Planı İndir (.doc)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Printer className="h-4 w-4" />
              <span>Yazdır</span>
            </button>
          </div>
        </div>

        {/* Grade Navigation Menu (5, 6, 7, 8) */}
        <div className="no-print mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {([5, 6, 7, 8] as GradeLevel[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onSelectGrade(g)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                selectedGrade === g
                  ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <div>
                <p className="font-display text-sm font-bold">{g}. Sınıf Menüsü</p>
                <p className="text-xs opacity-75">36 Hafta · 72 Ders Saati</p>
              </div>
              <BookOpen className="h-4 w-4 shrink-0" />
            </button>
          ))}
        </div>

        {/* Teacher Info Customization for Plan Output */}
        {user.role === 'teacher' && (
          <div className="no-print mt-4 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950">
            <div>
              <label htmlFor="plan-school" className="block text-xs font-medium text-slate-500">
                Plan Başlığı / Okul Adı
              </label>
              <input
                id="plan-school"
                type="text"
                value={schoolDisplay}
                onChange={(e) => setSchoolDisplay(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="plan-teacher" className="block text-xs font-medium text-slate-500">
                Ders Öğretmeni
              </label>
              <input
                id="plan-teacher"
                type="text"
                value={teacherDisplay}
                onChange={(e) => setTeacherDisplay(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="no-print flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Tüm Yıl (36 Hafta)' },
            { id: 1, label: '1. Dönem (1–18. Hafta)' },
            { id: 2, label: '2. Dönem (19–36. Hafta)' },
          ].map((t) => (
            <button
              key={String(t.id)}
              type="button"
              onClick={() => setTermFilter(t.id as 'all' | 1 | 2)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                termFilter === t.id
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Konu, kazanım kodu veya etkinlik ara..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-9 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>
      </div>

      {/* 36-Week Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <th className="px-4 py-3 whitespace-nowrap">Hafta / Tarih</th>
                <th className="px-4 py-3">Ünite ve Konu</th>
                <th className="px-4 py-3">Güncel Kazanım</th>
                <th className="px-4 py-3">Etkinlik Örneği</th>
                <th className="no-print px-4 py-3 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredWeeks.map((w) => (
                <tr
                  key={w.week}
                  className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="px-4 py-3.5 align-top whitespace-nowrap">
                    <div className="font-mono text-xs font-bold tabular-nums text-blue-700 dark:text-blue-400">
                      {w.week}. Hafta
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="h-3 w-3" />
                      <span>{w.dateRange}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {w.unit}
                    </div>
                    <div className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                      {w.topic}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">
                      {w.outcomeCode}
                    </span>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {w.outcomeText}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <div className="font-medium text-slate-800 dark:text-slate-200">
                      {w.activityTitle}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {w.maarifSkill}
                    </div>
                  </td>
                  <td className="no-print px-4 py-3.5 text-right align-top whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      {onOpenLesson && (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(selectedGrade, w.week)}
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
                        >
                          <Film className="h-3.5 w-3.5" />
                          <span>Anlatım</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveWeek(w)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                      >
                        Ders Planı
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Weekly Lesson Plan Modal */}
      {activeWeek && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {selectedGrade}. Sınıf · {activeWeek.week}. Hafta Ders Planı ({activeWeek.dateRange})
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {activeWeek.topic}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveWeek(null)}
                aria-label="Kapat"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div className="grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 dark:bg-slate-950">
                <div>
                  <span className="text-xs text-slate-500">Okul / Öğretmen</span>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {schoolDisplay} · {teacherDisplay}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Süre & Kazanım Kodu</span>
                  <p className="font-mono font-medium text-slate-900 dark:text-white">
                    {activeWeek.hours} Ders Saati · {activeWeek.outcomeCode}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-500">Öğrenme Çıktısı / Kazanım</h3>
                <p className="mt-1 text-slate-800 dark:text-slate-200">{activeWeek.outcomeText}</p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-500">Maarif Modeli Becerileri</h3>
                <p className="mt-1 font-medium text-teal-700 dark:text-teal-400">
                  {activeWeek.maarifSkill}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-500">
                  Uygulama Etkinliği: {activeWeek.activityTitle}
                </h3>
                <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeWeek.activityDescription}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-500">Yöntem & Teknikler</span>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{activeWeek.methods}</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-500">Araç & Gereçler</span>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{activeWeek.materials}</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-500">Ölçme Değerlendirme</span>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{activeWeek.assessment}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              {onOpenLesson && (
                <button
                  type="button"
                  onClick={() => {
                    const weekNum = activeWeek.week;
                    setActiveWeek(null);
                    onOpenLesson(selectedGrade, weekNum);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
                >
                  <Film className="h-4 w-4" />
                  <span>Video & Resimli Anlatımı Aç</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onShareQr({
                    title: `${selectedGrade}. Sınıf ${activeWeek.week}. Hafta: ${activeWeek.topic}`,
                    subtitle: activeWeek.activityTitle,
                    url: `${window.location.origin}${window.location.pathname}#grade-${selectedGrade}-week-${activeWeek.week}`,
                  })
                }
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
              >
                <QrCode className="h-4 w-4" />
                <span>QR ile Paylaş</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <Printer className="h-4 w-4" />
                <span>Ders Planını Yazdır</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
