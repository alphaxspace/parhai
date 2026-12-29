export type ClassLevel = 6 | 7 | 8 | 9 | 10;

export type SubjectSlug =
  | 'mathematics'
  | 'science'
  | 'english'
  | 'social-science'
  | 'computer-science';

export type ResourceKind = 'notes' | 'video' | 'textbook';

export type MembershipPlan = 'free' | 'monthly' | 'annual';

export type AppView =
  | 'home'
  | 'classes'
  | 'notes'
  | 'videos'
  | 'textbooks'
  | 'saved'
  | 'doubts'
  | 'membership'
  | 'subject'
  | 'reader';

export interface DoubtContext {
  classLevel: ClassLevel;
  subjectSlug: SubjectSlug;
  chapterTitle?: string;
}

export type DiagramType =
  | 'parabola'
  | 'fractions'
  | 'angles'
  | 'circuit'
  | 'photosynthesis'
  | 'cell'
  | 'prism'
  | 'atom'
  | 'motion'
  | 'water-cycle'
  | 'grammar'
  | 'poem'
  | 'globe'
  | 'timeline'
  | 'constitution'
  | 'algorithm'
  | 'binary'
  | 'network'
  | 'trigonometry'
  | 'statistics';

export interface NoteSection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
  formula?: {
    label: string;
    expression: string;
    meaning: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface VideoSegment {
  timeSec: number;
  title: string;
  caption: string;
  keyPoint: string;
  formula?: string;
}

export interface TextbookSection {
  number: string;
  heading: string;
  paragraphs: string[];
  example?: {
    title: string;
    problem: string;
    solution: string;
  };
}

export interface TextbookExercise {
  question: string;
  solution: string;
}

export interface ChapterData {
  id: string;
  number: number;
  title: string;
  summary: string;
  readTimeMin: number;
  videoDurationSec: number;
  textbookPages: string;
  diagramType: DiagramType;
  notes: {
    overview: string;
    sections: NoteSection[];
    examTips: string[];
    quiz: QuizQuestion[];
  };
  video: {
    title: string;
    instructor: string;
    segments: VideoSegment[];
  };
  textbook: {
    bookTitle: string;
    chapterLabel: string;
    objectives: string[];
    sections: TextbookSection[];
    keyTerms: { term: string; definition: string }[];
    exercises: TextbookExercise[];
  };
}

export interface SubjectData {
  slug: SubjectSlug;
  name: string;
  bookName: string;
  description: string;
  coverImage?: string;
  scaleImage?: boolean;
  chapters: ChapterData[];
}

export interface ClassData {
  level: ClassLevel;
  label: string;
  subtitle: string;
  subjects: SubjectData[];
}

export interface ActiveReaderTarget {
  classLevel: ClassLevel;
  subjectSlug: SubjectSlug;
  chapterId: string;
  mode: ResourceKind;
}

export interface StudyProgress {
  completedChapterIds: string[];
  bookmarkedItems: string[]; // format: `${classLevel}:${subjectSlug}:${chapterId}:${mode}`
  recentChapters: {
    classLevel: ClassLevel;
    subjectSlug: SubjectSlug;
    chapterId: string;
    mode: ResourceKind;
    timestamp: number;
  }[];
  lastClass: ClassLevel;
  membershipPlan: MembershipPlan;
  membershipActivatedAt?: number;
}

export interface SearchHit {
  classLevel: ClassLevel;
  classLabel: string;
  subjectSlug: SubjectSlug;
  subjectName: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  summary: string;
  mode: ResourceKind;
}
