import { useEffect, useState } from 'react';
import type { HanziData } from './types';

let cache: Promise<HanziData> | undefined;
export const loadHanzi = (): Promise<HanziData> =>
  (cache ??= import('../../../content/hanzi/characters.json').then((m) => m.default as unknown as HanziData));

export function useHanzi() {
  const [data, setData] = useState<HanziData | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { loadHanzi().then(setData, () => setFailed(true)); }, []);
  return { data, failed };
}
