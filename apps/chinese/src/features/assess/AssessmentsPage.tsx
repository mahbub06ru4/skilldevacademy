import { useEffect, useMemo, useState } from 'react';
import type { CurriculumPlan, Lesson } from '@skilldev/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { availableDays, loadLesson, loadPlan } from '@/lib/content';
import { getAttempts } from '@/lib/db';
import { DAILY, availability, buildBank, buildExam, hash, specsFromPlan, type BankItem, type ExamSpec } from './engine';
import { ExamRunner } from './Exam';

interface Data { bank: BankItem[]; plan: CurriculumPlan }
let cache: Promise<Data> | undefined;
export const loadAssessData = (): Promise<Data> => (cache ??= (async () => {
  const [lessons, plan, grammar, dialogues, exercises] = await Promise.all([
    Promise.all(availableDays.map(loadLesson)),
    loadPlan(),
    import('../../../content/grammar/grammar.json').then((m) => m.default as never),
    import('../../../content/listening/dialogues.json').then((m) => m.default as never),
    import('../../../content/exercises/exercises.json').then((m) => m.default as never),
  ]);
  return { bank: buildBank(lessons.filter((l): l is Lesson => !!l), grammar, dialogues, exercises), plan };
})());

export type Kind = 'quiz' | 'weekly' | 'monthly' | 'hsk-mock';
const COPY: Record<Kind, { h1: string; intro: string }> = {
  quiz: { h1: 'Daily quiz', intro: 'Ten mixed questions from everything written so far.' },
  weekly: { h1: 'Weekly exams', intro: 'One practice exam per course week, built from that week\'s lesson questions.' },
  monthly: { h1: 'Monthly assessments', intro: 'One practice assessment per course month.' },
  'hsk-mock': { h1: 'HSK-style mock exams', intro: 'Timed practice in an HSK-like layout (listening, reading, then grammar and writing). Unofficial: it is not an HSK exam, does not predict an HSK level, and uses only this course\'s own questions.' },
};

function Row({ spec, data, onStart }: { spec: ExamSpec; data: Data; onStart: (s: ExamSpec) => void }) {
  const a = availability(spec, data.bank, availableDays);
  const [last, setLast] = useState<{ n: number; best: number; max: number } | null>(null);
  useEffect(() => { void getAttempts(`exam-${spec.id}`).then((x) => setLast(x.length ? { n: x.length, best: Math.max(...x.map((y) => y.score / y.max)) * 100, max: x[x.length - 1].max } : null)); }, [spec.id]);
  const n = Math.min(spec.cap, a.items.length);
  return (
    <Card className="flex flex-wrap items-center justify-between gap-2">
      <div className="space-y-1">
        <p className="font-medium">{spec.title}</p>
        {spec.fromDay !== undefined && <p className="text-xs text-muted-foreground">Course days {spec.fromDay}–{spec.toDay}</p>}
        {a.available
          ? <p className="text-sm">{n} questions{spec.timeMin ? ` · ${spec.timeMin} min` : ''}{a.daysCovered.length && spec.fromDay !== undefined ? ` · lessons written for Days ${a.daysCovered.join(', ')} only (${a.daysCovered.length} of ${a.daysInRange})` : ''}</p>
          : <p className="text-sm text-muted-foreground">Not available yet. {a.reason}</p>}
        {last && <p className="text-xs text-muted-foreground">Attempts: {last.n} · best {Math.round(last.best)}%</p>}
      </div>
      <Button size="sm" disabled={!a.available} onClick={() => onStart(spec)}>{a.available ? 'Start' : 'Unavailable'}</Button>
    </Card>
  );
}

export function AssessmentsPage({ kind }: { kind: Kind }) {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [run, setRun] = useState<{ spec: ExamSpec; items: BankItem[]; key: number } | null>(null);
  useEffect(() => { loadAssessData().then(setData, () => setFailed(true)); }, []);
  const specs = useMemo(() => {
    if (!data) return [];
    if (kind === 'quiz') return [DAILY];
    const s = specsFromPlan(data.plan);
    return kind === 'weekly' ? s.weekly : kind === 'monthly' ? s.monthly : s.mock;
  }, [data, kind]);
  if (failed) return <ErrorState title="Could not load assessments" />;
  if (!data) return <LoadingState label="Loading assessments" />;

  const start = async (spec: ExamSpec) => {
    const tries = (await getAttempts(`exam-${spec.id}`)).length;
    const seed = spec.kind === 'daily' ? Date.now() : hash(spec.id) + tries;
    const items = buildExam(spec, data.bank, availableDays, seed);
    setRun({ spec, items, key: Date.now() });
  };
  const c = COPY[kind];
  const scope = (s: ExamSpec) => `exam-${s.id}`;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">{c.h1}</h1>
        <p className="text-muted-foreground">{c.intro}</p>
        <Badge>Unofficial practice · scores are this course's own measure · needs expert review</Badge>
      </header>
      {run ? <ExamRunner key={run.key} scopeId={scope(run.spec)} title={run.spec.title} items={run.items} timeMin={run.spec.timeMin} onClose={() => setRun(null)} />
        : <div className="space-y-2">{specs.map((s) => <Row key={s.id} spec={s} data={data} onStart={(x) => void start(x)} />)}</div>}
    </div>
  );
}
