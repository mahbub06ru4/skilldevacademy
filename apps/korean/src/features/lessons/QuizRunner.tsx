import { useRef, useState } from 'react';
import type { ExamQuestion } from '@/types/content';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { saveAttempt } from '@/lib/db';

export const PASS_PCT = 70; // practice mark, unofficial
const hasHangul = (s: string) => /[가-힣]/.test(s);
const Ko = ({ s, className = '' }: { s: string; className?: string }) => (
  <span lang={hasHangul(s) ? 'ko' : undefined} className={hasHangul(s) ? `font-hangul ${className}` : className}>{s}</span>
);

export interface QuizResult { score: number; max: number; pct: number; passed: boolean }

/** Runs a list of multiple-choice questions, gives feedback after each, and saves one attempt at the end. */
export function QuizRunner({ questions, scopeId, title, onDone, onExit }: {
  questions: ExamQuestion[]; scopeId: string; title: string; onDone?: (r: QuizResult) => void; onExit?: () => void;
}) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);
  const saved = useRef(false);
  const q = questions[i];
  const right = (x: ExamQuestion) => pick[x.id] === x.answerIndex;

  const finish = async () => {
    setDone(true);
    if (saved.current) return;
    saved.current = true;
    const score = questions.filter(right).length;
    const bySkill: Record<string, [number, number]> = {};
    for (const x of questions) { const s = (bySkill[x.skill] ??= [0, 0]); s[1]++; if (right(x)) s[0]++; }
    await saveAttempt({ id: `${scopeId}-${Date.now()}`, scopeId, takenAt: Date.now(), score, max: questions.length, bySkill, wrongIds: questions.filter((x) => !right(x)).map((x) => x.id), rightIds: questions.filter(right).map((x) => x.id) });
    const pct = Math.round((score / questions.length) * 100);
    onDone?.({ score, max: questions.length, pct, passed: pct >= PASS_PCT });
  };

  if (done) {
    const score = questions.filter(right).length;
    const pct = Math.round((score / questions.length) * 100);
    const wrong = questions.filter((x) => !right(x));
    return (
      <div className="space-y-3" role="region" aria-label="Result">
        <h3 className="text-lg font-semibold">{title}: {score} / {questions.length} ({pct}%)</h3>
        <p className="text-sm">{pct >= PASS_PCT ? `Above the ${PASS_PCT}% practice mark.` : `Below the ${PASS_PCT}% practice mark. Review the lesson and try again.`} This mark is our own guide, not an official score. The result is saved in this browser.</p>
        {wrong.length > 0 && (
          <Card className="space-y-2">
            <h4 className="font-semibold">Review</h4>
            <ul className="space-y-2 text-sm">{wrong.map((w) => (
              <li key={w.id}><Ko s={w.prompt.split('\n')[0]} className="text-base" /> Correct: <Ko s={w.options[w.answerIndex]} className="font-semibold" />. {w.explanationEn} <span lang="bn" className="font-bangla">{w.explanationBn}</span></li>
            ))}</ul>
          </Card>
        )}
        {onExit && <Button variant="outline" onClick={onExit}>Back</Button>}
      </div>
    );
  }

  const ok = right(q);
  return (
    <div className="space-y-4" data-testid={`q-${q.id}`}>
      <Progress value={(i / questions.length) * 100} label={`Question ${i + 1} of ${questions.length}`} />
      <p className="text-sm text-muted-foreground">{title} · question {i + 1} of {questions.length} · practice question, not an official HRD Korea question</p>
      <p className="whitespace-pre-line text-xl font-semibold"><Ko s={q.prompt} /></p>
      <fieldset className="grid gap-2 sm:grid-cols-2" disabled={checked}>
        <legend className="sr-only">Choose one answer</legend>
        {q.options.map((o, n) => (
          <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
            <input type="radio" name={q.id} className="sr-only" checked={pick[q.id] === n} onChange={() => setPick((p) => ({ ...p, [q.id]: n }))} />
            <Ko s={o} className="text-lg" />
          </label>
        ))}
      </fieldset>
      {checked && (
        <p role="status" className={ok ? 'font-medium text-success' : 'font-medium text-danger'}>
          {ok ? 'Correct. ' : 'Not quite. '}<span className="font-normal text-foreground">{q.explanationEn} <span lang="bn" className="font-bangla">{q.explanationBn}</span></span>
        </p>
      )}
      <div className="flex gap-2">
        {!checked
          ? <Button onClick={() => setChecked(true)} disabled={pick[q.id] === undefined}>Check answer</Button>
          : <Button onClick={() => { setChecked(false); if (i + 1 < questions.length) setI(i + 1); else void finish(); }}>{i + 1 < questions.length ? 'Next' : 'Finish'}</Button>}
        {onExit && <Button variant="outline" onClick={onExit}>Quit</Button>}
      </div>
    </div>
  );
}
