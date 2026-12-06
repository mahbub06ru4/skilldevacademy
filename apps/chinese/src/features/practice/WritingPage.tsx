import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Question } from '@skilldev/core';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { BiText } from '@/components/lesson/Bi';
import { availableDays, loadLesson } from '@/lib/content';
import { QuestionSet } from './QuestionSet';

interface ExSet { id: string; type: string; title: { en: string; bn: string }; instructions: { en: string; bn: string }; questions: Question[] }
let cache: Promise<ExSet[]> | undefined;
const loadSets = () => (cache ??= import('../../../content/exercises/exercises.json').then((m) => m.default as unknown as ExSet[]));

export function WritingPage() {
  const [sets, setSets] = useState<ExSet[] | null>(null);
  const [lessonQs, setLessonQs] = useState<{ id: string; title: string; qs: Question[] }[]>([]);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState('ex-translation');
  useEffect(() => {
    loadSets().then(setSets, () => setFailed(true));
    Promise.all(availableDays.map((d) => loadLesson(d))).then((ls) =>
      setLessonQs(ls.filter((l): l is NonNullable<typeof l> => !!l).map((l) => ({ id: `writing-${l.id}`, title: `Day ${l.day}: ${l.title.en}`, qs: l.writing }))));
  }, []);
  if (failed) return <ErrorState title="Could not load exercises" />;
  if (!sets) return <LoadingState label="Loading exercises" />;
  const tabs = [...sets.map((s) => ({ id: s.id, label: s.title.en })), ...lessonQs.map((l) => ({ id: l.id, label: l.title }))];
  const set = sets.find((s) => s.id === sel);
  const lesson = lessonQs.find((l) => l.id === sel);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Writing and sentence practice</h1>
        <p className="text-muted-foreground">Translate, fill gaps and fix errors. Every answer is checked and explained. To practise forming characters stroke by stroke, use <Link className="underline" to="/characters">Characters</Link>.</p>
        <Badge>needs expert review</Badge>
      </header>
      <div role="group" aria-label="Exercise sets" className="flex flex-wrap gap-2">
        {tabs.map((t) => <Button key={t.id} size="sm" variant={sel === t.id ? 'primary' : 'outline'} aria-pressed={sel === t.id} onClick={() => setSel(t.id)}>{t.label}</Button>)}
      </div>
      {set && (<><BiText value={set.instructions} className="text-sm" /><QuestionSet key={set.id} scopeId={set.id} questions={set.questions} /></>)}
      {lesson && <QuestionSet key={lesson.id} scopeId={lesson.id} questions={lesson.qs} />}
    </div>
  );
}
