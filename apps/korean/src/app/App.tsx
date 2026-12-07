import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from '@/app/AppShell';
import { NAV } from '@/app/nav';
import { Home } from '@/pages/Home';
import { ComingSoon } from '@/pages/ComingSoon';
import { NotFound } from '@/pages/NotFound';

const Curriculum = lazy(() => import('@/pages/Curriculum').then((m) => ({ default: m.Curriculum })));
const HangulPage = lazy(() => import('@/features/hangul/HangulPage').then((m) => ({ default: m.HangulPage })));
const LessonIndex = lazy(() => import('@/features/lessons/LessonPages').then((m) => ({ default: m.LessonIndex })));
const LessonPage = lazy(() => import('@/features/lessons/LessonPages').then((m) => ({ default: m.LessonPage })));
const VocabularyPage = lazy(() => import('@/features/lessons/ReferencePages').then((m) => ({ default: m.VocabularyPage })));
const GrammarPage = lazy(() => import('@/features/lessons/ReferencePages').then((m) => ({ default: m.GrammarPage })));
const QuizPage = lazy(() => import('@/features/lessons/ReferencePages').then((m) => ({ default: m.QuizPage })));
const WeeklyPage = lazy(() => import('@/features/assess/AssessPages').then((m) => ({ default: m.WeeklyPage })));
const MonthlyPage = lazy(() => import('@/features/assess/AssessPages').then((m) => ({ default: m.MonthlyPage })));
const ExamPage = lazy(() => import('@/features/assess/AssessPages').then((m) => ({ default: m.ExamPage })));
const FlashcardsPage = lazy(() => import('@/features/flashcards/FlashcardsPage').then((m) => ({ default: m.FlashcardsPage })));
const NotebookPage = lazy(() => import('@/features/notebook/NotebookPage').then((m) => ({ default: m.NotebookPage })));
const ProgressPage = lazy(() => import('@/features/progress/ProgressPage').then((m) => ({ default: m.ProgressPage })));
const ReadingPage = lazy(() => import('@/features/topics/TopicPages').then((m) => ({ default: m.ReadingPage })));
const WorkplacePage = lazy(() => import('@/features/topics/TopicPages').then((m) => ({ default: m.WorkplacePage })));
const SafetyPage = lazy(() => import('@/features/topics/TopicPages').then((m) => ({ default: m.SafetyPage })));
const FinalPage = lazy(() => import('@/features/final/FinalPage').then((m) => ({ default: m.FinalPage })));
const ErrorsPage = lazy(() => import('@/features/final/ErrorsPage').then((m) => ({ default: m.ErrorsPage })));
const BanglaKorean = lazy(() => import('@/pages/BanglaKorean').then((m) => ({ default: m.BanglaKorean })));
const Dashboard = lazy(() => import('@/features/progress/Dashboard').then((m) => ({ default: m.Dashboard })));
const EpsInfo = lazy(() => import('@/pages/EpsInfo').then((m) => ({ default: m.EpsInfo })));
const ExamFormat = lazy(() => import('@/pages/ExamFormat').then((m) => ({ default: m.ExamFormat })));
const Settings = lazy(() => import('@/pages/Settings').then((m) => ({ default: m.Settings })));

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/lesson" element={<LessonIndex />} />
        <Route path="/lesson/:unit" element={<LessonPage />} />
        <Route path="/vocabulary" element={<VocabularyPage />} />
        <Route path="/grammar" element={<GrammarPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/weekly" element={<WeeklyPage />} />
        <Route path="/monthly" element={<MonthlyPage />} />
        <Route path="/exam" element={<ExamPage />} />
        <Route path="/reading" element={<ReadingPage />} />
        <Route path="/workplace" element={<WorkplacePage />} />
        <Route path="/safety" element={<SafetyPage />} />
        <Route path="/final" element={<FinalPage />} />
        <Route path="/errors" element={<ErrorsPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/notebook" element={<NotebookPage />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
        <Route path="/bangla-korean" element={<BanglaKorean />} />
        <Route path="/hangul" element={<HangulPage />} />
        <Route path="/eps-info" element={<EpsInfo />} />
        <Route path="/exam-format" element={<ExamFormat />} />
        <Route path="/settings" element={<Settings />} />
        {NAV.filter((n) => n.phase).map((n) => (
          <Route key={n.path} path={n.path} element={<ComingSoon item={n} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
