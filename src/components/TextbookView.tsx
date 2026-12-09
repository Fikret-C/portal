import { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  HelpCircle,
  Lightbulb,
  Printer,
  QrCode,
  Search,
} from 'lucide-react';
import { GradeLevel, LessonVideoSlide, QrPayload, TextbookChapter, WeekPlan } from '../types';
import { CURRICULUM_GRADE_5, CURRICULUM_GRADE_6 } from '../data/curriculum56';
import { CURRICULUM_GRADE_7, CURRICULUM_GRADE_8 } from '../data/curriculum78';
import { getWeeklyLesson, TEXTBOOK_CHAPTERS } from '../data/textbookContent';
import LessonMediaPlayer from './LessonMediaPlayer';

interface TextbookViewProps {
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  initialWeek?: number;
  onShareQr: (payload: QrPayload) => void;
  onOpenPlan?: (grade: GradeLevel) => void;
}

function buildChapterSlides(chapter: TextbookChapter): LessonVideoSlide[] {
  const sec1 = chapter.sections[0];
  const sec2 = chapter.sections[1];
  return [
    {
      title: `Ünite Girişi: ${chapter.title}`,
      caption: chapter.subtitle,
      narration: chapter.summary,
      highlights: [chapter.summary],
    },
    ...(sec1
      ? [
          {
            title: sec1.heading,
            caption: 'Temel kavramlar ve konu anlatımı',
            narration: sec1.body,
            highlights: [sec1.body],
            codeOrFormula: sec1.example,
          },
        ]
      : []),
    ...(sec2
      ? [
          {
            title: sec2.heading,
            caption: 'Uygulamalı örnek ve derinleştirme',
            narration: sec2.body,
            highlights: [sec2.body],
            codeOrFormula: sec2.example,
          },
        ]
      : []),
    {
      title: 'Ünite Özeti & Anahtar Terimler',
      caption: 'Bunları Biliyor muydunuz? ve kavram tekrarı',
      narration: chapter.didYouKnow,
      highlights: chapter.keyTerms.map((k) => `${k.term}: ${k.definition}`),
    },
  ];
}

