import { Link } from 'react-router-dom';
import { Flame, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { SKILL_LINK, type ProgressStats } from './stats';
import { useProgress } from './useProgress';

export const fmtDate = (ts: number) => new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

export function ScoreBars({ rows }: { rows: { label: string; pct: number; note?: string }[] }) {
  return (
    <ul className="space-y-2">
      {rows.map((r, i) => (
        <li key={i} className="space-y-1 text-sm">
          <div className="flex justify-between gap-2"><span>{r.label}</span><span className="font-medium">{r.pct}%</span></div>
          <div className="h-2 rounded-full bg-muted" role="img" aria-label={`${r.label}: ${r.pct} percent`}><div className="h-2 rounded-full bg-primary" style={{ width: `${r.pct}%` }} /></div>
          {r.note && <p className="text-xs text-muted-foreground">{r.note}</p>}
        </li>
      ))}
    </ul>
  );
}

const pctOf = (a: { score: number; max: number }) => Math.round((a.score / a.max) * 100);

export function DashboardView({ s }: { s: ProgressStats }) {
  const ex = (list: typeof s.weekly) => list.map((a) => ({ label: `${a.scopeId.replace('exam-asm-', '').toUpperCase()} · ${fmtDate(a.takenAt)}`, pct: pctOf(a), note: `${a.score}/${a.max}` }));
  return (
    <div className="space-y-6">
      {!s.hasData && <Card role="status">No activity yet, so there is nothing to chart. Open a lesson, a grammar topic or the flashcards and your progress will appear here. It is stored only in this browser.</Card>}

      <Card className="space-y-2">
        <h2 className="font-semibold">180-day course</h2>
        <Progress value={s.completedPct} label={`Course progress: ${s.completed} of 180 lessons complete`} />
        <p className="text-sm">{s.completed} of 180 lessons complete ({s.completedPct}%). {s.authored} of 180 lessons are written so far.</p>
        {s.nextDay !== null && (
          <p className="text-sm">Current lesson: <Link className="font-medium text-primary underline" to={s.nextAuthored ? `/lesson/${s.nextDay}` : '/curriculum'}>Day {s.nextDay}</Link>{!s.nextAuthored && ' (not written yet)'}</p>
        )}
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="space-y-1">
          <h2 className="flex items-center gap-2 font-semibold"><Flame className="h-4 w-4" aria-hidden /> Daily streak</h2>
          <p className="text-3xl font-bold" data-testid="streak">{s.streak.current}</p>
          <p className="text-sm text-muted-foreground">{s.streak.current === 1 ? 'day' : 'days'} in a row · longest {s.streak.longest} · {s.streak.activeToday ? 'you studied today' : 'not yet today'}</p>
        </Card>
        <Card className="space-y-1">
          <h2 className="flex items-center gap-2 font-semibold"><Layers className="h-4 w-4" aria-hidden /> Flashcards</h2>
          <p className="text-3xl font-bold" data-testid="due">{s.cards.due}</p>
          <p className="text-sm text-muted-foreground">due now · started {s.cards.started} · words well known {s.cards.vocabKnown} · characters well known {s.cards.charKnown}</p>
          <p className="text-xs text-muted-foreground">"Well known" means a review gap of 21+ days.</p>
        </Card>
      </div>

      <Card className="space-y-3">
        <h2 className="font-semibold">Skills</h2>
        <p className="text-xs text-muted-foreground">Average of your best score on each activity you have tried. Practised = activities tried out of those available.</p>
        <ul className="space-y-3">
          {s.skills.map((k) => (
            <li key={k.key} className="space-y-1 text-sm">
              <div className="flex justify-between gap-2">
                <Link to={SKILL_LINK[k.key]} className="inline-flex min-h-6 items-center text-primary underline">{k.label}</Link>
                <span>{k.key === 'speaking' ? `${k.sessions} self-check${k.sessions === 1 ? '' : 's'} saved` : k.pct === null ? 'not tried yet' : `${k.pct}%`}</span>
              </div>
              {k.key !== 'speaking' && k.pct !== null && <div className="h-2 rounded-full bg-muted" role="img" aria-label={`${k.label}: ${k.pct} percent`}><div className="h-2 rounded-full bg-primary" style={{ width: `${k.pct}%` }} /></div>}
              <p className="text-xs text-muted-foreground">Practised {k.attempted} of {k.of}</p>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="space-y-2">
        <h2 className="font-semibold">Weekly, monthly and mock scores</h2>
        <p className="text-xs text-muted-foreground">Unofficial practice results.</p>
        {s.examAttempts.length === 0 ? <p className="text-sm text-muted-foreground">No exams taken yet.</p> : (
          <div className="space-y-4">
            {s.weekly.length > 0 && <div><h3 className="text-sm font-medium">Weekly</h3><ScoreBars rows={ex(s.weekly)} /></div>}
            {s.monthly.length > 0 && <div><h3 className="text-sm font-medium">Monthly</h3><ScoreBars rows={ex(s.monthly)} /></div>}
            {s.mocks.length > 0 && <div><h3 className="text-sm font-medium">HSK-style mocks</h3><ScoreBars rows={ex(s.mocks)} /></div>}
            {s.examAttempts.some((a) => a.scopeId === 'exam-daily') && <div><h3 className="text-sm font-medium">Daily quizzes</h3><ScoreBars rows={s.examAttempts.filter((a) => a.scopeId === 'exam-daily').slice(-5).map((a) => ({ label: fmtDate(a.takenAt), pct: pctOf(a), note: `${a.score}/${a.max}` }))} /></div>}
          </div>
        )}
      </Card>

      <Card className="space-y-2">
        <h2 className="font-semibold">Suggested next steps</h2>
        {s.recs.length === 0 ? <p className="text-sm text-muted-foreground">Complete some practice and suggestions based on your results will appear here.</p> : (
          <ul className="list-disc space-y-1 pl-5 text-sm">{s.recs.map((r, i) => <li key={i}><Link to={r.to} className="underline">{r.text}</Link></li>)}</ul>
        )}
        <p className="text-xs text-muted-foreground">Suggestions come from your saved results only.</p>
      </Card>
    </div>
  );
}

export function Dashboard() {
  const { stats, failed } = useProgress();
  if (failed) return <ErrorState title="Could not load your progress" />;
  if (!stats) return <LoadingState label="Loading your progress" />;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Your progress, saved on this device only. Clearing browser data or switching device loses it, so use the backup in Settings.</p>
        <Badge>No cross-device sync</Badge>
      </header>
      <DashboardView s={stats} />
    </div>
  );
}
