import { usePrefs } from '@/lib/prefs-context';

/** Which translations the learner wants beside Korean. */
export function useLangs() {
  const m = usePrefs().prefs.displayMode;
  return { bn: m !== 'ko', en: m === 'ko-bn-en' };
}

export function Tr({ bn, en }: { bn?: string; en?: string }) {
  const l = useLangs();
  return (
    <>
      {l.bn && bn && <span lang="bn" className="font-bangla block text-primary">{bn}</span>}
      {l.en && en && <span className="block text-muted-foreground">{en}</span>}
    </>
  );
}

export const Ko = ({ children, className = '' }: { children: string; className?: string }) => <span lang="ko" className={`font-hangul ${className}`}>{children}</span>;
