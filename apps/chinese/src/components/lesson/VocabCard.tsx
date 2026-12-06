import type { VocabItem } from '@skilldev/core';
import { TONE_NAMES } from '@/lib/pinyin';
import { Badge } from '@/components/ui/badge';
import { AudioButton } from '@/components/lesson/AudioButton';

export function VocabCard({ v }: { v: VocabItem }) {
  const tones = (v.extra?.tones as number[] | undefined)?.map((t) => TONE_NAMES[t]).join(' + ');
  return (
    <article className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card" aria-label={`${v.text} ${v.reading}`}>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span lang="zh" className="font-hanzi-serif text-4xl">{v.text}</span>
        <span className="text-lg text-primary">{v.reading}</span>
        <Badge>{v.category}</Badge>
        {v.verification === 'needs-review' && <Badge className="bg-muted text-muted-foreground">Awaiting expert review</Badge>}
      </div>
      <AudioButton text={v.text} audioId={v.audioId} label={`word ${v.text}`} />
      <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[9rem_1fr]">
        <dt className="text-muted-foreground">English</dt><dd>{v.en}</dd>
        <dt className="text-muted-foreground">Bangla</dt><dd lang="bn" className="font-bangla">{v.bn}</dd>
        <dt className="text-muted-foreground">Bangla sound guide</dt>
        <dd><span lang="bn" className="font-bangla">{v.bnPron}</span> <span className="text-xs text-muted-foreground">(approximate; Pinyin and audio are authoritative)</span></dd>
        {tones && (<><dt className="text-muted-foreground">Tones</dt><dd>{tones}</dd></>)}
      </dl>
      <div className="space-y-1 rounded-lg bg-muted p-3 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span lang="zh" className="font-hanzi text-lg">{v.example.text}</span>
          <AudioButton text={v.example.text} audioId={v.example.audioId} label={`sentence ${v.example.text}`} />
        </div>
        <p className="text-primary">{v.example.reading}</p>
        <p>{v.example.en}</p>
        <p lang="bn" className="font-bangla">{v.example.bn}</p>
      </div>
    </article>
  );
}
