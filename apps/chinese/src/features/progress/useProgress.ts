import { useCallback, useEffect, useState } from 'react';
import { availableDays, loadPlan, loadVocab } from '@/lib/content';
import { getAllAttempts, getAllLessonProgress, getAllSrs, getNotes } from '@/lib/db';
import { loadHanzi } from '@/features/hanzi/data';
import { loadDialogues } from '@/features/listening/data';
import { computeProgress, type ProgressStats } from './stats';

export async function loadProgress(now = Date.now()): Promise<ProgressStats> {
  const [lessons, attempts, srs, notes, plan, vocab, hanzi, dialogues, grammar, sets] = await Promise.all([
    getAllLessonProgress(), getAllAttempts(), getAllSrs(), getNotes(), loadPlan(), loadVocab(), loadHanzi(), loadDialogues(),
    import('../../../content/grammar/grammar.json').then((m) => (m.default as unknown as unknown[]).length),
    import('../../../content/exercises/exercises.json').then((m) => (m.default as unknown as unknown[]).length),
  ]);
  return computeProgress({
    lessons, attempts, srs, notes: notes.length, now,
    totals: {
      days: plan.days.length, authored: availableDays, vocab: vocab.size, chars: hanzi.characters.length, grammar, dialogues: dialogues.length,
      passages: availableDays.length, writingSets: sets + availableDays.length, speakingLines: dialogues.reduce((n, d) => n + d.lines.length, 0),
    },
  });
}

export function useProgress() {
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [failed, setFailed] = useState(false);
  const reload = useCallback(() => { loadProgress().then(setStats, () => setFailed(true)); }, []);
  useEffect(reload, [reload]);
  return { stats, failed, reload };
}
