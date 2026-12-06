import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { AudioButton } from '@/components/lesson/AudioButton';
import { BiText } from '@/components/lesson/Bi';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { saveAttempt } from '@/lib/db';
import { buildDrill, type DrillQuestion } from '@/features/pinyin/drill';
import type { PinyinData } from '@/features/pinyin/types';

const COUNT = 10;

export function DrillTab({ data }: { data: PinyinData }) {
  const [round, setRound] = useState(0);
  const qs = useMemo<DrillQuestion[]>(() => buildDrill(data, COUNT), [data, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= qs.length;
  const q = qs[i];

  const choose = (o: string) => { if (picked === null) { setPicked(o); if (o === q.answer) setScore((s) => s + 1); } };
  const next = () => {
    const n = i + 1;
    setPicked(null);
    setI(n);
    if (n >= qs.length) void saveAttempt({ id: `pinyin-drill-${Date.now()}`, scopeId: 'pinyin-drill', takenAt: Date.now(), score: score, max: qs.length });
  };
  const restart = () => { setRound((r) => r + 1); setI(0); setScore(0); setPicked(null); };

  if (done) {
    return (
      <Card className="space-y-3" role="status">
        <h3 className="text-lg font-semibold">Drill finished: {score} of {qs.length} correct</h3>
        <p className="text-sm text-muted-foreground">Questions are drawn from verified minimal pairs and tone sets. Your score is saved in this browser.</p>
        <Button onClick={restart}>Start a new drill</Button>
      </Card>
    );
  }
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">Question {i + 1} of {qs.length}. Listen, then choose the Pinyin you heard. Until recorded audio is added, the synthetic browser voice can mispronounce an isolated character: if an answer seems wrong, trust the Pinyin, not the voice.</p>
      <Card className="space-y-3">
        <AudioButton text={q.heard.text} label="the drill sound" />
        <div role="radiogroup" aria-label="Which did you hear?" className="grid gap-2 sm:grid-cols-2">
          {q.options.map((o) => (
            <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
              <input type="radio" name="drill" disabled={picked !== null} checked={picked === o} onChange={() => choose(o)} /> <span className="text-lg">{o}</span>
            </label>
          ))}
        </div>
        {picked !== null && (
          <div role="status" className="space-y-1 rounded-lg bg-muted p-3 text-sm">
            <p className={picked === q.answer ? 'flex items-center gap-1 font-semibold text-success' : 'flex items-center gap-1 font-semibold text-danger'}>
              {picked === q.answer ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <XCircle className="h-4 w-4" aria-hidden />}
              {picked === q.answer ? 'Correct' : `Not quite: it was ${q.answer}`}
            </p>
            <p lang="zh" className="font-hanzi text-lg">{q.heard.text} <span className="text-primary">{q.heard.reading}</span> <span className="text-sm text-foreground">{q.heard.en}</span></p>
            <BiText value={q.explain} />
            <Button size="sm" onClick={next}>{i + 1 === qs.length ? 'See score' : 'Next question'}</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
