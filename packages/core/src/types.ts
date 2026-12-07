// Language-agnostic content and progress types shared by all SkillDev language apps.

export type Verification = 'verified' | 'needs-review';

export interface ExampleSentence {
  text: string;
  reading: string; // Pinyin / romaji / romanization / IPA, depending on the language
  en: string;
  bn: string;
  audioId: string | null; // null = no recording yet; the app may fall back to labelled synthetic speech
}

export interface VocabItem {
  id: string;
  text: string; // target-language written form (e.g. 你好)
  reading: string; // e.g. Pinyin with tone marks
  en: string;
  bn: string;
  bnPron: string; // supplementary only
  category: string;
  audioId: string | null;
  example: ExampleSentence;
  sourceId: string; // reference into content/SOURCES.md
  verification: Verification;
  extra?: Record<string, unknown>; // language-specific fields (tones, gender, ...)
}

export interface AudioEntry {
  id: string;
  file: string; // path relative to public/
  kind: 'recording' | 'tts-generated';
  sourceId: string;
}

export interface AnswerRecord {
  correct: boolean;
  response: string;
}

export interface LessonProgress {
  lessonId: string;
  day: number;
  startedAt: number;
  updatedAt: number;
  viewedSections: string[];
  answers: Record<string, AnswerRecord>;
  speakingConfirmed: boolean;
  completedAt?: number;
  bestScore: number; // best completion-assessment percentage
}

export interface QuizAttempt {
  id: string;
  scopeId: string;
  takenAt: number;
  score: number;
  max: number;
  /** Optional exam detail: [correct, total] per skill, and ids of wrongly answered questions. */
  bySkill?: Record<string, [number, number]>;
  wrongIds?: string[];
  /** Ids of correctly answered questions (lets a later right answer clear an earlier mistake). */
  rightIds?: string[];
}

export interface SrsCard {
  itemId: string;
  dueAt: number;
  intervalDays: number;
  ease: number;
  reps: number;
  lastReviewedAt?: number;
}
