// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PrefsProvider } from '@/lib/prefs-context';
import { Speak } from '@/components/Speak';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const ui = () => render(<PrefsProvider><Speak text="안녕하세요" /></PrefsProvider>);

describe('Korean audio', () => {
  it('says audio is unavailable when there is no Korean voice', () => {
    vi.stubGlobal('speechSynthesis', { getVoices: () => [{ lang: 'en-US' }], cancel() {}, speak() {} });
    ui();
    expect(screen.getByRole('note').textContent).toMatch(/unavailable/i);
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('speaks with the ko-KR voice, at a slower rate for Slow, and labels it synthetic', async () => {
    const spoken: { text: string; rate: number; lang: string }[] = [];
    vi.stubGlobal('SpeechSynthesisUtterance', function (this: Record<string, unknown>, t: string) { this.text = t; });
    vi.stubGlobal('speechSynthesis', { getVoices: () => [{ lang: 'en-US' }, { lang: 'ko-KR' }], cancel() {}, speak: (u: { text: string; rate: number; lang: string }) => spoken.push(u) });
    ui();
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /^Listen: 안녕하세요/ }));
    await user.click(screen.getByRole('button', { name: /Listen slowly/ }));
    expect(spoken.map((s) => [s.text, s.lang])).toEqual([['안녕하세요', 'ko-KR'], ['안녕하세요', 'ko-KR']]);
    expect(spoken[1].rate).toBeLessThan(spoken[0].rate);
    expect((await screen.findByRole('status')).textContent).toMatch(/synthetic/i);
  });
});
