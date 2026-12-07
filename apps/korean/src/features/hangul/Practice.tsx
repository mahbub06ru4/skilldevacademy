import { useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { saveAttempt } from '@/lib/db';
import { compose } from './hangul';
import { PASS_PCT, SET_LABEL, checkAnswer, makeSet, type HQuestion, type SetId } from './exercises';

const SETS: SetId[] = ['letters', 'syllables', 'batchim', 'words', 'check'];
const hangul = (s: string) => /[ᄀ-ᇿ㄰-㆏가-힣]/.test(s);

function BuildInput({ q, value, onChange, disabled }: { q: HQuestion; value: string[]; onChange: (v: string[]) => void; disabled: boolean }) {
  const rows: [string, string[]][] = [['First consonant', q.slots!.initial], ['Vowel', q.slots!.vowel], ['Final consonant', q.slots!.final]];
  return (
    <div className="space-y-3">
      {rows.map(([label, opts], r) => (
        <fieldset key={label} className="space-y-1">
          <legend className="text-sm font-medium">{label}</legend>
          <div className="flex flex-wrap gap-2">
            {opts.map((o) => (
              <label key={o || 'none'} className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-border px-3 text-lg has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                <input type="radio" name={`${q.id}-${r}`} className="sr-only" disabled={disabled} checked={value[r] === o}
                  onChange={() => onChange(value.map((x, i) => (i === r ? o : x)))} />
                <span lang="ko" className="font-hangul">{o || 'none'}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

export function PracticeTab() {
  const [set, setSet] = useState<SetId | null>(null);
  const [seed, setSeed] = useState(() => Date.now() % 100000);
  const start = (s: SetId) => { setSeed(Math.floor(Math.random() * 100000)); setSet(s); };
  if (!set) {
    return (
      <div className="space-y-3">
        <p>Every question has exactly one right answer, worked out from the Hangul rules. No audio is used: there are no recorded sounds yet (see the note above).</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {SETS.map((s) => (
            <li key={s}><Card className="flex items-center justify-between gap-2 p-3"><span>{SET_LABEL[s]}</span><Button size="sm" aria-label={`Start ${SET_LABEL[s]}`} onClick={() => start(s)}>Start</Button></Card></li>
          ))}
        </ul>
      </div>
    );
  }
  return <Runner key={`${set}-${seed}`} set={set} seed={seed} onExit={() => setSet(null)} onAgain={() => start(set)} />;
}

function Runner({ set, seed, onExit, onAgain }: { set: SetId; seed: number; onExit: () => void; onAgain: () => void }) {
  const qs = useMemo(() => makeSet(set, seed), [set, seed]);
  const [i, setI] = useState(0);
  const [resp, setResp] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [build, setBuild] = useState<string[]>(['', '', '']);
  const [done, setDone] = useState(false);
  const saved = useRef(false);
  const exam = set === 'check';
  const q = qs[i];

  const current = q.kind === 'build'
    ? (() => { try { return build[0] && build[1] ? composeSafe(build) : ''; } catch { return ''; } })()
    : resp[q.id] ?? '';
  const submit = () => { setResp((r) => ({ ...r, [q.id]: current })); setChecked((c) => ({ ...c, [q.id]: true })); };
  const next = async () => {
    setBuild(['', '', '']);
    if (i + 1 < qs.length) return setI(i + 1);
    setDone(true);
    if (!saved.current) {
      saved.current = true;
      const score = qs.filter((x) => checkAnswer(x, resp[x.id] ?? '')).length;
      await saveAttempt({ id: `hangul-${set}-${Date.now()}`, scopeId: `hangul-${set}`, takenAt: Date.now(), score, max: qs.length, wrongIds: qs.filter((x) => !checkAnswer(x, resp[x.id] ?? '')).map((x) => x.id) });
    }
  };

  if (done) {
    const right = qs.filter((x) => checkAnswer(x, resp[x.id] ?? ''));
    const pct = Math.round((right.length / qs.length) * 100);
    const wrong = qs.filter((x) => !right.includes(x));
    return (
      <div className="space-y-3" aria-label="Result">
        <h3 className="text-lg font-semibold">{SET_LABEL[set]}: {right.length} / {qs.length} ({pct}%)</h3>
        <p className="text-sm">{pct >= PASS_PCT ? `Above the ${PASS_PCT}% practice mark.` : `Below the ${PASS_PCT}% practice mark. Revisit the letters you missed and try again.`} This mark is our own practice guide, not an official score. Your result is saved in this browser.</p>
        {wrong.length > 0 && (
          <Card className="space-y-2">
            <h4 className="font-semibold">Review</h4>
            <ul className="space-y-2 text-sm">{wrong.map((w) => (
              <li key={w.id}><span lang={hangul(w.prompt) ? 'ko' : undefined} className="font-hangul text-lg">{w.prompt}</span>: you chose <span lang={hangul(resp[w.id] ?? '') ? 'ko' : undefined} className="font-hangul">{resp[w.id] || '(no answer)'}</span>. Correct: <span lang={hangul(w.answer) ? 'ko' : undefined} className="font-hangul font-semibold">{w.answer}</span>. {w.explanation}</li>
            ))}</ul>
          </Card>
        )}
        <div className="flex gap-2"><Button onClick={onAgain}>New set</Button><Button variant="outline" onClick={onExit}>Back to sets</Button></div>
      </div>
    );
  }

  const isChecked = !!checked[q.id];
  const showFeedback = isChecked && !exam;
  const ok = checkAnswer(q, resp[q.id] ?? '');
  return (
    <div className="space-y-4" data-testid={`q-${q.id}`}>
      <Progress value={(i / qs.length) * 100} label={`Question ${i + 1} of ${qs.length}`} />
      <p className="text-sm text-muted-foreground">{SET_LABEL[set]} · question {i + 1} of {qs.length}</p>
      <p className="text-sm">{q.hint}</p>
      <p lang={hangul(q.prompt) ? 'ko' : undefined} className="font-hangul text-5xl font-semibold" aria-label={`Question: ${q.prompt}`}>{q.prompt}</p>
      {q.kind === 'mcq' ? (
        <fieldset className="grid gap-2 sm:grid-cols-2" disabled={isChecked}>
          <legend className="sr-only">Choose one answer</legend>
          {q.options.map((o) => (
            <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
              <input type="radio" name={q.id} className="sr-only" checked={resp[q.id] === o} onChange={() => setResp((r) => ({ ...r, [q.id]: o }))} />
              <span lang={hangul(o) ? 'ko' : undefined} className={hangul(o) ? 'font-hangul text-xl' : ''}>{o}</span>
            </label>
          ))}
        </fieldset>
      ) : (
        <>
          <BuildInput q={q} value={build} onChange={setBuild} disabled={isChecked} />
          <p className="text-sm">Your syllable: <span lang="ko" className="font-hangul text-2xl">{current || '…'}</span></p>
        </>
      )}
      {showFeedback && (
        <p role="status" className={ok ? 'font-medium text-success' : 'font-medium text-danger'}>
          {ok ? 'Correct. ' : 'Not quite. '}<span className="font-normal text-foreground">{q.explanation}</span>
        </p>
      )}
      {isChecked && exam && <p role="status" className="text-sm text-muted-foreground">Answer recorded. Results appear at the end.</p>}
      <div className="flex gap-2">
        {!isChecked ? <Button onClick={submit} disabled={!current}>Check answer</Button> : <Button onClick={next}>{i + 1 < qs.length ? 'Next' : 'Finish'}</Button>}
        <Button variant="outline" onClick={onExit}>Quit</Button>
      </div>
    </div>
  );
}

const composeSafe = (b: string[]) => compose(b[0], b[1], b[2] ?? '');