export default function TextbookView({
  selectedGrade,
  onSelectGrade,
  initialWeek,
  onShareQr,
  onOpenPlan,
}: TextbookViewProps) {
  const [mode, setMode] = useState<'weekly' | 'chapters'>('weekly');
  const [selectedWeekNum, setSelectedWeekNum] = useState<number>(initialWeek || 1);
  const [termFilter, setTermFilter] = useState<'all' | 1 | 2>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCheckpointAnswer, setShowCheckpointAnswer] = useState(false);

  const [selectedChapterId, setSelectedChapterId] = useState<string>('');
  const [revealedQuestions, setRevealedQuestions] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (initialWeek && initialWeek >= 1 && initialWeek <= 36) {
      setSelectedWeekNum(initialWeek);
      setMode('weekly');
    }
  }, [initialWeek]);

  useEffect(() => {
    setShowCheckpointAnswer(false);
    setRevealedQuestions({});
  }, [selectedGrade, selectedWeekNum, selectedChapterId]);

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
    const q = searchQuery.trim().toLowerCase();
    return gradeWeeks.filter((w) => {
      const termMatch = termFilter === 'all' || w.term === termFilter;
      const textMatch =
        !q ||
        w.topic.toLowerCase().includes(q) ||
        w.unit.toLowerCase().includes(q) ||
        String(w.week).includes(q) ||
        w.activityTitle.toLowerCase().includes(q);
      return termMatch && textMatch;
    });
  }, [gradeWeeks, termFilter, searchQuery]);

  const activeWeekPlan = useMemo(
    () => gradeWeeks.find((w) => w.week === selectedWeekNum) || gradeWeeks[0],
    [gradeWeeks, selectedWeekNum]
  );

  const weeklyLesson = useMemo(
    () => getWeeklyLesson(selectedGrade, activeWeekPlan),
    [selectedGrade, activeWeekPlan]
  );

  const gradeChapters = useMemo(
    () => TEXTBOOK_CHAPTERS.filter((c) => c.grade === selectedGrade),
    [selectedGrade]
  );

  const activeChapter = useMemo(() => {
    return (
      gradeChapters.find((c) => c.id === selectedChapterId) || gradeChapters[0]
    );
  }, [gradeChapters, selectedChapterId]);

  const chapterSlides = useMemo(
    () => (activeChapter ? buildChapterSlides(activeChapter) : []),
    [activeChapter]
  );

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {selectedGrade}. Sınıf Ders Kitabı ve Haftalık Video Anlatımlar
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              MEB ders kitabı içerikleri, ekstra müfredat modülleri ve 36 haftanın tamamı için sesli-görüntülü konu anlatımları.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            {onOpenPlan && (
              <button
                type="button"
                onClick={() => onOpenPlan(selectedGrade)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <BookOpen className="h-4 w-4" />
                <span>36 Hafta Planı</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Printer className="h-4 w-4" />
              <span>Yazdır</span>
            </button>
          </div>
        </div>

        {/* Grade Selector (5-8) */}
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
                <p className="font-display text-sm font-bold">{g}. Sınıf Kitabı</p>
                <p className="text-xs opacity-75">36 Hafta Anlatım</p>
              </div>
              <BookMarked className="h-4 w-4 shrink-0" />
            </button>
          ))}
        </div>

        {/* Mode Switcher */}
        <div className="no-print mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setMode('weekly')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'weekly'
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Film className="h-4 w-4" />
            <span>Haftalık Videolu & Resimli Anlatımlar (1–36. Hafta)</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('chapters')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'chapters'
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>MEB Ders Kitabı Üniteleri & Ekstra Modüller ({gradeChapters.length})</span>
          </button>
        </div>
      </div>

      {mode === 'weekly' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: 36-Week Navigator */}
          <aside className="no-print space-y-3 rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Hafta veya konu ara..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-1">
              {[
                { id: 'all', label: 'Tümü (36)' },
                { id: 1, label: '1. Dönem' },
                { id: 2, label: '2. Dönem' },
              ].map((t) => (
                <button
                  key={String(t.id)}
                  type="button"
                  onClick={() => setTermFilter(t.id as 'all' | 1 | 2)}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                    termFilter === t.id
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="max-h-[560px] space-y-1.5 overflow-y-auto pr-1">
              {filteredWeeks.map((w) => {
                const isSelected = w.week === activeWeekPlan.week;
                return (
                  <button
                    key={w.week}
                    type="button"
                    onClick={() => setSelectedWeekNum(w.week)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      isSelected
                        ? 'border-blue-700 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/60'
                        : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={`font-mono font-bold ${
                          isSelected
                            ? 'text-blue-700 dark:text-blue-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {w.week}. Hafta
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <Calendar className="h-3 w-3" />
                        {w.dateRange}
                      </span>
                    </div>
                    <p
                      className={`mt-1 line-clamp-2 text-xs font-semibold ${
                        isSelected
                          ? 'text-blue-950 dark:text-white'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {w.topic}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right: Active Weekly Lesson Media & Content */}
          <div className="space-y-5 lg:col-span-8">
            {/* Week Nav + Share Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedWeekNum((n) => Math.max(1, n - 1))}
                  disabled={activeWeekPlan.week <= 1}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Önceki Hafta</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedWeekNum((n) => Math.min(36, n + 1))}
                  disabled={activeWeekPlan.week >= 36}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span>Sonraki Hafta</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onShareQr({
                    title: `${selectedGrade}. Sınıf ${activeWeekPlan.week}. Hafta Konu Anlatımı`,
                    subtitle: activeWeekPlan.topic,
                    url: `${window.location.origin}${window.location.pathname}#lesson-${selectedGrade}-${activeWeekPlan.week}`,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>Dersi QR ile Paylaş</span>
              </button>
            </div>

            {/* Interactive Video + Diagram Player */}
            <LessonMediaPlayer
              title={`${activeWeekPlan.week}. Hafta: ${weeklyLesson.topic}`}
              subtitle={`${selectedGrade}. Sınıf · ${weeklyLesson.unit} · ${weeklyLesson.outcomeCode}`}
              diagramType={weeklyLesson.diagramType}
              videoSlides={weeklyLesson.videoSlides}
              didYouKnow={weeklyLesson.didYouKnow}
            />

            {/* Structured Lesson Content */}
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
                <p className="text-xs font-bold text-blue-800 dark:text-blue-300">
                  Derse Başlangıç Sorusu & Bağlam
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {weeklyLesson.introHook}
                </p>
              </div>

              {weeklyLesson.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {sec.heading}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {sec.body}
                  </p>
                  {sec.example && (
                    <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 dark:border-slate-800">
                      {sec.example}
                    </pre>
                  )}
                </section>
              ))}

              {/* Did You Know */}
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="text-xs font-bold text-amber-900 dark:text-amber-300">
                    Bunları Biliyor muydunuz?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                    {weeklyLesson.didYouKnow}
                  </p>
                </div>
              </div>

              {/* Key Terms */}
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Haftanın Anahtar Kavramları
                </h3>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  {weeklyLesson.keyTerms.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <p className="text-xs font-bold text-blue-700 dark:text-blue-400">
                        {item.term}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Checkpoint Question */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-start gap-2.5">
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Ders Sonu Kontrol Sorusu
                    </p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                      {weeklyLesson.checkpointQuestion}
                    </p>

                    <button
                      type="button"
                      onClick={() => setShowCheckpointAnswer((v) => !v)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{showCheckpointAnswer ? 'Cevabı Gizle' : 'Örnek Cevabı Göster'}</span>
                    </button>

                    {showCheckpointAnswer && (
                      <p className="mt-2.5 rounded-lg border border-teal-200 bg-teal-50 p-3 text-xs leading-relaxed text-teal-950 dark:border-teal-900/60 dark:bg-teal-950/40 dark:text-teal-200">
                        {weeklyLesson.checkpointAnswer}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* MEB Textbook Chapters & Enrichment Modules */
        <div className="space-y-6">
          <div className="no-print grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {gradeChapters.map((chap) => {
              const active = activeChapter?.id === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setSelectedChapterId(chap.id)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-blue-700 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/60'
                      : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                  }`}
                >
                  <p className="font-mono text-[11px] font-bold text-blue-700 dark:text-blue-400">
                    {chap.unitNumber}. Bölüm
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs font-bold text-slate-900 dark:text-white">
                    {chap.title}
                  </p>
                </button>
              );
            })}
          </div>

          {activeChapter && (
            <div className="space-y-5">
              <LessonMediaPlayer
                title={activeChapter.title}
                subtitle={activeChapter.subtitle}
                diagramType={activeChapter.diagramType}
                videoSlides={chapterSlides}
                didYouKnow={activeChapter.didYouKnow}
              />

              <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                      {activeChapter.subtitle}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {activeChapter.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onShareQr({
                        title: `${selectedGrade}. Sınıf · ${activeChapter.title}`,
                        subtitle: activeChapter.subtitle,
                        url: `${window.location.origin}${window.location.pathname}#chapter-${activeChapter.id}`,
                      })
                    }
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    <span>Üniteyi QR Paylaş</span>
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeChapter.summary}
                </p>

                {activeChapter.sections.map((sec) => (
                  <section key={sec.heading} className="space-y-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {sec.heading}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {sec.body}
                    </p>
                    {sec.example && (
                      <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 dark:border-slate-800">
                        {sec.example}
                      </pre>
                    )}
                  </section>
                ))}

                <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <p className="text-xs font-bold text-amber-900 dark:text-amber-300">
                      Ders Kitabından Not
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                      {activeChapter.didYouKnow}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Ünite Kavram Sözlüğü
                  </h3>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    {activeChapter.keyTerms.map((item) => (
                      <div
                        key={item.term}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                      >
                        <p className="text-xs font-bold text-blue-700 dark:text-blue-400">
                          {item.term}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Ünite Değerlendirme Soruları
                  </h3>
                  {activeChapter.reviewQuestions.map((rq, idx) => (
                    <div
                      key={rq.q}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {idx + 1}. {rq.q}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedQuestions((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{revealedQuestions[idx] ? 'Cevabı Gizle' : 'Cevabı Gör'}</span>
                      </button>
                      {revealedQuestions[idx] && (
                        <p className="mt-2 text-xs leading-relaxed text-teal-800 dark:text-teal-300">
                          {rq.a}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
