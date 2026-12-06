import { useMemo, useState, type KeyboardEvent } from 'react';
import { ListMusic } from 'lucide-react';
import { BiText } from '@/components/lesson/Bi';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { numberedToMarked, stripTones } from '@/lib/pinyin';
import { playSequence } from '@/lib/audio';
import { usePrefs } from '@/lib/prefs-context';
import { usePinyinData } from '@/features/pinyin/data';
import { buildSyllable, INITIALS } from '@/features/pinyin/syllables';
import { ToneChart } from '@/features/pinyin/ToneChart';
import { ExampleChip } from '@/features/pinyin/ExampleChip';
import { Recorder } from '@/features/pinyin/Recorder';
import { DrillTab } from '@/features/pinyin/DrillTab';
import type { Ex, PinyinData } from '@/features/pinyin/types';

const TABS = [
  ['initials', 'Initials'], ['finals', 'Finals'], ['builder', 'Syllable builder'], ['tones', 'Tones'],
  ['combos', 'Tone combinations'], ['mistakes', 'Common mistakes'], ['drill', 'Listening drill'], ['record', 'Record yourself'],
] as const;
type Tab = (typeof TABS)[number][0];

function Initials({ d }: { d: PinyinData }) {
  return (
    <div className="space-y-4">
      <p>Mandarin has <strong>21 initials</strong>. Pairs such as b/p, d/t, g/k, j/q, zh/ch and z/c differ by aspiration (a puff of air), not by voicing.</p>
      {d.initialGroups.map((g) => (
        <Card key={g.id} className="space-y-2">
          <BiText as="div" value={g.name} className="font-semibold" />
          <BiText value={g.description} className="text-sm" />
          <ul className="space-y-2">
            {d.initials.filter((i) => i.group === g.id).map((i) => (
              <li key={i.letter} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-2">
                <span className="w-10 text-2xl font-bold text-primary">{i.letter}</span>
                <span className="text-xs text-muted-foreground">IPA /{i.ipa}/</span>
                <ExampleChip e={i.example} />
              </li>
            ))}
          </ul>
        </Card>
      ))}
      <Card className="border-accent/40"><h3 className="font-semibold">y and w</h3><BiText value={d.ywNote} className="text-sm" /></Card>
      <p className="text-xs text-muted-foreground">IPA symbols are approximate teaching values. The audio and your teacher are the authority.</p>
    </div>
  );
}

function Finals({ d }: { d: PinyinData }) {
  return (
    <div className="space-y-4">
      {d.finalGroups.map((g) => (
        <Card key={g.id} className="space-y-2">
          <BiText as="div" value={g.name} className="font-semibold" />
          <BiText value={g.description} className="text-sm" />
          <ul className="space-y-2">
            {d.finals.filter((f) => f.group === g.id).map((f) => (
              <li key={f.letters} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-2">
                <span className="w-14 text-2xl font-bold text-primary">{f.letters}</span>
                <span className="text-xs text-muted-foreground">no initial: {d.zeroInitial[f.letters] ?? '(never alone)'}</span>
                <ExampleChip e={f.example} />
              </li>
            ))}
          </ul>
        </Card>
      ))}
      <Card className="space-y-2"><h3 className="font-semibold">Spelling rules</h3>
        <ul className="list-disc space-y-2 pl-5 text-sm">{d.spellingRules.map((r) => <li key={r.id}><BiText value={r.text} /></li>)}</ul></Card>
    </div>
  );
}

function allExamples(d: PinyinData): Ex[] {
  return [...d.initials.map((i) => i.example), ...d.finals.map((f) => f.example), ...d.toneSets.flatMap((s) => s.items), ...d.minimalPairs.flatMap((p) => [p.a, p.b])];
}

