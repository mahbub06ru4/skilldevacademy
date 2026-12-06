import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import { AudioButton } from '@/components/lesson/AudioButton';
import { BiText } from '@/components/lesson/Bi';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { cn } from '@/lib/utils';
import { useHanzi } from './data';
import { loadStrokes } from './strokes';
import { CharSvg, StrokeAnimation } from './StrokeSvg';
import { Practice } from './Practice';
import type { HanziChar, StrokeData } from './types';

const ROLE: Record<string, string> = { meaning: 'meaning hint', sound: 'sound hint', part: 'component' };

function Detail({ c }: { c: HanziChar }) {
  const [data, setData] = useState<StrokeData | null>(null);
  const [err, setErr] = useState(false);
  const [tab, setTab] = useState<'watch' | 'practice'>('watch');
  const [run, setRun] = useState(0);
  useEffect(() => { setData(null); setErr(false); loadStrokes(c.char).then(setData, () => setErr(true)); }, [c.char]);

  return (
    <Card className="space-y-4" aria-label={`Character ${c.char}`}>
      <div className="flex flex-wrap items-center gap-4">
        <span lang="zh-CN" className="font-hanzi text-7xl leading-none">{c.char}</span>
        <div className="space-y-1">
          <p className="text-xl font-semibold">{c.pinyin}</p>
          <BiText value={{ en: c.en, bn: c.bn }} className="text-sm" />
          <p className="text-xs text-muted-foreground">{c.strokeCount} stroke{c.strokeCount > 1 ? 's' : ''}</p>
          <AudioButton text={c.char} label={c.char} />
        </div>
      </div>
      {c.components.length > 0 && (
        <p className="text-sm"><span className="font-medium">Parts:</span>{' '}
          {c.components.map(([ch, role, note], i) => (
            <span key={i} className="mr-2"><span lang="zh-CN" className="font-hanzi text-lg">{ch}</span> <span className="text-muted-foreground">({ROLE[role]}: {note})</span></span>
          ))}
        </p>
      )}
      {err && <ErrorState title="Stroke data missing">No stroke data file for this character.</ErrorState>}
      {!data && !err && <LoadingState label="Loading strokes" />}
      {data && (
        <>
          <div role="tablist" aria-label="Stroke tools" className="flex gap-2">
            {(['watch', 'practice'] as const).map((t) => (
              <Button key={t} role="tab" aria-selected={tab === t} size="sm" variant={tab === t ? 'primary' : 'outline'} onClick={() => setTab(t)}>
                {t === 'watch' ? 'Watch stroke order' : 'Practise writing'}
              </Button>
            ))}
          </div>
          {tab === 'watch' ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="mx-auto aspect-square w-full max-w-xs rounded-lg border bg-card">
                  <StrokeAnimation data={data} run={run} label={`Animated stroke order of ${c.char}`} />
                </div>
                <div className="flex justify-center"><Button size="sm" onClick={() => setRun((r) => r + 1)}><Play className="h-4 w-4" aria-hidden /> Play stroke order</Button></div>
              </div>
              <div className="space-y-2">
                <div className="mx-auto aspect-square w-full max-w-xs rounded-lg border bg-card">
                  <CharSvg data={data} upTo={data.strokes.length} numbered label={`${c.char} with stroke start points numbered 1 to ${data.strokes.length}`} />
                </div>
                <p className="text-center text-xs text-muted-foreground">Numbers mark where each stroke starts, in order.</p>
              </div>
            </div>
          ) : <Practice char={c.char} data={data} />}
        </>
      )}
    </Card>
  );
}

export function CharactersPage() {
  const { data, failed } = useHanzi();
  const [sel, setSel] = useState('人');
  const [rules, setRules] = useState<Record<string, StrokeData>>({});
  useEffect(() => {
    if (!data) return;
    const need = new Set([...data.strokeTypes.map((s) => s.char), ...data.orderRules.map((r) => r.char)]);
    need.forEach((ch) => loadStrokes(ch).then((d) => setRules((r) => ({ ...r, [ch]: d })), () => undefined));
  }, [data]);

  if (failed) return <ErrorState title="Could not load characters" />;
  if (!data) return <LoadingState label="Loading characters" />;
  const cur = data.characters.find((c) => c.char === sel) ?? data.characters[0];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Characters and stroke order</h1>
        <p className="text-muted-foreground">Watch how each Chinese character is written, then trace it yourself. Simplified characters only.</p>
        <Badge>{data.characters.length} characters · needs expert review</Badge>
      </header>

      <section aria-labelledby="pick" className="space-y-2">
        <h2 id="pick" className="text-lg font-semibold">Choose a character</h2>
        <ul className="flex flex-wrap gap-2">
          {data.characters.map((c) => (
            <li key={c.char}>
              <button type="button" lang="zh-CN" aria-pressed={sel === c.char} aria-label={`${c.char} ${c.pinyin}`} onClick={() => setSel(c.char)}
                className={cn('h-12 w-12 rounded-md border font-hanzi text-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary', sel === c.char ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted')}>
                {c.char}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Detail c={cur} />

      <section aria-labelledby="types" className="space-y-2">
        <h2 id="types" className="text-lg font-semibold">Basic stroke types</h2>
        <p className="text-sm text-muted-foreground">The highlighted stroke is the example. Four basic types are shown here; the others (点, 提, 钩, 折) are not covered yet.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.strokeTypes.map((s) => (
            <Card key={s.zh + s.char} className="flex items-center gap-3">
              <div className="h-20 w-20 shrink-0 rounded border bg-card">
                {rules[s.char] && <CharSvg data={rules[s.char]} upTo={0} hint={s.stroke} guides={false} label={`Stroke ${s.zh} in ${s.char}`} />}
              </div>
              <div>
                <p><span lang="zh-CN" className="font-hanzi text-xl">{s.zh}</span> <span className="font-medium">{s.pinyin}</span></p>
                <BiText value={s} className="text-sm" />
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="rules" className="space-y-2">
        <h2 id="rules" className="text-lg font-semibold">Stroke-order rules</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.orderRules.map((r) => (
            <Card key={r.en} className="flex items-center gap-3">
              <div className="h-20 w-20 shrink-0 rounded border bg-card">
                {rules[r.char] && <CharSvg data={rules[r.char]} upTo={rules[r.char].strokes.length} numbered guides={false} label={`${r.char} with numbered strokes`} />}
              </div>
              <div><BiText value={r} className="text-sm" /><p className="text-xs text-muted-foreground">Example: <span lang="zh-CN" className="font-hanzi">{r.char}</span></p></div>
            </Card>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Rules have exceptions; always follow the order shown in the animation.</p>
      </section>

      <footer className="rounded-md border p-3 text-xs text-muted-foreground">
        Stroke shapes and order: Make Me a Hanzi, via hanzi-writer-data (Arphic Public License; licence text included at
        {' '}<code>data/strokes/ARPHICPL.TXT</code>). Character meanings and notes were written for this course and are awaiting expert review.
      </footer>
    </div>
  );
}
