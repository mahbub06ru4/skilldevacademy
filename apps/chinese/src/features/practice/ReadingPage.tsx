import { useEffect, useState } from 'react';
import type { Lesson } from '@skilldev/core';
import { AudioButton } from '@/components/lesson/AudioButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { availableDays, loadLesson } from '@/lib/content';
import { QuestionSet } from './QuestionSet';

export function ReadingPage() {
  const [lessons, setLessons] = useState<Lesson[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState(0);
  const [py, setPy] = useState(true);
  const [tr, setTr] = useState(false);
  useEffect(() => { Promise.all(availableDays.map(loadLesson)).then((ls) => setLessons(ls.filter((l): l is Lesson => !!l)), () => setFailed(true)); }, []);
  if (failed) return <ErrorState title="Could not load passages" />;
  if (!lessons) return <LoadingState label="Loading passages" />;
  const l = lessons[sel];
  const p = l.reading.passage;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Reading practice</h1>
        <p className="text-muted-foreground">Short passages from the lessons you can already open. Read first, then check the translation and answer the questions.</p>
        <Badge>{lessons.length} passages (Days {lessons.map((x) => x.day).join(', ')}) · needs expert review</Badge>
      </header>
      <div role="group" aria-label="Choose a passage" className="flex flex-wrap gap-2">
        {lessons.map((x, i) => <Button key={x.id} size="sm" variant={sel === i ? 'primary' : 'outline'} aria-pressed={sel === i} onClick={() => setSel(i)}>Day {x.day}</Button>)}
      </div>
      <Card className="space-y-3">
        <h2 className="font-semibold">{l.title.en}</h2>
        <p lang="zh-CN" className="font-hanzi text-2xl leading-loose">{p.text}</p>
        <AudioButton text={p.text} label="the passage" />
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" aria-pressed={py} onClick={() => setPy((v) => !v)}>{py ? 'Hide Pinyin' : 'Show Pinyin'}</Button>
          <Button size="sm" variant="outline" aria-pressed={tr} onClick={() => setTr((v) => !v)}>{tr ? 'Hide translation' : 'Show translation'}</Button>
        </div>
        {py && <p className="text-primary">{p.reading}</p>}
        {tr && <><p>{p.en}</p><p lang="bn" className="font-bangla">{p.bn}</p></>}
      </Card>
      <h2 className="text-lg font-semibold">Questions</h2>
      <QuestionSet key={l.id} scopeId={`reading-${l.id}`} questions={l.reading.questions} />
    </div>
  );
}
