import { useMemo, useState } from 'react';
import { Check, Code2, Copy, QrCode } from 'lucide-react';
import { ActivityCategory, GradeLevel, QrPayload } from '../types';
import { PRACTICE_ACTIVITIES } from '../data/activities';

interface ActivitiesViewProps {
  selectedGrade: GradeLevel;
  onShareQr: (payload: QrPayload) => void;
}

export default function ActivitiesView({ selectedGrade, onShareQr }: ActivitiesViewProps) {
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>('all');
  const [catFilter, setCatFilter] = useState<ActivityCategory | 'Tümü'>('Tümü');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: (ActivityCategory | 'Tümü')[] = [
    'Tümü',
    'Algoritma & Akış',
    'Blok Kodlama',
    'Python',
    'Robotik & IoT',
    'Yapay Zeka',
    'Veri & Ofis',
    'Web & Tasarım',
    'Dijital Güvenlik',
  ];

  const filtered = useMemo(() => {
    return PRACTICE_ACTIVITIES.filter((a) => {
      const gOk = gradeFilter === 'all' || a.grade === gradeFilter;
      const cOk = catFilter === 'Tümü' || a.category === catFilter;
      return gOk && cOk;
    });
  }, [gradeFilter, catFilter]);

  const copyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Çok Yönlü Ders Uygulama Örnekleri
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Scratch, Python, Arduino, Yapay Zeka, Kriptografi, Piksel Sanatı ve Web Tasarımı için sınıfta doğrudan uygulanabilir örnekler.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setGradeFilter(selectedGrade)}
          className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          Aktif Sınıfım ({selectedGrade}. Sınıf)
        </button>
      </div>

      {/* Filters */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setGradeFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              gradeFilter === 'all'
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Tüm Sınıflar
          </button>
          {([5, 6, 7, 8] as GradeLevel[]).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGradeFilter(g)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                gradeFilter === g
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {g}. Sınıf
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                catFilter === cat
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((act) => (
          <article
            key={act.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {act.grade}. Sınıf · {act.category} · {act.duration}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onShareQr({
                      title: act.title,
                      subtitle: `${act.grade}. Sınıf · ${act.category}`,
                      url: `${window.location.origin}${window.location.pathname}#activity-${act.id}`,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>QR Paylaş</span>
                </button>
              </div>

              <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                {act.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{act.summary}</p>

              <div className="mt-4 space-y-1">
                <p className="text-xs font-semibold text-slate-500">Uygulama Adımları</p>
                <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {act.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              </div>

              {act.codeSnippet && (
                <div className="mt-4">
                  <div className="flex items-center justify-between rounded-t-xl border border-b-0 border-slate-800 bg-slate-900 px-3.5 py-2 text-xs text-slate-300">
                    <span className="flex items-center gap-1.5 font-mono">
                      <Code2 className="h-3.5 w-3.5 text-sky-400" />
                      {act.codeLanguage}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyCode(act.id, act.codeSnippet!)}
                      className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
                    >
                      {copiedId === act.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Kopyala</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded-b-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{act.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-slate-200">Öğretmen Notu:</strong>{' '}
              {act.teacherNote}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
