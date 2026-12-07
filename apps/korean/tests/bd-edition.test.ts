import { describe, expect, it } from 'vitest';
import { BD_LESSONS } from '@/data/curriculum/bd-edition';

describe('Bangla self-study edition list', () => {
  it('has lessons 1 to 60, 30 per book, with Korean titles', () => {
    expect(BD_LESSONS.map((l) => l.n)).toEqual(Array.from({ length: 60 }, (_, i) => i + 1));
    expect(BD_LESSONS.filter((l) => l.book === 1)).toHaveLength(30);
    for (const l of BD_LESSONS) expect(l.titleKo, String(l.n)).toMatch(/[가-힣]/);
  });
  it('prints two grammar points for lessons 6 to 50 and none for the preliminary items', () => {
    for (const l of BD_LESSONS) expect(l.grammar.length, String(l.n)).toBe(l.n >= 6 && l.n <= 50 ? 2 : 0);
  });
  it('has English titles and themes, and months 1 to 6 hold 8, 12, 10, 12, 12, 1 numbered lessons', () => {
    for (const l of BD_LESSONS) { expect(l.titleEn.length, String(l.n)).toBeGreaterThan(3); expect(l.themeKo).not.toBe(''); }
    const per = [1, 2, 3, 4, 5, 6].map((m) => BD_LESSONS.filter((l) => l.n >= 6 && l.month === m).length);
    expect(per).toEqual([8, 12, 10, 12, 12, 1]);
  });
  it('spot-checks known entries', () => {
    expect(BD_LESSONS[5].titleKo).toBe('저는 투안입니다');
    expect(BD_LESSONS[5].grammar).toEqual(['입니다', '입니까']);
    expect(BD_LESSONS[59].titleKo).toBe('산업 안전 Ⅱ');
  });
});
