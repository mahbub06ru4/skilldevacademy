import type { ExamProfile } from '@/types/content';
import regular from './regular-eps-topik.json';
import special from './special-eps-topik.json';

export const EXAM_PROFILES = { regular: regular as ExamProfile, special: special as ExamProfile };
export const EXAM_NOTICE =
  'Exam format and selection rules may change. Always check the latest official HRD Korea and BOESL announcements.';

/** Problems with an exam profile; used by tests and by the validator script. */
export function validateProfile(p: ExamProfile): string[] {
  const out: string[] = [];
  const sum = (k: 'questions' | 'marks' | 'minutes') => p.sections.reduce((n, s) => n + s[k], 0);
  if (sum('questions') !== p.totalQuestions) out.push(`${p.id}: section questions sum ${sum('questions')} != ${p.totalQuestions}`);
  if (sum('marks') !== p.totalMarks) out.push(`${p.id}: section marks sum ${sum('marks')} != ${p.totalMarks}`);
  if (sum('minutes') !== p.totalMinutes) out.push(`${p.id}: section minutes sum ${sum('minutes')} != ${p.totalMinutes}`);
  if (!p.sourceUrls.length) out.push(`${p.id}: no official source url`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.lastVerified)) out.push(`${p.id}: lastVerified must be an ISO date`);
  return out;
}
