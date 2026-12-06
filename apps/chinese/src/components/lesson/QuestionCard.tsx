import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { checkAnswer, type AnswerRecord, type Question } from '@skilldev/core';
import { normalizeAnswer } from '@/lib/pinyin';
import { Button } from '@/components/ui/button';
import { BiText } from '@/components/lesson/Bi';
import { AudioButton } from '@/components/lesson/AudioButton';

const identity = (s: string) => s;

export function QuestionCard({ q, record, onAnswer, mode = 'practice', index }: {
  q: Question; record?: AnswerRecord; onAnswer: (r: AnswerRecord | null) => void; mode?: 'practice' | 'assessment' | 'exam'; index: number;
}) {
  const [choice, setChoice] = useState('');
  const [typedText, setTyped] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const submitted = !!record;
  const locked = submitted && mode !== 'practice';

  const submit = (response: string | string[]) => {
    const correct = checkAnswer(q, response, q.kind === 'typed' ? normalizeAnswer : identity);
    onAnswer({ correct, response: Array.isArray(response) ? response.join(' ') : response });
  };
  const retry = () => { onAnswer(null); setChoice(''); setTyped(''); setPicked([]); };

  return (
    <fieldset data-testid={`q-${q.id}`} className="space-y-3 rounded-xl border border-border bg-card p-4">
      <legend className="px-1 text-sm font-semibold">Question {index + 1}</legend>
      <BiText value={q.prompt} className="text-sm" />
      {q.audioText && <AudioButton text={q.audioText} label="the question audio" />}

      {q.kind === 'mcq' && (
        <div role="radiogroup" aria-label={`Answers for question ${index + 1}`} className="grid gap-2">
          {q.options!.map((o) => (
            <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
              <input type="radio" name={q.id} className="accent-[rgb(var(--primary))]" disabled={submitted}
                checked={(submitted ? record!.response : choice) === o} onChange={() => setChoice(o)} />
              {o}
            </label>
          ))}
          {!submitted && <Button size="sm" disabled={!choice} onClick={() => submit(choice)}>Check answer</Button>}
        </div>
      )}

      {q.kind === 'typed' && (
        <div className="flex flex-wrap items-center gap-2">
          <input aria-label={`Your answer to question ${index + 1}`} className="min-h-11 min-w-0 flex-1 rounded-lg border border-border bg-background px-3"
            lang="zh" value={submitted ? record!.response : typedText} disabled={submitted} onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && typedText.trim()) submit(typedText); }} />
          {!submitted && <Button size="sm" disabled={!typedText.trim()} onClick={() => submit(typedText)}>Check answer</Button>}
        </div>
      )}

      {q.kind === 'order' && (
        <div className="space-y-2">
          <div role="group" aria-label="Your order" className="min-h-11 rounded-lg border border-dashed border-border p-2">
            {(submitted ? record!.response.split(' ') : picked).map((t, i) => (
              <button key={i} type="button" disabled={submitted} className="mr-1 rounded-md bg-primary/10 px-2 py-1"
                onClick={() => setPicked(picked.filter((_, k) => k !== i))}>{t}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {q.tokens!.map((t, i) => (
              <Button key={i} size="sm" variant="outline" disabled={submitted || picked.filter((p) => p === t).length >= q.tokens!.filter((x) => x === t).length}
                onClick={() => setPicked([...picked, t])}>{t}</Button>
            ))}
          </div>
          {!submitted && <Button size="sm" disabled={picked.length !== q.tokens!.length} onClick={() => submit(picked)}>Check answer</Button>}
        </div>
      )}

      {submitted && mode === 'exam' && <p role="status" className="rounded-lg bg-muted p-3 text-sm">Answer recorded. Results are shown when you submit the exam.</p>}
      {submitted && mode !== 'exam' && (
        <div role="status" className="space-y-1 rounded-lg bg-muted p-3 text-sm">
          <p className={record!.correct ? 'flex items-center gap-1 font-semibold text-success' : 'flex items-center gap-1 font-semibold text-danger'}>
            {record!.correct ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <XCircle className="h-4 w-4" aria-hidden />}
            {record!.correct ? 'Correct' : 'Not quite'}
          </p>
          {!record!.correct && <p>Correct answer: <span lang="zh" className="font-semibold">{q.answer.join(q.kind === 'order' ? ' ' : ' / ')}</span></p>}
          <BiText value={q.explanation} />
          {!locked && !record!.correct && <Button size="sm" variant="outline" onClick={retry}>Try again</Button>}
        </div>
      )}
    </fieldset>
  );
}
