import type { Bi as BiValue } from '@skilldev/core';
import { usePrefs } from '@/lib/prefs-context';
import { cn } from '@/lib/utils';

/** Shows English, Bangla or both, following the learner's preference. */
export function BiText({ value, className, as: Tag = 'p' }: { value: BiValue; className?: string; as?: 'p' | 'span' | 'div' }) {
  const { prefs } = usePrefs();
  const lang = prefs.explanationLanguage;
  return (
    <>
      {lang !== 'bn' && <Tag className={className}>{value.en}</Tag>}
      {lang !== 'en' && <Tag lang="bn" className={cn('font-bangla', className, lang === 'both' && 'text-muted-foreground')}>{value.bn}</Tag>}
    </>
  );
}
