import { useEffect, useState } from 'react';
import type { AudioEntry } from '@skilldev/core';
import manifest from '../../content/audio-manifest.json';

// Audio resolution: recorded MP3 (via manifest) first; otherwise labelled synthetic browser speech (zh-CN);
// otherwise an explicit "unavailable" result. English speech is never substituted for Chinese.

export type PlayResult = 'file' | 'synthetic' | 'unavailable';
const entries = new Map((manifest as AudioEntry[]).map((e) => [e.id, e]));

export const audioUrl = (id: string | null | undefined): string | null => {
  const e = id ? entries.get(id) : undefined;
  return e ? `${import.meta.env.BASE_URL}${e.file}` : null;
};

const synth = () => (typeof window !== 'undefined' ? window.speechSynthesis : undefined);
export const pickChineseVoice = (): SpeechSynthesisVoice | undefined =>
  synth()?.getVoices().find((v) => /^zh[-_]CN/i.test(v.lang)) ?? synth()?.getVoices().find((v) => /^zh/i.test(v.lang));

export function useChineseVoice(): boolean {
  const [ok, setOk] = useState(() => !!pickChineseVoice());
  useEffect(() => {
    const s = synth();
    if (!s) return;
    const on = () => setOk(!!pickChineseVoice());
    on();
    s.addEventListener?.('voiceschanged', on);
    return () => s.removeEventListener?.('voiceschanged', on);
  }, []);
  return ok;
}

let current: HTMLAudioElement | undefined;
let epoch = 0; // bumped by stopAudio(); lets a running sequence notice it was cancelled

export function stopAudio() {
  epoch++;
  current?.pause();
  current = undefined;
  synth()?.cancel();
}

interface PlayOpts { text: string; audioId?: string | null; rate?: number; awaitEnd?: boolean }

async function start(opts: PlayOpts): Promise<PlayResult> {
  const rate = opts.rate ?? 1;
  const url = audioUrl(opts.audioId);
  if (url) {
    const el = new Audio(url);
    current = el;
    el.playbackRate = rate;
    (el as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    try {
      await el.play();
      if (opts.awaitEnd) await new Promise<void>((res) => { el.onended = () => res(); el.onpause = () => res(); });
      return 'file';
    } catch { /* fall through to synthetic voice */ }
  }
  const s = synth();
  const voice = pickChineseVoice();
  if (!s || !voice) return 'unavailable';
  const u = new SpeechSynthesisUtterance(opts.text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = rate;
  if (opts.awaitEnd) await new Promise<void>((res) => { u.onend = () => res(); u.onerror = () => res(); s.speak(u); });
  else s.speak(u);
  return 'synthetic';
}

export async function playAudio(opts: PlayOpts): Promise<PlayResult> {
  stopAudio();
  return start(opts);
}

/** Play items one after another (e.g. the four tones). stopAudio() or any new playAudio() call cancels the rest. */
export async function playSequence(items: { text: string; audioId?: string | null }[], rate = 1, gapMs = 350): Promise<PlayResult> {
  stopAudio();
  const mine = epoch;
  let result: PlayResult = 'unavailable';
  for (const it of items) {
    if (epoch !== mine) break;
    result = await start({ ...it, rate, awaitEnd: true });
    if (result === 'unavailable') break;
    await new Promise((r) => setTimeout(r, gapMs));
  }
  return result;
}