function Builder({ d }: { d: PinyinData }) {
  const [initial, setInitial] = useState('b');
  const [final, setFinal] = useState('a');
  const [tone, setTone] = useState(1);
  const r = buildSyllable(d, initial, final);
  const marked = r.spelled ? numberedToMarked(`${r.spelled}${tone}`) : null;
  const char = useMemo(() => (marked ? allExamples(d).find((e) => e.reading === marked) : undefined), [d, marked]);
  const table = useMemo(() => Object.entries(d.syllables), [d]);
  return (
    <div className="space-y-4">
      <p>Choose an initial and a final to see how they are spelled and whether they form a standard syllable.</p>
      <Card className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-1 text-sm">Initial
            <select className="min-h-11 w-full rounded-lg border border-border bg-card px-3" value={initial} onChange={(e) => setInitial(e.target.value)}>
              <option value="">(none)</option>{INITIALS.map((i) => <option key={i} value={i}>{i}</option>)}
            </select></label>
          <label className="space-y-1 text-sm">Final
            <select className="min-h-11 w-full rounded-lg border border-border bg-card px-3" value={final} onChange={(e) => setFinal(e.target.value)}>
              {d.finals.map((f) => <option key={f.letters} value={f.letters}>{f.letters}</option>)}
            </select></label>
          <label className="space-y-1 text-sm">Tone
            <select className="min-h-11 w-full rounded-lg border border-border bg-card px-3" value={tone} onChange={(e) => setTone(Number(e.target.value))}>
              {[1, 2, 3, 4, 5].map((t) => <option key={t} value={t}>{t === 5 ? 'Neutral' : `Tone ${t}`}</option>)}
            </select></label>
        </div>
        <div role="status" aria-live="polite" className="rounded-lg bg-muted p-3">
          {r.spelled === null ? (
            <p className="text-danger">This initial and final cannot be combined in Pinyin spelling.</p>
          ) : (
            <>
              <p className="text-3xl font-bold text-primary">{marked}</p>
              <p className="text-sm">Spelled <strong>{r.spelled}</strong> (toneless). {r.valid ? 'This is a standard Mandarin syllable.' : 'This combination is not in the table of common standard syllables (it may be non-existent or very rare).'}</p>
              {char ? <ExampleChip e={char} /> : r.valid && <p className="text-xs text-muted-foreground">No verified example character is stored for this exact syllable, so no audio is offered.</p>}
            </>
          )}
        </div>
      </Card>
      <details className="rounded-xl border border-border bg-card p-4">
        <summary className="min-h-11 cursor-pointer font-semibold">Table of common syllables</summary>
        <div className="mt-2 space-y-2 text-sm">
          <p className="text-muted-foreground">Not exhaustive: rare and colloquial syllables are omitted. Written without tones.</p>
          {table.map(([k, v]) => (
            <p key={k}><span className="mr-2 font-bold text-primary">{k || '(no initial)'}</span>{v}</p>
          ))}
        </div>
      </details>
    </div>
  );
}

