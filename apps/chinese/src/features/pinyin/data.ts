import { useEffect, useState } from 'react';
import type { PinyinData } from '@/features/pinyin/types';

let cache: Promise<PinyinData> | undefined;
export const loadPinyin = (): Promise<PinyinData> =>
  (cache ??= import('../../../content/pinyin/pinyin.json').then((m) => m.default as unknown as PinyinData));

export function usePinyinData(): { data: PinyinData | null; failed: boolean } {
  const [data, setData] = useState<PinyinData | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { loadPinyin().then(setData, () => setFailed(true)); }, []);
  return { data, failed };
}

/** Join space-separated syllables for display: "jīn tiān" -> "jīntiān" (capitalisation untouched). */
export const display = (reading: string) => reading.replace(/\s+/g, '');
