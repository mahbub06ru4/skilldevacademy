import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ALL_GRAMMAR, ALL_QUESTIONS, ALL_VOCAB, LESSONS } from '@/data/lessons';
import { bdLesson } from '@/data/curriculum/bd-edition';
import { QuizRunner } from './QuizRunner';
import { Ko, Tr, useLangs } from './show';

const unitName = (id: string | null) => { const b = id ? bdLesson(Number(id.slice(1))) : undefined; return b ? `Lesson ${b.n}: ${b.titleEn}` : ''; };

export function VocabularyPage() {
  const [unit, setUnit] = useState('all');
  const l = useLangs();
  const list = useMemo(() => ALL_VOCAB.filter((v) => unit === 'all' || v.unitId === unit), [unit]);
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Vocabulary</h1>
        <p className="text-muted-foreground">{ALL_VOCAB.length} words from the lessons written so far. All are drafts awaiting review. No audio exists yet.</p>
        <Badge>Draft, needs review</Badge>
      </header>
      <label className="block text-sm">Lesson
        <select className="mt-1 block min-h-11 rounded-lg border border-border bg-card px-2" value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="all">All written lessons</option>
          {LESSONS.map((x) => <option key={x.id} value={x.id}>{unitName(x.id)}</option>)}
        </select>
      </label>
      <div className="overflow-x-auto" role="region" aria-label="Vocabulary table" tabIndex={0}>
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Vocabulary list</caption>
          <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Korean</th><th scope="col" className="pr-3">Romanization</th>{l.bn && <th scope="col" className="pr-3">বাংলা</th>}{l.en && <th scope="col" className="pr-3">English</th>}<th scope="col">Unit</th></tr></thead>
          <tbody>{list.map((v) => (
            <tr key={v.id} className="border-b border-border/60 align-top">
              <th scope="row" className="py-1 pr-3 text-lg"><Ko>{v.ko}</Ko></th>
              <td className="pr-3">{v.romanization}</td>
              {l.bn && <td lang="bn" className="font-bangla pr-3">{v.bn}</td>}
              {l.en && <td className="pr-3">{v.en}</td>}
              <td className="text-muted-foreground">{unitName(v.unitId)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

export function GrammarPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Grammar</h1>
        <p className="text-muted-foreground">{ALL_GRAMMAR.length} grammar points from the lessons written so far. They are our own selection and explanation; they are not yet matched to the textbook's own 120 grammar points (Book 1 is unread).</p>
        <Badge>Draft, needs review</Badge>
      </header>
      <ul className="space-y-3">
        {ALL_GRAMMAR.map((g) => (
          <li key={g.id}>
            <Card className="space-y-2">
              <h2 className="font-semibold">{g.name} <span className="text-sm font-normal text-muted-foreground">{unitName(g.unitId)}</span></h2>
              <p className="text-sm"><strong>Form:</strong> <Ko>{g.form}</Ko></p>
              <p className="text-sm"><Tr bn={g.bn} en={g.en} /></p>
              <ul className="space-y-1 text-sm">{g.examples.map((x) => <li key={x.ko}><Ko className="text-lg">{x.ko}</Ko><Tr bn={x.bn} en={x.en} /></li>)}</ul>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Deterministic pick of n questions for a given day, so a refresh shows the same quiz. */
export function dailyQuestions(dayKey: string, n = 10) {
  let h = 0;
  for (const c of dayKey) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = [...ALL_QUESTIONS];
  for (let i = a.length - 1; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}

export function QuizPage() {
  const day = new Date().toISOString().slice(0, 10);
  const [go, setGo] = useState(false);
  const qs = useMemo(() => dailyQuestions(day), [day]);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Daily quiz</h1>
        <p className="text-muted-foreground">{qs.length} questions drawn from the {LESSONS.length} written lessons. The set is the same all day. Practice questions only: not official HRD Korea questions.</p>
        <Badge>Draft, needs review</Badge>
      </header>
      {go ? <QuizRunner questions={qs} scopeId="quiz-daily" title="Daily quiz" onExit={() => setGo(false)} /> : <button type="button" className="min-h-11 rounded-lg bg-primary px-4 font-medium text-primary-foreground" onClick={() => setGo(true)}>Start the daily quiz</button>}
    </div>
  );
}
