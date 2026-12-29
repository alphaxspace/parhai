import { ClassData, ClassLevel, ResourceKind, SearchHit, SubjectData, SubjectSlug, ChapterData } from '../types';
import { SUBJECT_COVERS } from './assets';
import { CLASSES_6_TO_8 } from './classes6to8';
import { CLASSES_9_TO_10 } from './classes9to10';
import { EXTRA_NCERT_CHAPTERS } from './extraChapters';
import { FULL_SYLLABUS_CHAPTERS } from './syllabusCatalog';
import { EXTRA_MISSING_CHAPTERS } from './missingChapters';
import { expandChapterToTwelvePages } from './deepContentEngine';

export const CURRICULUM: ClassData[] = [...CLASSES_6_TO_8, ...CLASSES_9_TO_10].map((cls) => ({
  ...cls,
  subjects: cls.subjects.map((sub) => {
    const cover = SUBJECT_COVERS[sub.slug];
    const extras = EXTRA_NCERT_CHAPTERS.filter(
      (e) => e.classLevel === cls.level && e.subjectSlug === sub.slug
    ).map((e) => e.chapter);
    const catalogExtras = FULL_SYLLABUS_CHAPTERS.filter(
      (e) => e.classLevel === cls.level && e.subjectSlug === sub.slug
    ).map((e) => e.chapter);
    const missingExtras = EXTRA_MISSING_CHAPTERS.filter(
      (e) => e.classLevel === cls.level && e.subjectSlug === sub.slug
    ).map((e) => e.chapter);

    // Deduplicate by chapter number, giving priority to richly hand-authored flagship chapters
    const byNumber = new Map<number, ChapterData>();
    for (const ch of [...sub.chapters, ...extras, ...catalogExtras, ...missingExtras]) {
      if (!byNumber.has(ch.number)) {
        byNumber.set(ch.number, ch);
      }
    }
    const chapters = Array.from(byNumber.values())
      .sort((a, b) => a.number - b.number)
      .map((ch) => expandChapterToTwelvePages(ch, cls.level, sub.slug));
    return {
      ...sub,
      coverImage: cover?.src,
      scaleImage: cover?.scale,
      chapters,
    };
  }),
}));

export const ALL_CLASS_LEVELS: ClassLevel[] = [6, 7, 8, 9, 10];

export function getClassData(level: ClassLevel): ClassData {
  return CURRICULUM.find((c) => c.level === level) ?? CURRICULUM[4];
}

export function getSubjectData(level: ClassLevel, slug: SubjectSlug): SubjectData | undefined {
  return getClassData(level).subjects.find((s) => s.slug === slug);
}

export function getChapterData(
  level: ClassLevel,
  slug: SubjectSlug,
  chapterId: string
): { classData: ClassData; subject: SubjectData; chapter: ChapterData } | undefined {
  const classData = getClassData(level);
  const subject = classData.subjects.find((s) => s.slug === slug);
  const chapter = subject?.chapters.find((ch) => ch.id === chapterId);
  if (!subject || !chapter) return undefined;
  return { classData, subject, chapter };
}

export function getBookmarkKey(
  classLevel: ClassLevel,
  subjectSlug: SubjectSlug,
  chapterId: string,
  mode: ResourceKind
): string {
  return `${classLevel}:${subjectSlug}:${chapterId}:${mode}`;
}

export function parseBookmarkKey(key: string): {
  classLevel: ClassLevel;
  subjectSlug: SubjectSlug;
  chapterId: string;
  mode: ResourceKind;
} | null {
  const parts = key.split(':');
  if (parts.length !== 4) return null;
  const classLevel = Number(parts[0]) as ClassLevel;
  const subjectSlug = parts[1] as SubjectSlug;
  const chapterId = parts[2];
  const mode = parts[3] as ResourceKind;
  if (!ALL_CLASS_LEVELS.includes(classLevel)) return null;
  return { classLevel, subjectSlug, chapterId, mode };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function searchCurriculum(query: string, filterClass?: ClassLevel | 'all'): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];

  for (const cls of CURRICULUM) {
    if (filterClass && filterClass !== 'all' && cls.level !== filterClass) continue;
    for (const sub of cls.subjects) {
      for (const ch of sub.chapters) {
        const hay = `${cls.label} ${sub.name} ${ch.title} ${ch.summary} ${ch.textbook.bookTitle}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            classLevel: cls.level,
            classLabel: cls.label,
            subjectSlug: sub.slug,
            subjectName: sub.name,
            chapterId: ch.id,
            chapterNumber: ch.number,
            chapterTitle: ch.title,
            summary: ch.summary,
            mode: 'notes',
          });
        }
      }
    }
  }
  return hits;
}

export function getCurriculumStats() {
  const totalClasses = CURRICULUM.length;
  const totalSubjects = CURRICULUM.reduce((acc, c) => acc + c.subjects.length, 0);
  const totalChapters = CURRICULUM.reduce(
    (acc, c) => acc + c.subjects.reduce((sAcc, s) => sAcc + s.chapters.length, 0),
    0
  );
  return {
    totalClasses,
    totalSubjects,
    totalChapters,
    totalTextbooks: totalSubjects,
  };
}

export function getAllChaptersFlat() {
  const items: {
    classData: ClassData;
    subject: SubjectData;
    chapter: ChapterData;
  }[] = [];
  for (const classData of CURRICULUM) {
    for (const subject of classData.subjects) {
      for (const chapter of subject.chapters) {
        items.push({ classData, subject, chapter });
      }
    }
  }
  return items;
}
