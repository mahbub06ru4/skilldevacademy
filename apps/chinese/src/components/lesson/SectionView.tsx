import { SECTION_KEYS, evaluateCompletion, type AnswerRecord, type Lesson, type LessonProgress, type Question, type SectionKey, type VocabItem } from '@skilldev/core';
import { CheckCircle2, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BiText } from '@/components/lesson/Bi';
import { QuestionCard } from '@/components/lesson/QuestionCard';
import { VocabCard } from '@/components/lesson/VocabCard';
import { AudioButton } from '@/components/lesson/AudioButton';
import { Recorder } from '@/features/pinyin/Recorder';

export interface SectionProps {
  lesson: Lesson;
  vocab: Map<string, VocabItem>;
  progress: LessonProgress;
  onAnswer: (qid: string, r: AnswerRecord | null) => void;
  onSpeaking: (v: boolean) => void;
  onRetakeAssessment: () => void;
  onComplete: () => void;
  nextDay: number | null;
}

const Heading = ({ children }: { children: string }) => <h2 className="text-xl font-semibold">{children}</h2>;

function Questions({ qs, p, mode }: { qs: Question[]; p: SectionProps; mode?: 'practice' | 'assessment' }) {
  return (
    <div className="space-y-3">
      {qs.map((q, i) => (
        <QuestionCard key={q.id} q={q} index={i} mode={mode} record={p.progress.answers[q.id]} onAnswer={(r) => p.onAnswer(q.id, r)} />
      ))}
    </div>
  );
}

function Sentence({ text, reading, en, bn }: { text: string; reading: string; en: string; bn: string }) {
  return (
    <Card className="space-y-1 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span lang="zh" className="font-hanzi text-xl">{text}</span>
        <AudioButton text={text} label={`sentence ${text}`} />
      </div>
      <p className="text-primary">{reading}</p>
      <p>{en}</p>
      <p lang="bn" className="font-bangla">{bn}</p>
    </Card>
  );
}

