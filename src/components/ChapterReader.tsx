import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Lock,
  MessageSquare,
  PlayCircle,
  Printer,
} from 'lucide-react';
import {
  ActiveReaderTarget,
  ChapterData,
  ClassData,
  DoubtContext,
  ResourceKind,
  SubjectData,
} from '../types';
import { formatDuration, getBookmarkKey } from '../data/curriculum';
import { VideoLessonPlayer } from './VideoLessonPlayer';
import { TextbookPdfViewer } from './TextbookPdfViewer';

interface ChapterReaderProps {
  classData: ClassData;
  subject: SubjectData;
  chapter: ChapterData;
  mode: ResourceKind;
  isCompleted: boolean;
  isPlusMember: boolean;
  bookmarkedItems: string[];
  onSwitchMode: (mode: ResourceKind) => void;
  onToggleComplete: (chapterId: string) => void;
  onToggleBookmark: (key: string) => void;
  onBackToSubject: () => void;
  onOpenChapter: (target: ActiveReaderTarget) => void;
  onOpenMembership: () => void;
  onOpenDoubt: (ctx: DoubtContext) => void;
}

export function ChapterReader({
  classData,
  subject,
  chapter,
  mode,
  isCompleted,
  isPlusMember,
  bookmarkedItems,
  onSwitchMode,
  onToggleComplete,
  onToggleBookmark,
  onBackToSubject,
  onOpenChapter,
  onOpenMembership,
  onOpenDoubt,
}: ChapterReaderProps) {
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setQuizAnswers({});
    setOpenSolutions({});
  }, [chapter.id]);

  const bookmarkKey = getBookmarkKey(classData.level, subject.slug, chapter.id, mode);
  const isBookmarked = bookmarkedItems.includes(bookmarkKey);

  const chapterIndex = subject.chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = chapterIndex > 0 ? subject.chapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < subject.chapters.length - 1 ? subject.chapters[chapterIndex + 1] : null;

  const textSizeClass =
    fontScale === 'sm' ? 'text-[14px]' : fontScale === 'lg' ? 'text-[18px]' : 'text-[16px]';

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = chapter.notes.quiz.reduce(
    (acc, q) => acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8">
      {/* Breadcrumb & Actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-[var(--color-line)] no-print">
        <div className="flex items-center gap-2 text-sm text-[var(--color-ink-muted)] flex-wrap">
          <button
            onClick={onBackToSubject}
            className="inline-flex items-center gap-1.5 text-[var(--color-ink)] font-medium hover:text-[var(--color-lime-deep)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            {classData.label} · {subject.name}
          </button>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">Chapter {chapter.number}</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {mode === 'notes' && (
            <div className="inline-flex items-center border border-[var(--color-line)] rounded-lg p-0.5 bg-[var(--color-surface)]">
              <button
                onClick={() => setFontScale('sm')}
                aria-label="Smaller text"
                className={`px-2 py-1 text-xs rounded-md cursor-pointer ${
                  fontScale === 'sm' ? 'bg-white text-[var(--color-ink)] shadow-xs font-semibold' : 'text-[var(--color-ink-muted)]'
                }`}
              >
                A-
              </button>
              <button
                onClick={() => setFontScale('md')}
                aria-label="Default text"
                className={`px-2 py-1 text-xs rounded-md cursor-pointer ${
                  fontScale === 'md' ? 'bg-white text-[var(--color-ink)] shadow-xs font-semibold' : 'text-[var(--color-ink-muted)]'
                }`}
              >
                A
              </button>
              <button
                onClick={() => setFontScale('lg')}
                aria-label="Larger text"
                className={`px-2 py-1 text-xs rounded-md cursor-pointer ${
                  fontScale === 'lg' ? 'bg-white text-[var(--color-ink)] shadow-xs font-semibold' : 'text-[var(--color-ink-muted)]'
                }`}
              >
                A+
              </button>
            </div>
          )}

          {mode === 'notes' && (
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--color-ink-secondary)] bg-white border border-[var(--color-line)] rounded-lg hover:bg-[var(--color-surface)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / PDF
            </button>
          )}

          <button
            onClick={() =>
              onOpenDoubt({
                classLevel: classData.level,
                subjectSlug: subject.slug,
                chapterTitle: chapter.title,
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--color-ink)] bg-white border border-[var(--color-line)] rounded-lg hover:border-[var(--color-lime-accent)] hover:bg-[var(--color-lime-wash)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[var(--color-lime-deep)]" />
            Ask AI Doubt
          </button>

          <button
            onClick={() => onToggleBookmark(bookmarkKey)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isBookmarked
                ? 'bg-[var(--color-lime-wash)] border-[var(--color-lime-accent)] text-[var(--color-lime-darker)]'
                : 'bg-white border-[var(--color-line)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface)]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            {isBookmarked ? 'Saved' : 'Save'}
          </button>

          <button
            onClick={() => onToggleComplete(chapter.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-[var(--color-ink)] text-white'
                : 'bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)]'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Chapter Title & Resource Mode Switcher */}
      <div className="pt-8 pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-[var(--color-lime-deep)] tabular-nums mb-2">
            {classData.label} · {subject.name} · Chapter {chapter.number}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
            {chapter.title}
          </h1>
          <p className="text-[var(--color-ink-secondary)] mt-2.5 leading-relaxed">
            {chapter.summary}
          </p>
        </div>

        {/* Mode Segmented Tabs */}
        <div className="inline-flex items-center gap-1 p-1 bg-[var(--color-surface-alt)] rounded-lg shrink-0 no-print">
          {(
            [
              { id: 'notes', label: 'Notes', icon: FileText, meta: `${chapter.readTimeMin}m` },
              { id: 'video', label: 'Video', icon: PlayCircle, meta: formatDuration(chapter.videoDurationSec) },
              { id: 'textbook', label: 'Textbook', icon: BookOpen, meta: chapter.textbookPages },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSwitchMode(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[var(--color-ink)] shadow-xs'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'video' && !isPlusMember && (
                  <Lock className="w-3 h-3 text-[var(--color-ink-muted)]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      {mode === 'video' ? (
        isPlusMember ? (
          <VideoLessonPlayer
            chapter={chapter}
            subjectName={subject.name}
            classLabel={classData.label}
          />
        ) : (
          <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-2xl p-8 md:p-10 max-w-2xl space-y-6">
            <div className="w-11 h-11 rounded-xl bg-[var(--color-lime-wash)] border border-[#d6e7be] flex items-center justify-center text-[var(--color-lime-darker)]">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--color-lime-deep)]">
                Parhai Plus Video Lesson
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)]">
                Unlock “{chapter.title}” Video Lecture
              </h2>
              <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                Chapter notes, NCERT textbook pages, worked examples, and quizzes are always free. Upgrade to Parhai Plus to unlock all Class 6–10 video lectures and unlimited 1-on-1 AI doubts.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white border border-[var(--color-line)]">
                <div className="text-xs text-[var(--color-ink-muted)]">Monthly Plan</div>
                <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums mt-0.5">
                  ₹29 <span className="text-sm font-normal text-[var(--color-ink-muted)]">/ month</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[var(--color-line)]">
                <div className="text-xs text-[var(--color-ink-muted)]">Annual Plan</div>
                <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums mt-0.5">
                  ₹599 <span className="text-sm font-normal text-[var(--color-ink-muted)]">/ year</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={onOpenMembership}
                className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] transition-colors cursor-pointer"
              >
                Unlock with Parhai Plus
              </button>
              <button
                onClick={() => onSwitchMode('notes')}
                className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-[var(--color-line)] text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] transition-colors cursor-pointer"
              >
                Read Free Notes Instead
              </button>
            </div>
          </div>
        )
      ) : mode === 'textbook' ? (
        <TextbookPdfViewer
          classData={classData}
          subject={subject}
          chapter={chapter}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
          {/* Sticky Chapter Outline Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6 no-print">
            <div>
              <h3 className="text-xs font-semibold text-[var(--color-ink-muted)] mb-3">
                In This {mode === 'notes' ? 'Note' : 'Chapter'}
              </h3>
              <ul className="space-y-1.5 text-xs leading-snug border-t border-[var(--color-line)] pt-3 max-h-[45vh] overflow-y-auto pr-1">
                {mode === 'notes' ? (
                  <>
                    {chapter.notes.sections.map((sec, idx) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="block py-0.5 text-[var(--color-ink-secondary)] hover:text-[var(--color-lime-deep)] transition-colors"
                        >
                          <span className="font-mono text-[var(--color-lime-deep)] mr-1 tabular-nums">
                            {idx + 1}.
                          </span>
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#exam-tips"
                        className="block py-0.5 text-[var(--color-ink-secondary)] hover:text-[var(--color-lime-deep)] transition-colors"
                      >
                        Revision Tips
                      </a>
                    </li>
                    <li>
                      <a
                        href="#quick-check"
                        className="block py-0.5 text-[var(--color-ink-secondary)] hover:text-[var(--color-lime-deep)] transition-colors"
                      >
                        Quick Practice Check ({chapter.notes.quiz.length})
                      </a>
                    </li>
                  </>
                ) : (
                  <>
                    {chapter.textbook.sections.map((sec) => (
                      <li key={sec.number}>
                        <a
                          href={`#tb-${sec.number}`}
                          className="block py-0.5 text-[var(--color-ink-secondary)] hover:text-[var(--color-lime-deep)] transition-colors"
                        >
                          <span className="font-mono text-[var(--color-lime-deep)] mr-1 tabular-nums">
                            {sec.number}
                          </span>
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#key-terms"
                        className="block py-0.5 text-[var(--color-ink-secondary)] hover:text-[var(--color-lime-deep)] transition-colors"
                      >
                        Key Terms ({chapter.textbook.keyTerms.length})
                      </a>
                    </li>
                    <li>
                      <a
                        href="#exercises"
                        className="block py-0.5 text-[var(--color-ink-secondary)] hover:text-[var(--color-lime-deep)] transition-colors"
                      >
                        Chapter Exercises ({chapter.textbook.exercises.length})
                      </a>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Subject Chapter Switcher */}
            {subject.chapters.length > 1 && (
              <div className="pt-4 border-t border-[var(--color-line)]">
                <h3 className="text-xs font-semibold text-[var(--color-ink-muted)] mb-3">
                  {subject.name} Chapters
                </h3>
                <ul className="space-y-1">
                  {subject.chapters.map((ch) => (
                    <li key={ch.id}>
                      <button
                        onClick={() =>
                          onOpenChapter({
                            classLevel: classData.level,
                            subjectSlug: subject.slug,
                            chapterId: ch.id,
                            mode,
                          })
                        }
                        className={`w-full text-left px-2.5 py-2 rounded-md text-xs transition-colors cursor-pointer ${
                          ch.id === chapter.id
                            ? 'bg-[var(--color-lime-wash)] text-[var(--color-ink)] font-semibold'
                            : 'text-[var(--color-ink-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]'
                        }`}
                      >
                        {ch.number}. {ch.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Spacious Reading Canvas */}
          <article className={`lg:col-span-9 max-w-[70ch] space-y-10 leading-[1.75] ${textSizeClass} print-full`}>
            {mode === 'notes' ? (
              <>
                <div className="text-xs text-[var(--color-ink-muted)] tabular-nums border-b border-[var(--color-line)] pb-4 flex items-center justify-between gap-4 flex-wrap">
                  <span>
                    Complete Master Notes · {chapter.notes.sections.length} detailed sections · {chapter.readTimeMin} min read
                  </span>
                  <span>
                    {chapter.notes.quiz.length} practice MCQs · {chapter.textbook.exercises.length} solved Q&A
                  </span>
                </div>

                {chapter.notes.sections.map((section, sIdx) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`space-y-4 scroll-mt-24 ${sIdx > 0 ? 'pt-6 border-t border-[var(--color-line)] print-page-section' : ''}`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="text-2xl font-semibold text-[var(--color-ink)] tracking-tight">
                        <span className="font-mono text-base text-[var(--color-lime-deep)] mr-2 tabular-nums">
                          {sIdx + 1}.
                        </span>
                        {section.heading}
                      </h2>
                      <span className="text-[11px] font-mono text-[var(--color-ink-muted)] tabular-nums shrink-0">
                        Section {sIdx + 1}/{chapter.notes.sections.length}
                      </span>
                    </div>
                    {section.body.map((p, i) => (
                      <p key={i} className="text-[var(--color-ink-secondary)]">
                        {p}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 pl-5 list-disc marker:text-[var(--color-lime-deep)] text-[var(--color-ink-secondary)]">
                        {section.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {section.formula && (
                      <div className="my-5 p-5 rounded-xl bg-[var(--color-lime-wash)] border border-[#d6e7be]">
                        <div className="text-xs font-semibold text-[var(--color-lime-darker)] mb-1.5">
                          {section.formula.label}
                        </div>
                        <div className="font-mono text-base md:text-lg font-medium text-[var(--color-ink)] break-words">
                          {section.formula.expression}
                        </div>
                        <p className="text-sm text-[var(--color-ink-secondary)] mt-2 leading-relaxed">
                          {section.formula.meaning}
                        </p>
                      </div>
                    )}
                    {section.table && (
                      <div className="overflow-x-auto my-5 border border-[var(--color-line)] rounded-xl">
                        <table className="w-full text-sm text-left border-collapse">
                          <thead className="bg-[var(--color-surface)] border-b border-[var(--color-line)]">
                            <tr>
                              {section.table.headers.map((h) => (
                                <th key={h} className="px-4 py-3 font-semibold text-[var(--color-ink)]">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--color-line)]">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="bg-white">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className="px-4 py-3 text-[var(--color-ink-secondary)] tabular-nums"
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}

                {/* Exam Tips */}
                <section
                  id="exam-tips"
                  className="p-6 rounded-xl bg-[var(--color-surface)] border border-[var(--color-line)] space-y-3 scroll-mt-24"
                >
                  <h3 className="text-lg font-semibold text-[var(--color-ink)]">Revision Tips</h3>
                  <ul className="space-y-2 text-[var(--color-ink-secondary)] list-disc pl-5 marker:text-[var(--color-lime-deep)]">
                    {chapter.notes.examTips.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </section>

                {/* Interactive Quick Check */}
                <section id="quick-check" className="space-y-5 pt-4 border-t border-[var(--color-line)] scroll-mt-24 no-print">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                        Quick Practice Check
                      </h3>
                      <p className="text-sm text-[var(--color-ink-muted)] mt-0.5">
                        Test your understanding before moving to the next chapter.
                      </p>
                    </div>
                    {answeredCount > 0 && (
                      <div className="text-sm font-medium text-[var(--color-lime-darker)] tabular-nums">
                        Score: {correctCount}/{chapter.notes.quiz.length}
                      </div>
                    )}
                  </div>

                  <div className="space-y-5">
                    {chapter.notes.quiz.map((q, qIdx) => {
                      const selected = quizAnswers[q.id];
                      const isAnswered = selected !== undefined;
                      const isCorrect = selected === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className="p-5 rounded-xl bg-white border border-[var(--color-line)] space-y-3.5"
                        >
                          <div className="text-sm md:text-base font-medium text-[var(--color-ink)]">
                            {qIdx + 1}. {q.question}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {q.options.map((opt, oIdx) => {
                              const picked = selected === oIdx;
                              const showRight = isAnswered && oIdx === q.correctIndex;
                              const showWrong = isAnswered && picked && !isCorrect;
                              return (
                                <button
                                  key={oIdx}
                                  onClick={() =>
                                    setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                  }
                                  className={`text-left px-3.5 py-2.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                                    showRight
                                      ? 'bg-[var(--color-lime-wash)] border-[var(--color-lime-deep)] text-[var(--color-ink)] font-medium'
                                      : showWrong
                                      ? 'bg-red-50 border-red-300 text-red-900'
                                      : picked
                                      ? 'bg-[var(--color-surface-alt)] border-[var(--color-line-strong)]'
                                      : 'bg-white border-[var(--color-line)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface)]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {isAnswered && (
                            <p
                              className={`text-xs leading-relaxed pt-1 ${
                                isCorrect ? 'text-[var(--color-lime-darker)]' : 'text-red-800'
                              }`}
                            >
                              {isCorrect ? 'Correct: ' : 'Not quite: '}
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            ) : (
              /* Textbook Mode */
              <>
                <div className="border-b border-[var(--color-line)] pb-5 space-y-1">
                  <div className="text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
                    {chapter.textbook.bookTitle} · {chapter.textbook.chapterLabel} · {chapter.textbookPages}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-ink)]">
                    {chapter.title}
                  </h2>
                </div>

                {/* Learning Objectives */}
                <div className="p-5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-line)] space-y-2.5">
                  <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                    Learning Objectives
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[var(--color-ink-secondary)] list-disc pl-5 marker:text-[var(--color-lime-deep)]">
                    {chapter.textbook.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>

                {/* Textbook Sections */}
                {chapter.textbook.sections.map((sec, sIdx) => (
                  <section
                    key={sec.number}
                    id={`tb-${sec.number}`}
                    className={`space-y-4 scroll-mt-24 ${sIdx > 0 ? 'pt-6 border-t border-[var(--color-line)] print-page-section' : ''}`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                        <span className="font-mono text-[var(--color-lime-deep)] mr-2 tabular-nums">
                          {sec.number}
                        </span>
                        {sec.heading}
                      </h3>
                      <span className="text-[11px] font-mono text-[var(--color-ink-muted)] tabular-nums shrink-0">
                        Part {sIdx + 1}/{chapter.textbook.sections.length}
                      </span>
                    </div>
                    {sec.paragraphs.map((p, i) => (
                      <p key={i} className="text-[var(--color-ink-secondary)]">
                        {p}
                      </p>
                    ))}
                    {sec.example && (
                      <div className="my-5 p-5 rounded-xl bg-[var(--color-lime-wash)] border border-[#d6e7be] space-y-2">
                        <div className="text-xs font-semibold text-[var(--color-lime-darker)]">
                          {sec.example.title}
                        </div>
                        <p className="text-sm font-medium text-[var(--color-ink)]">
                          {sec.example.problem}
                        </p>
                        <p className="text-sm text-[var(--color-ink-secondary)] pt-2 border-t border-[#d6e7be]">
                          <strong className="text-[var(--color-ink)]">Solution: </strong>
                          {sec.example.solution}
                        </p>
                      </div>
                    )}
                  </section>
                ))}

                {/* Key Terms Glossary */}
                <section id="key-terms" className="pt-6 border-t border-[var(--color-line)] space-y-3 scroll-mt-24">
                  <h3 className="text-xl font-semibold text-[var(--color-ink)]">Key Terms</h3>
                  <dl className="divide-y divide-[var(--color-line)] border border-[var(--color-line)] rounded-xl overflow-hidden">
                    {chapter.textbook.keyTerms.map((item) => (
                      <div key={item.term} className="p-4 bg-white grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <dt className="text-sm font-semibold text-[var(--color-ink)]">{item.term}</dt>
                        <dd className="text-sm text-[var(--color-ink-secondary)] sm:col-span-2">
                          {item.definition}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                {/* End-of-Chapter Exercises */}
                <section id="exercises" className="pt-6 border-t border-[var(--color-line)] space-y-4 scroll-mt-24">
                  <h3 className="text-xl font-semibold text-[var(--color-ink)]">
                    Chapter Exercises
                  </h3>
                  <div className="space-y-3">
                    {chapter.textbook.exercises.map((ex, idx) => {
                      const open = !!openSolutions[idx];
                      return (
                        <div
                          key={idx}
                          className="border border-[var(--color-line)] rounded-xl bg-white overflow-hidden"
                        >
                          <div className="p-4 flex items-start justify-between gap-4">
                            <p className="text-sm font-medium text-[var(--color-ink)] leading-relaxed">
                              {idx + 1}. {ex.question}
                            </p>
                            <button
                              onClick={() =>
                                setOpenSolutions((prev) => ({ ...prev, [idx]: !open }))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[var(--color-lime-darker)] bg-[var(--color-lime-wash)] rounded-md shrink-0 cursor-pointer hover:bg-[#e5f2d2] transition-colors"
                            >
                              {open ? 'Hide' : 'Solution'}
                              {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          {open && (
                            <div className="px-4 pb-4 pt-3 border-t border-[var(--color-line)] bg-[var(--color-surface)] text-sm text-[var(--color-ink-secondary)]">
                              {ex.solution}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {/* Next / Previous Chapter Nav */}
            <div className="pt-8 border-t border-[var(--color-line)] flex items-center justify-between gap-4 no-print">
              {prevChapter ? (
                <button
                  onClick={() =>
                    onOpenChapter({
                      classLevel: classData.level,
                      subjectSlug: subject.slug,
                      chapterId: prevChapter.id,
                      mode,
                    })
                  }
                  className="text-left group cursor-pointer"
                >
                  <div className="text-xs text-[var(--color-ink-muted)] inline-flex items-center gap-1">
                    <ArrowLeft className="w-3.5 h-3.5" /> Previous
                  </div>
                  <div className="text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)] mt-0.5">
                    {prevChapter.title}
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <button
                  onClick={() =>
                    onOpenChapter({
                      classLevel: classData.level,
                      subjectSlug: subject.slug,
                      chapterId: nextChapter.id,
                      mode,
                    })
                  }
                  className="text-right group cursor-pointer"
                >
                  <div className="text-xs text-[var(--color-ink-muted)] inline-flex items-center gap-1">
                    Next <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)] mt-0.5">
                    {nextChapter.title}
                  </div>
                </button>
              ) : (
                <button
                  onClick={onBackToSubject}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--color-surface-alt)] text-[var(--color-ink)] hover:bg-[var(--color-lime-wash)] transition-colors cursor-pointer"
                >
                  Back to {subject.name}
                </button>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
