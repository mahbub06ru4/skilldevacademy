import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SrsCard } from '@skilldev/core';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ALL_VOCAB, LESSONS } from '@/data/lessons';
import { bdLesson } from '@/data/curriculum/bd-edition';
import { getAllSrs, putSrs } from '@/lib/db';
import { Ko, Tr } from '@/features/lessons/show';
import { Speak } from '@/components/Speak';
import { buildQueue, cardId, GRADES, newCard, previewDays, review, studyWords, type Grade } from './srs';

const STUDY_WORDS = studyWords(ALL_VOCAB);

const btn = 'min-h-11 rounded-lg px-4 font-medium';
const GRADE_LABEL: Record<Grade, string> = { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' };
const when = (d: number) => (d === 0 ? 'now' : d === 1 ? '1 day' : `${d} days`);
const lessonName = (id: string) => { const b = bdLesson(Number(id.slice(1))); return b ? `Lesson ${b.n}: ${b.titleEn}` : id; };

export function FlashcardsPage() {
  const [saved, setSaved] = useState<SrsCard[] | null>(null);
  const [unit, setUnit] = useState('all');
  const [session, setSession] = useState<{ ids: string[]; done: number; started: number } | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => { getAllSrs().then(setSaved); }, []);
  const vocab = useMemo(() => STUDY_WORDS.filter((v) => unit === 'all' || v.unitId === unit), [unit]);
  const queue = useMemo(() => (saved ? buildQueue(vocab, saved, now) : null), [vocab, saved, now]);

  const start = () => {
    if (!queue) return;
    const t = Date.now();
    setNow(t);
    const q = buildQueue(vocab, saved ?? [], t);
    setSession({ ids: [...q.due, ...q.fresh].map((v) => v.id), done: 0, started: t });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Flashcards</h1>
        <p className="text-muted-foreground">Spaced repetition for the {STUDY_WORDS.length} different words in the lessons written so far (a word taught in two lessons is one card). Cards you find hard come back sooner. Progress is saved only in this browser. No audio exists yet.</p>
        <Badge>Draft, needs review</Badge>
      </header>
      {session
        ? <Session ids={session.ids} saved={saved ?? []} onSaved={setSaved} onExit={() => { setSession(null); setNow(Date.now()); }} />
        : (
          <Card className="space-y-3">
            <label className="block text-sm font-medium" htmlFor="fc-unit">Lesson
              <select id="fc-unit" className="ml-2 min-h-11 rounded-lg border border-border bg-background px-2" value={unit} onChange={(e) => setUnit(e.target.value)}>
                <option value="all">All written lessons</option>
                {LESSONS.map((x) => <option key={x.id} value={x.id}>{lessonName(x.id)}</option>)}
              </select>
            </label>
            {queue === null
              ? <p role="status">Loading your cards…</p>
              : (
                <>
                  <p data-testid="counts" role="status">{queue.due.length} due for review, {queue.fresh.length} new {queue.fresh.length === 1 ? 'word' : 'words'} for this session (at most 10 new words at a time).</p>
                  {queue.due.length + queue.fresh.length === 0
                    ? <p>Nothing to study here right now. Come back when a card is due, or pick another lesson.</p>
                    : <button type="button" className={`${btn} bg-primary text-primary-foreground`} onClick={start}>Start session</button>}
                </>
              )}
          </Card>
        )}
    </div>
  );
}

function Session({ ids, saved, onSaved, onExit }: { ids: string[]; saved: SrsCard[]; onSaved: (c: SrsCard[]) => void; onExit: () => void }) {
  const [queue, setQueue] = useState(ids);
  const [shown, setShown] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [cards, setCards] = useState(() => new Map(saved.map((c) => [c.itemId, c])));
  const busy = useRef(false);
  const id = queue[0];
  const v = ALL_VOCAB.find((x) => x.id === id);
  const card = v ? (cards.get(cardId(v)) ?? newCard(cardId(v), Date.now())) : undefined;

  const grade = useCallback(async (g: Grade) => {
    if (!v || !card || busy.current) return;
    busy.current = true;
    const next = review(card, g, Date.now());
    await putSrs(next);
    const map = new Map(cards).set(next.itemId, next);
    setCards(map);
    onSaved([...map.values()]);
    setReviewed((n) => n + 1);
    setShown(false);
    // "Again" goes to the back of this session's queue; everything else leaves it.
    setQueue((q) => (g === 'again' ? [...q.slice(1), q[0]] : q.slice(1)));
    busy.current = false;
  }, [v, card, cards, onSaved]);

  if (!v || !card) {
    return (
      <Card className="space-y-3" data-testid="finished">
        <h2 className="text-lg font-semibold">Session finished</h2>
        <p role="status">You answered {reviewed} {reviewed === 1 ? 'card' : 'cards'}. Saved on this device.</p>
        <button type="button" className={`${btn} bg-primary text-primary-foreground`} onClick={onExit}>Back to flashcards</button>
      </Card>
    );
  }
  return (
    <Card className="space-y-4">
      <p className="text-sm text-muted-foreground" aria-live="polite">{queue.length} {queue.length === 1 ? 'card' : 'cards'} left · {card.reps === 0 && card.intervalDays === 0 && !card.lastReviewedAt ? 'new word' : 'review'}</p>
      <div className="rounded-xl border border-border p-6 text-center" data-testid="card">
        <Ko className="text-4xl">{v.ko}</Ko>
        <div className="mt-2"><Speak text={v.ko} /></div>
        {shown && (
          <div className="mt-4 space-y-1">
            <p className="text-muted-foreground">{v.romanization}</p>
            <Tr bn={v.bn} en={v.en} />
            <p className="pt-2 text-sm"><Ko className="text-lg">{v.example.ko}</Ko> <Speak text={v.example.ko} /></p>
            <Tr bn={v.example.bn} en={v.example.en} />
          </div>
        )}
      </div>
      {!shown
        ? <button type="button" className={`${btn} w-full bg-primary text-primary-foreground`} onClick={() => setShown(true)}>Show answer</button>
        : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {GRADES.map((g) => (
              <button key={g} type="button" className={`${btn} border border-border bg-card`} onClick={() => grade(g)}>
                {GRADE_LABEL[g]}<span className="block text-xs text-muted-foreground">{g === 'again' ? 'this session' : `in ${when(previewDays(card, g, Date.now()))}`}</span>
              </button>
            ))}
          </div>
        )}
      <button type="button" className="min-h-11 text-sm underline" onClick={onExit}>End session</button>
    </Card>
  );
}
