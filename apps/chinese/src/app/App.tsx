import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from '@/app/AppShell';
import { NAV } from '@/app/nav';
import { Home } from '@/pages/Home';
import { ComingSoon } from '@/pages/ComingSoon';
import { NotFound } from '@/pages/NotFound';

const Curriculum = lazy(() => import('@/pages/Curriculum').then((m) => ({ default: m.Curriculum })));
const LessonEntry = lazy(() => import('@/pages/LessonEntry').then((m) => ({ default: m.LessonEntry })));
const LessonPage = lazy(() => import('@/pages/LessonPage').then((m) => ({ default: m.LessonPage })));
const PinyinCentre = lazy(() => import('@/features/pinyin/PinyinCentre').then((m) => ({ default: m.PinyinCentre })));
const CharactersPage = lazy(() => import('@/features/hanzi/CharactersPage').then((m) => ({ default: m.CharactersPage })));
const GrammarIndex = lazy(() => import('@/features/grammar/GrammarPages').then((m) => ({ default: m.GrammarIndex })));
const GrammarTopicPage = lazy(() => import('@/features/grammar/GrammarPages').then((m) => ({ default: m.GrammarTopicPage })));
const VocabularyPage = lazy(() => import('@/features/vocabulary/VocabularyPage').then((m) => ({ default: m.VocabularyPage })));
const ListeningLab = lazy(() => import('@/features/listening/ListeningLab').then((m) => ({ default: m.ListeningLab })));
const SpeakingLab = lazy(() => import('@/features/listening/SpeakingLab').then((m) => ({ default: m.SpeakingLab })));
const Flashcards = lazy(() => import('@/features/practice/Flashcards').then((m) => ({ default: m.Flashcards })));
const ReadingPage = lazy(() => import('@/features/practice/ReadingPage').then((m) => ({ default: m.ReadingPage })));
const WritingPage = lazy(() => import('@/features/practice/WritingPage').then((m) => ({ default: m.WritingPage })));
const AssessmentsPage = lazy(() => import('@/features/assess/AssessmentsPage').then((m) => ({ default: m.AssessmentsPage })));
const Dashboard = lazy(() => import('@/features/progress/Dashboard').then((m) => ({ default: m.Dashboard })));
const Notebook = lazy(() => import('@/features/progress/Notebook').then((m) => ({ default: m.Notebook })));
const ProgressPage = lazy(() => import('@/features/progress/ProgressPage').then((m) => ({ default: m.ProgressPage })));
const Settings = lazy(() => import('@/pages/Settings').then((m) => ({ default: m.Settings })));

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/lesson" element={<LessonEntry />} />
        <Route path="/lesson/:day" element={<LessonPage />} />
        <Route path="/pinyin" element={<PinyinCentre />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/vocabulary" element={<VocabularyPage />} />
        <Route path="/grammar" element={<GrammarIndex />} />
        <Route path="/grammar/:slug" element={<GrammarTopicPage />} />
        <Route path="/listening" element={<ListeningLab />} />
        <Route path="/speaking" element={<SpeakingLab />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/reading" element={<ReadingPage />} />
        <Route path="/writing" element={<WritingPage />} />
        <Route path="/quiz" element={<AssessmentsPage kind="quiz" />} />
        <Route path="/weekly" element={<AssessmentsPage kind="weekly" />} />
        <Route path="/monthly" element={<AssessmentsPage kind="monthly" />} />
        <Route path="/hsk-mock" element={<AssessmentsPage kind="hsk-mock" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/notebook" element={<Notebook />} />
        <Route path="/settings" element={<Settings />} />
        {NAV.filter((n) => n.phase).map((n) => (
          <Route key={n.path} path={n.path} element={<ComingSoon item={n} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
