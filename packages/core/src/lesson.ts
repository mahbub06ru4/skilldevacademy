import type { AnswerRecord, ExampleSentence, LessonProgress, Verification } from './types';
import type { Skill } from './curriculum';

/** Bilingual text: English and Bangla explanation. */
export interface Bi { en: string; bn: string }

export type QuestionKind = 'mcq' | 'typed' | 'order';

export interface Question {
  id: string;
  kind: QuestionKind;
  skill: Skill;
  prompt: Bi;
  audioText?: string; // target-language text to speak for listening items
  options?: string[]; // mcq
  tokens?: string[]; // order: tokens presented (shuffled)
  /** mcq: [the correct option]; typed: accepted answers; order: tokens in the correct order. */
  answer: string[];
  explanation: Bi;
}

export interface LessonExample extends ExampleSentence { id: string }
export interface SpeakingPrompt { id: string; prompt: Bi; target: string; reading: string; en: string; bn: string }

export interface Lesson {
  id: string;
  dayId: string; // curriculum day id
  day: number;
  title: Bi;
  reviewStatus: Verification;
  objectives: Bi[];
  revision: { summary: Bi; items: Bi[] } | null; // null only for Day 1
  introduction: Bi;
  theory: { heading: Bi; body: Bi }[];
  vocabIds: string[];
  pronunciation: { heading: Bi; body: Bi; examples?: string[] }[];
  characters: { text: string; reading: string; note: Bi }[];
  grammar: { id: string; heading: Bi; body: Bi; examples?: string[] }[];
  examples: LessonExample[];
  explanation: Bi; // sections 10 and 11: English and Bangla explanation
  audioPractice: { instruction: Bi; vocabIds: string[] };
  listening: Question[];
  speaking: SpeakingPrompt[];
  reading: { passage: { text: string; reading: string; en: string; bn: string }; questions: Question[] };
  writing: Question[];
  quiz: Question[];
  homework: Bi[];
  assessment: Question[]; // lesson completion assessment
  completion: { assessmentPassPct: number; exercisePassPct: number };
}

/** The 19 required lesson sections, in order. */
export const SECTION_KEYS = [
  'objectives', 'revision', 'introduction', 'theory', 'vocabulary', 'pronunciation', 'characters', 'grammar',
  'examples', 'explanationEn', 'explanationBn', 'audioPractice', 'listening', 'speaking', 'reading', 'writing',
  'quiz', 'homework', 'assessment',
] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

export const SECTION_LABELS: Record<SectionKey, string> = {
  objectives: 'Learning objectives', revision: 'Previous lesson revision', introduction: 'New concept', theory: 'Theory and definitions',
  vocabulary: 'Vocabulary', pronunciation: 'Pronunciation', characters: 'Character explanation', grammar: 'Grammar and language notes',
  examples: 'Example sentences', explanationEn: 'English explanation', explanationBn: 'Bangla explanation', audioPractice: 'Audio practice',
  listening: 'Listening exercise', speaking: 'Speaking exercise', reading: 'Reading exercise', writing: 'Writing exercise',
  quiz: 'Interactive quiz', homework: 'Homework', assessment: 'Completion assessment',
};

export type Normalizer = (s: string) => string;
export const defaultNormalize: Normalizer = (s) => s.normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');

/** Validate a learner response against a question's verified answer key. */
export function checkAnswer(q: Question, response: string | string[], normalize: Normalizer = defaultNormalize): boolean {
  if (q.kind === 'order') {
    const r = Array.isArray(response) ? response : [];
    return r.length === q.answer.length && r.every((t, i) => normalize(t) === normalize(q.answer[i]));
  }
  const r = normalize(Array.isArray(response) ? response.join(' ') : response);
  if (r === '') return false;
  return q.answer.some((a) => normalize(a) === r);
}

export interface CompletionCheck { key: string; label: string; ok: boolean; detail: string }
export interface CompletionResult { ok: boolean; checks: CompletionCheck[]; assessmentPct: number; exercisePct: number }

const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));

/** Meaningful completion criteria: a lesson cannot be completed merely by opening it. */
export function evaluateCompletion(lesson: Lesson, progress: Pick<LessonProgress, 'viewedSections' | 'answers' | 'speakingConfirmed'>): CompletionResult {
  const correct = (qs: Question[]) => qs.filter((q) => progress.answers[q.id]?.correct).length;
  const exercises = [...lesson.listening, ...lesson.reading.questions, ...lesson.writing];
  const exercisePct = pct(correct(exercises), exercises.length);
  const assessmentPct = pct(correct(lesson.assessment), lesson.assessment.length);
  const studied = SECTION_KEYS.filter((k) => k !== 'assessment');
  const missing = studied.filter((k) => !progress.viewedSections.includes(k));
  const checks: CompletionCheck[] = [
    { key: 'sections', label: 'Study every section', ok: missing.length === 0, detail: `${studied.length - missing.length} of ${studied.length} sections studied` },
    { key: 'exercises', label: `Listening, reading and writing exercises: ${lesson.completion.exercisePassPct}% correct`, ok: exercisePct >= lesson.completion.exercisePassPct, detail: `${exercisePct}% correct` },
    { key: 'speaking', label: 'Practise the speaking exercise aloud (self-reported)', ok: progress.speakingConfirmed, detail: progress.speakingConfirmed ? 'Confirmed' : 'Not confirmed' },
    { key: 'assessment', label: `Completion assessment: ${lesson.completion.assessmentPassPct}% correct`, ok: assessmentPct >= lesson.completion.assessmentPassPct, detail: `${assessmentPct}% correct` },
  ];
  return { ok: checks.every((c) => c.ok), checks, assessmentPct, exercisePct };
}

export type LessonStatus = 'completed' | 'available' | 'locked';

/** Sequential progression: a lesson opens when the previous one is complete; completed lessons stay open for revision. */
export function lessonStatus(day: number, completedDays: ReadonlySet<number>): LessonStatus {
  if (completedDays.has(day)) return 'completed';
  return day === 1 || completedDays.has(day - 1) ? 'available' : 'locked';
}

export function currentDay(completedDays: ReadonlySet<number>, total = 180): number {
  for (let d = 1; d <= total; d++) if (!completedDays.has(d)) return d;
  return total;
}

export type { AnswerRecord };
