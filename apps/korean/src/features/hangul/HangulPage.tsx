import { useState, type KeyboardEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { usePrefs } from '@/lib/prefs-context';
import {
  CONSONANTS, DOUBLE_FINALS, FINAL_ORDER, INITIAL_ORDER, SEVEN_FINALS, SOUND_CHANGES, VOWELS, VOWEL_ORDER,
  compose, decompose, romanizeSyllable, type Consonant, type Vowel,
} from './hangul';
import { WORDS } from './words';
import { PracticeTab } from './Practice';

const TABS = [['letters', 'Letters'], ['blocks', 'Syllable blocks'], ['batchim', 'Batchim and sound changes'], ['words', 'Words'], ['practice', 'Practice and check']] as const;
type Tab = (typeof TABS)[number][0];

function useShowBn() { return usePrefs().prefs.displayMode !== 'ko'; }

function LetterCard({ ch, title, sub, bn, note }: { ch: string; title: string; sub: string; bn: string; note: string }) {
  const showBn = useShowBn();
  return (
    <li>
      <Card className="flex h-full gap-3 p-3" aria-label={`${ch} ${title}`}>
        <span lang="ko" className="font-hangul w-14 shrink-0 text-center text-5xl leading-none" aria-hidden>{ch}</span>
        <div className="min-w-0 space-y-1 text-sm">
          <p className="font-semibold"><span lang="ko" className="font-hangul">{title}</span> <span className="font-normal text-muted-foreground">{sub}</span></p>
          {showBn && bn && <p lang="bn" className="font-bangla text-primary">{bn}</p>}
          <p className="text-muted-foreground">{note}</p>
        </div>
      </Card>
    </li>
  );
}

const consonantGroups: [string, (c: Consonant) => boolean][] = [
  ['Basic and aspirated consonants', (c) => c.kind !== 'tense'],
  ['Tense (double) consonants', (c) => c.kind === 'tense'],
];
const vowelGroups: [string, (v: Vowel) => boolean][] = [
  ['Basic vowels', (v) => v.kind === 'basic'],
  ['Y-vowels', (v) => v.kind === 'y-vowel'],
  ['Compound vowels', (v) => v.kind === 'compound'],
];

function Letters() {
  return (
    <div className="space-y-6">
      <p>Hangul has <strong>19 consonants</strong> (14 basic, 5 tense) and <strong>21 vowels</strong>. Letters are written in square blocks, one block per syllable. Sounds are shown in Revised Romanization (the official Korean system) as a support only.</p>
      <p className="text-sm text-muted-foreground">Bangla notes are rough hints and are <strong>not</strong> a replacement for hearing the sound. Korean has three kinds of ㄱ/ㄷ/ㅂ-type consonants (plain, aspirated, tense) and Bangla has no tense kind. Native audio will be added when recordings exist.</p>
      {consonantGroups.map(([label, f]) => (
        <section key={label} aria-label={label} className="space-y-2">
          <h2 className="text-lg font-semibold">{label}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {CONSONANTS.filter(f).map((c) => <LetterCard key={c.char} ch={c.char} title={c.name} sub={`${c.nameRr} · start: ${c.initial || 'silent'}${c.final ? ' · end: ' + c.final : ''}`} bn={c.bn} note={c.note} />)}
          </ul>
        </section>
      ))}
      {vowelGroups.map(([label, f]) => (
        <section key={label} aria-label={label} className="space-y-2">
          <h2 className="text-lg font-semibold">{label}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {VOWELS.filter(f).map((v) => <LetterCard key={v.char} ch={v.char} title={v.char} sub={`${v.rr} · written ${v.layout === 'vertical' ? 'to the right of' : 'below'} the consonant`} bn={v.bn} note={v.note} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Blocks() {
  const [ini, setIni] = useState('ㅎ'); const [vow, setVow] = useState('ㅏ'); const [fin, setFin] = useState('ㄴ');
  const s = compose(ini, vow, fin);
  const d = decompose(s)!;
  const v = VOWELS.find((x) => x.char === vow)!;
  return (
    <div className="space-y-4">
      <p>Every syllable is one block with a <strong>first consonant</strong>, a <strong>vowel</strong> and sometimes a <strong>final consonant</strong> (batchim). If the vowel is tall (ㅏ ㅓ ㅣ …) it goes to the right of the consonant; if it is flat (ㅗ ㅜ ㅡ …) it goes below. A final consonant goes at the bottom. The consonant ㅇ at the start is silent.</p>
      <Card className="space-y-3">
        <h2 className="font-semibold">Syllable builder</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-1 text-sm">First consonant<select className="block min-h-11 w-full rounded-lg border border-border bg-card px-2 text-lg" value={ini} onChange={(e) => setIni(e.target.value)}>{INITIAL_ORDER.map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
          <label className="space-y-1 text-sm">Vowel<select className="block min-h-11 w-full rounded-lg border border-border bg-card px-2 text-lg" value={vow} onChange={(e) => setVow(e.target.value)}>{VOWEL_ORDER.map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
          <label className="space-y-1 text-sm">Final consonant<select className="block min-h-11 w-full rounded-lg border border-border bg-card px-2 text-lg" value={fin} onChange={(e) => setFin(e.target.value)}>{FINAL_ORDER.map((c) => <option key={c} value={c}>{c || 'none'}</option>)}</select></label>
        </div>
        <div role="status" className="flex flex-wrap items-center gap-4">
          <span lang="ko" className="font-hangul text-7xl" aria-label={`Syllable ${s}`}>{s}</span>
          <div className="text-sm">
            <p>= {d.initial} + {d.vowel}{d.final ? ` + ${d.final}` : ''}</p>
            <p>Read alone: <strong>{romanizeSyllable(s)}</strong> (Revised Romanization)</p>
            <p className="text-muted-foreground">Vowel shape: {v.layout === 'vertical' ? 'tall, written beside the consonant' : 'flat, written under the consonant'}.</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Read alone means without sound changes from neighbouring syllables. Real words can change; see the next tab. Some double finals follow extra rules.</p>
      </Card>
    </div>
  );
}

function Batchim() {
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Batchim: the seven final sounds</h2>
        <p>Many letters can be written at the bottom of a syllable, but they are pronounced as only <strong>seven</strong> sounds. The final consonant is held, not released with a puff of air.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Final consonant letters and the sound they make</caption>
            <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Sound (RR)</th><th scope="col" className="pr-3">Letters</th><th scope="col">Example syllables (read alone)</th></tr></thead>
            <tbody>
              {SEVEN_FINALS.map((s) => (
                <tr key={s.sound} className="border-b border-border/60 align-top">
                  <th scope="row" className="py-1 pr-3 font-semibold">{s.sound}</th>
                  <td lang="ko" className="font-hangul pr-3 text-lg">{s.letters.join(' ')}</td>
                  <td lang="ko" className="font-hangul text-lg">{s.letters.slice(0, 3).map((l) => compose('ㅂ', 'ㅏ', l)).join(' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Double finals</h2>
        <p>Eleven double finals exist. When a consonant follows, only one of the two is pronounced:</p>
        <ul className="flex flex-wrap gap-2">
          {DOUBLE_FINALS.map((d) => <li key={d.letter} className="rounded-lg border border-border px-3 py-1 text-sm"><span lang="ko" className="font-hangul text-lg">{d.letter}</span> → <span lang="ko" className="font-hangul text-lg">{d.sound}</span></li>)}
        </ul>
        <p className="text-sm text-muted-foreground">{DOUBLE_FINALS.find((d) => d.note)?.note} Which letter of the pair is heard can depend on the word. This table is the usual rule only.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Sound changes</h2>
        <p className="text-sm text-muted-foreground">Korean spelling stays the same, but pronunciation changes at syllable borders. These are the five most useful rules for beginners. They are explained here in English; Bangla explanations are still to be written and reviewed.</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {SOUND_CHANGES.map((c) => (
            <li key={c.id}>
              <Card className="h-full space-y-2" aria-label={c.name}>
                <h3 className="font-semibold">{c.name} <span lang="ko" className="font-hangul font-normal text-muted-foreground">{c.nameKo}</span></h3>
                <p className="text-sm">{c.rule}</p>
                <ul className="space-y-1 text-sm">
                  {c.examples.map((e) => (
                    <li key={e.written}><span lang="ko" className="font-hangul text-lg">{e.written}</span> → <span lang="ko" className="font-hangul text-lg">[{e.heard}]</span> <span className="text-muted-foreground">({e.rr}) {e.en}</span></li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Words() {
  const showBn = useShowBn();
  return (
    <div className="space-y-3">
      <p>Twenty common words to practise reading. Cover the Romanization and read each one aloud.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Practice words</caption>
          <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Korean</th><th scope="col" className="pr-3">Romanization</th>{showBn && <th scope="col" className="pr-3">বাংলা</th>}<th scope="col">English</th></tr></thead>
          <tbody>
            {WORDS.map((w) => (
              <tr key={w.ko} className="border-b border-border/60">
                <th scope="row" lang="ko" className="font-hangul py-1 pr-3 text-xl font-semibold">{w.ko}</th>
                <td className="pr-3">{w.rr}</td>
                {showBn && <td lang="bn" className="font-bangla pr-3">{w.bn}</td>}
                <td>{w.en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function HangulPage() {
  const [tab, setTab] = useState<Tab>('letters');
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
        <h1 className="text-2xl font-bold">Hangul</h1>
        <p className="text-muted-foreground">Letters, syllable blocks, final consonants and reading practice.</p>
        <Badge className="bg-muted text-muted-foreground">Awaiting review by a Korean teacher</Badge>
      </header>
      <Card role="note" className="space-y-1 text-sm">
        <p><strong>No recorded audio yet.</strong> Korean sounds must be learned from native recordings, and none exist in this course yet. Nothing here uses computer-generated speech.</p>
        <p className="text-muted-foreground">Stroke-by-stroke writing animations are not included: there is no verified stroke data yet. Writing practice is syllable building. Alignment with the textbook's own Hangul chapters is not checked yet because Book 1 has not been read.</p>
      </Card>
      <div role="tablist" aria-label="Hangul topics" onKeyDown={onKey} className="flex gap-1 overflow-x-auto border-b border-border pb-1">
        {TABS.map(([k, label]) => (
          <button key={k} id={`tab-${k}`} role="tab" type="button" aria-selected={tab === k} aria-controls={`panel-${k}`} tabIndex={tab === k ? 0 : -1}
            onClick={() => setTab(k)}
            className={`min-h-11 shrink-0 rounded-lg px-3 text-sm ${tab === k ? 'bg-primary/10 font-semibold text-primary' : 'hover:bg-muted'}`}>{label}</button>
        ))}
      </div>
      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-w-0">
        <h2 className="sr-only">{TABS.find(([k]) => k === tab)![1]}</h2>
        {tab === 'letters' && <Letters />}
        {tab === 'blocks' && <Blocks />}
        {tab === 'batchim' && <Batchim />}
        {tab === 'words' && <Words />}
        {tab === 'practice' && <PracticeTab />}
      </div>
    </div>
  );
}
