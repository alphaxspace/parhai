import { SubjectSlug } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_parhai_study_1798553228702.jpg';

export const SUBJECT_COVERS: Partial<Record<SubjectSlug, { src: string; scale?: boolean }>> = {
  mathematics: {
    src: '/src/assets/images/subject_mathematics_1798553230231.jpg',
  },
  science: {
    src: '/src/assets/images/subject_science_1798553232479.jpg',
    scale: true,
  },
  english: {
    src: '/src/assets/images/subject_english_1798553229681.jpg',
  },
  'social-science': {
    src: '/src/assets/images/subject_social_science_1798553231057.jpg',
  },
};
