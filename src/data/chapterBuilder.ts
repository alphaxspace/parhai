import { ChapterData, DiagramType, NoteSection, QuizQuestion, TextbookExercise, TextbookSection } from '../types';

export interface RichChapterInput {
  id: string;
  number: number;
  title: string;
  summary: string;
  bookTitle: string;
  diagramType: DiagramType;
  readTimeMin: number;
  videoDurationSec: number;
  textbookPages: string;
  instructor: string;
  overview: string;
  sections: {
    heading: string;
    noteParagraphs: string[];
    bullets: string[];
    formula?: { label: string; expression: string; meaning: string };
    table?: { headers: string[]; rows: string[][] };
    textbookParagraphs: string[];
    example?: { title: string; problem: string; solution: string };
  }[];
  objectives: string[];
  examTips: string[];
  keyTerms: { term: string; definition: string }[];
  exercises: TextbookExercise[];
  quiz: Omit<QuizQuestion, 'id'>[];
}

export function buildRichChapter(input: RichChapterInput): ChapterData {
  const noteSections: NoteSection[] = input.sections.map((s, idx) => ({
    id: `${input.id}-s${idx + 1}`,
    heading: s.heading,
    body: s.noteParagraphs,
    bullets: s.bullets,
    formula: s.formula,
    table: s.table,
  }));

  const textbookSections: TextbookSection[] = input.sections.map((s, idx) => ({
    number: `${input.number}.${idx + 1}`,
    heading: s.heading,
    paragraphs: s.textbookParagraphs,
    example: s.example,
  }));

  const segStep = Math.floor(input.videoDurationSec / input.sections.length);

  return {
    id: input.id,
    number: input.number,
    title: input.title,
    summary: input.summary,
    readTimeMin: input.readTimeMin,
    videoDurationSec: input.videoDurationSec,
    textbookPages: input.textbookPages,
    diagramType: input.diagramType,
    notes: {
      overview: input.overview,
      sections: noteSections,
      examTips: input.examTips,
      quiz: input.quiz.map((q, idx) => ({ ...q, id: `${input.id}-q${idx + 1}` })),
    },
    video: {
      title: `${input.title} — Full Concept Lecture`,
      instructor: input.instructor,
      segments: input.sections.map((s, idx) => ({
        timeSec: idx * segStep,
        title: s.heading,
        caption: s.noteParagraphs[0],
        keyPoint: s.bullets[0] || s.heading,
        formula: s.formula?.expression,
      })),
    },
    textbook: {
      bookTitle: input.bookTitle,
      chapterLabel: `Chapter ${input.number}`,
      objectives: input.objectives,
      sections: textbookSections,
      keyTerms: input.keyTerms,
      exercises: input.exercises,
    },
  };
}
