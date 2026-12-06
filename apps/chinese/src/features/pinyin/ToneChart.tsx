import { useState } from 'react';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

const W = 220, H = 150, X0 = 28, X1 = 206, Y1 = 128, STEP = 24;
const px = (t: number) => X0 + t * (X1 - X0);
const py = (level: number) => Y1 - (level - 1) * STEP;

/** Pitch contour on the five-level scale (1 low - 5 high). Drawn from verified contour data, not decoration. */
export function ToneChart({ points, label, animate = false, compact = false }: {
  points: [number, number][]; label: string; animate?: boolean; compact?: boolean;
}) {
  const [run, setRun] = useState(0);
  const pts = points.map(([t, l]) => [px(t), py(l)] as const);
  const d = pts.length === 3
    ? `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1] + 10} ${pts[2][0]} ${pts[2][1]}`
    : `M ${pts.map(([x, y]) => `${x} ${y}`).join(' L ')}`;
  const end = pts[pts.length - 1];
  const levels = points.map(([, l]) => l).join(', then ');
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}: pitch levels ${levels} on a scale of 1 to 5`} className={compact ? 'h-24 w-full' : 'h-36 w-full'}>
        {[1, 2, 3, 4, 5].map((l) => (
          <g key={l}>
            <line x1={X0} x2={X1} y1={py(l)} y2={py(l)} stroke="rgb(var(--border))" strokeWidth="1" />
            <text x={X0 - 8} y={py(l) + 4} textAnchor="end" fontSize="10" fill="rgb(var(--muted-foreground))">{l}</text>
          </g>
        ))}
        <path key={run} d={d} pathLength={1} fill="none" stroke="rgb(var(--primary))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={run > 0 ? 'tone-draw' : undefined} />
        <circle cx={end[0]} cy={end[1]} r="5" fill="rgb(var(--primary))" />
      </svg>
      {animate && (
        <Button size="sm" variant="ghost" onClick={() => setRun((r) => r + 1)} aria-label={`Trace the ${label} contour`}>
          <Play className="h-4 w-4" aria-hidden /> Trace
        </Button>
      )}
    </figure>
  );
}
