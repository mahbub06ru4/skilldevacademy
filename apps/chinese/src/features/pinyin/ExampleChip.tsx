import { AudioButton } from '@/components/lesson/AudioButton';
import { display } from '@/features/pinyin/data';
import type { Ex } from '@/features/pinyin/types';

/** A character/word with Pinyin, meanings in English and Bangla, and audio controls. */
export function ExampleChip({ e, spoken }: { e: Ex; spoken?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span lang="zh" className="font-hanzi-serif text-2xl">{e.text}</span>
      <span className="text-primary">{display(e.reading)}</span>
      {spoken && <span className="text-xs text-muted-foreground">spoken: {spoken}</span>}
      <span className="text-sm">{e.en} · <span lang="bn" className="font-bangla">{e.bn}</span></span>
      <AudioButton text={e.text} label={`${e.text} (${e.reading})`} />
    </div>
  );
}
