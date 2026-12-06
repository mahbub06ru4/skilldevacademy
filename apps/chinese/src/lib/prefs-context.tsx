import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { loadPrefs, savePrefs, type Prefs } from '@/lib/prefs';

interface Ctx {
  prefs: Prefs;
  setPrefs: (patch: Partial<Prefs>) => void;
  resolvedTheme: 'light' | 'dark';
}

const PrefsContext = createContext<Ctx | null>(null);
const systemDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [prefs, setState] = useState<Prefs>(loadPrefs);
  const [sysDark, setSysDark] = useState(systemDark);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const on = () => setSysDark(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const resolvedTheme = prefs.theme === 'system' ? (sysDark ? 'dark' : 'light') : prefs.theme;
  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
  }, [resolvedTheme]);

  const setPrefs = useCallback((patch: Partial<Prefs>) => {
    setState((p) => {
      const next = { ...p, ...patch };
      savePrefs(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ prefs, setPrefs, resolvedTheme }), [prefs, setPrefs, resolvedTheme]);
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const v = useContext(PrefsContext);
  if (!v) throw new Error('usePrefs must be used inside PrefsProvider');
  return v;
}
