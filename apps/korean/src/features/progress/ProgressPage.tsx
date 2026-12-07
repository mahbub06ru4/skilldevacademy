import { useEffect, useState } from 'react';
import { Award, Lock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { getAllAttempts, getAllLessonProgress, getAllSrs, getNotes } from '@/lib/db';
import { milestones, type Milestones } from './badges';

export function ProgressPage() {
  const [m, setM] = useState<Milestones | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const [lessons, attempts, srs, notes] = await Promise.all([getAllLessonProgress(), getAllAttempts(), getAllSrs(), getNotes()]);
        setM(milestones({ lessons, attempts, srs, notes: notes.length, now: Date.now() }));
      } catch { setError(true); }
    })();
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Progress &amp; Badges</h1>
        <p className="text-muted-foreground">Milestones earned from your own saved activity. They are for motivation only: not certificates, and not a prediction of your EPS-TOPIK result. Saved only in this browser.</p>
      </header>
      {error ? <ErrorState title="Could not read your saved progress">Your browser may be blocking local storage.</ErrorState>
        : !m ? <LoadingState label="Loading your progress" />
          : (
            <>
              <section aria-labelledby="pg-skills" className="space-y-3">
                <h2 id="pg-skills" className="text-lg font-semibold">Skill progress</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {m.skills.map((k) => (
                    <li key={k.id}>
                      <Card className="space-y-2" data-testid={`skill-${k.id}`}>
                        <p className="text-sm font-medium">{k.label}</p>
                        <Progress value={k.total ? (k.done / k.total) * 100 : 0} label={k.percent ? `${k.label}: ${k.done}%` : `${k.label}: ${k.done} of ${k.total}`} />
                        <p className="text-xs text-muted-foreground">{k.percent ? `${k.done}%` : `${k.done} of ${k.total}`}{k.note ? ` · ${k.note}` : ''}</p>
                      </Card>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="pg-badges" className="space-y-3">
                <h2 id="pg-badges" className="text-lg font-semibold">Badges <span className="text-sm font-normal text-muted-foreground" data-testid="earned">({m.earned} of {m.badges.length} earned)</span></h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {m.badges.map((b) => (
                    <li key={b.id}>
                      <Card className={`flex gap-3 ${b.earned ? '' : 'opacity-90'}`} data-testid={`badge-${b.id}`} data-earned={b.earned}>
                        {b.earned ? <Award className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden /> : <Lock className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />}
                        <div className="space-y-1">
                          <h3 className="font-semibold">{b.title} <span className="text-xs font-normal text-muted-foreground">{b.earned ? '(earned)' : '(locked)'}</span></h3>
                          <p className="text-sm text-muted-foreground">{b.how}</p>
                          {!b.earned && <p className="text-xs">{b.have} of {b.need}</p>}
                        </div>
                      </Card>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}
    </div>
  );
}
