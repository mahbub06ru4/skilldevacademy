# PROJECT_STATUS: EPS Korean Mastery 180

Last updated: 2026-12-07. Phase 4 in progress: the course now follows the Bangla self-study books; all 55 numbered lessons (6 to 60) and preliminary items 3 to 5 written as drafts (58 of 60 items; items 1 and 2 are the Hangul page).

## Decisions
- Separate static site like Chinese: source `apps/korean/`, built output copied to repo-root `korean/` (Vite base `/korean/`, HashRouter), shared engine `packages/core`. Reuse the Chinese app files (shell, lesson player, SRS, exam engine, progress, backup), not a new template.
- Master prompt replaced by the EPS Korean Mastery 180 prompt (`MASTER_PROMPT.md`).
- Original lessons and questions only until the licence question is settled (official material: Korean government licence Type 3, attribution, no modification).
- Order of sites: Chinese (live), Korean (now), then Japanese, German, Arabic. See memory.

## Phase 1: research (docs in `docs/`)
- [x] EXAM_STRUCTURE.md: regular and Special EPS-TOPIK, verified on official pages.
- [x] RESEARCH_SOURCES.md: sources, licence, limitations.
- [x] OFFICIAL_SYLLABUS_MAPPING.md: 8 themes, 60 units, preliminary section. Book 2 TOC read; Book 1 titles taken from the composition chart in the Book 2 PDF.
- [x] CURRICULUM_180_DAYS.md: draft allocation of all 60 units + 4 preliminary items across 180 days (proposal).
- [x] CONTENT_VERIFICATION.md: statuses and rules.
- [~] BANGLADESH_LEARNER_GUIDE.md: official Bangladeshi books located; contents not read.

## Not done in Phase 1
- Book 1 PDF not downloaded (203 MB at about 100 KB/s; partial file only). Resume: `curl -C - -O https://epstopik.hrdkorea.or.kr/epstopik/eps_klt/EPS-TOPIK_textbook1.zip`.
- Bangladeshi self-study books 1 and 2 (about 260 MB each): not downloaded or read.
- Open question book (.hwp files): not opened.
- Special EPS-TOPIK's 8 job categories not read.
- Official audio not downloaded (only track lists read).
- Per-unit vocabulary and grammar columns not transcribed (120 grammar points).
- BOESL notices and the HRD Korea EPS Center in Bangladesh not read beyond links.

## Needs human review
All of it: unit titles for Book 1 (English titles are ours), culture topics read from small chart cells, the 180-day allocation, and every future Korean and Bangla string.

## Phase 2: architecture and design (done, tested)
- Scaffold copied from the Chinese app (config, shell, UI components, prefs, backup, test setup); nothing Chinese-specific kept (no hanzi, pinyin, TTS).
- Design system: deep-blue primary, red accent, light/dark tokens, Inter + Noto Sans KR + Noto Sans Bengali (self-hosted, loaded after first paint).
- Navigation: 21 pages in 4 groups, mobile bottom bar and drawer. Unbuilt sections are labelled with their real phase (3 to 8).
- Pages built: Home, Dashboard (180-day tracker, streak, vocabulary, weak areas, coverage), 180-Day Curriculum (all 60 official units + 4 preliminary items by theme), Exam Format (regular and Special), Bangladesh EPS Info (links only), Settings (theme, display mode Korean / +Bangla / +Bangla+English, backup/restore), 404.
- Data models (`src/types/content.ts`): OfficialUnit, CurriculumItem, VocabularyEntry, GrammarPoint, ExamQuestion, AudioItem, ImageItem, ExamProfile, with verification status and source reference on every item.
- Data: `src/data/curriculum/official-units.ts` (60 units, 8 themes; generated from the mapping doc), `src/data/exam-config/{regular,special}-eps-topik.json` with validator.
- Persistence: IndexedDB `eps-korean-mastery-180` (lessons, srs, attempts, notebook), localStorage prefs, validated backup export and import.
- Tests: 95 pass (data, shell, QA, axe on every route and interactive states, contrast). Typecheck, build, validate (0 errors, 2 warnings), budget (entry 102 KB gzip) pass.
- Real browser (dev server): axe incl. colour contrast, light and dark, 23 routes: 0 violations; no page overflow at 346 and 768 px; Hangul and Bangla render.

## Not done / known gaps (Phase 2)
- No lessons, vocabulary, grammar, questions, audio or images exist. Dashboard shows honest zeros.
- Bangla strings are few (one tagline) and unreviewed. Korean tagline is ours and unreviewed.
- Exam Format table scrolls sideways inside its card at 346 px (page itself does not overflow).
- Production build not yet served under /korean/ and not deployed (no `korean/` folder at the repo root). Nothing committed.
- Unit-level vocabulary/grammar lists, Book 1 PDF, Bangladeshi books and the open question book are still unread (Phase 1 gaps).
- Core curriculum validator in packages/core is still Chinese-shaped (180 days, 24 weeks); Korean does not use it yet.

