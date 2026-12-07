import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { QuizRunner } from '@/features/lessons/QuizRunner';
import { LESSONS } from '@/data/lessons';
import { ExamRunner } from './ExamRunner';
import { EXAM_MARKS, EXAM_MINUTES, EXAM_PAPERS, EXAM_SIZE, MONTHLY_SIZE, MONTHS, WEEKLY_SIZE, WEEKS, examPaper, monthlySet, weekWindow, weeklySet } from './sets';

const startBtn = 'min-h-11 rounded-lg bg-primary px-4 font-medium text-primary-foreground';
const label = (n: number) => (n <= 5 ? `item ${n}` : `lesson ${n}`);
const span = (ns: number[]) => (ns.length ? (ns.length === 1 ? label(ns[0]) : `${label(ns[0])} to ${label(ns[ns.length - 1])}`) : 'no new lessons');

export function WeeklyPage() {
  const [week, setWeek] = useState(1);
  const [go, setGo] = useState(false);
  const set = useMemo(() => weeklySet(week), [week]);
  const w = weekWindow(week);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Weekly test</h1>
        <p className="text-muted-foreground">Up to {WEEKLY_SIZE} questions for the weekly revision day (plan day {w.revisionDay}). The set is the same every time. Practice questions only: not official HRD Korea questions.</p>
        <Badge>Draft, needs review</Badge>
      </header>
      {go
        ? <QuizRunner questions={set.questions} scopeId={`exam-asm-w${week}`} title={`Weekly test ${week}`} onExit={() => setGo(false)} />
        : (
          <Card className="space-y-3">
            <label className="block text-sm font-medium" htmlFor="week">Week
              <select id="week" className="ml-2 min-h-11 rounded-lg border border-border bg-background px-2" value={week} onChange={(e) => setWeek(Number(e.target.value))}>
                {Array.from({ length: WEEKS }, (_, k) => k + 1).map((n) => <option key={n} value={n}>Week {n} (month {Math.ceil(n / 4)})</option>)}
              </select>
            </label>
            <p className="text-sm">Covers plan days {w.from} to {w.to}: {span(set.lessons.map((l) => l.unit))}.{set.padded ? (set.questions.length < WEEKLY_SIZE ? ' This week has only one new lesson and no earlier lessons exist yet, so the test is shorter. Days 1 to 4 are Hangul practice on the Hangul page.' : ' This week has few new lessons, so some questions come from earlier lessons.') : ''} {set.questions.length} questions.</p>
            <button type="button" className={startBtn} onClick={() => setGo(true)}>Start weekly test {week}</button>
          </Card>
        )}
    </div>
  );
}

export function MonthlyPage() {
  const [month, setMonth] = useState(1);
  const [go, setGo] = useState(false);
  const set = useMemo(() => monthlySet(month), [month]);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Monthly assessment</h1>
        <p className="text-muted-foreground">{MONTHLY_SIZE} questions for plan day {month * 30}: mostly this month&apos;s lessons, with the rest from earlier months. Practice questions only: not official HRD Korea questions.</p>
        <Badge>Draft, needs review</Badge>
      </header>
      {go
        ? <QuizRunner questions={set.questions} scopeId={`exam-asm-m${month}`} title={`Monthly assessment ${month}`} onExit={() => setGo(false)} />
        : (
          <Card className="space-y-3">
            <label className="block text-sm font-medium" htmlFor="month">Month
              <select id="month" className="ml-2 min-h-11 rounded-lg border border-border bg-background px-2" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                {Array.from({ length: MONTHS }, (_, k) => k + 1).map((n) => <option key={n} value={n}>Month {n}</option>)}
              </select>
            </label>
            <p className="text-sm">This month&apos;s lessons: {span(set.lessons.map((l) => l.unit))}.{month === 6 ? ' Month 6 has one new lesson, so most questions come from earlier months.' : ''}</p>
            <button type="button" className={startBtn} onClick={() => setGo(true)}>Start monthly assessment {month}</button>
          </Card>
        )}
    </div>
  );
}

export function ExamPage() {
  const [paper, setPaper] = useState<number | null>(null);
  const qs = useMemo(() => (paper ? examPaper(paper) : []), [paper]);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Exam simulator</h1>
        <p className="text-muted-foreground">Reading-section practice in the shape of the regular EPS-TOPIK reading section: {EXAM_SIZE} questions in {EXAM_MINUTES} minutes, worth {EXAM_MARKS} marks. The questions are our own, drawn from the {LESSONS.length} written lessons, not official questions.</p>
        <Badge>Draft, needs review</Badge>
      </header>
      <Card role="note" aria-label="What this does not include" className="space-y-1 text-sm">
        <p><strong>No listening section.</strong> The real exam has 20 listening questions. We have no recorded audio yet, so listening cannot be practised here.</p>
        <p>The real reading section uses official pictures, notices and passages that we do not have. Our marks are an estimate for practice only. Always check the latest official HRD Korea and BOESL announcements.</p>
      </Card>
      {paper
        ? <ExamRunner key={paper} questions={qs} scopeId={`exam-mock-reading-${paper}`} title={`Reading paper ${paper}`} minutes={EXAM_MINUTES} marksMax={EXAM_MARKS} onExit={() => setPaper(null)} />
        : (
          <Card className="space-y-3">
            <h2 className="font-semibold">Choose a paper</h2>
            <ul className="flex flex-wrap gap-2">
              {Array.from({ length: EXAM_PAPERS }, (_, k) => k + 1).map((n) => (
                <li key={n}><button type="button" className={startBtn} onClick={() => setPaper(n)}>Start reading paper {n}</button></li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">Each paper has 6 vocabulary, 8 grammar and 6 reading questions. The timer starts when you start. The paper is handed in automatically when time runs out. Answers are shown only at the end.</p>
          </Card>
        )}
    </div>
  );
}
