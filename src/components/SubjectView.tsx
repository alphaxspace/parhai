import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  PlayCircle,
} from 'lucide-react';
import { ActiveReaderTarget, ClassData, ResourceKind, SubjectData } from '../types';
import { formatDuration, getBookmarkKey } from '../data/curriculum';

interface SubjectViewProps {
  classData: ClassData;
  subject: SubjectData;
  completedChapterIds: string[];
  bookmarkedItems: string[];
  onBack: () => void;
  onToggleComplete: (chapterId: string) => void;
  onToggleBookmark: (key: string) => void;
  onOpenChapter: (target: ActiveReaderTarget) => void;
}

type FilterMode = 'all' | ResourceKind;

export function SubjectView({
  classData,
  subject,
  completedChapterIds,
  bookmarkedItems,
  onBack,
  onToggleComplete,
  onToggleBookmark,
  onOpenChapter,
}: SubjectViewProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const completedCount = subject.chapters.filter((ch) =>
    completedChapterIds.includes(ch.id)
  ).length;
  const pct =
    subject.chapters.length > 0
      ? Math.round((completedCount / subject.chapters.length) * 100)
      : 0;

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 space-y-10">
      {/* Header & Progress */}
      <div className="space-y-6 pb-8 border-b border-[var(--color-line)]">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {classData.label} Subjects
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-2">
              {classData.label} · {subject.bookName}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
              {subject.name}
            </h1>
            <p className="text-[var(--color-ink-secondary)] mt-2.5 leading-relaxed">
              {subject.description}
            </p>
          </div>

          <div className="w-full lg:w-72 shrink-0 bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--color-ink-muted)] tabular-nums mb-2">
              <span>Course Progress</span>
              <span className="font-semibold text-[var(--color-ink)]">{pct}%</span>
            </div>
            <div className="h-2 w-full bg-[var(--color-surface-alt)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--color-lime-accent)] rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="text-xs text-[var(--color-ink-muted)] tabular-nums mt-2">
              {completedCount} of {subject.chapters.length} chapters completed
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 bg-[var(--color-surface-alt)] rounded-lg w-fit">
          {(
            [
              { id: 'all', label: 'All Content' },
              { id: 'notes', label: 'Notes' },
              { id: 'video', label: 'Videos' },
              { id: 'textbook', label: 'Textbooks' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white text-[var(--color-ink)] shadow-xs'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-[var(--color-ink-muted)] tabular-nums">
          {subject.chapters.length} {subject.chapters.length === 1 ? 'chapter' : 'chapters'} available
        </div>
      </div>

      {/* Chapter-wise Resource Rows */}
      <div className="space-y-4">
        {subject.chapters.map((chapter) => {
          const isCompleted = completedChapterIds.includes(chapter.id);
          const noteBookmark = getBookmarkKey(classData.level, subject.slug, chapter.id, 'notes');
          const isSaved = bookmarkedItems.includes(noteBookmark);

          return (
            <div
              key={chapter.id}
              className="bg-white border border-[var(--color-line)] rounded-xl overflow-hidden transition-colors hover:border-[var(--color-line-strong)]"
            >
              <div className="p-5 md:p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <button
                    onClick={() => onToggleComplete(chapter.id)}
                    aria-label={isCompleted ? 'Mark chapter incomplete' : 'Mark chapter complete'}
                    className="mt-0.5 shrink-0 cursor-pointer text-[var(--color-ink-muted)] hover:text-[var(--color-lime-deep)] transition-colors"
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--color-lime-deep)]" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                  <div className="space-y-1.5 flex-1">
                    <div className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      Chapter {chapter.number}
                      {isCompleted ? ' · Completed' : ''}
                    </div>
                    <h2 className="text-lg font-semibold text-[var(--color-ink)]">
                      {chapter.title}
                    </h2>
                    <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed max-w-2xl">
                      {chapter.summary}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onToggleBookmark(noteBookmark)}
                  aria-label={isSaved ? 'Remove bookmark' : 'Bookmark chapter'}
                  className={`self-start p-2 rounded-lg border transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[var(--color-lime-wash)] border-[var(--color-lime-accent)] text-[var(--color-lime-darker)]'
                      : 'border-[var(--color-line)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Resource Action Strip */}
              <div className="px-5 md:px-6 py-3.5 bg-[var(--color-surface)] border-t border-[var(--color-line)] grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(filter === 'all' || filter === 'notes') && (
                  <button
                    onClick={() =>
                      onOpenChapter({
                        classLevel: classData.level,
                        subjectSlug: subject.slug,
                        chapterId: chapter.id,
                        mode: 'notes',
                      })
                    }
                    className="flex items-center justify-between gap-3 px-4 py-3 bg-white border border-[var(--color-line)] rounded-lg hover:border-[var(--color-lime-accent)] transition-colors cursor-pointer text-left group"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0" />
                      <span className="text-sm font-medium text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)]">
                        Revision Notes
                      </span>
                    </span>
                    <span className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      {chapter.readTimeMin}m
                    </span>
                  </button>
                )}

                {(filter === 'all' || filter === 'video') && (
                  <button
                    onClick={() =>
                      onOpenChapter({
                        classLevel: classData.level,
                        subjectSlug: subject.slug,
                        chapterId: chapter.id,
                        mode: 'video',
                      })
                    }
                    className="flex items-center justify-between gap-3 px-4 py-3 bg-white border border-[var(--color-line)] rounded-lg hover:border-[var(--color-lime-accent)] transition-colors cursor-pointer text-left group"
                  >
                    <span className="flex items-center gap-2.5">
                      <PlayCircle className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0" />
                      <span className="text-sm font-medium text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)]">
                        Video Lecture
                      </span>
                    </span>
                    <span className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      {formatDuration(chapter.videoDurationSec)}
                    </span>
                  </button>
                )}

                {(filter === 'all' || filter === 'textbook') && (
                  <button
                    onClick={() =>
                      onOpenChapter({
                        classLevel: classData.level,
                        subjectSlug: subject.slug,
                        chapterId: chapter.id,
                        mode: 'textbook',
                      })
                    }
                    className="flex items-center justify-between gap-3 px-4 py-3 bg-white border border-[var(--color-line)] rounded-lg hover:border-[var(--color-lime-accent)] transition-colors cursor-pointer text-left group"
                  >
                    <span className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0" />
                      <span className="text-sm font-medium text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)]">
                        Textbook
                      </span>
                    </span>
                    <span className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      {chapter.textbookPages}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