## Phase 3: Hangul foundation (done, tested; code in `src/features/hangul/`)
- [x] Page `/hangul` with 5 tabs: Letters (19 consonants, 21 vowels), Syllable blocks (live builder), Batchim and sound changes (7 finals, double finals, 5 sound-change rules), Words (20), Practice and check.
- [x] Engine: Unicode compose/decompose, Revised Romanization of syllables and words; all 19 x 21 x 28 combinations tested.
- [x] Exercises: 4 practice sets of 10 plus a 20-question Hangul check; seeded, reproducible, one correct answer each (tested over 30 seeds per set). Attempts saved as `hangul-<set>`; dashboard shows best check score and sets tried.
- [x] Tests: 106 pass. Real browser: axe (including colour contrast) clean on all 5 tabs in light and dark; no overflow at 346 px.
- Checks: tsc, build, validate (0 errors), budget (entry JS 102 KB gzip of 146).

## Not done / known gaps (Phase 3)
- No recorded audio, so no listening or sound-recognition exercises. No browser speech.
- No stroke-order animation (no verified stroke data). Writing practice is syllable building by selection, not typing.
- The Hangul I/II/III split is ours; not checked against Book 1 (unread). Greetings prep item not covered.
- All Bangla hints and the sound-change examples are unreviewed; need a Korean teacher and a Bangla reviewer.
- Practice pass mark of 70% is unofficial.

## Phase 4: Book 1 daily-life curriculum (partial by design: lessons 6 to 60 of 6 to 60)
- [x] Lesson schema (`src/data/lessons/`), shared builders, and a validator that fails the build (`npm run validate`): Hangul-only Korean, Bangla present, one correct answer, explanations, draft status, unit ids exist.
- [x] Units 1 (자기소개), 2 (생활용품), 3 (위치와 장소): 12 words, 2 grammar points, 2 dialogues, 8 practice questions each (36 words, 6 grammar points, 6 dialogues, 24 questions). Original content, all `draft`.
- [x] Pages: `/lesson` (Book 1 list, 27 units say "Not written yet"), `/lesson/:unit` (objectives, vocabulary, grammar, conversations, unit check), `/vocabulary`, `/grammar`, `/quiz` (10 questions, stable for the day). Display toggle (Korean / + Bangla / + English) respected.
- [x] Completion needs 70% in the unit check (practice mark, unofficial). Unit n is saved as plan day 10 + 2(n-1) (draft plan: 9 preliminary days first). `/weekly` moved to Phase 8.
- [x] Tests: 114 pass (data, validator, UI flows, axe on every page). Real browser: axe with contrast clean in light and dark, no overflow at 346 px.

## Not done / known gaps (Phase 4)
- 27 of 30 Book 1 units have no lesson. Book 1 PDF is still unread (download incomplete), so vocabulary and grammar are our own selection, not the textbook's lists, and are not matched to its 120 grammar points.
- All Korean, Bangla and English text is a draft needing a Korean teacher and a Bangla reviewer. Unit 1 grammar notes and the example names (Rahim, Sumi) are ours.
- No audio, no listening or pronunciation items, no reading-skill passages beyond short dialogue questions.
- Weekly, monthly, flashcards (SRS) and notebook come later; Daily quiz results show in `quiz-daily` attempts only.
- Nothing for Korean is committed; production build not served under /korean/ and not deployed.

## Edition decision (owner, 2026-12-07): follow the Bangla self-study books
- [x] Course map is now `src/data/curriculum/bd-edition.ts`: items 1 to 5 (preliminary) and lessons 6 to 60, with Korean titles and grammar from the books' own contents and chart; English titles and themes are ours. The 2024-edition list stays in `official-units.ts` as reference only (shown in a collapsed section on the Curriculum page).
- [x] Old drafts (units 1 to 3, built from the 2024 chart) removed. New original drafts for **lesson 6 (입니다/입니까), 7 (이/가, 이에요/예요), 8 (-아요/어요, 에)** with the same shape: 12 words, 2 grammar points, 2 dialogues, 8 questions each. Grammar matches the book's chart (tested).
- [x] Draft calendar: lessons placed on teaching days only (never on revision or assessment days); months hold 8, 12, 10, 12, 12, 1 lessons. Lesson and Curriculum pages, dashboard total (60) and Home updated.
- [x] New page `/bangla-korean`; audit in `docs/BANGLA_BOOKS_AUDIT.md`.
- [x] Tests 127 pass; real-browser axe (with contrast) clean on 8 pages in light and dark, no overflow.

