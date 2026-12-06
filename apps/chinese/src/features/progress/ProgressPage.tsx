import { Award, Lock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { fmtDate } from './Dashboard';
import { classify, SKILL_LABEL } from './stats';
import { useProgress } from './useProgress';

export function ProgressPage() {
  const { stats: s, failed } = useProgress();
  if (failed) return <ErrorState title="Could not load your progress" />;
  if (!s) return <LoadingState label="Loading your progress" />;
  const earned = s.badges.filter((b) => b.earned).length;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Progress and badges</h1>
        <p className="text-muted-foreground">Badges are earned only by real activity saved in this browser. {earned} of {s.badges.length} earned.</p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2" aria-label="Badges">
        {s.badges.map((b) => (
          <li key={b.id}>
            <Card className={b.earned ? 'space-y-1 border-primary' : 'space-y-1 opacity-80'} data-testid={`badge-${b.id}`}>
              <p className="flex items-center gap-2 font-semibold">{b.earned ? <Award className="h-4 w-4 text-primary" aria-hidden /> : <Lock className="h-4 w-4" aria-hidden />}{b.title}
                <span className="sr-only">{b.earned ? 'earned' : 'locked'}</span></p>
              <p className="text-sm text-muted-foreground">{b.earned ? 'Earned. ' : 'How to earn: '}{b.how}</p>
            </Card>
          </li>
        ))}
      </ul>
      <section aria-labelledby="hist" className="space-y-2">
        <h2 id="hist" className="text-lg font-semibold">Recent activity</h2>
        {s.recentAttempts.length === 0 ? <p className="text-sm text-muted-foreground">Nothing yet.</p> : (
          <table className="w-full text-sm">
            <thead><tr className="text-left text-muted-foreground"><th scope="col">Date</th><th scope="col">Activity</th><th scope="col">Score</th></tr></thead>
            <tbody>
              {s.recentAttempts.map((a) => {
                const c = classify(a.scopeId);
                const label = c && 'skill' in c ? SKILL_LABEL[c.skill] : c ? 'Practice exam' : a.scopeId;
                return <tr key={a.id}><td>{fmtDate(a.takenAt)}</td><td>{label} <span className="text-xs text-muted-foreground">({a.scopeId})</span></td><td>{a.score}/{a.max}</td></tr>;
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