export function SectionView({ section, p }: { section: SectionKey; p: SectionProps }) {
  const { lesson: l } = p;
  switch (section) {
    case 'objectives':
      return <div className="space-y-3"><Heading>Learning objectives</Heading><ul className="list-disc space-y-2 pl-5">{l.objectives.map((o, i) => <li key={i}><BiText value={o} /></li>)}</ul></div>;
    case 'revision':
      return (
        <div className="space-y-3"><Heading>Previous lesson revision</Heading>
          {l.revision ? (<><BiText value={l.revision.summary} /><ul className="list-disc space-y-2 pl-5">{l.revision.items.map((o, i) => <li key={i}><BiText value={o} /></li>)}</ul></>)
            : <p>This is the first lesson, so there is nothing to revise yet. From Day 2 each lesson begins with a short revision of the day before.</p>}
        </div>
      );
    case 'introduction':
      return <div className="space-y-3"><Heading>New concept</Heading><BiText value={l.introduction} /></div>;
    case 'theory':
      return <div className="space-y-4"><Heading>Theory and definitions</Heading>{l.theory.map((t, i) => <Card key={i} className="space-y-1"><BiText as="div" value={t.heading} className="font-semibold" /><BiText value={t.body} /></Card>)}</div>;
    case 'vocabulary':
      return <div className="space-y-3"><Heading>Vocabulary</Heading>{l.vocabIds.map((id) => p.vocab.get(id)).filter((v): v is VocabItem => !!v).map((v) => <VocabCard key={v.id} v={v} />)}</div>;
    case 'pronunciation':
      return (
        <div className="space-y-4"><Heading>Pinyin and pronunciation</Heading>
          {l.pronunciation.map((t, i) => (
            <Card key={i} className="space-y-1"><BiText as="div" value={t.heading} className="font-semibold" /><BiText value={t.body} />
              {t.examples && <p className="text-primary">{t.examples.join('  ·  ')}</p>}</Card>
          ))}
        </div>
      );
    case 'characters':
      return (
        <div className="space-y-3"><Heading>Chinese character explanation</Heading>
          {l.characters.map((c) => (
            <Card key={c.text} className="flex gap-4"><span lang="zh" className="font-hanzi-serif text-5xl">{c.text}</span>
              <div><p className="text-primary">{c.reading}</p><BiText value={c.note} className="text-sm" /></div></Card>
          ))}
          <p className="text-sm text-muted-foreground">Stroke-order practice for characters with verified stroke data is on the Characters page.</p>
        </div>
      );
    case 'grammar':
      return (
        <div className="space-y-3"><Heading>Grammar and language notes</Heading>
          {l.grammar.map((g) => (
            <Card key={g.id} className="space-y-1"><BiText as="div" value={g.heading} className="font-semibold" /><BiText value={g.body} />
              {g.examples && <p lang="zh" className="font-hanzi">{g.examples.join('  ·  ')}</p>}</Card>
          ))}
        </div>
      );
    case 'examples':
      return <div className="space-y-3"><Heading>Example sentences</Heading>{l.examples.map((e) => <Sentence key={e.id} {...e} />)}</div>;
    case 'explanationEn':
      return <div className="space-y-3"><Heading>English explanation</Heading><p>{l.explanation.en}</p></div>;
    case 'explanationBn':
      return <div className="space-y-3"><Heading>Bangla explanation (বাংলা ব্যাখ্যা)</Heading><p lang="bn" className="font-bangla">{l.explanation.bn}</p></div>;
    case 'audioPractice':
      return (
        <div className="space-y-3"><Heading>Audio practice</Heading><BiText value={l.audioPractice.instruction} />
          <ul className="space-y-2">{l.audioPractice.vocabIds.map((id) => p.vocab.get(id)).filter((v): v is VocabItem => !!v).map((v) => (
            <li key={v.id} className="flex flex-wrap items-center gap-3"><span lang="zh" className="font-hanzi-serif text-2xl">{v.text}</span><span className="text-primary">{v.reading}</span>
              <AudioButton text={v.text} audioId={v.audioId} label={`word ${v.text}`} /></li>))}</ul>
          <p className="text-sm text-muted-foreground">Until recorded audio is added, playback uses a synthetic voice from your browser (quality varies by device).</p>
        </div>
      );
    case 'listening':
      return <div className="space-y-3"><Heading>Listening exercise</Heading><Questions qs={l.listening} p={p} /></div>;
    case 'speaking':
      return (
        <div className="space-y-3"><Heading>Speaking exercise</Heading>
          {l.speaking.map((s) => (<Card key={s.id} className="space-y-1"><BiText value={s.prompt} />
            <div className="flex flex-wrap items-center gap-2"><span lang="zh" className="font-hanzi text-xl">{s.target}</span><AudioButton text={s.target} label={`model ${s.target}`} /></div>
            <p className="text-primary">{s.reading}</p><p>{s.en}</p><p lang="bn" className="font-bangla">{s.bn}</p></Card>))}
          <Card><Recorder /></Card>
          <label className="flex min-h-11 items-center gap-2 rounded-lg border border-border p-3">
            <input type="checkbox" checked={p.progress.speakingConfirmed} onChange={(e) => p.onSpeaking(e.target.checked)} />
            I practised these aloud (self-reported)
          </label>
          <p className="text-sm text-muted-foreground">Recording is for self-comparison only: this course does not score your pronunciation automatically.</p>
        </div>
      );
    case 'reading':
      return (
        <div className="space-y-3"><Heading>Reading exercise</Heading>
          <Sentence text={l.reading.passage.text} reading={l.reading.passage.reading} en={l.reading.passage.en} bn={l.reading.passage.bn} />
          <Questions qs={l.reading.questions} p={p} />
        </div>
      );
    case 'writing':
      return <div className="space-y-3"><Heading>Writing exercise</Heading><Questions qs={l.writing} p={p} /></div>;
    case 'quiz':
      return <div className="space-y-3"><Heading>Interactive quiz</Heading><p className="text-sm text-muted-foreground">Practice quiz: you can retry wrong answers. It does not count towards completion; the assessment does.</p><Questions qs={l.quiz} p={p} /></div>;
    case 'homework':
      return <div className="space-y-3"><Heading>Homework</Heading><ul className="list-disc space-y-2 pl-5">{l.homework.map((h, i) => <li key={i}><BiText value={h} /></li>)}</ul></div>;
    case 'assessment': {
      const r = evaluateCompletion(l, p.progress);
      const done = !!p.progress.completedAt;
      return (
        <div className="space-y-3"><Heading>Lesson completion assessment</Heading>
          <p className="text-sm text-muted-foreground">Answer once per attempt. You need {l.completion.assessmentPassPct}% to pass.</p>
          <Questions qs={l.assessment} p={p} mode="assessment" />
          {l.assessment.every((q) => p.progress.answers[q.id]) && !r.checks.find((c) => c.key === 'assessment')!.ok && (
            <Button variant="outline" onClick={p.onRetakeAssessment}>Retake assessment</Button>)}
          <Card className="space-y-2"><h3 className="font-semibold">Completion checklist</h3>
            <ul className="space-y-1 text-sm">{r.checks.map((c) => (
              <li key={c.key} className="flex items-start gap-2">{c.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-label="not done" />}
                <span>{c.label} <span className="text-muted-foreground">({c.detail})</span></span></li>))}</ul>
            {done ? (<p role="status" className="font-semibold text-success">Lesson complete.</p>)
              : <Button disabled={!r.ok} onClick={p.onComplete}>Complete lesson</Button>}
            {done && p.nextDay && <a className="underline" href={`#/lesson/${p.nextDay}`}>Go to Day {p.nextDay}</a>}
          </Card>
        </div>
      );
    }
  }
}

export { SECTION_KEYS };