## Not done / known gaps (edition switch)
- Preliminary items 3 to 5 (l03 to l05) are written as drafts; the books print no grammar column for them, so their two grammar points each are our own teaching focus (classroom requests, greetings and the formal ending as set phrases, wishes and 에 with days). Lessons 51 to 60 print no grammar column in the Bangla books, so their two grammar points each are our own teaching focus taken from the lesson titles; lessons 51 to 58 are language-only (no legal facts, rules, fees or deadlines) and lessons 59 and 60 teach only warning and call-for-help words, no first-aid method. Per-lesson vocabulary lists are not extracted from the books (the chart prints only topic labels); words in lessons 6 to 60 are our selection for the stated topics.
- The books' body pages (dialogues, vocabulary, exercises) and Book 2 beyond contents are unread in detail. Bangla in the PDF text layer is garbled, so no Bangla was copied.
- Whether the Bangla books carry the same no-modification licence is unconfirmed.
- Hangul I and II: the Hangul page has not been compared with the books' pages 22 to 59.
- Everything is draft and needs Korean and Bangla review. No audio.

## Next: lessons 9 to 30 (rest of Book 1), then Phase 5 (Book 2, lessons 31 to 60)

## Assessment pages (built 2026-12-07, not yet deployed)
- [x] `/weekly`: 24 weekly tests (10 questions each, 8 in week 1) built from the lessons taught in that week's plan days; weeks 22 to 24 and month-6 padding use earlier lessons. Saved as `exam-asm-wN`.
- [x] `/monthly`: 6 monthly assessments (20 questions: up to 14 from the month's lessons, the rest from earlier months). Saved as `exam-asm-mN`.
- [x] `/exam`: 5 reading-section practice papers, 20 questions in 25 minutes (6 vocabulary, 8 grammar, 6 reading), no feedback until hand-in, auto hand-in at time-out, marks estimated out of 50 (unofficial). Saved as `exam-mock-reading-N`; the dashboard counts them as practice exams.
- Limits: no listening section (no audio); no official reading passages or pictures; the reading pool is only the 58 short reading questions of the lessons, so papers repeat questions across papers; all questions are our own drafts. Sets are deterministic (same every time).
- Still not built: Listening, Reading, Picture Learning, Workplace Korean, Safety, Flashcards, Progress and Badges, Notebook.

## Flashcards
`/flashcards`: spaced repetition over the 696 lesson words (`src/features/flashcards`). SM-2 style scheduler with Again/Hard/Good/Easy; cards saved in the `srs` store as `vocab:<id>` (already counted by the dashboard and the backup). Sessions: due cards first, then up to 10 new words in lesson order, optionally limited to one lesson; "Again" cards return in the same session. Limits: no audio, text cards only (no pictures), intervals are our own scheduler choice, all words are unreviewed drafts. Not deployed yet.

## Notebook
`/notebook` (`src/features/notebook`): personal notes in the `notebook` store (already in backup/restore). Add, edit, search, delete with inline confirmation. A note may name a Korean word; if it matches a lesson word its Bangla/English meaning is shown. Limits: text only, no tags or folders, local to one browser. Not deployed yet.

## Progress & Badges
`/progress` (`src/features/progress/badges.ts`, `ProgressPage.tsx`): 6 skill bars and 17 milestone badges computed from saved lessons, attempts, flashcards and notes. Pass mark 70% is our own. Badges are motivation only, not certificates. The dashboard's syllabus card now shows the real written count (58) and links here. Fixed a race in the flashcards test and added a double-click guard on grading. Not deployed yet.

## Reading, Workplace Korean, Safety
`/reading`, `/workplace`, `/safety` (`src/features/topics`): fixed 10-question sets cut from the existing lesson questions, no new content. Reading = the 59 reading-skill questions (dialogue/notice comprehension) from all lessons. Workplace = lessons 36-47 and 50 (104 questions, 156 words). Safety = lessons 48, 49, 59, 60 (32 questions, 48 words); the page says it is language practice, not safety training, and explains no safety-sign meaning. Laws and pay (lessons 51-58) are in none of these. Attempts are saved as `topic-<name>-set<N>`. Limits: no real notices, signs, schedules or pictures yet; no audio. Not deployed yet.

## Content review, pass 1
See docs/CONTENT_REVIEW_PASS_1.md. Assistant-led read of all Korean/English and all vocabulary Bangla: 14 fixes (one unsafe safety example, two romanization errors, translation and speaker errors, Bangla glosses) and a flashcard de-duplication. All content is still `draft`; native Korean and Bangla review is still needed. Not deployed yet.

## Final month (days 151-180)
`/final` (plan + readiness report) and `/errors` (open mistakes, retry, weak-area quiz) in `src/features/final`. Day plan in `plan.ts`. Quiz and exam attempts now also save `rightIds` (optional new field on `QuizAttempt` in packages/core) so a later right answer clears a mistake; older attempts can add mistakes but not clear them, and give no per-lesson accuracy. Limits: papers reuse the same 59 reading and 464 total questions, no listening, report is a summary of practice and not a prediction, days 153-179 use existing content only. Not deployed yet.
