import { useEffect, useState } from 'react';
import type { Dialogue } from './types';

let cache: Promise<Dialogue[]> | undefined;
export const loadDialogues = () => (cache ??= import('../../../content/listening/dialogues.json').then((m) => m.default as unknown as Dialogue[]));
export function useDialogues() {
  const [data, setData] = useState<Dialogue[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { loadDialogues().then(setData, () => setFailed(true)); }, []);
  return { data, failed };
}
/** Chinese characters of a line, one per syllable, without punctuation. */
export const syllableChars = (text: string) => [...text].filter((c) => /[一-鿿]/.test(c));
