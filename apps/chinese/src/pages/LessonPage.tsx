import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { lessonStatus, type CurriculumDay, type Lesson, type LessonProgress, type VocabItem } from '@skilldev/core';
import { completedDays, getLessonProgress } from '@/lib/db';
import { availableDays, loadLesson, loadPlan, loadVocab } from '@/lib/content';
import { LessonPlayer } from '@/components/lesson/LessonPlayer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { NotFound } from '@/pages/NotFound';

type State =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'locked'; day: CurriculumDay; prev: number }
  | { kind: 'unavailable'; day: CurriculumDay }
  | { kind: 'ready'; lesson: Lesson; vocab: Map<string, VocabItem>; progress: LessonProgress };

export function LessonPage() {
  const dayNum = Number(useParams().day);
  const [state, setState] = useState<State>({ kind: 'loading' });
  const valid = Number.isInteger(dayNum) && dayNum >= 1 && dayNum <= 180;

  useEffect(() => {
    if (!valid) return;
    let cancelled = false;
    setState({ kind: 'loading' });
    (async () => {
      const [plan, done] = await Promise.all([loadPlan(), completedDays()]);
      const day = plan.days[dayNum - 1];
      const status = lessonStatus(dayNum, done);
      if (status === 'locked') return { kind: 'locked', day, prev: dayNum - 1 } as State;
      const lesson = await loadLesson(dayNum);
      if (!lesson) return { kind: 'unavailable', day } as State;
      const [vocab, saved] = await Promise.all([loadVocab(), getLessonProgress(lesson.id)]);
      const now = Date.now();
      const progress: LessonProgress = saved ?? { lessonId: lesson.id, day: dayNum, startedAt: now, updatedAt: now, viewedSections: [], answers: {}, speakingConfirmed: false, bestScore: 0 };
      return { kind: 'ready', lesson, vocab, progress } as State;
    })().then((s) => { if (!cancelled) setState(s); }, () => { if (!cancelled) setState({ kind: 'error' }); });
    return () => { cancelled = true; };
  }, [dayNum, valid]);

  if (!valid) return <NotFound />;
  switch (state.kind) {
    case 'loading': return <LoadingState label="Loading lesson" />;
    case 'error': return <ErrorState title="Could not load this lesson">Please reload the page. Your saved progress is not affected.</ErrorState>;
    case 'locked':
      return (
        <div className="mx-auto max-w-2xl space-y-3">
          <h1 className="text-2xl font-bold">Day {dayNum}: {state.day.title}</h1>
          <Card className="space-y-2"><Badge>Locked</Badge>
            <p>Complete Day {state.prev} first. Lessons open in order so each one builds on the last.</p>
            <Link className="underline" to={`/lesson/${state.prev}`}>Go to Day {state.prev}</Link></Card>
        </div>
      );
    case 'unavailable':
      return (
        <div className="mx-auto max-w-2xl space-y-3">
          <h1 className="text-2xl font-bold">Day {dayNum}: {state.day.title}</h1>
          <Card className="space-y-2"><Badge>Lesson content not written yet</Badge>
            <p className="text-sm">{state.day.objectives[0]}</p>
            <p className="text-sm text-muted-foreground">This day is in the curriculum plan, but its full lesson has not been authored and reviewed yet, so it cannot be opened or completed.</p>
            <Link className="underline" to="/curriculum">Back to curriculum</Link></Card>
        </div>
      );
    case 'ready':
      return <LessonPlayer key={state.lesson.id} lesson={state.lesson} vocab={state.vocab} initial={state.progress} hasNext={dayNum < 180} />;
  }
}

export { availableDays };
