import { useEffect, useRef, useState } from 'react';
import type { ExamQuestion } from '@/types/content';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { saveAttempt } from '@/lib/db';

const hasHangul = (s: string) => /[가-힣]/.test(s);
const Ko = ({ s, className = '' }: { s: string; className?: string }) => (
  <span lang={hasHangul(s) ? 'ko' : undefined} className={hasHangul(s) ? `font-hangul ${className}` : className}>{s}</span>
);
const clock = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

export interface ExamResult { score: number; max: number; marks: number; marksMax: number; secondsUsed: number; timedOut: boolean }

/**
 * Timed practice paper. No feedback until the end, answers can be changed and questions revisited, and the paper is
 * handed in automatically when time runs out. Saves one attempt. Marks are our own guide, not an official score.
 */
export function ExamRunner({ questions, scopeId, title, minutes, marksMax, onExit }: {
  questions: ExamQuestion[]; scopeId: string; title: string; minutes: number; marksMax: number; onExit?: () => void;
}) {
  const total = minutes * 60;
  const startedAt = useRef(Date.now());
  const [left, setLeft] = useState(total);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<Record<string, number>>({});
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  const handed = useRef(false);
  const q = questions[i];
  const answered = Object.keys(pick).length;

  const handIn = async (timedOut: boolean) => {
    if (handed.current) return;
    handed.current = true;
    const right = (x: ExamQuestion) => pick[x.id] === x.answerIndex;
    const score = questions.filter(right).length;
    const bySkill: Record<string, [number, number]> = {};
    for (const x of questions) { const s = (bySkill[x.skill] ??= [0, 0]); s[1]++; if (right(x)) s[0]++; }
    const secondsUsed = Math.min(total, Math.round((Date.now() - startedAt.current) / 1000));
    await saveAttempt({ id: `${scopeId}-${Date.now()}`, scopeId, takenAt: Date.now(), score, max: questions.length, bySkill, wrongIds: questions.filter((x) => !right(x)).map((x) => x.id), rightIds: questions.filter(right).map((x) => x.id) });
    setResult({ score, max: questions.length, marks: Math.round((score / questions.length) * marksMax * 10) / 10, marksMax, secondsUsed, timedOut });
  };
  const handInRef = useRef(handIn);
  handInRef.current = handIn;

  useEffect(() => {
    if (result) return;
    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((startedAt.current + total * 1000 - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) void handInRef.current(true);
    }, 1000);
    return () => clearInterval(t);
  }, [result, total]);

  if (result) {
    const wrong = questions.filter((x) => pick[x.id] !== x.answerIndex);
    const skills = Object.entries(questions.reduce<Record<string, [number, number]>>((acc, x) => { const s = (acc[x.skill] ??= [0, 0]); s[1]++; if (pick[x.id] === x.answerIndex) s[0]++; return acc; }, {}));
    return (
      <div className="space-y-4" role="region" aria-label="Exam result">
        <h2 className="text-xl font-semibold">{title}: {result.score} / {result.max} correct, about {result.marks} / {result.marksMax} marks</h2>
        <p className="text-sm">{result.timedOut ? 'Time ran out and the paper was handed in. ' : ''}Time used: {clock(result.secondsUsed)}. These marks are our own estimate for practice, not an official EPS-TOPIK score. The result is saved in this browser.</p>
        <Card className="space-y-1">
          <h3 className="font-semibold">By question type</h3>
          <ul className="text-sm">{skills.map(([s, [c, t]]) => <li key={s}>{s}: {c} / {t}</li>)}</ul>
        </Card>
        {wrong.length > 0 && (
          <Card className="space-y-2">
            <h3 className="font-semibold">Review ({wrong.length} to check)</h3>
            <ul className="space-y-2 text-sm">{wrong.map((w) => (
              <li key={w.id}><Ko s={w.prompt.split('\n')[0]} className="text-base" /> You chose: {pick[w.id] === undefined ? 'no answer' : <Ko s={w.options[pick[w.id]]} />}. Correct: <Ko s={w.options[w.answerIndex]} className="font-semibold" />. {w.explanationEn} <span lang="bn" className="font-bangla">{w.explanationBn}</span></li>
            ))}</ul>
          </Card>
        )}
        {onExit && <Button variant="outline" onClick={onExit}>Back to the papers</Button>}
      </div>
    );
  }

  return (
    <div className="space-y-4" data-testid={`q-${q.id}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{title} · question {i + 1} of {questions.length} · {answered} answered</p>
        <p role="timer" aria-label="Time left" className={`rounded-md border border-border px-3 py-1 font-mono text-lg ${left <= 60 ? 'text-danger' : ''}`}>{clock(left)}</p>
      </div>
      <p className="whitespace-pre-line text-xl font-semibold"><Ko s={q.prompt} /></p>
      <fieldset className="grid gap-2 sm:grid-cols-2">
        <legend className="sr-only">Choose one answer</legend>
        {q.options.map((o, n) => (
          <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
            <input type="radio" name={q.id} className="sr-only" checked={pick[q.id] === n} onChange={() => setPick((p) => ({ ...p, [q.id]: n }))} />
            <Ko s={o} className="text-lg" />
          </label>
        ))}
      </fieldset>
      <nav aria-label="Questions" className="flex flex-wrap gap-1">
        {questions.map((x, n) => (
          <button key={x.id} type="button" onClick={() => setI(n)} aria-label={`Question ${n + 1}${pick[x.id] !== undefined ? ', answered' : ', not answered'}`} aria-current={n === i ? 'true' : undefined}
            className={`min-h-9 min-w-9 rounded-md border px-2 text-sm ${n === i ? 'border-primary bg-primary text-primary-foreground' : pick[x.id] !== undefined ? 'border-primary bg-primary/10' : 'border-border'}`}>{n + 1}</button>
        ))}
      </nav>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Previous</Button>
        <Button variant="outline" onClick={() => setI(Math.min(questions.length - 1, i + 1))} disabled={i === questions.length - 1}>Next</Button>
        {!confirm
          ? <Button onClick={() => (answered < questions.length ? setConfirm(true) : void handIn(false))}>Hand in</Button>
          : (
            <span role="alertdialog" aria-label="Confirm hand in" className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-2 text-sm">
              {questions.length - answered} question(s) have no answer. Hand in anyway?
              <Button onClick={() => void handIn(false)}>Yes, hand in</Button>
              <Button variant="outline" onClick={() => setConfirm(false)}>Keep working</Button>
            </span>
          )}
        {onExit && <Button variant="outline" onClick={onExit}>Quit</Button>}
      </div>
    </div>
  );
}
