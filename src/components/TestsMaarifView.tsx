import { useMemo, useState } from 'react';
import { CheckCircle2, FileText, Printer, QrCode, RotateCcw, XCircle } from 'lucide-react';
import { AuthUser, GradeLevel, QrPayload } from '../types';
import { MAARIF_QUESTIONS } from '../data/questions';

interface TestsMaarifViewProps {
  user: AuthUser;
  selectedGrade: GradeLevel;
  onSelectGrade: (g: GradeLevel) => void;
  onShareQr: (payload: QrPayload) => void;
}

export default function TestsMaarifView({
  user,
  selectedGrade,
  onSelectGrade,
  onShareQr,
}: TestsMaarifViewProps) {
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>(selectedGrade);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [openDrafts, setOpenDrafts] = useState<Record<string, string>>({});
  const [showCriteria, setShowCriteria] = useState<Record<string, boolean>>({});

  const filtered = useMemo(
    () =>
      gradeFilter === 'all'
        ? MAARIF_QUESTIONS
        : MAARIF_QUESTIONS.filter((q) => q.grade === gradeFilter),
    [gradeFilter]
  );

  const mcQuestions = filtered.filter((q) => q.type === 'multiple-choice');
  const answeredCount = mcQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = mcQuestions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Maarif Modeli Testler ve Beceri Temelli Sorular
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Bağlam temelli çoktan seçmeli sorular ve analitik rubrikli açık uçlu Türkiye Yüzyılı Maarif Modeli soru örnekleri.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Printer className="h-4 w-4" />
            <span>Sınav Kağıdı Yazdır</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onShareQr({
                title: `${gradeFilter === 'all' ? 'Tüm Sınıflar' : `${gradeFilter}. Sınıf`} Maarif Testleri`,
                subtitle: 'Beceri temelli soru ve ölçme modülü',
                url: `${window.location.origin}${window.location.pathname}#tests`,
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-800 whitespace-nowrap"
          >
            <QrCode className="h-4 w-4" />
            <span>Testi QR Paylaş</span>
          </button>
        </div>
      </div>

      {/* Filter & Score Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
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
              onClick={() => {
                setGradeFilter(g);
                onSelectGrade(g);
              }}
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

        <div className="flex items-center gap-4 text-xs">
          <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
            Çözülen: <strong>{answeredCount}/{mcQuestions.length}</strong> · Doğru:{' '}
            <strong className="text-emerald-600">{correctCount}</strong>
          </span>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Sıfırla</span>
          </button>
        </div>
      </div>

      {/* Question List */}
      <div className="space-y-5">
        {filtered.map((q, index) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Soru {index + 1} · {q.grade}. Sınıf · {q.unit}
                </span>
                <span className="font-medium text-blue-700 dark:text-blue-400">{q.skillTag}</span>
              </div>

              <div className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed whitespace-pre-line text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                {q.context}
              </div>

              <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                {q.question}
              </h3>

              {q.type === 'multiple-choice' && q.options ? (
                <div className="mt-4 space-y-2">
                  {q.options.map((opt, idx) => {
                    const chosen = picked === idx;
                    const rightOpt = q.correctIndex === idx;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (rightOpt) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200';
                      } else if (chosen) {
                        cls =
                          'border-red-400 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${cls}`}
                      >
                        <span>
                          <strong className="mr-2 font-mono">{String.fromCharCode(65 + idx)})</strong>
                          {opt}
                        </span>
                        {isAnswered && rightOpt && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {isAnswered && chosen && !rightOpt && (
                          <XCircle className="h-4 w-4 shrink-0 text-red-600" />
                        )}
                      </button>
                    );
                  })}

                  {isAnswered && (
                    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                      <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                        {isCorrect ? 'Doğru Cevap!' : 'Yanlış Cevap.'}
                      </strong>{' '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <textarea
                    rows={3}
                    value={openDrafts[q.id] || ''}
                    onChange={(e) =>
                      setOpenDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Öğrenci çözüm cevabını buraya yazabilir..."
                    className="no-print w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />

                  <div className="no-print flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setShowCriteria((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>
                        {showCriteria[q.id]
                          ? 'Maarif Rubriğini Gizle'
                          : user.role === 'teacher'
                          ? 'Cevap Anahtarı ve Puanlama Rubriği'
                          : 'Değerlendirme Ölçütlerini Gör'}
                      </span>
                    </button>
                  </div>

                  {showCriteria[q.id] && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-xs dark:border-amber-900/50 dark:bg-amber-950/20">
                      <p className="font-semibold text-amber-900 dark:text-amber-300">
                        Örnek Çözüm Yaklaşımı:
                      </p>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">{q.explanation}</p>
                      {q.maarifCriteria && (
                        <ul className="mt-2.5 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                          {q.maarifCriteria.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
