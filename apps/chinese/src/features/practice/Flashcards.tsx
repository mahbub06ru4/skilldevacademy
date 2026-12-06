import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SrsCard } from '@skilldev/core';
import { AudioButton } from '@/components/lesson/AudioButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { loadVocab } from '@/lib/content';
import { getAllSrs, putSrs } from '@/lib/db';
import { loadHanzi } from '@/features/hanzi/data';
import { buildSession, isMature, schedule, type CardItem, type Grade } from './srs';

const GRADES: { g: Grade; label: string; hint: string }[] = [
  { g: 'again', label: 'Again', hint: 'back in 10 minutes' },
  { g: 'hard', label: 'Hard', hint: 'short interval' },
  { g: 'good', label: 'Good', hint: 'normal interval' },
  { g: 'easy', label: 'Easy', hint: 'long interval' },
];

async function loadItems(): Promise<CardItem[]> {
  const [v, h] = await Promise.all([loadVocab(), loadHanzi()]);
  return [
    ...[...v.values()].map((x): CardItem => ({ id: `vocab:${x.id}`, deck: 'words', text: x.text, reading: x.reading, en: x.en, bn: x.bn, audioId: x.audioId })),
    ...h.characters.map((c): CardItem => ({ id: `char:${c.char}`, deck: 'characters', text: c.char, reading: c.pinyin, en: c.en, bn: c.bn })),
  ];
}

export function Flashcards() {
  const [items, setItems] = useState<CardItem[] | null>(null);
  const [srs, setSrs] = useState<Map<string, SrsCard> | null>(null);
  const [failed, setFailed] = useState(false);
  const [deck, setDeck] = useState<'words' | 'characters'>('words');
  const [dir, setDir] = useState<'zh' | 'en'>('zh');
  const [queue, setQueue] = useState<CardItem[] | null>(null);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(0);
  const [again, setAgain] = useState(0);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([loadItems(), getAllSrs()]).then(([i, s]) => { setItems(i); setSrs(new Map(s.map((c) => [c.itemId, c]))); }, () => setFailed(true));
  }, []);
  const deckItems = useMemo(() => (items ?? []).filter((i) => i.deck === deck), [items, deck]);
  const now = Date.now();
  const preview = useMemo(() => (srs ? buildSession(deckItems, srs, now) : null), [deckItems, srs]); // eslint-disable-line react-hooks/exhaustive-deps
  const learned = srs ? deckItems.filter((i) => srs.has(i.id)).length : 0;
  const mature = srs ? deckItems.filter((i) => srs.get(i.id) && isMature(srs.get(i.id)!)).length : 0;

  const start = () => { setQueue(preview!.queue); setShown(false); setDone(0); setAgain(0); };
  const grade = useCallback(async (g: Grade) => {
    if (!queue || !srs) return;
    const cur = queue[0];
    const next = { ...schedule(srs.get(cur.id), g, Date.now()), itemId: cur.id, lastReviewedAt: Date.now() };
    await putSrs(next);
    setSrs((m) => new Map(m).set(cur.id, next));
    setDone((d) => d + 1);
    if (g === 'again') { setAgain((a) => a + 1); setQueue((q) => [...q!.slice(1), cur]); } else setQueue((q) => q!.slice(1));
    setShown(false);
  }, [queue, srs]);

  useEffect(() => {
    if (queue?.length) area.current?.focus();
  }, [queue?.length, queue?.[0]?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKey = (e: React.KeyboardEvent) => {
    if (!queue?.length) return;
    if (!shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); setShown(true); }
    else if (shown && '1234'.includes(e.key) && e.key) void grade(GRADES[Number(e.key) - 1].g);
  };

  if (failed) return <ErrorState title="Could not load flashcards" />;
  if (!items || !srs || !preview) return <LoadingState label="Loading flashcards" />;
  const cur = queue?.[0];

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Flashcards and spaced repetition</h1>
        <p className="text-muted-foreground">Cards you find hard come back sooner; cards you know come back after longer gaps. Progress is saved in this browser only.</p>
      </header>
      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Deck" className="flex gap-2">
          {(['words', 'characters'] as const).map((d) => (
            <Button key={d} size="sm" variant={deck === d ? 'primary' : 'outline'} aria-pressed={deck === d} onClick={() => { setDeck(d); setQueue(null); }}>{d === 'words' ? 'Words' : 'Characters'}</Button>
          ))}
        </div>
        <label className="flex items-center gap-1 text-sm">Show first
          <select value={dir} onChange={(e) => { setDir(e.target.value as 'zh' | 'en'); setShown(false); }} className="min-h-9 rounded-md border bg-background px-2">
            <option value="zh">Chinese</option><option value="en">Meaning</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Deck status">
        <Badge>Due now: {preview.due.length}</Badge><Badge>New: {preview.fresh.length} (of {deckItems.length - learned} unseen)</Badge>
        <Badge>Started: {learned}/{deckItems.length}</Badge><Badge>Well known (21+ day gap): {mature}</Badge>
      </div>

      {!queue && (
        preview.queue.length === 0
          ? <Card role="status">Nothing to review right now in this deck. Come back when cards are due.</Card>
          : <Button onClick={start}>Start review ({preview.queue.length} card{preview.queue.length > 1 ? 's' : ''})</Button>
      )}

      {queue && !cur && (
        <Card className="space-y-2" role="status">
          <h2 className="text-lg font-semibold">Session complete</h2>
          <p>{done} review{done !== 1 ? 's' : ''}, {again} marked Again.</p>
          <Button size="sm" variant="outline" onClick={() => setQueue(null)}>Back to deck</Button>
        </Card>
      )}

      {cur && (
        <div ref={area} tabIndex={0} onKeyDown={onKey} aria-label="Flashcard. Space reveals the answer; keys 1 to 4 grade it." className="space-y-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <p className="text-sm text-muted-foreground" role="status">{queue!.length} left · {done} done</p>
          <Card className="min-h-48 space-y-3 text-center">
            {dir === 'zh' ? <p lang="zh-CN" className="font-hanzi-serif text-6xl">{cur.text}</p> : <p className="text-2xl font-semibold">{cur.en}</p>}
            {dir === 'zh' && <AudioButton text={cur.text} audioId={cur.audioId} label={cur.text} />}
            {shown ? (
              <div className="space-y-1" data-testid="card-back">
                {dir === 'en' && <p lang="zh-CN" className="font-hanzi-serif text-5xl">{cur.text}</p>}
                <p className="text-xl text-primary">{cur.reading}</p>
                {dir === 'zh' && <p>{cur.en}</p>}
                <p lang="bn" className="font-bangla">{cur.bn}</p>
                {dir === 'en' && <AudioButton text={cur.text} audioId={cur.audioId} label={cur.text} />}
              </div>
            ) : <Button onClick={() => setShown(true)}>Show answer</Button>}
          </Card>
          {shown && (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {GRADES.map((x, i) => (
                <Button key={x.g} variant="outline" className="h-auto flex-col py-2" onClick={() => void grade(x.g)}>
                  <span>{i + 1}. {x.label}</span><span className="text-xs font-normal text-muted-foreground">{x.hint}</span>
                </Button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
