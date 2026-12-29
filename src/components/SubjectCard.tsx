import { ClassLevel, SubjectData } from '../types';
import { NcertBookCover } from './NcertBookCover';

interface SubjectCardProps {
  classLevel: ClassLevel;
  subject: SubjectData;
  completedCount: number;
  onOpen: () => void;
}

export function SubjectCard({
  classLevel,
  subject,
  completedCount,
  onOpen,
}: SubjectCardProps) {
  const total = subject.chapters.length;
  const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <button
      onClick={onOpen}
      className="group text-left bg-white border border-[var(--color-line)] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[var(--color-lime-accent)] hover:shadow-[0_6px_20px_-10px_rgba(20,33,18,0.16)] cursor-pointer"
    >
      {/* NCERT Textbook Cover Display Stage */}
      <div className="w-full py-6 px-4 bg-[var(--color-surface)] border-b border-[var(--color-line)] flex items-center justify-center">
        <NcertBookCover
          classLevel={classLevel}
          subjectSlug={subject.slug}
          bookTitle={subject.bookName}
          subjectName={subject.name}
          size="md"
          className="group-hover:-translate-y-1"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="text-xs text-[var(--color-ink-muted)] tabular-nums mb-1.5">
          NCERT · {total} {total === 1 ? 'Chapter' : 'Chapters'} · Notes, Video & Book
        </div>

        <h3 className="text-lg font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)] transition-colors">
          {subject.name}
        </h3>

        <p className="text-sm text-[var(--color-ink-secondary)] mt-1.5 line-clamp-2 flex-1">
          {subject.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[var(--color-line)]">
          <div className="flex items-center justify-between text-xs text-[var(--color-ink-muted)] tabular-nums mb-2">
            <span>Progress</span>
            <span>
              {completedCount}/{total} completed
            </span>
          </div>
          <div className="h-1.5 w-full bg-[var(--color-surface-alt)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-lime-accent)] rounded-full transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </button>
  );
}
