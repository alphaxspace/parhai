import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  FileText,
  Lock,
  Play,
  Search,
  Trash2,
} from 'lucide-react';
import { ActiveReaderTarget, ClassLevel, ResourceKind, StudyProgress, SubjectSlug } from '../types';
import {
  ALL_CLASS_LEVELS,
  CURRICULUM,
  formatDuration,
  getAllChaptersFlat,
  getChapterData,
  parseBookmarkKey,
} from '../data/curriculum';
import { TopicDiagram } from './TopicDiagram';
import { NcertBookCover } from './NcertBookCover';

interface ClassesViewProps {
  completedChapterIds: string[];
  onOpenSubject: (classLevel: ClassLevel, subjectSlug: SubjectSlug) => void;
}

export function ClassesView({ completedChapterIds, onOpenSubject }: ClassesViewProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 space-y-10">
      <div className="max-w-2xl">
        <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-2">
          NCERT Syllabus
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
          Classes 6 to 10 NCERT Directory
        </h1>
        <p className="text-[var(--color-ink-secondary)] mt-2.5 leading-relaxed">
          Select any class and subject to open NCERT-aligned chapter-wise revision notes, visual lectures, and textbook chapters.
        </p>
      </div>

      <div className="space-y-6">
        {CURRICULUM.map((cls) => {
          const allChapters = cls.subjects.flatMap((s) => s.chapters);
          const done = allChapters.filter((ch) => completedChapterIds.includes(ch.id)).length;
          return (
            <section
              key={cls.level}
              className="bg-white border border-[var(--color-line)] rounded-xl p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-4 border-b border-[var(--color-line)]">
                <div>
                  <h2 className="text-xl font-bold text-[var(--color-ink)]">{cls.label}</h2>
                  <p className="text-sm text-[var(--color-ink-secondary)] mt-1">{cls.subtitle}</p>
                </div>
                <div className="text-xs text-[var(--color-ink-muted)] tabular-nums shrink-0">
                  {cls.subjects.length} subjects · {done}/{allChapters.length} chapters completed
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {cls.subjects.map((sub) => {
                  const subDone = sub.chapters.filter((ch) =>
                    completedChapterIds.includes(ch.id)
                  ).length;
                  return (
                    <button
                      key={sub.slug}
                      onClick={() => onOpenSubject(cls.level, sub.slug)}
                      className="text-left p-4 rounded-lg bg-[var(--color-surface)] border border-[var(--color-line)] hover:border-[var(--color-lime-accent)] hover:bg-[var(--color-lime-wash)] transition-colors cursor-pointer group"
                    >
                      <div className="text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-darker)]">
                        {sub.name}
                      </div>
                      <div className="text-xs text-[var(--color-ink-muted)] tabular-nums mt-1">
                        {sub.chapters.length} ch · {subDone} done
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

interface ResourceLibraryViewProps {
  mode: ResourceKind;
  defaultClass: ClassLevel;
  isPlusMember: boolean;
  onOpenChapter: (target: ActiveReaderTarget) => void;
}

export function ResourceLibraryView({
  mode,
  defaultClass,
  isPlusMember,
  onOpenChapter,
}: ResourceLibraryViewProps) {
  const [selectedClass, setSelectedClass] = useState<ClassLevel | 'all'>(defaultClass);
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getAllChaptersFlat().filter(({ classData, subject, chapter }) => {
      if (selectedClass !== 'all' && classData.level !== selectedClass) return false;
      if (!q) return true;
      return `${classData.label} ${subject.name} ${chapter.title} ${chapter.summary}`
        .toLowerCase()
        .includes(q);
    });
  }, [selectedClass, query]);

  const meta = {
    notes: {
      title: 'Revision Notes',
      desc: 'Crisp chapter summaries, key formulas, comparison tables, and quick practice quizzes.',
    },
    video: {
      title: 'Video Lessons',
      desc: 'Step-by-step visual lectures with chapter timestamps, synced captions, and optional narration.',
    },
    textbook: {
      title: 'NCERT Textbooks',
      desc: 'Official chapter-wise NCERT textbook reading mode with worked examples, key terms, and solved exercises.',
    },
  }[mode];

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-2">
            Parhai Library
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
            {meta.title}
          </h1>
          <p className="text-[var(--color-ink-secondary)] mt-2.5 leading-relaxed">{meta.desc}</p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${meta.title.toLowerCase()}...`}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[var(--color-line)] rounded-lg text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-lime-deep)] focus:outline-none"
          />
        </div>
      </div>

      {/* Class Filter Tabs */}
      <div className="flex items-center gap-1.5 flex-wrap pb-6 border-b border-[var(--color-line)]">
        <button
          onClick={() => setSelectedClass('all')}
          className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            selectedClass === 'all'
              ? 'bg-[var(--color-lime-accent)] text-[var(--color-ink)] font-semibold'
              : 'bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-alt)]'
          }`}
        >
          All Classes
        </button>
        {ALL_CLASS_LEVELS.map((lvl) => (
          <button
            key={lvl}
            onClick={() => setSelectedClass(lvl)}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedClass === lvl
                ? 'bg-[var(--color-lime-accent)] text-[var(--color-ink)] font-semibold'
                : 'bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-alt)]'
            }`}
          >
            Class {lvl}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="py-16 text-center bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl">
          <p className="text-sm text-[var(--color-ink-secondary)]">
            No chapters match “{query}”. Try clearing the search or choosing another class.
          </p>
        </div>
      ) : mode === 'video' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ classData, subject, chapter }) => (
            <button
              key={chapter.id}
              onClick={() =>
                onOpenChapter({
                  classLevel: classData.level,
                  subjectSlug: subject.slug,
                  chapterId: chapter.id,
                  mode: 'video',
                })
              }
              className="group text-left bg-white border border-[var(--color-line)] rounded-xl overflow-hidden hover:border-[var(--color-lime-accent)] transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full bg-[var(--color-surface)] overflow-hidden">
                <TopicDiagram type={chapter.diagramType} />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-[var(--color-lime-accent)] text-[var(--color-ink)] flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
                    {isPlusMember ? (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-[var(--color-ink)]/85 text-white text-[11px] font-mono tabular-nums rounded">
                  {formatDuration(chapter.videoDurationSec)}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="text-xs text-[var(--color-ink-muted)] tabular-nums mb-1">
                  {classData.label} · {subject.name}
                  {!isPlusMember ? ' · Plus' : ''}
                </div>
                <h3 className="text-base font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)] transition-colors">
                  {chapter.title}
                </h3>
                <p className="text-xs text-[var(--color-ink-muted)] mt-1.5 line-clamp-2 flex-1">
                  {chapter.video.instructor}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(({ classData, subject, chapter }) => (
            <button
              key={chapter.id}
              onClick={() =>
                onOpenChapter({
                  classLevel: classData.level,
                  subjectSlug: subject.slug,
                  chapterId: chapter.id,
                  mode,
                })
              }
              className="group text-left bg-white border border-[var(--color-line)] rounded-xl p-5 hover:border-[var(--color-lime-accent)] transition-colors cursor-pointer flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                  {classData.label} · {subject.name} ·{' '}
                  {mode === 'notes' ? `${chapter.readTimeMin} min read` : chapter.textbookPages}
                </div>
                <h3 className="text-base font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)] transition-colors">
                  {chapter.number}. {chapter.title}
                </h3>
                <p className="text-sm text-[var(--color-ink-secondary)] line-clamp-2">
                  {chapter.summary}
                </p>
              </div>
              <span className="mt-0.5 shrink-0">
                {mode === 'notes' ? (
                  <span className="p-2 rounded-lg bg-[var(--color-surface)] text-[var(--color-lime-deep)] inline-flex group-hover:bg-[var(--color-lime-wash)]">
                    <FileText className="w-4 h-4" />
                  </span>
                ) : (
                  <NcertBookCover
                    classLevel={classData.level}
                    subjectSlug={subject.slug}
                    bookTitle={subject.bookName}
                    subjectName={subject.name}
                    size="sm"
                    className="!w-[64px]"
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface SavedViewProps {
  progress: StudyProgress;
  onOpenChapter: (target: ActiveReaderTarget) => void;
  onRemoveBookmark: (key: string) => void;
  onResetProgress: () => void;
}

export function SavedView({
  progress,
  onOpenChapter,
  onRemoveBookmark,
  onResetProgress,
}: SavedViewProps) {
  const savedEntries = progress.bookmarkedItems
    .map((key) => {
      const parsed = parseBookmarkKey(key);
      if (!parsed) return null;
      const found = getChapterData(parsed.classLevel, parsed.subjectSlug, parsed.chapterId);
      if (!found) return null;
      return { key, ...parsed, ...found };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const recentEntries = progress.recentChapters
    .map((entry) => {
      const found = getChapterData(entry.classLevel, entry.subjectSlug, entry.chapterId);
      if (!found) return null;
      return { ...entry, ...found };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-[var(--color-line)]">
        <div>
          <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-2">
            Personal Library
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
            Saved & Study Progress
          </h1>
          <p className="text-[var(--color-ink-secondary)] mt-2 tabular-nums">
            {progress.completedChapterIds.length} chapters completed · {savedEntries.length} saved items
          </p>
        </div>

        {(progress.completedChapterIds.length > 0 ||
          savedEntries.length > 0 ||
          recentEntries.length > 0) && (
          <button
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--color-ink-muted)] border border-[var(--color-line)] rounded-lg hover:bg-[var(--color-surface)] hover:text-red-700 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Local Data
          </button>
        )}
      </div>

      {/* Bookmarks */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--color-ink)]">Bookmarked Resources</h2>
        {savedEntries.length === 0 ? (
          <div className="p-8 bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl text-center">
            <Bookmark className="w-5 h-5 text-[var(--color-ink-muted)] mx-auto mb-2" />
            <p className="text-sm text-[var(--color-ink-secondary)]">
              You have not saved any notes, videos, or textbooks yet. Click Save on any chapter to keep it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedEntries.map((item) => (
              <div
                key={item.key}
                className="bg-white border border-[var(--color-line)] rounded-xl p-5 flex items-start justify-between gap-4"
              >
                <button
                  onClick={() =>
                    onOpenChapter({
                      classLevel: item.classLevel,
                      subjectSlug: item.subjectSlug,
                      chapterId: item.chapterId,
                      mode: item.mode,
                    })
                  }
                  className="text-left flex-1 cursor-pointer group"
                >
                  <div className="text-xs text-[var(--color-ink-muted)] capitalize mb-1">
                    {item.classData.label} · {item.subject.name} · {item.mode}
                  </div>
                  <div className="text-base font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)]">
                    {item.chapter.title}
                  </div>
                </button>
                <button
                  onClick={() => onRemoveBookmark(item.key)}
                  aria-label="Remove bookmark"
                  className="p-2 text-[var(--color-lime-deep)] hover:bg-[var(--color-surface)] rounded-lg cursor-pointer"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recently Opened */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--color-ink)]">Recently Studied</h2>
        {recentEntries.length === 0 ? (
          <p className="text-sm text-[var(--color-ink-muted)]">
            Chapters you open will appear here for quick continuation.
          </p>
        ) : (
          <div className="divide-y divide-[var(--color-line)] border border-[var(--color-line)] rounded-xl bg-white overflow-hidden">
            {recentEntries.map((item) => {
              const done = progress.completedChapterIds.includes(item.chapterId);
              return (
                <button
                  key={`${item.chapterId}-${item.mode}`}
                  onClick={() =>
                    onOpenChapter({
                      classLevel: item.classLevel,
                      subjectSlug: item.subjectSlug,
                      chapterId: item.chapterId,
                      mode: item.mode,
                    })
                  }
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 hover:bg-[var(--color-surface)] transition-colors cursor-pointer text-left"
                >
                  <div>
                    <div className="text-xs text-[var(--color-ink-muted)] capitalize">
                      {item.classData.label} · {item.subject.name} · {item.mode}
                      {done ? ' · Completed' : ''}
                    </div>
                    <div className="text-sm font-semibold text-[var(--color-ink)] mt-0.5 flex items-center gap-1.5">
                      {done && <CheckCircle2 className="w-4 h-4 text-[var(--color-lime-deep)]" />}
                      {item.chapter.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--color-ink-muted)] shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
