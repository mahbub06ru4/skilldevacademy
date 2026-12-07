// Content data models for EPS Korean Mastery 180 (master prompt section 23).
// Every item has a stable id, a source reference and a verification status. Nothing is shown as authoritative
// unless its status is 'verified'.

export type VerificationStatus = 'draft' | 'reviewed-korean' | 'reviewed-bangla' | 'verified';
export type Textbook = 'book1' | 'book2' | 'supplementary';
export type SourceKind = 'official' | 'original' | 'supplementary';

/** A unit of the official standard textbook (units 1 to 60). */
export interface OfficialUnit {
  id: string; // u01 .. u60
  unit: number;
  book: 1 | 2;
  themeKo: string;
  themeEn: string;
  titleKo: string;
  titleEn: string;
  /** true when the English title is printed in the textbook; false when it is ours. */
  titleEnOfficial: boolean;
  culture: string; // culture and information topic as printed
  plannedMonth: number; // draft allocation, see docs/CURRICULUM_180_DAYS.md
}

/** The four preliminary items that precede unit 1. */
export interface PrepItem { id: string; titleKo: string; titleEn: string }

export interface SourceRef { sourceId: string; kind: SourceKind; note?: string }

export interface CurriculumItem {
  id: string;
  title: string;
  month: number;
  day: number;
  textbook: Textbook;
  /** Official unit ids (u01..u60) or prep ids this lesson covers. Drives the coverage report. */
  officialUnitIds: string[];
  category: string;
  learningObjectives: string[];
  vocabularyIds: string[];
  grammarIds: string[];
  questionIds: string[];
  sourceReferences: SourceRef[];
  verification: VerificationStatus;
}

export interface VocabularyEntry {
  id: string;
  ko: string;
  /** Pronunciation as written in Hangul, where it differs from the spelling. */
  koPronunciation?: string;
  romanization: string; // secondary support only
  bn: string;
  en: string;
  category: string;
  example: { ko: string; bn: string; en: string };
  audioId: string | null;
  related: string[];
  unitId: string | null;
  source: SourceRef;
  verification: VerificationStatus;
}

export interface GrammarPoint {
  id: string;
  name: string;
  form: string;
  bn: string;
  en: string;
  whenToUse: string;
  examples: { ko: string; bn: string; en: string; kind: 'positive' | 'negative' | 'question' }[];
  commonMistakes: string[];
  unitId: string | null;
  source: SourceRef;
  verification: VerificationStatus;
}

export type QuestionSkill = 'reading' | 'listening' | 'vocabulary' | 'grammar' | 'hangul' | 'safety' | 'culture';
export type QuestionOrigin = 'official-sample' | 'practice';

export interface ExamQuestion {
  id: string;
  skill: QuestionSkill;
  /** Official grouping used by the exam engine, e.g. 'vocabulary-grammar', 'practical-data', 'sound-notation'. */
  category: string;
  prompt: string;
  imageId: string | null;
  audioId: string | null;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanationBn: string;
  explanationEn: string;
  difficulty: 1 | 2 | 3;
  unitId: string | null;
  /** Only verified official sample questions may be 'official-sample'. Everything we write is 'practice'. */
  origin: QuestionOrigin;
  source: SourceRef;
  verification: VerificationStatus;
}

export type AudioVerification = 'missing' | 'recorded-unverified' | 'verified';
export interface AudioItem {
  id: string;
  ko: string;
  file: string | null; // null = no recording exists
  source: string;
  licence: string;
  relatedLesson: string | null;
  transcript: string;
  verification: AudioVerification;
}

export interface ImageItem { id: string; file: string | null; altKo: string; altBn: string; source: string; licence: string; verification: VerificationStatus }

export interface ExamProfile {
  id: 'regular-eps-topik' | 'special-eps-topik';
  name: string;
  version: string;
  effectiveDate: string | null; // null: the official page shows no date
  lastVerified: string; // ISO date
  sourceUrls: string[];
  totalQuestions: number;
  totalMarks: number;
  totalMinutes: number;
  sections: { id: 'reading' | 'listening'; questions: number; marks: number; minutes: number; questionTypes: string[] }[];
  notes: string[];
  passRule: string;
}