function Tones({ d }: { d: PinyinData }) {
  const { prefs } = usePrefs();
  const [setIdx, setSetIdx] = useState(0);
  const set = d.toneSets[setIdx];
  return (
    <div className="space-y-6">
      <section aria-labelledby="four-tones" className="space-y-3">
        <h3 id="four-tones" className="text-lg font-semibold">The four tones</h3>
        <p className="text-sm text-muted-foreground">Pitch is drawn on a five-level scale (1 = low, 5 = high). Press Trace to watch the contour.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {d.tones.map((t) => (
            <Card key={t.tone} className="space-y-1">
              <div className="flex items-center gap-2"><BiText as="span" value={t.name} className="font-semibold" /><Badge>{t.chao}</Badge><span className="text-xl" aria-hidden>{`ā á ǎ à`.split(' ')[t.tone - 1]}</span></div>
              <ToneChart points={t.points} label={t.name.en} animate />
              <BiText value={t.description} className="text-sm" />
            </Card>
          ))}
        </div>
        <Card className="space-y-2"><BiText as="div" value={d.neutral.name} className="font-semibold" /><BiText value={d.neutral.description} className="text-sm" />
          <ul className="space-y-2">{d.neutral.afterTone.map((n) => <li key={n.after} className="border-t border-border pt-2 text-sm"><span className="text-muted-foreground">after tone {n.after} (pitch ≈ {n.level}): </span><ExampleChip e={n.example} /></li>)}</ul></Card>
      </section>

      <section aria-labelledby="compare" className="space-y-3">
        <h3 id="compare" className="text-lg font-semibold">Compare one syllable in four tones</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a syllable">
          {d.toneSets.map((s, i) => (
            <Button key={s.syllable} size="sm" variant={i === setIdx ? 'primary' : 'outline'} aria-pressed={i === setIdx} onClick={() => setSetIdx(i)}>{s.syllable}</Button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {set.items.map((e, k) => (
            <Card key={e.reading} className="space-y-1 p-3">
              <ToneChart compact points={d.tones[k].points} label={`Tone ${k + 1} of ${set.syllable}`} />
              <ExampleChip e={e} />
            </Card>
          ))}
        </div>
        <Button variant="outline" onClick={() => void playSequence(set.items.map((e) => ({ text: e.text })), 1)}>
          <ListMusic className="h-4 w-4" aria-hidden /> Play all four in order
        </Button>
        <p className="text-sm text-muted-foreground">Use the Slow button on any item for slow playback at {prefs.slowRate}× (change it in Settings). Slow playback keeps the pitch where your browser supports it.</p>
      </section>
    </div>
  );
}

function Combos({ d }: { d: PinyinData }) {
  return (
    <div className="space-y-6">
      <section className="space-y-3"><h3 className="text-lg font-semibold">Tone combinations in two-syllable words</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {d.toneCombos.map((c) => (
            <Card key={`${c.first}${c.second}`} className="space-y-1 p-3"><Badge>Tone {c.first} + tone {c.second}</Badge><ExampleChip e={c.example} /></Card>
          ))}
        </div></section>
      <section className="space-y-3"><h3 className="text-lg font-semibold">Tone changes</h3>
        {d.sandhi.map((s) => (
          <Card key={s.id} className="space-y-2"><BiText as="div" value={s.title} className="font-semibold" /><BiText value={s.rule} className="text-sm" />
            <ul className="space-y-2">{s.examples.map((e) => <li key={e.text} className="border-t border-border pt-2"><ExampleChip e={e} spoken={e.spoken} /></li>)}</ul></Card>
        ))}</section>
    </div>
  );
}

function Mistakes({ d }: { d: PinyinData }) {
  return (
    <ul className="space-y-3">{d.mistakes.map((m) => <li key={m.id}><Card className="p-4"><BiText value={m.text} /></Card></li>)}</ul>
  );
}

function Record({ d }: { d: PinyinData }) {
  const [idx, setIdx] = useState(0);
  const set = d.toneSets[idx];
  return (
    <div className="space-y-4">
      <p>Listen to a model, record yourself and compare. This is self-practice: the course does not score pronunciation automatically.</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose practice syllable">
        {d.toneSets.map((s, i) => <Button key={s.syllable} size="sm" variant={i === idx ? 'primary' : 'outline'} aria-pressed={i === idx} onClick={() => setIdx(i)}>{s.syllable}</Button>)}
      </div>
      <Card className="space-y-2"><p className="text-sm font-semibold">Model: {stripTones(set.items[0].reading)} in four tones</p>
        {set.items.map((e) => <ExampleChip key={e.reading} e={e} />)}</Card>
      <Card><Recorder /></Card>
    </div>
  );
}

export function PinyinCentre() {
  const { data, failed } = usePinyinData();
  const [tab, setTab] = useState<Tab>('initials');
  if (failed) return <ErrorState title="Could not load the Pinyin data">Please reload the page.</ErrorState>;
  if (!data) return <LoadingState label="Loading Pinyin Centre" />;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.findIndex(([k]) => k === tab);
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const next = TABS[(n + TABS.length) % TABS.length][0];
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Pinyin Learning Centre</h1>
        <p className="text-muted-foreground">Initials, finals, tones and tone changes, with audio you can slow down and a recorder for self-practice.</p>
        {data.meta.reviewStatus === 'needs-review' && <Badge className="bg-muted text-muted-foreground">Awaiting expert review</Badge>}
      </header>
      <div role="tablist" aria-label="Pinyin topics" onKeyDown={onKey} className="flex gap-1 overflow-x-auto border-b border-border pb-1">
        {TABS.map(([k, label]) => (
          <button key={k} id={`tab-${k}`} role="tab" type="button" aria-selected={tab === k} aria-controls={`panel-${k}`} tabIndex={tab === k ? 0 : -1}
            onClick={() => setTab(k)}
            className={`min-h-11 shrink-0 rounded-lg px-3 text-sm ${tab === k ? 'bg-primary/10 font-semibold text-primary' : 'hover:bg-muted'}`}>{label}</button>
        ))}
      </div>
      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-w-0">
        <h2 className="sr-only">{TABS.find(([k]) => k === tab)![1]}</h2>
        {tab === 'initials' && <Initials d={data} />}
        {tab === 'finals' && <Finals d={data} />}
        {tab === 'builder' && <Builder d={data} />}
        {tab === 'tones' && <Tones d={data} />}
        {tab === 'combos' && <Combos d={data} />}
        {tab === 'mistakes' && <Mistakes d={data} />}
        {tab === 'drill' && <DrillTab data={data} />}
        {tab === 'record' && <Record d={data} />}
      </div>
    </div>
  );
}
