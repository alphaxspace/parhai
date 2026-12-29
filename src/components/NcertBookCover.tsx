import { ClassLevel, SubjectData, SubjectSlug } from '../types';

interface NcertBookCoverProps {
  classLevel: ClassLevel;
  subjectSlug: SubjectSlug;
  bookTitle: string;
  subjectName: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ROMAN_CLASS: Record<ClassLevel, string> = {
  6: 'VI',
  7: 'VII',
  8: 'VIII',
  9: 'IX',
  10: 'X',
};

const COVER_THEME: Record<
  SubjectSlug,
  {
    bg: string;
    spine: string;
    band: string;
    accent: string;
    ink: string;
    subtitle: string;
  }
> = {
  mathematics: {
    bg: '#FCFEF7',
    spine: '#4D7C0F',
    band: '#ECFCCB',
    accent: '#65A30D',
    ink: '#1A2E05',
    subtitle: 'Textbook in Mathematics',
  },
  science: {
    bg: '#F8FDF9',
    spine: '#15803D',
    band: '#DCFCE7',
    accent: '#16A34A',
    ink: '#14532D',
    subtitle: 'Textbook in Science',
  },
  english: {
    bg: '#FAFBF7',
    spine: '#3F6212',
    band: '#E9F1DB',
    accent: '#4D7C0F',
    ink: '#1E2D16',
    subtitle: 'Textbook in English',
  },
  'social-science': {
    bg: '#F6FAF9',
    spine: '#115E59',
    band: '#DDF0ED',
    accent: '#0F766E',
    ink: '#134E4A',
    subtitle: 'Social Science Textbook',
  },
  'computer-science': {
    bg: '#F8FAF8',
    spine: '#1F2E1E',
    band: '#E7EFE2',
    accent: '#65A30D',
    ink: '#142112',
    subtitle: 'Information & Communication Tech.',
  },
};

function CoverArtwork({ slug, accent, ink }: { slug: SubjectSlug; accent: string; ink: string }) {
  if (slug === 'mathematics') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-full" aria-hidden="true">
        <line x1="12" y1="62" x2="108" y2="62" stroke={ink} strokeOpacity="0.25" strokeWidth="1" />
        <line x1="34" y1="10" x2="34" y2="68" stroke={ink} strokeOpacity="0.25" strokeWidth="1" />
        <path d="M18 14 Q60 92 102 14" fill="none" stroke={accent} strokeWidth="2.2" />
        <polygon points="56,58 98,58 98,26" fill={accent} fillOpacity="0.16" stroke={ink} strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="60" cy="53" r="2.8" fill={ink} />
        <circle cx="34" cy="36" r="2.4" fill={accent} />
      </svg>
    );
  }
  if (slug === 'science') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-full" aria-hidden="true">
        <ellipse cx="60" cy="38" rx="34" ry="13" fill="none" stroke={accent} strokeWidth="1.5" />
        <ellipse cx="60" cy="38" rx="34" ry="13" transform="rotate(60 60 38)" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="1.2" />
        <ellipse cx="60" cy="38" rx="34" ry="13" transform="rotate(-60 60 38)" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="60" cy="38" r="5.5" fill={accent} />
        <circle cx="94" cy="38" r="2.8" fill={ink} />
        <circle cx="43" cy="55" r="2.5" fill={accent} />
      </svg>
    );
  }
  if (slug === 'english') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-full" aria-hidden="true">
        <path d="M60 18 C46 14 28 16 18 22 L18 58 C28 52 46 50 60 56 C74 50 92 52 102 58 L102 22 C92 16 74 14 60 18 Z" fill={accent} fillOpacity="0.14" stroke={ink} strokeOpacity="0.55" strokeWidth="1.3" />
        <line x1="60" y1="18" x2="60" y2="56" stroke={ink} strokeOpacity="0.5" strokeWidth="1.2" />
        <line x1="28" y1="30" x2="50" y2="28" stroke={accent} strokeWidth="1.5" />
        <line x1="28" y1="39" x2="48" y2="37" stroke={ink} strokeOpacity="0.28" strokeWidth="1.3" />
        <line x1="70" y1="28" x2="92" y2="30" stroke={accent} strokeWidth="1.5" />
        <line x1="72" y1="37" x2="92" y2="39" stroke={ink} strokeOpacity="0.28" strokeWidth="1.3" />
      </svg>
    );
  }
  if (slug === 'social-science') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-full" aria-hidden="true">
        <circle cx="60" cy="38" r="26" fill={accent} fillOpacity="0.14" stroke={ink} strokeOpacity="0.55" strokeWidth="1.3" />
        <ellipse cx="60" cy="38" rx="12" ry="26" fill="none" stroke={accent} strokeWidth="1.2" />
        <line x1="34" y1="38" x2="86" y2="38" stroke={accent} strokeWidth="1.2" />
        <path d="M39 24 Q60 30 81 24" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1" />
        <path d="M39 52 Q60 46 81 52" fill="none" stroke={ink} strokeOpacity="0.35" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 76" className="w-full h-full" aria-hidden="true">
      <rect x="28" y="14" width="64" height="42" rx="4" fill="#FFFFFF" stroke={ink} strokeOpacity="0.5" strokeWidth="1.3" />
      <rect x="36" y="22" width="24" height="6" rx="1.5" fill={accent} />
      <rect x="36" y="33" width="44" height="4" rx="1" fill={ink} strokeOpacity="0.15" fillOpacity="0.22" />
      <rect x="36" y="41" width="34" height="4" rx="1" fill={ink} fillOpacity="0.15" />
      <line x1="48" y1="62" x2="72" y2="62" stroke={ink} strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Clean, realistic NCERT textbook cover with authentic spine, title, Roman-numeral class,
 * and subject-specific geometric line artwork (zero garbled raster text).
 */
