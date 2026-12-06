import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';
import type { AnswerRecord } from '@skilldev/core';
import { AudioButton } from '@/components/lesson/AudioButton';
import { BiText } from '@/components/lesson/Bi';
import { QuestionCard } from '@/components/lesson/QuestionCard';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { getAttempts, saveAttempt } from '@/lib/db';
import type { GrammarTopic } from './types';

let cache: Promise<GrammarTopic[]> | undefined;
const loadGrammar = () => (cache ??= import('../../../content/grammar/grammar.json').then((m) => m.default as unknown as GrammarTopic[]));
function useGrammar() {
  const [topics, setTopics] = useState<GrammarTopic[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { loadGrammar().then(setTopics, () => setFailed(true)); }, []);
  return { topics, failed };
}

export function GrammarIndex() {
  const { topics, failed } = useGrammar();
  if (failed) return <ErrorState title="Could not load grammar" />;
  if (!topics) return <LoadingState label="Loading grammar" />;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Grammar Academy</h1>
        <p className="text-muted-foreground">Six beginner patterns, each with rules, correct and incorrect examples, common mistakes and exercises.</p>
        <Badge>{topics.length} topics · needs expert review</Badge>
      </header>
      <ol className="space-y-2">
        {topics.map((t) => (
          <li key={t.id}>
            <Link to={`/grammar/${t.slug}`} className="block rounded-xl border bg-card p-4 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
              <span lang="zh-CN" className="mr-3 font-hanzi text-2xl text-primary">{t.zh}</span>
              <span className="font-semibold">{t.title.en}</span>
              <span lang="bn" className="block font-bangla text-sm text-muted-foreground">{t.title.bn}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Practice({ t }: { t: GrammarTopic }) {
  const [records, setRecords] = useState<Record<string, AnswerRecord>>({});
  const [best, setBest] = useState<number | null>(null);
  const total = t.exercises.length;
  const answered = Object.keys(records).length;
  const score = Object.values(records).filter((r) => r.correct).length;
  useEffect(() => { void getAttempts(`grammar-${t.id}`).then((a) => setBest(a.length ? Math.max(...a.map((x) => x.score)) : null)); }, [t.id]);
  useEffect(() => {
    if (answered === total) {
      void saveAttempt({ id: `grammar-${t.id}-${Date.now()}`, scopeId: `grammar-${t.id}`, takenAt: Date.now(), score, max: total });
      setBest((b) => Math.max(b ?? 0, score));
    }
  }, [answered, total]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section aria-labelledby="ex" className="space-y-3">
      <h2 id="ex" className="text-lg font-semibold">Exercises</h2>
      {t.exercises.map((q, i) => (
        <QuestionCard key={q.id} q={q} index={i} record={records[q.id]}
          onAnswer={(r) => setRecords((m) => { const n = { ...m }; if (r) n[q.id] = r; else delete n[q.id]; return n; })} />
      ))}
      <p role="status" className="text-sm text-muted-foreground">
        Answered {answered}/{total}{answered === total && ` · Score ${score}/${total}`}{best !== null && ` · Best saved ${best}/${total}`}
      </p>
    </section>
  );
}

export function GrammarTopicPage() {
  const { slug } = useParams();
  const { topics, failed } = useGrammar();
  if (failed) return <ErrorState title="Could not load grammar" />;
  if (!topics) return <LoadingState label="Loading grammar" />;
  const t = topics.find((x) => x.slug === slug);
  if (!t) return <ErrorState title="Topic not found"><Link className="underline" to="/grammar">Back to grammar topics</Link></ErrorState>;
  const h = 'text-lg font-semibold';
  return (
    <article className="mx-auto max-w-3xl space-y-6" aria-label={t.title.en}>
      <Link to="/grammar" className="inline-flex min-h-6 items-center gap-1 text-sm text-primary underline"><ArrowLeft className="h-4 w-4" aria-hidden /> All grammar topics</Link>
      <header className="space-y-1">
        <h1 className="text-2xl font-bold"><span lang="zh-CN" className="mr-2 font-hanzi text-primary">{t.zh}</span>{t.title.en}</h1>
        <p lang="bn" className="font-bangla text-muted-foreground">{t.title.bn}</p>
        <Badge>Awaiting expert review</Badge>
      </header>

      <section className="space-y-2"><h2 className={h}>Definition</h2><BiText value={t.definition} /></section>
      <section className="space-y-2"><h2 className={h}>Purpose</h2><BiText value={t.purpose} /></section>
      <section className="space-y-2"><h2 className={h}>Structure</h2><p lang="zh-CN" className="rounded-lg bg-muted p-3 font-hanzi text-lg">{t.structure}</p></section>
      <section className="space-y-2"><h2 className={h}>Rules</h2><ul className="list-disc space-y-2 pl-5">{t.rules.map((r, i) => <li key={i}><BiText value={r} as="div" /></li>)}</ul></section>
      <section className="space-y-2"><h2 className={h}>Exceptions and limits</h2><ul className="list-disc space-y-2 pl-5">{t.exceptions.map((r, i) => <li key={i}><BiText value={r} as="div" /></li>)}</ul></section>

      <section className="space-y-2">
        <h2 className={h}>Correct examples</h2>
        <ul className="space-y-2">
          {t.examples.map((e) => (
            <li key={e.text}>
              <Card className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Check className="h-4 w-4 text-success" aria-label="Correct" />
                  <span lang="zh-CN" className="font-hanzi text-xl">{e.text}</span>
                  <AudioButton text={e.text} label={`sentence ${e.text}`} />
                </div>
                <p className="text-primary">{e.reading}</p><p>{e.en}</p><p lang="bn" className="font-bangla">{e.bn}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className={h}>Incorrect examples</h2>
        <ul className="space-y-2">
          {t.incorrect.map((e) => (
            <li key={e.text}>
              <Card className="space-y-2">
                <p className="flex items-center gap-2"><X className="h-4 w-4 text-danger" aria-label="Incorrect" /><span lang="zh-CN" className="font-hanzi text-xl line-through decoration-danger">{e.text}</span></p>
                <p className="flex flex-wrap items-center gap-2"><Check className="h-4 w-4 text-success" aria-label="Correct form" /><span lang="zh-CN" className="font-hanzi text-xl">{e.correct}</span><span className="text-primary">{e.correctReading}</span></p>
                <BiText value={e.why} className="text-sm" />
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2"><h2 className={h}>Common mistakes</h2><ul className="list-disc space-y-2 pl-5">{t.mistakes.map((r, i) => <li key={i}><BiText value={r} as="div" /></li>)}</ul></section>
      <Practice t={t} />
    </article>
  );
}
