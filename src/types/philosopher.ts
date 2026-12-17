import type { SemesterNumber } from './duSuite';

export type PhilosopherTradition = 'Indian' | 'Western' | 'Asian & Comparative';

export interface PhilosopherWork {
  title: string;
  yearOrEra: string;
  easySummary: string;
  easySummaryHi: string;
}

export interface PhilosopherConcept {
  term: string;
  plainMeaning: string;
  deepSignificance: string;
  simpleHi: string;
}

export interface PhilosopherCourseLink {
  courseId: string;
  code: string;
  title: string;
}

export interface PhilosopherProfile {
  id: string;
  semester: SemesterNumber;
  name: string;
  era: string;
  region: string;
  tradition: PhilosopherTradition;
  school: string;
  tagline: string;
  taglineHi: string;
  relatedCourses: PhilosopherCourseLink[];
  lifeAndContext: string;
  lifeAndContextHi: string;
  majorWorks: PhilosopherWork[];
  coreIdeas: string;
  coreIdeasHi: string;
  majorConcepts: PhilosopherConcept[];
  contributions: string;
  contributionsHi: string;
  trivia: string[];
  triviaHi: string[];
  memorableQuote?: {
    text: string;
    source: string;
  };
}
