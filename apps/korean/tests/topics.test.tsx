// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAttempts, getDb } from '@/lib/db';
import { POOLS, SAFETY_UNITS, SET_SIZE, WORKPLACE_UNITS, setCount, setQuestions } from '@/features/topics/pools';
import { ALL_QUESTIONS } from '@/data/lessons';

afterEach(cleanup);
beforeEach(async () => { await (await getDb()).clear('attempts'); });
const go = (r: string) => render(<PrefsProvider><MemoryRouter initialEntries={[r]}><App /></MemoryRouter></PrefsProvider>);
const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));
const unit = (q: { unitId: string | null }) => Number(q.unitId!.slice(1));

describe('topic pools', () => {
  it('reading holds exactly the reading-skill questions of all written lessons', () => {
    expect(POOLS.reading.questions).toHaveLength(ALL_QUESTIONS.filter((q) => q.skill === 'reading').length);
    expect(POOLS.reading.questions.every((q) => q.skill === 'reading')).toBe(true);
  });
  it('workplace and safety use their own lessons and never overlap', () => {
    expect(POOLS.workplace.questions.every((q) => WORKPLACE_UNITS.includes(unit(q)))).toBe(true);
    expect(POOLS.safety.questions.every((q) => SAFETY_UNITS.includes(unit(q)))).toBe(true);
    expect(WORKPLACE_UNITS.some((n) => SAFETY_UNITS.includes(n))).toBe(false);
    expect(POOLS.workplace.questions.length).toBeGreaterThan(0);
    expect(POOLS.safety.questions.length).toBeGreaterThan(0);
    expect(POOLS.safety.lessons.map((l) => l.unit).sort((a, b) => a - b)).toEqual(SAFETY_UNITS);
  });
  it('sets are stable, unique, cover the whole pool once, and are at most 10 questions', () => {
    for (const p of Object.values(POOLS)) {
      const ids = Array.from({ length: setCount(p) }, (_, k) => setQuestions(p, k + 1).map((q) => q.id));
      expect(ids.flat().sort()).toEqual(p.questions.map((q) => q.id).sort());
      expect(ids.every((s) => s.length >= 1 && s.length <= SET_SIZE)).toBe(true);
      expect(setQuestions(p, 1).map((q) => q.id)).toEqual(ids[0]);
    }
  });
});

describe('topic pages', () => {
  for (const [path, heading] of [['/reading', 'Reading practice'], ['/workplace', 'Workplace Korean'], ['/safety', 'Safety Korean']] as const) {
    it(`${path}: shows its pool, runs a set to the end and saves an attempt`, async () => {
      const user = userEvent.setup();
      go(path);
      await screen.findByRole('heading', { level: 1, name: heading });
      expect(await scan()).toEqual([]);
      await user.click(await screen.findByRole('button', { name: /^Start set 1/ }));
      const first = path === '/reading' ? POOLS.reading : path === '/workplace' ? POOLS.workplace : POOLS.safety;
      const n = setQuestions(first, 1).length;
      for (let i = 0; i < n; i++) {
        const radios = await screen.findAllByRole('radio');
        await user.click(radios[0]);
        await user.click(screen.getByRole('button', { name: /^(Check|Check answer)/ }));
        await user.click(await screen.findByRole('button', { name: /^(Next|See result|Finish)/ }));
      }
      await waitFor(async () => expect((await getAttempts(`topic-${path.slice(1)}-set1`)).length).toBe(1));
    }, 30000);
  }
  it('safety page says it is not safety training; reading has no word list', async () => {
    go('/safety');
    expect((await screen.findByRole('note')).textContent).toMatch(/not safety training/);
    cleanup();
    go('/reading');
    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByText(/Words in this section/)).toBeNull();
  });
});
