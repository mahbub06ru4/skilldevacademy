import { useCallback, useEffect, useState } from 'react';
import { getAllAttempts, getAllLessonProgress, getAllSrs } from '@/lib/db';
import { computeProgress, type ProgressStats } from './stats';

export function useProgress() {
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [error, setError] = useState(false);
  const load = useCallback(async () => {
    try {
      const [lessons, attempts, srs] = await Promise.all([getAllLessonProgress(), getAllAttempts(), getAllSrs()]);
      setStats(computeProgress({ lessons, attempts, srs, now: Date.now() }));
      setError(false);
    } catch { setError(true); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  return { stats, error, reload: load };
}
