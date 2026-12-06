import {
  BarChart3, BookA, BookOpen, CalendarCheck, CalendarDays, FileText, GraduationCap, Headphones,
  Home, Languages, Layers, ListChecks, Mic, NotebookPen, PenLine, Settings, SpellCheck, Trophy, Type,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  group: 'Learn' | 'Practice' | 'Assess' | 'You';
  /** Phase in which the real page is built; undefined = implemented. */
  phase?: number;
  blurb: string;
}

export const NAV: NavItem[] = [
  { path: '/', label: 'Home', icon: Home, group: 'Learn', blurb: 'Welcome' },
  { path: '/dashboard', label: 'Dashboard', icon: BarChart3, group: 'Learn', blurb: 'Your progress, streak and revision due.' },
  { path: '/curriculum', label: '180-Day Curriculum', icon: CalendarDays, group: 'Learn', blurb: 'Six months, 24 weeks, 180 daily lessons.' },
  { path: '/lesson', label: 'Daily Lesson', icon: BookOpen, group: 'Learn', blurb: 'The 19-section lesson player.' },
  { path: '/pinyin', label: 'Pinyin Centre', icon: Languages, group: 'Learn', blurb: 'Initials, finals, tones and pronunciation.' },
  { path: '/characters', label: 'Characters', icon: Type, group: 'Learn', blurb: 'Hanzi, radicals and stroke order.' },
  { path: '/vocabulary', label: 'Vocabulary', icon: BookA, group: 'Learn', blurb: 'Trilingual vocabulary with audio.' },
  { path: '/grammar', label: 'Grammar', icon: SpellCheck, group: 'Learn', blurb: 'Grammar explained in English and Bangla.' },
  { path: '/listening', label: 'Listening Lab', icon: Headphones, group: 'Practice', blurb: 'Dialogues and discrimination drills.' },
  { path: '/speaking', label: 'Speaking Lab', icon: Mic, group: 'Practice', blurb: 'Record and compare your pronunciation.' },
  { path: '/reading', label: 'Reading', icon: FileText, group: 'Practice', blurb: 'Graded reading passages.' },
  { path: '/writing', label: 'Writing', icon: PenLine, group: 'Practice', blurb: 'Stroke-by-stroke writing practice.' },
  { path: '/flashcards', label: 'Flashcards', icon: Layers, group: 'Practice', blurb: 'Spaced-repetition review.' },
  { path: '/quiz', label: 'Daily Quiz', icon: ListChecks, group: 'Assess', blurb: 'Short daily check.' },
  { path: '/weekly', label: 'Weekly Exam', icon: CalendarCheck, group: 'Assess', blurb: 'Cumulative weekly assessment.' },
  { path: '/monthly', label: 'Monthly Assessment', icon: GraduationCap, group: 'Assess', blurb: 'End-of-month examination.' },
  { path: '/hsk-mock', label: 'HSK-Style Mock', icon: FileText, group: 'Assess', blurb: 'Unofficial practice test.' },
  { path: '/progress', label: 'Progress & Badges', icon: Trophy, group: 'You', blurb: 'Achievements and skill progress.' },
  { path: '/notebook', label: 'Notebook', icon: NotebookPen, group: 'You', blurb: 'Your personal vocabulary notes.' },
  { path: '/settings', label: 'Settings', icon: Settings, group: 'You', blurb: 'Theme and learning preferences.' },
];

export const GROUPS = ['Learn', 'Practice', 'Assess', 'You'] as const;
/** Items shown in the mobile bottom bar (the rest live in the drawer). */
export const BOTTOM_NAV = ['/', '/dashboard', '/curriculum', '/flashcards'];

export const APP_NAME = 'Mandarin Mastery 180';
/** Page title for a path, so screen-reader and history users know where they are after navigation. */
export function titleFor(pathname: string): string {
  const lesson = /^\/lesson\/(\d+)/.exec(pathname);
  if (lesson) return `Lesson, Day ${lesson[1]} | ${APP_NAME}`;
  if (pathname.startsWith('/grammar/')) return `Grammar topic | ${APP_NAME}`;
  if (pathname === '/') return `${APP_NAME} | SkillDev Academy`;
  const hit = NAV.find((n) => n.path === pathname);
  return hit ? `${hit.label} | ${APP_NAME}` : `Page not found | ${APP_NAME}`;
}
