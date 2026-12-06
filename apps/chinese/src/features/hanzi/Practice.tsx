import { useEffect, useRef, useState } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { saveAttempt } from '@/lib/db';
import { CharSvg } from './StrokeSvg';
import { judgeStroke, medianView, MIN_DRAWN, pathLength } from './strokes';
import type { Pt, StrokeData } from './types';

/**
 * Trace the character stroke by stroke. Each stroke is checked for position, direction and order
 * against the dataset's centre line. This is an approximate self-practice aid, not handwriting grading.
 */
export function Practice({ char, data }: { char: string; data: StrokeData }) {
  const refs = useRef(data.medians.map(medianView));
  const svg = useRef<SVGSVGElement>(null);
  const pts = useRef<Pt[]>([]);
  const [next, setNext] = useState(0);
  const [live, setLive] = useState<Pt[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [hints, setHints] = useState(0);
  const [hintOn, setHintOn] = useState(false);
  const [msg, setMsg] = useState('Draw stroke 1 with your finger or mouse.');
  const total = data.strokes.length;
  const done = next >= total;

  useEffect(() => { refs.current = data.medians.map(medianView); reset(); }, [data]); // eslint-disable-line react-hooks/exhaustive-deps
  function reset() { setNext(0); setMistakes(0); setHints(0); setHintOn(false); setLive([]); setMsg('Draw stroke 1 with your finger or mouse.'); }

  const toView = (e: React.PointerEvent): Pt => {
    const r = svg.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 1024, ((e.clientY - r.top) / r.height) * 1024];
  };
  const down = (e: React.PointerEvent) => {
    if (done) return;
    svg.current?.setPointerCapture?.(e.pointerId);
    pts.current = [toView(e)]; setLive(pts.current);
  };
  const move = (e: React.PointerEvent) => { if (!pts.current.length) return; pts.current = [...pts.current, toView(e)]; setLive(pts.current); };
  const up = () => {
    const drawn = pts.current; pts.current = []; setLive([]);
    if (!drawn.length || done) return;
    if (pathLength(drawn) < MIN_DRAWN) return;
    const j = judgeStroke(drawn, refs.current, next);
    if (j.kind === 'correct') {
      const n = next + 1; setNext(n); setHintOn(false);
      if (n >= total) {
        setMsg(`Done: all ${total} strokes in the right order.`);
        const score = Math.max(0, total - mistakes);
        void saveAttempt({ id: `hanzi-${char}-${Date.now()}`, scopeId: `hanzi-practice-${char}`, takenAt: Date.now(), score, max: total });
      } else setMsg(`Stroke ${next + 1} correct. Now draw stroke ${n + 1}.`);
    } else {
      setMistakes((m) => m + 1); setHintOn(false);
      setMsg(j.kind === 'wrong-order'
        ? `That looks like stroke ${j.index + 1}. Stroke ${next + 1} comes first.`
        : `That did not match stroke ${next + 1}. Check its position and direction, then try again (or use Hint).`);
    }
  };

  return (
    <div className="space-y-3">
      <div className="mx-auto aspect-square w-full max-w-xs rounded-lg border bg-card">
        <div className="relative h-full w-full">
          <CharSvg data={data} upTo={next} hint={hintOn ? next : undefined} label={`Practice area for ${char}: ${next} of ${total} strokes done`} />
          <svg ref={svg} viewBox="0 0 1024 1024" className="absolute inset-0 h-full w-full cursor-crosshair" style={{ touchAction: 'none' }}
            data-testid="draw-surface" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-hidden>
            {live.length > 1 && <path d={live.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ')} fill="none" className="stroke-primary" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
        </div>
      </div>
      <p role="status" aria-live="polite" className="text-center text-sm">{msg}</p>
      <p className="text-center text-xs text-muted-foreground">Strokes done {Math.min(next, total)}/{total} · Mistakes {mistakes} · Hints {hints}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" variant="outline" disabled={done} onClick={() => { setHintOn(true); setHints((h) => h + 1); setMsg(`Hint: stroke ${next + 1} is highlighted.`); }}>
          <Lightbulb className="h-4 w-4" aria-hidden /> Hint
        </Button>
        <Button size="sm" variant="outline" onClick={reset}><RotateCcw className="h-4 w-4" aria-hidden /> Start over</Button>
      </div>
      <p className="text-center text-xs text-muted-foreground">Checks position, direction and stroke order approximately. It does not grade how neat your handwriting is.</p>
    </div>
  );
}
