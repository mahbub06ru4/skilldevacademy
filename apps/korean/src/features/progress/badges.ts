import { ALL_VOCAB } from '@/data/lessons';
import { studyWords } from '@/features/flashcards/srs';
import { computeProgress, type ProgressInput } from './stats';

// Milestones earned from the learner's own saved activity. They are motivation only: not certificates and not a
// prediction of the EPS-TOPIK result. Pass mark 70% is our own choice.

const STUDY_WORDS = studyWords(ALL_VOCAB);
export const PASS_PCT = 70;
export interface Badge { id: string; title: string; how: string; have: number; need: number; earned: boolean }
export interface SkillRow { id: string; label: string; done: number; total: number; note?: string; percent?: boolean }
export interface Milestones { badges: Badge[]; skills: SkillRow[]; earned: number }

const passed = (a: { score: number; max: number }) => a.max > 0 && (a.score / a.max) * 100 >= PASS_PCT;
const badge = (id: string, title: string, how: string, have: number, need: number): Badge => ({ id, title, how, have: Math.min(have, need), need, earned: have >= need });

export function milestones(input: ProgressInput & { notes: number }): Milestones {
  const s = computeProgress(input);
  const { attempts } = input;
  const weeksPassed = new Set(attempts.filter((a) => /^exam-asm-w\d+$/.test(a.scopeId) && passed(a)).map((a) => a.scopeId)).size;
  const monthsPassed = new Set(attempts.filter((a) => /^exam-asm-m\d+$/.test(a.scopeId) && passed(a)).map((a) => a.scopeId)).size;
  const examBest = s.mocks.length ? Math.max(...s.mocks.map((a) => (a.max > 0 ? Math.round((a.score / a.max) * 100) : 0))) : 0;

  const badges = [
    badge('first-lesson', 'First step', 'Complete 1 lesson.', s.completed, 1),
    badge('ten-lessons', 'Ten lessons', 'Complete 10 lessons.', s.completed, 10),
    badge('thirty-lessons', 'Thirty lessons', 'Complete 30 lessons.', s.completed, 30),
    badge('all-lessons', 'Every written lesson', `Complete all ${s.authored} written lessons.`, s.completed, s.authored),
    badge('streak-3', 'Three days running', 'Study 3 days in a row.', s.streak.longest, 3),
    badge('streak-7', 'A full week', 'Study 7 days in a row.', s.streak.longest, 7),
    badge('streak-30', 'A full month', 'Study 30 days in a row.', s.streak.longest, 30),
    badge('words-50', '50 words started', 'Start 50 flashcards.', s.vocabStarted, 50),
    badge('words-200', '200 words started', 'Start 200 flashcards.', s.vocabStarted, 200),
    badge('words-mastered', 'Words that stick', 'Get 25 flashcards to a review gap of 21+ days.', s.vocabMastered, 25),
    badge('hangul', 'Hangul reader', `Score ${PASS_PCT}%+ in the Hangul check.`, s.hangulCheckBest ?? 0, PASS_PCT),
    badge('weekly', 'Weekly test passed', `Score ${PASS_PCT}%+ in a weekly test.`, weeksPassed, 1),
    badge('weeks-6', 'Six weeks passed', `Score ${PASS_PCT}%+ in 6 different weekly tests.`, weeksPassed, 6),
    badge('monthly', 'Monthly assessment passed', `Score ${PASS_PCT}%+ in a monthly assessment.`, monthsPassed, 1),
    badge('exam-taken', 'Practice exam taken', 'Finish a timed practice exam.', s.mocks.length, 1),
    badge('exam-pass', 'Practice exam 70%', `Score ${PASS_PCT}%+ in a timed practice exam.`, examBest, PASS_PCT),
    badge('notebook', 'Note taker', 'Write 1 note in the Notebook.', input.notes, 1),
  ];

  const skills: SkillRow[] = [
    { id: 'lessons', label: 'Lessons completed', done: s.completed, total: s.authored, note: 'of the written lessons' },
    { id: 'vocab', label: 'Vocabulary started', done: s.vocabStarted, total: STUDY_WORDS.length, note: `${s.vocabMastered} mastered` },
    { id: 'hangul', label: 'Hangul check, best score', done: s.hangulCheckBest ?? 0, total: 100, percent: true },
    { id: 'weekly', label: 'Weekly tests passed', done: weeksPassed, total: 24 },
    { id: 'monthly', label: 'Monthly assessments passed', done: monthsPassed, total: 6 },
    { id: 'exam', label: 'Best practice exam', done: examBest, total: 100, percent: true, note: 'unofficial' },
  ];
  return { badges, skills, earned: badges.filter((b) => b.earned).length };
}
