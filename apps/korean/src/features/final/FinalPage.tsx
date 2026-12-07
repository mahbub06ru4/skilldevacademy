import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { QuizAttempt } from '@skilldev/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { EXAM_NOTICE } from '@/data/exam-config';
import { bdLesson } from '@/data/curriculum/bd-edition';
import { getAllAttempts, getAllLessonProgress, getAllSrs } from '@/lib/db';
import { computeProgress, type ProgressStats } from '@/features/progress/stats';
import { EXAM_PAPERS } from '@/features/assess/sets';
import { PASS_PCT } from '@/features/lessons/QuizRunner';
import { analyse, type ErrorSummary } from './errors';
import { FINAL_DAYS, type FinalDay } from './plan';

const pct = (a: QuizAttempt) => (a.max > 0 ? Math.round((a.score / a.max) * 100) : 0);
const best = (attempts: QuizAttempt[], scope: string) => { const l = attempts.filter((a) => a.scopeId === scope); return l.length ? Math.max(...l.map(pct)) : null; };
const KIND_LABEL: Record<FinalDay['kind'], string> = { lesson: 'Lesson', mock: 'Practice exam', errors: 'Error analysis', weak: 'Weak areas', practice: 'Practice', weekly: 'Weekly test', monthly: 'Monthly test', readiness: 'Report' };

/** A day is marked done only when the app can see it was done: an exam paper, weekly test or monthly assessment was taken. */
const doneToday = (d: FinalDay, attempts: QuizAttempt[]) => {
  if (d.kind === 'mock') return attempts.some((a) => a.scopeId === `exam-mock-reading-${d.paper}`);
  if (d.kind === 'weekly') return attempts.some((a) => a.scopeId === `exam-asm-w${d.week}`);
  if (d.kind === 'monthly') return attempts.some((a) => a.scopeId === 'exam-asm-m6');
  return false;
};

interface Data { s: ProgressStats; e: ErrorSummary; attempts: QuizAttempt[] }

function Report({ s, e, attempts }: Data) {
  const papers = Array.from({ length: EXAM_PAPERS }, (_, k) => k + 1).map((n) => ({ n, best: best(attempts, `exam-mock-reading-${n}`) }));
  const lastThree = s.mocks.slice(-3).map(pct);
  const focus: string[] = [];
  if (s.mocks.length === 0) focus.push('Take a timed practice exam: nothing here can be said about your level without one.');
  for (const w of s.weakSkills) focus.push(`Question type "${w.skill}": ${w.correct} of ${w.total} in your last practice exam.`);
  if (e.open.length > 0) focus.push(`${e.open.length} open ${e.open.length === 1 ? 'mistake' : 'mistakes'} on the error review page.`);
  for (const w of e.weakLessons.slice(0, 3)) focus.push(`Lesson ${w.unit} (${bdLesson(w.unit)?.titleEn ?? ''}): ${w.pct}% right.`);
  if (s.due > 0) focus.push(`${s.due} flashcards are due.`);
  return (
    <Card className="space-y-3" data-testid="report">
      <h2 className="text-lg font-semibold">Final readiness report</h2>
      <p className="text-sm text-muted-foreground">Calculated from what is saved in this browser. It is a summary of your practice, not a prediction of your EPS-TOPIK result and not an official score. The practice exams have no listening section.</p>
      <dl className="grid gap-2 text-sm sm:grid-cols-2">
        <div><dt className="text-muted-foreground">Practice exams taken</dt><dd className="font-semibold" data-testid="r-mocks">{s.mocks.length}</dd></div>
        <div><dt className="text-muted-foreground">Last three exam scores</dt><dd className="font-semibold">{lastThree.length ? lastThree.map((p) => `${p}%`).join(', ') : 'none yet'}</dd></div>
        <div><dt className="text-muted-foreground">Best paper scores</dt><dd className="font-semibold">{papers.map((p) => `${p.n}: ${p.best === null ? '–' : `${p.best}%`}`).join(' · ')}</dd></div>
        <div><dt className="text-muted-foreground">Open mistakes</dt><dd className="font-semibold" data-testid="r-open">{e.open.length}</dd></div>
        <div><dt className="text-muted-foreground">Flashcards</dt><dd className="font-semibold">{s.vocabStarted} started · {s.vocabMastered} mastered · {s.due} due</dd></div>
        <div><dt className="text-muted-foreground">Best weekly / monthly test</dt><dd className="font-semibold">{s.weeklyBest === null ? '–' : `${s.weeklyBest}%`} / {s.monthlyBest === null ? '–' : `${s.monthlyBest}%`}</dd></div>
        <div><dt className="text-muted-foreground">Lessons completed</dt><dd className="font-semibold">{s.completed} of {s.authored} written</dd></div>
        <div><dt className="text-muted-foreground">Study streak</dt><dd className="font-semibold">{s.streak.current} {s.streak.current === 1 ? 'day' : 'days'} (longest {s.streak.longest})</dd></div>
      </dl>
      <div>
        <h3 className="text-sm font-semibold">Where to spend your last days</h3>
        {focus.length === 0
          ? <p className="text-sm">Nothing stands out: no weak question type, no open mistakes and no weak lessons. Keep taking papers and keep the flashcards up to date. The {PASS_PCT}% mark is our own practice guide.</p>
          : <ul className="list-disc pl-5 text-sm" data-testid="focus">{focus.map((f) => <li key={f}>{f}</li>)}</ul>}
      </div>
      <p className="text-xs text-muted-foreground">{EXAM_NOTICE}</p>
    </Card>
  );
}

export function FinalPage() {
  const [data, setData] = useState<Data | null>(null);
  useEffect(() => {
    void Promise.all([getAllLessonProgress(), getAllAttempts(), getAllSrs()]).then(([lessons, attempts, srs]) => {
      setData({ s: computeProgress({ lessons, attempts, srs, now: Date.now() }), e: analyse(attempts), attempts });
    });
  }, []);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Final month: days 151 to 180</h1>
        <p className="text-muted-foreground">Lesson 60 takes days 151 and 152. After that the plan is five timed practice papers, an error-analysis day after each one, weak-area revision, and the weekly and monthly tests. It is our own draft plan, not an official one.</p>
        <Badge>Draft plan, needs review</Badge>
      </header>
      {data ? <Report {...data} /> : <p role="status">Loading your report…</p>}
      <section aria-labelledby="final-days" className="space-y-2">
        <h2 id="final-days" className="text-lg font-semibold">Day by day</h2>
        <ol className="space-y-2">
          {FINAL_DAYS.map((d) => {
            const done = data ? doneToday(d, data.attempts) : false;
            return (
              <li key={d.day}>
                <Card className="flex flex-wrap items-center justify-between gap-2 p-3" data-testid="day" data-day={d.day}>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">Day {d.day} · {KIND_LABEL[d.kind]}{done ? ' · done' : ''}</p>
                    <p className="font-semibold">{d.title}</p>
                    <p className="text-sm">{d.detail}</p>
                  </div>
                  <Link className="min-h-9 shrink-0 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground" to={d.to} aria-label={`${d.label}, day ${d.day}`}>{d.label}</Link>
                </Card>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
