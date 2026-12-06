import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { availableDays } from '@/lib/content';
import type { CurriculumDay, CurriculumPlan } from '@skilldev/core';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ErrorState, LoadingState } from '@/components/ui/states';

const KIND_LABEL: Record<CurriculumDay['kind'], string> = {
  lesson: 'Lesson', revision: 'Revision', assessment: 'Assessment', consolidation: 'Consolidation', mock: 'Mock exam', final: 'Final exam',
};

function DayRow({ d }: { d: CurriculumDay }) {
  return (
    <li className="flex items-start gap-3 py-2">
      <span className="w-12 shrink-0 font-mono text-xs text-muted-foreground">Day {d.day}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{availableDays.includes(d.day) ? <Link className="underline" to={`/lesson/${d.day}`}>{d.title}</Link> : d.title}</p>
        <p className="text-xs text-muted-foreground">{d.objectives[0]}</p>
      </div>
      <span className="flex shrink-0 flex-col items-end gap-1"><Badge>{KIND_LABEL[d.kind]}</Badge>{availableDays.includes(d.day) && <Badge className="bg-success/15 text-success">Lesson ready</Badge>}</span>
    </li>
  );
}

export function Curriculum() {
  const [plan, setPlan] = useState<CurriculumPlan | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    import('../../content/curriculum/curriculum.json').then((m) => setPlan(m.default as unknown as CurriculumPlan), () => setFailed(true));
  }, []);

  if (failed) return <ErrorState title="Could not load the curriculum">Please reload the page.</ErrorState>;
  if (!plan) return <LoadingState label="Loading curriculum" />;

  const day = new Map(plan.days.map((d) => [d.id, d]));
  const week = new Map(plan.weeks.map((w) => [w.id, w]));

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">180-Day Curriculum</h1>
        <p className="text-muted-foreground">
          {plan.months.length} months · {plan.weeks.length} weekly units · {plan.days.length} daily lessons · about 60–90 minutes a day
        </p>
        <Card className="space-y-1 text-sm">
          <Badge>Plan: full lessons exist only for Days 1–3 so far</Badge>
          <p>{plan.meta.disclaimer}</p>
          <p className="text-muted-foreground">
            This outline has not yet been reviewed by a Mandarin teacher, and no official HSK vocabulary or level mapping is claimed.
          </p>
        </Card>
      </header>

      {plan.months.map((m) => (
        <section key={m.id} aria-labelledby={`${m.id}-h`} className="space-y-3">
          <h2 id={`${m.id}-h`} className="text-xl font-semibold">Month {m.number}: {m.title}</h2>
          <p lang="bn" className="font-bangla text-sm text-muted-foreground">{m.titleBn}</p>
          <Card>
            <h3 className="mb-1 text-sm font-semibold">Month outcomes</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm">{m.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
          </Card>
          {m.weekIds.map((wid) => {
            const w = week.get(wid)!;
            return (
              <details key={w.id} className="group rounded-xl border border-border bg-card shadow-card">
                <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-4 py-3 font-medium">
                  <span className="text-muted-foreground">Week {w.number}</span> {w.title}
                </summary>
                <div className="border-t border-border px-4 pb-3 pt-2">
                  <p lang="bn" className="font-bangla mb-2 text-sm text-muted-foreground">{w.titleBn}</p>
                  <ul className="mb-2 list-disc space-y-1 pl-5 text-sm">{w.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                  <ul className="divide-y divide-border">{w.dayIds.map((id) => <DayRow key={id} d={day.get(id)!} />)}</ul>
                </div>
              </details>
            );
          })}
        </section>
      ))}

      <section aria-labelledby="final-h" className="space-y-3">
        <h2 id="final-h" className="text-xl font-semibold">{plan.finalPeriod.title} (Days 169–180)</h2>
        <p lang="bn" className="font-bangla text-sm text-muted-foreground">{plan.finalPeriod.titleBn}</p>
        <Card><ul className="divide-y divide-border">{plan.finalPeriod.dayIds.map((id) => <DayRow key={id} d={day.get(id)!} />)}</ul></Card>
      </section>
    </div>
  );
}
