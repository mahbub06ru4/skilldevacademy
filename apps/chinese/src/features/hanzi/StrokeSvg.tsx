import { useEffect, useId, useRef, useState } from 'react';
import type { StrokeData } from './types';
import { medianView, pathLength } from './strokes';

const FLIP = 'translate(0,900) scale(1,-1)';
const polyD = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');

/** Static drawing: strokes with index < `upTo` are inked; `hint` is outlined; the rest are ghosted. */
export function CharSvg({ data, upTo, hint, numbered, size = 'h-full w-full', guides = true, label }: {
  data: StrokeData; upTo: number; hint?: number; numbered?: boolean; size?: string; guides?: boolean; label: string;
}) {
  return (
    <svg viewBox="0 0 1024 1024" className={size} role="img" aria-label={label}>
      {guides && (
        <g className="stroke-border" strokeWidth="6" strokeDasharray="24 18" fill="none">
          <rect x="4" y="4" width="1016" height="1016" strokeDasharray="none" /><path d="M4 4L1020 1020M1020 4L4 1020M512 4V1020M4 512H1020" />
        </g>
      )}
      <g transform={FLIP}>
        {data.strokes.map((d, i) => (
          <path key={i} d={d} className={i < upTo ? 'fill-foreground' : i === hint ? 'fill-accent' : 'fill-muted-foreground/15'} />
        ))}
      </g>
      {numbered && data.medians.map((m, i) => {
        const [x, y] = medianView(m)[0];
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="42" className="fill-background stroke-primary" strokeWidth="8" />
            <text x={x} y={y + 22} textAnchor="middle" fontSize="56" className="fill-primary" fontWeight="700">{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Plays the strokes one after another by revealing each outline along its centre line. */
export function StrokeAnimation({ data, label, run }: { data: StrokeData; label: string; run: number }) {
  const uid = useId().replace(/:/g, '');
  const [state, setState] = useState({ i: data.strokes.length, t: 1 });
  const raf = useRef(0);
  useEffect(() => {
    if (run === 0 || reducedMotion()) { setState({ i: data.strokes.length, t: 1 }); return; }
    let i = 0, start = performance.now();
    const dur = (k: number) => 350 + Math.min(700, pathLength(medianView(data.medians[k])) * 0.9);
    setState({ i: 0, t: 0 });
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur(i));
      setState({ i, t });
      if (t >= 1) { i++; start = now + 150; if (i >= data.strokes.length) { setState({ i, t: 1 }); return; } }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [run, data]);

  return (
    <svg viewBox="0 0 1024 1024" className="h-full w-full" role="img" aria-label={label}>
      <g className="stroke-border" strokeWidth="6" strokeDasharray="24 18" fill="none">
        <rect x="4" y="4" width="1016" height="1016" strokeDasharray="none" /><path d="M4 4L1020 1020M1020 4L4 1020M512 4V1020M4 512H1020" />
      </g>
      <defs>
        {data.strokes.map((d, k) => <clipPath key={k} id={`${uid}-${k}`}><path d={d} transform={FLIP} /></clipPath>)}
      </defs>
      <g transform={FLIP} className="fill-muted-foreground/15">{data.strokes.map((d, k) => <path key={k} d={d} />)}</g>
      {data.medians.map((m, k) => {
        if (k > state.i) return null;
        const pts = medianView(m);
        const len = pathLength(pts) + 1;
        const frac = k < state.i ? 1 : state.t;
        return (
          <path key={k} d={polyD(pts)} clipPath={`url(#${uid}-${k})`} fill="none" className="stroke-foreground"
            strokeWidth="170" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - frac)} />
        );
      })}
    </svg>
  );
}
