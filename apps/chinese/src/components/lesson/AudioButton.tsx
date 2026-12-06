import { useState } from 'react';
import { Turtle, Volume2 } from 'lucide-react';
import { playAudio, useChineseVoice, audioUrl, type PlayResult } from '@/lib/audio';
import { Button } from '@/components/ui/button';
import { usePrefs } from '@/lib/prefs-context';

export function AudioButton({ text, audioId, label }: { text: string; audioId?: string | null; label: string }) {
  const hasVoice = useChineseVoice();
  const { prefs } = usePrefs();
  const [last, setLast] = useState<PlayResult | null>(null);
  const available = !!audioUrl(audioId) || hasVoice;
  const play = async (rate: number) => setLast(await playAudio({ text, audioId, rate }));

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      <Button size="sm" variant="outline" disabled={!available} aria-label={`Play ${label}`} onClick={() => play(1)}>
        <Volume2 className="h-4 w-4" aria-hidden /> Play
      </Button>
      <Button size="sm" variant="outline" disabled={!available} aria-label={`Play ${label} slowly`} title={`Slow playback at ${prefs.slowRate}× speed`} onClick={() => play(prefs.slowRate)}>
        <Turtle className="h-4 w-4" aria-hidden /> Slow
      </Button>
      {!available && <span role="status" className="text-xs text-danger">Audio unavailable: no recording and no Chinese voice on this device.</span>}
      {last === 'unavailable' && available && <span role="status" className="text-xs text-danger">Audio could not be played.</span>}
      {last === 'synthetic' && <span className="text-xs text-muted-foreground">Synthetic voice</span>}
    </span>
  );
}
