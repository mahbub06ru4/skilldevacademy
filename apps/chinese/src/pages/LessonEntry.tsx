import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { currentDay } from '@skilldev/core';
import { completedDays } from '@/lib/db';
import { LoadingState, ErrorState } from '@/components/ui/states';

/** /lesson opens the learner's current lesson. */
export function LessonEntry() {
  const [day, setDay] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { completedDays().then((d) => setDay(currentDay(d)), () => setFailed(true)); }, []);
  if (failed) return <ErrorState title="Could not read your progress">Your browser may be blocking local storage.</ErrorState>;
  return day === null ? <LoadingState label="Finding your lesson" /> : <Navigate to={`/lesson/${day}`} replace />;
}
