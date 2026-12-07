import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { bdLesson } from '@/data/curriculum/bd-edition';
import { getAllAttempts } from '@/lib/db';
import { QuizRunner } from '@/features/lessons/QuizRunner';
import { Tr } from '@/features/lessons/show';
import type { ExamQuestion } from '@/types/content';
import { analyse, retrySet, weakAreaSet, type ErrorSummary } from './errors';

const hasHangul = (t: string) => /[가-힣]/.test(t);
const Mixed = ({ text, className = '' }: { text: string; className?: string }) => <span lang={hasHangul(text) ? 'ko' : undefined} className={hasHangul(text) ? `font-hangul ${className}` : className}>{text}</span>;
const btn = 'min-h-11 rounded-lg bg-primary px-4 font-medium text-primary-foreground';
const lessonName = (n: number) => { const b = bdLesson(n); return b ? `Lesson ${n}: ${b.titleEn}` : `Lesson ${n}`; };

export function ErrorsPage() {
  const [sum, setSum] = useState<ErrorSummary | null>(null);
  const [run, setRun] = useState<{ kind: 'retry' | 'weak'; qs: ExamQuestion[] } | null>(null);
  const load = () => getAllAttempts().then((a) => setSum(analyse(a)));
  useEffect(() => { void load(); }, []);
  const retry = useMemo(() => (sum ? retrySet(sum) : []), [sum]);
  const weak = useMemo(() => (sum ? weakAreaSet(sum) : []), [sum]);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Error review and weak areas</h1>
        <p className="text-muted-foreground">Built from your own saved quiz and exam attempts in this browser. A mistake stays on the list until you answer that question correctly in a later attempt. Practice questions only: not official HRD Korea questions.</p>
        <Badge>Draft, needs review</Badge>
      </header>

      {run
        ? <QuizRunner key={run.kind} questions={run.qs} scopeId={run.kind === 'retry' ? 'errors-retry' : 'errors-weak'} title={run.kind === 'retry' ? 'Retry mistakes' : 'Weak-area quiz'} onExit={() => { setRun(null); void load(); }} />
        : sum === null ? <p role="status">Loading your attempts…</p>
          : (
            <>
              <Card className="space-y-3">
                <h2 className="text-lg font-semibold">Your open mistakes <span className="text-sm font-normal text-muted-foreground" data-testid="open-count">({sum.open.length})</span></h2>
                {sum.open.length === 0
                  ? <p data-testid="none">{sum.answered === 0 ? 'No attempts saved yet. Take a quiz, a weekly test or a practice exam first, and your mistakes will appear here.' : 'No open mistakes. Every question you have answered is currently right.'}</p>
                  : <button type="button" className={btn} onClick={() => setRun({ kind: 'retry', qs: retry })}>Retry {retry.length} {retry.length === 1 ? 'mistake' : 'mistakes'}</button>}
              </Card>

              <Card className="space-y-3">
                <h2 className="text-lg font-semibold">Weak-area quiz</h2>
                {weak.length === 0
                  ? <p>Nothing to target yet. This quiz uses your open mistakes and your lowest-scoring lessons, so take a practice exam or two first.</p>
                  : (
                    <>
                      <p className="text-sm">Up to 10 questions: your open mistakes first, then questions from lessons where you scored under 70%.</p>
                      <button type="button" className={btn} onClick={() => setRun({ kind: 'weak', qs: weak })}>Start weak-area quiz ({weak.length} questions)</button>
                    </>
                  )}
                {sum.weakLessons.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold">Lessons to revise</h3>
                    <ul className="list-disc pl-5 text-sm" data-testid="weak-lessons">
                      {sum.weakLessons.map((w) => <li key={w.unit}><Link className="text-primary underline" to={`/lesson/${w.unit}`}>{lessonName(w.unit)}</Link>: {w.correct} of {w.total} right ({w.pct}%)</li>)}
                    </ul>
                  </div>
                )}
              </Card>

              {sum.open.length > 0 && (
                <section aria-labelledby="open-list" className="space-y-2">
                  <h2 id="open-list" className="text-lg font-semibold">Questions to fix</h2>
                  <ul className="space-y-2">
                    {sum.open.map((q) => (
                      <li key={q.id}>
                        <Card className="space-y-1 text-sm" data-testid="open-q">
                          <p className="whitespace-pre-line"><Mixed text={q.prompt} /></p>
                          <p>Correct answer: <Mixed text={q.options[q.answerIndex]} className="font-semibold" /></p>
                          <Tr bn={q.explanationBn} en={q.explanationEn} />
                          <p className="text-xs text-muted-foreground">{q.unitId ? lessonName(Number(q.unitId.slice(1))) : ''}</p>
                        </Card>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}
    </div>
  );
}