export function NcertBookCover({
  classLevel,
  subjectSlug,
  bookTitle,
  subjectName,
  size = 'md',
  className = '',
}: NcertBookCoverProps) {
  const theme = COVER_THEME[subjectSlug];
  const roman = ROMAN_CLASS[classLevel];

  const cleanTitle = bookTitle
    .replace(/\s*—\s*NCERT.*$/i, '')
    .replace(/\s*\(NCERT.*\)$/i, '')
    .trim();

  const widthClass =
    size === 'sm' ? 'w-[126px]' : size === 'lg' ? 'w-[196px]' : 'w-[152px]';

  return (
    <div
      className={`relative aspect-[3/4] ${widthClass} rounded-r-[7px] rounded-l-[2px] border border-[var(--color-line-strong)] overflow-hidden flex flex-col justify-between select-none transition-transform duration-200 shadow-[4px_8px_18px_-8px_rgba(20,33,18,0.28),1px_0_0_0_#d5ded0] ${className}`}
      style={{ backgroundColor: theme.bg }}
      aria-label={`NCERT Class ${classLevel} ${subjectName} textbook cover: ${cleanTitle}`}
    >
      {/* Binding Spine */}
      <div
        className="absolute left-0 inset-y-0 w-[9px]"
        style={{ backgroundColor: theme.spine }}
      />
      <div className="absolute left-[9px] inset-y-0 w-[2px] bg-black/10" />

      {/* Top Imprint Band */}
      <div
        className="relative pl-4 pr-2.5 pt-2.5 pb-2 border-b border-black/8 flex items-center justify-between"
        style={{ backgroundColor: theme.band }}
      >
        <span
          className="font-mono text-[8.5px] font-semibold tracking-[0.06em]"
          style={{ color: theme.ink }}
        >
          {classLevel <= 9 ? 'NCERT · NEW' : 'NCERT'}
        </span>
        <span
          className="font-mono text-[8.5px] font-medium tabular-nums"
          style={{ color: theme.ink }}
        >
          CLASS {roman}
        </span>
      </div>

      {/* Main Title */}
      <div className="relative pl-4 pr-2.5 pt-2.5">
        <div
          className={`font-[var(--font-display)] font-bold leading-[1.12] tracking-tight ${
            size === 'sm' ? 'text-[11px]' : size === 'lg' ? 'text-[15px]' : 'text-[12.5px]'
          }`}
          style={{ color: theme.ink }}
        >
          {cleanTitle}
        </div>
        <div
          className="text-[8.5px] leading-tight mt-1 opacity-75 line-clamp-1"
          style={{ color: theme.ink }}
        >
          {theme.subtitle}
        </div>
      </div>

      {/* Center Minimalist Illustration */}
      <div className="relative pl-3.5 pr-2 my-1 flex-1 min-h-0 flex items-center">
        <CoverArtwork slug={subjectSlug} accent={theme.accent} ink={theme.ink} />
      </div>

      {/* Bottom Footer Rule */}
      <div className="relative pl-4 pr-2.5 pb-2.5 pt-1.5 border-t border-black/6 flex items-center justify-between">
        <span className="text-[7.5px] font-medium tracking-wide opacity-65" style={{ color: theme.ink }}>
          Class {classLevel}
        </span>
        <span
          className="h-[3px] w-7 rounded-full"
          style={{ backgroundColor: theme.accent }}
        />
      </div>
    </div>
  );
}

interface NcertHeroShelfProps {
  classLevel: ClassLevel;
  subjects: SubjectData[];
  onOpenTextbook: (subjectSlug: SubjectSlug) => void;
}

export function NcertHeroShelf({
  classLevel,
  subjects,
  onOpenTextbook,
}: NcertHeroShelfProps) {
  const featured = subjects.slice(0, 4);

  return (
    <div className="w-full h-full min-h-[290px] lg:min-h-[350px] rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 md:p-7 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--color-line)]">
        <div>
          <div className="text-xs font-semibold text-[var(--color-lime-deep)]">
            Official NCERT Edition
          </div>
          <div className="text-sm font-semibold text-[var(--color-ink)] mt-0.5">
            Class {classLevel} Textbooks
          </div>
        </div>
        <span className="text-xs text-[var(--color-ink-muted)] tabular-nums">
          {subjects.length} books
        </span>
      </div>

      {/* Crisp 2x2 clickable NCERT cover gallery */}
      <div className="grid grid-cols-2 gap-4 sm:gap-5 py-5 justify-items-center items-center flex-1">
        {featured.map((sub) => (
          <button
            key={`${classLevel}-${sub.slug}`}
            onClick={() => onOpenTextbook(sub.slug)}
            title={`Open NCERT ${sub.bookName}`}
            className="group cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--color-lime-deep)] rounded-md transition-transform duration-200 hover:-translate-y-1"
          >
            <NcertBookCover
              classLevel={classLevel}
              subjectSlug={sub.slug}
              bookTitle={sub.bookName}
              subjectName={sub.name}
              size="sm"
            />
          </button>
        ))}
      </div>

      <div className="text-[11px] text-[var(--color-ink-muted)] text-center pt-2 border-t border-[var(--color-line)]">
        Click any NCERT cover to read chapter-wise
      </div>
    </div>
  );
}
