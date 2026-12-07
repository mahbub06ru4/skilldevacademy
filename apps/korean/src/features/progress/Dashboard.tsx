import { Link } from 'react-router-dom';
import { Flame, Layers } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { BD_LESSONS } from '@/data/curriculum/bd-edition';
import { EXAM_NOTICE } from '@/data/exam-config';
import { TOTAL_DAYS, type ProgressStats } from './stats';
import { useProgress } from './useProgress';

const Stat = ({ label, value, note, testId }: { label: string; value: string | number; note?: string; testId?: string }) => (
  <Card className="space-y-1">
    <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
    <p className="text-2xl font-bold" data-testid={testId}>{value}</p>
    {note && <p className="text-xs text-muted-foreground">{note}</p>}
  </Card>
);

export function DashboardView({ s }: { s: ProgressStats }) {
  const none = 'No data yet';
  const total = BD_LESSONS.length;
  return (
    <div className="space-y-6">
      {!s.hasData && <Card role="status">No activity yet, so there is nothing to chart. Your progress is saved only in this browser.</Card>}

      <Card className="space-y-2">
        <h2 className="font-semibold">180-day journey</h2>
        <Progress value={s.completedPct} label={`Course progress: ${s.completed} of ${TOTAL_DAYS} lessons complete`} />
        <p className="text-sm">{s.completed} of {TOTAL_DAYS} lessons complete · {TOTAL_DAYS - s.completed} remaining · {s.authored} of {TOTAL_DAYS} lessons written so far.</p>
        {s.nextDay !== null && (
          <p className="text-sm">Recommended next: <Link className="inline-flex min-h-6 items-center font-medium text-primary underline" to={s.nextAuthored ? `/lesson/${s.nextDay}` : '/curriculum'}>Day {s.nextDay}</Link>{!s.nextAuthored && ' (lesson not written yet; see the course map)'}</p>
        )}
        <ol className="flex flex-wrap gap-1 pt-1" aria-label="180-day tracker">
          {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((d) => (
            <li key={d} aria-label={`Day ${d}${d <= s.completed ? ' complete' : ''}`}
              className={`h-3 w-3 rounded-sm ${d <= s.completed ? 'bg-primary' : 'bg-muted'}`} />
          ))}
        </ol>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="space-y-1">
          <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground"><Flame className="h-4 w-4" aria-hidden /> Daily streak</h3>
          <p className="text-2xl font-bold" data-testid="streak">{s.streak.current}</p>
          <p className="text-xs text-muted-foreground">{s.streak.current === 1 ? 'day' : 'days'} in a row · longest {s.streak.longest} · {s.streak.activeToday ? 'studied today' : 'not yet today'}</p>
        </Card>
        <Card className="space-y-1">
          <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground"><Layers className="h-4 w-4" aria-hidden /> Vocabulary</h3>
          <p className="text-2xl font-bold" data-testid="vocab">{s.vocabStarted}</p>
          <p className="text-xs text-muted-foreground">started · {s.vocabMastered} mastered (review gap 21+ days) · {s.due} due now</p>
        </Card>
        <Stat label="Hangul check, best score" value={s.hangulCheckBest === null ? '—' : `${s.hangulCheckBest}%`} note={`${s.hangulSetsPractised} of 5 Hangul sets tried`} />
        <Stat label="Grammar topics completed" value={s.grammarCompleted} note="Scored 70%+ in a topic check" />
        <Stat label="Best weekly test" value={s.weeklyBest === null ? none : `${s.weeklyBest}%`} />
        <Stat label="Best monthly test" value={s.monthlyBest === null ? none : `${s.monthlyBest}%`} />
        <Stat label="Last practice exam" value={s.lastMock ? `${s.lastMock.pct}%` : none} note={s.mocks.length ? `${s.mocks.length} taken (unofficial)` : 'Unofficial practice exam'} testId="mock" />
      </div>

      <Card className="space-y-2">
        <h2 className="font-semibold">Weak areas</h2>
        {s.weakSkills.length ? (
          <ul className="list-disc pl-5 text-sm">{s.weakSkills.map((w) => <li key={w.skill}>{w.skill}: {w.correct}/{w.total} in your last practice exam</li>)}</ul>
        ) : <p className="text-sm text-muted-foreground">None identified yet. Weak areas appear after you take a practice exam.</p>}
      </Card>

      <Card className="space-y-1">
        <h2 className="font-semibold">Official syllabus coverage</h2>
        <p className="text-sm">{s.authored} of {total} course items have a written lesson (all drafts awaiting review). <Link className="font-medium text-primary underline" to="/progress">See skills and badges</Link>.</p>
        <p className="text-xs text-muted-foreground">{EXAM_NOTICE}</p>
      </Card>
    </div>
  );
}

export function Dashboard() {
  const { stats, error } = useProgress();
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {error ? <ErrorState title="Could not read your saved progress">Your browser may be blocking local storage.</ErrorState>
        : !stats ? <LoadingState label="Loading your progress" /> : <DashboardView s={stats} />}
    </div>
  );
}
