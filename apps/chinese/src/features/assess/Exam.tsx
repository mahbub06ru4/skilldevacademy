import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import type { AnswerRecord } from '@skilldev/core';
import { BiText } from '@/components/lesson/Bi';
import { QuestionCard } from '@/components/lesson/QuestionCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { saveAttempt } from '@/lib/db';
import { scoreExam, PASS_PCT, type BankItem, type ExamResult } from './engine';

export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Counts down from `minutes`; calls onExpire once at zero. Self-enforced in the browser only. */
export function useCountdown(minutes: number | undefined, running: boolean, onExpire: () => void) {
  const [left, setLeft] = useState(minutes ? minutes * 60 : 0);
  const fired = useRef(false);
  useEffect(() => {
    if (!minutes || !running) return;
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, [minutes, running]);
  useEffect(() => { if (minutes && running && left === 0 && !fired.current) { fired.current = true; onExpire(); } }, [left, minutes, running]); // eslint-disable-line react-hooks/exhaustive-deps
  return left;
}

export function Results({ items, answers, result, onClose }: { items: BankItem[]; answers: Record<string, AnswerRecord>; result: ExamResult; onClose: () => void }) {
  return (
    <div className="space-y-4">
      <Card className="space-y-2" role="status" aria-label="Exam result">
        <h2 className="text-xl font-semibold">Score {result.score}/{result.max} ({result.pct}%)</h2>
        <p className={result.passed ? 'font-medium text-success' : 'font-medium text-danger'}>
          {result.passed ? `Above` : `Below`} this course's practice pass mark of {PASS_PCT}%.
        </p>
        <p className="text-sm text-muted-foreground">Scoring: 1 point per correct answer; unanswered questions score 0{result.unanswered ? ` (${result.unanswered} unanswered)` : ''}. This is an unofficial practice result, not an HSK or any official score.</p>
        <table className="w-full text-sm">
          <caption className="sr-only">Score by skill</caption>
          <thead><tr className="text-left text-muted-foreground"><th scope="col">Skill</th><th scope="col">Correct</th></tr></thead>
          <tbody>{Object.entries(result.bySkill).map(([k, [c, t]]) => <tr key={k}><th scope="row" className="font-normal capitalize">{k}</th><td>{c}/{t}</td></tr>)}</tbody>
        </table>
      </Card>

      <Card className="space-y-2">
        <h3 className="font-semibold">What to review</h3>
        {result.recommendations.length === 0 ? <p className="text-sm">No mistakes to review. Keep practising to retain it.</p> : (
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {result.recommendations.map((r) => <li key={r.label}><Link className="text-primary underline" to={r.to}>{r.label}</Link> ({r.count} missed)</li>)}
          </ul>
        )}
        <p className="text-xs text-muted-foreground">Based only on the questions you missed in this attempt.</p>
      </Card>

      <section aria-labelledby="rv" className="space-y-2">
        <h3 id="rv" className="font-semibold">Question review</h3>
        <ol className="space-y-2">
          {items.map((it, i) => {
            const a = answers[it.q.id];
            return (
              <li key={it.q.id}>
                <Card className="space-y-1 text-sm" data-testid={`review-${it.q.id}`}>
                  <p className="flex items-center gap-1 font-medium">
                    {a?.correct ? <CheckCircle2 className="h-4 w-4 text-success" aria-label="Correct" /> : <XCircle className="h-4 w-4 text-danger" aria-label="Incorrect" />}
                    {i + 1}. <BiText value={it.q.prompt} as="span" />
                  </p>
                  <p>Your answer: <span lang="zh" className="font-semibold">{a ? a.response : 'not answered'}</span></p>
                  {!a?.correct && <p>Correct answer: <span lang="zh" className="font-semibold">{it.q.answer.join(it.q.kind === 'order' ? ' ' : ' / ')}</span></p>}
                  <BiText value={it.q.explanation} />
                </Card>
              </li>
            );
          })}
        </ol>
      </section>
      <Button variant="outline" onClick={onClose}>Back to list</Button>
    </div>
  );
}

export function ExamRunner({ scopeId, title, items, timeMin, onClose }: { scopeId: string; title: string; items: BankItem[]; timeMin?: number; onClose: () => void }) {
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>({});
  const [result, setResult] = useState<ExamResult | null>(null);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const submit = () => {
    if (result) return;
    const r = scoreExam(items, answersRef.current);
    setResult(r);
    void saveAttempt({ id: `${scopeId}-${Date.now()}`, scopeId, takenAt: Date.now(), score: r.score, max: r.max, bySkill: r.bySkill, wrongIds: r.wrong.map((w) => w.q.id) });
  };
  const left = useCountdown(timeMin, !result, submit);
  const answered = Object.keys(answers).length;

  if (result) return <Results items={items} answers={answers} result={result} onClose={onClose} />;

  let lastSkill = '';
  return (
    <div className="space-y-4">
      <div className="sticky top-14 z-10 flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-card p-3">
        <h2 className="font-semibold">{title}</h2>
        <span role="status" className="text-sm">Answered {answered}/{items.length}</span>
        {timeMin ? <span className="flex items-center gap-1 text-sm" aria-label={`Time left ${fmtTime(left)}`}><Clock className="h-4 w-4" aria-hidden /> {fmtTime(left)}</span> : null}
      </div>
      {timeMin ? <p className="text-xs text-muted-foreground">Time limit {timeMin} minutes, enforced in this browser only. The exam submits automatically at zero.</p> : null}
      <p className="text-sm text-muted-foreground">Answers are not marked until you submit. Each question can be answered once.</p>
      {items.map((it, i) => {
        const head = (it.q.skill !== lastSkill && (lastSkill = it.q.skill)) ? <h3 key={`h-${it.q.id}`} className="pt-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{it.q.skill}</h3> : null;
        return (
          <div key={it.q.id} className="space-y-2">
            {head}
            <QuestionCard q={it.q} index={i} mode="exam" record={answers[it.q.id]} onAnswer={(r) => setAnswers((m) => { const n = { ...m }; if (r) n[it.q.id] = r; else delete n[it.q.id]; return n; })} />
          </div>
        );
      })}
      <Button onClick={submit}>Submit exam{answered < items.length ? ` (${items.length - answered} unanswered)` : ''}</Button>
    </div>
  );
}
