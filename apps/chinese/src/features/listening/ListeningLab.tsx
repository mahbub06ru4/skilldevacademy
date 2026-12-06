import { useEffect, useState } from 'react';
import { Eye, EyeOff, Repeat, Square } from 'lucide-react';
import type { AnswerRecord } from '@skilldev/core';
import { AudioButton } from '@/components/lesson/AudioButton';
import { BiText } from '@/components/lesson/Bi';
import { QuestionCard } from '@/components/lesson/QuestionCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { audioUrl, playSequence, stopAudio, useChineseVoice } from '@/lib/audio';
import { getAttempts, saveAttempt } from '@/lib/db';
import { usePrefs } from '@/lib/prefs-context';
import { usePinyinData } from '@/features/pinyin/data';
import { DrillTab } from '@/features/pinyin/DrillTab';
import { cn } from '@/lib/utils';
import { syllableChars, useDialogues } from './data';
import type { DLine, Dialogue } from './types';

export function LineControls({ line }: { line: DLine }) {
  const voice = useChineseVoice();
  const { prefs } = usePrefs();
  const ok = voice || !!audioUrl(line.audioId);
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      <AudioButton text={line.text} audioId={line.audioId} label={`line ${line.id}`} />
      <Button size="sm" variant="outline" disabled={!ok} aria-label="Repeat line three times" onClick={() => void playSequence([line, line, line], 1, 700)}>
        <Repeat className="h-4 w-4" aria-hidden /> ×3
      </Button>
      <Button size="sm" variant="outline" disabled={!voice} title="Plays each character on its own with the synthetic voice; isolated characters can sound less natural than in a sentence"
        onClick={() => void playSequence(syllableChars(line.text).map((c) => ({ text: c })), prefs.slowRate, 500)}>
        Syllable by syllable
      </Button>
    </span>
  );
}

function Questions({ d }: { d: Dialogue }) {
  const [records, setRecords] = useState<Record<string, AnswerRecord>>({});
  const [best, setBest] = useState<number | null>(null);
  const total = d.questions.length, answered = Object.keys(records).length;
  const score = Object.values(records).filter((r) => r.correct).length;
  useEffect(() => { setRecords({}); void getAttempts(`listening-${d.id}`).then((a) => setBest(a.length ? Math.max(...a.map((x) => x.score)) : null)); }, [d.id]);
  useEffect(() => {
    if (answered === total) {
      void saveAttempt({ id: `listening-${d.id}-${Date.now()}`, scopeId: `listening-${d.id}`, takenAt: Date.now(), score, max: total });
      setBest((b) => Math.max(b ?? 0, score));
    }
  }, [answered, total]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section aria-labelledby="lq" className="space-y-3">
      <h3 id="lq" className="text-lg font-semibold">Comprehension questions</h3>
      <p className="text-sm text-muted-foreground">Listen first, then answer. You can show the transcript afterwards to check.</p>
      {d.questions.map((q, i) => (
        <QuestionCard key={q.id} q={q} index={i} record={records[q.id]}
          onAnswer={(r) => setRecords((m) => { const n = { ...m }; if (r) n[q.id] = r; else delete n[q.id]; return n; })} />
      ))}
      <p role="status" className="text-sm text-muted-foreground">
        Answered {answered}/{total}{answered === total && ` · Score ${score}/${total}`}{best !== null && ` · Best saved ${best}/${total}`}
      </p>
    </section>
  );
}

function DialogueView({ d }: { d: Dialogue }) {
  const [show, setShow] = useState(false);
  const [rate, setRate] = useState<'normal' | 'slow'>('normal');
  const { prefs } = usePrefs();
  const voice = useChineseVoice();
  const anyFile = d.lines.some((l) => audioUrl(l.audioId));
  useEffect(() => () => stopAudio(), [d.id]);
  const all = () => void playSequence(d.lines, rate === 'slow' ? prefs.slowRate : 1, 900);
  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <div><h2 className="text-xl font-semibold">{d.title.en}</h2><p lang="bn" className="font-bangla text-muted-foreground">{d.title.bn}</p></div>
        <BiText value={d.situation} className="text-sm" />
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" disabled={!voice && !anyFile} onClick={all}>Play whole dialogue</Button>
          <Button size="sm" variant="outline" onClick={stopAudio}><Square className="h-4 w-4" aria-hidden /> Stop</Button>
          <label className="flex items-center gap-1 text-sm">Speed
            <select value={rate} onChange={(e) => setRate(e.target.value as 'normal' | 'slow')} className="min-h-9 rounded-md border bg-background px-2">
              <option value="normal">Normal</option><option value="slow">Slow ({prefs.slowRate}×)</option>
            </select>
          </label>
          <Button size="sm" variant="outline" aria-pressed={show} onClick={() => setShow((s) => !s)}>
            {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />} {show ? 'Hide transcript' : 'Show transcript'}
          </Button>
        </div>
        {!voice && !anyFile && <p role="status" className="text-sm text-danger">No recording and no Chinese voice on this device, so nothing can be played. The transcript and questions still work.</p>}
        {voice && !anyFile && <p className="text-xs text-muted-foreground">Audio is the browser's synthetic Chinese voice; recorded audio has not been added yet.</p>}
      </Card>
      <ol className="space-y-2" aria-label="Dialogue lines">
        {d.lines.map((l, i) => (
          <li key={l.id}>
            <Card className={cn('space-y-1', l.speaker === 'B' && 'ml-4 sm:ml-10')}>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Speaker {l.speaker}</Badge><span className="text-xs text-muted-foreground">Line {i + 1}</span>
                <LineControls line={l} />
              </div>
              {show ? (
                <>
                  <p lang="zh-CN" className="font-hanzi text-xl">{l.text}</p>
                  <p className="text-primary">{l.reading}</p><p>{l.en}</p><p lang="bn" className="font-bangla">{l.bn}</p>
                </>
              ) : <p className="text-sm text-muted-foreground">Transcript hidden. Listen, then check.</p>}
            </Card>
          </li>
        ))}
      </ol>
      <Questions d={d} />
    </div>
  );
}

export function ListeningLab() {
  const { data, failed } = useDialogues();
  const { data: pin } = usePinyinData();
  const [tab, setTab] = useState<'dialogues' | 'tones'>('dialogues');
  const [sel, setSel] = useState(0);
  if (failed) return <ErrorState title="Could not load dialogues" />;
  if (!data) return <LoadingState label="Loading dialogues" />;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Listening Laboratory</h1>
        <p className="text-muted-foreground">Dialogues with line-by-line playback, repeat, slow speed and hidden transcripts, plus a tone discrimination drill.</p>
        <Badge>{data.length} dialogues · needs expert review</Badge>
      </header>
      <div role="tablist" aria-label="Listening activities" className="flex gap-2">
        {([['dialogues', 'Dialogues'], ['tones', 'Tone discrimination']] as const).map(([k, label]) => (
          <Button key={k} role="tab" aria-selected={tab === k} size="sm" variant={tab === k ? 'primary' : 'outline'} onClick={() => { stopAudio(); setTab(k); }}>{label}</Button>
        ))}
      </div>
      {tab === 'dialogues' ? (
        <>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a dialogue">
            {data.map((d, i) => (
              <Button key={d.id} size="sm" variant={sel === i ? 'primary' : 'outline'} aria-pressed={sel === i} onClick={() => { stopAudio(); setSel(i); }}>{d.title.en}</Button>
            ))}
          </div>
          <DialogueView key={data[sel].id} d={data[sel]} />
        </>
      ) : pin ? <DrillTab data={pin} /> : <LoadingState label="Loading drill" />}
    </div>
  );
}
