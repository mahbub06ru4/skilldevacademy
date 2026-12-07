import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePrefs } from '@/lib/prefs-context';
import { cn } from '@/lib/utils';
import { BOTTOM_NAV, GROUPS, NAV, titleFor } from '@/app/nav';
import { LoadingState } from '@/components/ui/states';

function NavList({ onNavigate, label = 'Main' }: { onNavigate?: () => void; label?: string }) {
  return (
    <nav aria-label={label}>
      {GROUPS.map((g) => (
        <div key={g} className="mb-4">
          <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g}</p>
          <ul>
            {NAV.filter((n) => n.group === g).map(({ path, label, icon: Icon }) => (
              <li key={path}>
                <NavLink to={path} end={path === '/'} onClick={onNavigate}
                  className={({ isActive }) => cn(
                    'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm',
                    isActive ? 'bg-primary/10 font-semibold text-primary' : 'hover:bg-muted',
                  )}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden /> {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setPrefs } = usePrefs();
  const dark = resolvedTheme === 'dark';
  return (
    <Button variant="ghost" size="icon" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setPrefs({ theme: dark ? 'light' : 'dark' })}>
      {dark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
    </Button>
  );
}

function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const focusables = () => ref.current?.querySelectorAll<HTMLElement>('a[href],button') ?? [];
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return;
      const f = Array.from(focusables());
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); prev?.focus(); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Navigation menu"
        className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-card p-3 shadow-xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="px-3 font-semibold">Menu</span>
          <Button variant="ghost" size="icon" aria-label="Close menu" onClick={onClose}><X className="h-5 w-5" aria-hidden /></Button>
        </div>
        <NavList onNavigate={onClose} label="Menu" />
      </div>
    </div>
  );
}

export function AppShell() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const firstRender = useRef(true);
  useEffect(() => {
    document.title = titleFor(pathname);
    // Move focus to the page only after in-app navigation; on first load the skip link must stay the first tab stop.
    if (firstRender.current) { firstRender.current = false; return; }
    document.getElementById('main')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-3 focus:py-2"
        onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu className="h-5 w-5" aria-hidden />
          </Button>
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span lang="ko" className="font-hangul flex h-8 w-8 items-center justify-center rounded-md bg-primary text-lg text-primary-foreground" aria-hidden>한</span>
            <span>EPS Korean Mastery <span className="text-accent">180</span></span>
          </Link>
          <div className="ml-auto flex items-center gap-1">
            <span className="hidden text-xs text-muted-foreground sm:inline">SkillDev Academy</span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-border p-3 lg:block">
          <NavList />
        </aside>
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 px-4 pb-24 pt-6 focus:outline-none lg:px-8 lg:pb-10">
          <Suspense fallback={<LoadingState label="Loading page" />}><Outlet /></Suspense>
        </main>
      </div>

      <nav aria-label="Quick" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-card lg:hidden">
        {BOTTOM_NAV.map((p) => {
          const n = NAV.find((x) => x.path === p)!;
          return (
            <NavLink key={p} to={p} end={p === '/'}
              className={({ isActive }) => cn('flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px]', isActive ? 'font-semibold text-primary' : 'text-muted-foreground')}>
              <n.icon className="h-5 w-5" aria-hidden />{n.label.replace('180-Day ', '')}
            </NavLink>
          );
        })}
        <button type="button" onClick={() => setOpen(true)} className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground">
          <Menu className="h-5 w-5" aria-hidden />More
        </button>
      </nav>
      <Drawer open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
