# PROJECT_STATUS: Mandarin Mastery 180

Last updated: Phase 13 complete: committed (e4e6241), pushed, live at skilldevacademy.khoozo.com/chinese/

## Decisions
- Four separate sites (chinese, japanese, korean, german) sharing `../packages/core` (types, validators; engines move there as they are built).
- Deployment option A: commit built output (decided: default; confirm at Phase 13). Vite `base` = `/chinese/`, HashRouter.
- Audio: browser zh-CN TTS fallback only, clearly labelled; no recordings/MP3s exist yet.
- Core is consumed via a Vite/tsconfig alias (`@skilldev/core`), not npm workspaces, so the root site's `package.json` is untouched.

## Phase 1: done (tested)
- [x] Vite + React 18 + TypeScript + Tailwind 3 scaffold, HashRouter, Home/NotFound pages
- [x] Folder structure, shadcn `components.json`, `cn` util
- [x] Shared types and content validator (`packages/core`)
- [x] IndexedDB layer (`src/lib/db.ts`) and localStorage prefs (`src/lib/prefs.ts`), written but not yet exercised in a browser
- [x] `npm run validate` over empty content; 5 unit tests for the validator; typecheck and production build pass

## Not done / known gaps
- No curriculum, vocabulary, audio or stroke data exists. Nothing is claimed as official HSK data.
- No shadcn components installed yet; design system is Phase 2.
- No GitHub Actions workflow or committed build (Phase 13).
- IndexedDB code has no tests yet (needs a browser or fake-indexeddb, Phase 11).
- Validator lacks Chinese-specific checks (tone-mark/Pinyin consistency): Phase 3/5.

## Phase 2: done (tested)
- [x] Design tokens (light/dark CSS variables, deep red + restrained gold), self-hosted OFL fonts (Inter, Noto Sans SC, Noto Serif SC, Noto Sans Bengali)
- [x] UI primitives: Button/LinkButton styles, Card, Badge, Progress, Loading/Empty/Error states
- [x] Responsive shell: sticky header, desktop sidebar, mobile bottom bar + focus-trapped drawer, skip link, focus-on-navigate
- [x] Navigation for all 20 required pages. Only Home and Settings are real; the other 18 show an honest "Not built yet (Phase N)" status page
- [x] Theme (light/dark/system) and explanation-language preferences, persisted in localStorage; real Settings page
- [x] Tests: 12 passing (shell, nav, 404, theme persistence, drawer open/Escape, settings). Typecheck and build pass
- [x] Manual browser check: no horizontal overflow at 375px on 4 routes; dark and light themes render; drawer opens

## Not done / known gaps (Phase 2)
- Not verified: tablet widths, real screen-reader behaviour, measured colour contrast (tokens chosen for AA but not audited with a tool)
- Fonts add ~225 kB CSS plus lazily loaded woff2 subsets; performance tuning is Phase 12
- shadcn/ui CLI components not used; primitives are hand-written in the shadcn style
- 18 pages are status stubs by design; no learning content exists yet

## Phase 3: done (tested)
- [x] Curriculum schema + `validateCurriculum` in `packages/core` (180 days, 6 months, 24 weeks, sequential prerequisites, 60-90 min, assessment references, Bangla titles, required-topic coverage per month)
- [x] Hand-authored plan `content/curriculum/curriculum-plan.mjs` -> generated `curriculum.json` via `npm run build:curriculum` (a test fails if they drift apart)
- [x] Structure: each week = 5 lessons + revision day + assessment day; weeks 4/8/.../24 add the cumulative monthly exam; Days 169-180 = consolidation, 2 mock exams, final exam
- [x] 24 weekly + 6 monthly (cumulative) + 2 mock + 1 final assessments defined, each tied to a day and coverage range
- [x] Measurable outcomes for every month (3) and week (2)
- [x] Real read-only Curriculum page (lazy-loaded, Bangla titles, months/weeks/days). 22 tests pass, typecheck and build pass; browser check at 375px: no overflow, 180 days listed

## Not done / known gaps (Phase 3)
- The plan is authored by me and NOT reviewed by a Mandarin teacher (`reviewStatus: needs-review`); Bangla month/week titles also need native review
- Official references (GF 0025-2021, HSK 3.0 syllabus, CPT framework) are `to-verify`: no source files imported, so no HSK level, word-list or grammar mapping exists. Do not add one without the official data
- Daily titles are English only; Bangla day titles arrive with lesson content (Phase 4)
- Days contain a title, skills and an objective only: no vocabulary, exercises or audio yet
- The weekly "completion" gate and quiz criteria are defined in Phase 4

## Phase 4: done (tested)
- [x] Lesson model in `packages/core`: bilingual (`Bi`) 19-section `Lesson`, three question kinds (mcq, typed, order) with verified answer keys, `checkAnswer`, `evaluateCompletion`, `lessonStatus`/`currentDay`
- [x] Completion rule: a lesson completes only when all 18 study sections are opened, listening+reading+writing >= 60% correct, speaking self-check ticked, and the completion assessment >= 70%. Opening a lesson never completes it
- [x] Sequential progression: Day N opens when Day N-1 is complete; completed lessons stay open for revision; days without authored content show an honest "not written yet" state and cannot be completed
- [x] Lesson player (`/lesson`, `/lesson/:day`): section stepper (desktop) / selector (mobile), per-question validation, explanations, retry for practice, single-attempt assessment with retake, progress saved to IndexedDB
- [x] Trilingual vocabulary cards: Hanzi, Pinyin, tones, English, Bangla, Bangla sound guide (marked supplementary), category, example sentence with audio, review badge
- [x] Pinyin helpers: tone detection, numbered-to-marked conversion with correct mark placement, answer normalisation (typed "han4zi4" == "hànzì")
- [x] Audio: recording via manifest first, else labelled synthetic zh-CN browser voice with a slow button, else explicit "audio unavailable"; never English substitution. Manifest is empty, so all audio is the synthetic fallback
- [x] Authored lessons Days 1-3 (Welcome; tones; simple finals) and 15 vocabulary items, generated from `content/lessons/source/*.mjs` (`npm run build:lessons`; sync tested)
- [x] Validators: generic (19-section completeness, answer keys, order-question sanity, audio refs, duplicates) plus Mandarin-specific (Pinyin uses tone marks, syllable count = character count, declared tones match marks, Bangla script present)
- [x] Tests: 43 passing, including a full Day 1 completion flow against fake IndexedDB (locked Day 2, wrong answers cannot complete, correct flow completes, persists, unlocks Day 2). Typecheck, build and validate pass (0 errors)
- [x] Browser check at ~346px: no horizontal overflow across 7 sections; fixed a heading bug (English/Bangla title ran together)

## Not done / known gaps (Phase 4)
- Only Days 1-3 are authored (3 of 180). Day 4 onward is blocked until written. Remaining 177 lessons need authoring and review in later phases
- All lesson text, vocabulary, Bangla and Bangla sound guides are `needs-review`: not checked by a Mandarin teacher or native Bangla speaker. The Bangla pronunciation guide for e and u/ü sounds is especially approximate
- No recorded audio exists (0 manifest entries). Synthetic voice quality varies; tested only that the fallback path and the unavailable message exist, not how any real voice sounds, and a listening quiz's answers depend on the voice saying the right tone (single-character TTS may be unreliable)
- Speaking exercise is a self-report checkbox; recording arrives in Phase 5/8; no pronunciation scoring exists or is claimed
- Writing exercise is typed (IME) only; stroke-order writing is Phase 6
- Quiz/assessment attempts are not yet saved to the `attempts` store (only best assessment score on the lesson); dashboard/stats are Phase 11
- Not verified: tablet widths, screen-reader behaviour, desktop sidebar layout in a real browser (jsdom only), keyboard-only walk-through

## Phase 5: done (tested)
- [x] Verified-structure Pinyin dataset (`content/pinyin/pinyin.mjs` -> `pinyin.json`, `npm run build:pinyin`, sync tested): 21 initials in 6 articulation groups with IPA and example characters; 36 finals in 5 groups with zero-initial (y/w) spelling; spelling rules (y/w, ü after j q x, iu/ui/un, apical i, tone-mark placement); 4 tones + neutral; 6 same-syllable tone sets; 10 minimal pairs; all 16 tone combinations; third-tone, 不 and 一 sandhi; 10 common mistakes. English + Bangla throughout
- [x] y and w handled as spelling conventions, not initials
- [x] Dataset validator (`validatePinyinData`): checks tone marks vs declared tones, syllable counts, example/initial/final agreement, every example syllable exists in the syllable table, every listed syllable decomposes into a known initial + final and re-spells identically, all 16 tone pairs present
- [x] Pinyin Learning Centre (`/pinyin`): tabs for Initials, Finals, Syllable builder, Tones, Tone combinations and changes, Common mistakes, Listening drill, Record yourself (keyboard-navigable tablist)
- [x] Interactive tone visualisation: SVG pitch contours on the 5-level scale drawn from data, with Trace animation (respects reduced motion); compare the same syllable in four tones; "Play all four in order"
- [x] Syllable builder: choose initial/final/tone -> spelled and tone-marked syllable, validity against the common-syllable table, honest "no audio example" when no verified character exists
- [x] Listening drill: 10 questions built from verified pairs/tone sets, answer validation, explanation, score saved to IndexedDB `attempts`
- [x] Recorder: microphone requested only when Record is pressed; handles denied/unsupported; playback, delete, auto-stop at 30 s, tracks released; recording never leaves the device; explicitly not scored. Also added to the lesson Speaking section
- [x] Slow playback: "Slow" button on every audio control uses a learner setting (0.5x/0.6x/0.75x in Settings); uses audio element `preservesPitch` for files and the speech-synthesis rate for the fallback voice; sequence playback that can be cancelled
- [x] Tests: 67 passing (dataset validity, syllable rules, drill builder, UI tabs/builder/drill/keyboard nav, audio rate and no-voice behaviour with a mocked speech engine, recorder permission flows). Typecheck, build, validate pass (0 errors)
- [x] Browser check at ~346px: no horizontal overflow in any of the 8 tabs; contour charts render; tab bar scrolls inside its own container

## Not done / known gaps (Phase 5)
- All Pinyin content (including Bangla text and the IPA) is `needs-review`; the syllable table is "common syllables", not an exhaustive official list, and a rare real syllable may be reported as "not in the table"
- Audio is still the synthetic browser voice (no recorded MP3s). Isolated single characters can be mispronounced by a voice, so the listening drill and tone comparison are only as reliable as that voice. Not verified with a real Chinese voice (the test browser had none), only with a mocked engine
- Actual microphone capture was not exercised in a real browser (would trigger a real permission prompt); covered by mocked-API tests only
- Slow playback "without changing pitch" is browser-dependent and unverified by ear
- No automated pronunciation scoring exists and none is claimed
- Not verified: tablet widths, screen-reader behaviour, true keyboard-only walk-through

## Phase 6: done (tested)
- [x] Stroke data: 41 characters copied verbatim from hanzi-writer-data 2.0.1 (Make Me a Hanzi, Arphic Public License) into `public/data/strokes/<codepoint>.json`, with `ARPHICPL.TXT` alongside. No stroke was drawn by hand
- [x] Character dataset (`content/hanzi/characters.mjs` -> `characters.json`, `npm run build:hanzi`): pinyin, English/Bangla meaning, components where sure; all `needs-review`
- [x] Validator `validateHanzi`: authored stroke count must equal the dataset's; every character has data; licence file present; Pinyin agrees with course vocabulary; stroke-type examples exist. Covers every character of Day 1-3 vocabulary (tested)
- [x] Characters page (`/characters`): picker, animated stroke order (reduced-motion aware), numbered start points, trace practice with per-stroke check of position, direction and order, hint, restart, saved attempt (`hanzi-practice-<char>`), 4 basic stroke types and 6 order rules shown from real data
- [x] Tests: 78 passing (includes tracing every stroke of all 41 characters, reverse-direction and wrong-order rejection, UI practice flow). Typecheck, build, validate pass (0 errors)
- [x] Browser check: real mouse drag accepted stroke 1 of 人; animation progresses; no overflow at 346px

## Not done / known gaps (Phase 6)
- Only 41 characters; the other ~180-day characters come with later lessons. Stroke names (点, 提, 钩, 折) and radicals/structure are not annotated per character; components are listed only where certain. Not claimed to follow any official character list
- Stroke checking is approximate and pointer-only; there is no keyboard way to draw (Watch tab and Hint are the alternatives). Not tested on a real touch device. It does not grade handwriting quality
- Character meanings/Bangla/components awaiting expert review
- Licence: Arphic PL requires keeping the licence text with the data (done); a legal check is advisable before commercial use

## Phase 7: done (tested)
- [x] Vocabulary Academy (`/vocabulary`): all authored words (15, Days 1-3) with Pinyin, English, Bangla, Bangla sound guide, example sentence and audio; search over characters, Pinyin (with or without tones), English and Bangla; category filter; empty state
- [x] Grammar Academy (`/grammar`, `/grammar/:slug`): 6 beginner topics (word order, 是, 吗 questions, 不 negation, 的 possession, 很 + adjectives). Each has definition, purpose, structure, rules, exceptions/limits, 3-4 correct examples (Pinyin, English, Bangla, audio), incorrect examples with corrections and reasons, common mistakes, and 3 exercises (mcq/order) with feedback and a saved score (`grammar-<id>` attempts)
- [x] Source `content/grammar/grammar.mjs` -> `grammar.json` (`npm run build:grammar`, sync tested)
- [x] `validateGrammar`: required parts present, Bangla in Bangla script, Pinyin format, Pinyin must split into exactly as many known syllables as Chinese characters, incorrect != corrected, question keys valid (core `validateQuestion`), unique ids, stays needs-review
- [x] Tests: 90 passing (answer keys accepted/wrong answers rejected for every exercise, validator negative cases, UI flow with feedback and saved score, vocabulary search). Typecheck, build, validate pass (0 errors). Browser check at 346px: no overflow on /grammar, a topic, /vocabulary

## Not done / known gaps (Phase 7)
- Vocabulary is only the 15 words of Days 1-3. 180 days of vocabulary arrive with the lessons; there is no HSK-level word list (official list not obtained)
- Grammar covers 6 foundational patterns only (not the full 180-day grammar plan). Grammar example words (e.g. 学生, 老师, 茶) are not yet in the vocabulary list
- Syllable check is lenient (it confirms the Pinyin can split into the right number of known syllables, not that each character's reading is right); correctness of Pinyin/Bangla depends on expert review
- All grammar and Bangla text is `needs-review`
- Not yet: flashcards/spaced repetition (Phase 9), vocabulary mastery stats (Phase 11)

## Phase 8: done (tested)
- [x] Dialogue dataset (`content/listening/dialogues.mjs` -> `dialogues.json`, `npm run build:dialogues`): 3 beginner dialogues (13 lines) with Pinyin, English, Bangla and 3 comprehension questions each; all `needs-review`
- [x] `validateDialogues`: Pinyin splits into the right syllable count, two speakers, >=3 questions, skill `listening`, audio ids must exist in the manifest (missing audio = warning, not hidden)
- [x] Listening Laboratory (`/listening`): choose a dialogue; play whole dialogue (normal or slow); stop; per-line Play/Slow, Repeat x3, syllable-by-syllable; transcript hidden by default (listen first); comprehension questions with feedback and a saved score; Tone discrimination tab reuses the Pinyin drill
- [x] Speaking Laboratory (`/speaking`): 13 practice lines; model audio, permission-gated recorder, honest 3-point self-check saved to `speaking-<line>` attempts. No pronunciation scoring exists or is claimed
- [x] Audio resolution unchanged and tested: recorded file first, then labelled synthetic zh voice, else explicit "nothing can be played". An English voice is never used for Chinese (tested)
- [x] `npm run audio:plan` writes `content/audio-plan.csv`: every word, example, dialogue line and grammar example (67 items) with the proposed id and `public/audio/<folder>/<id>.mp3` path; shows 0 recorded
- [x] Tests: 101 passing. Typecheck, build, validate pass (0 errors). Browser check at 346px: no overflow on /listening and /speaking; this browser has 18 zh voices

## Not done / known gaps (Phase 8)
- NO recorded audio exists: all 67 items rely on the device's synthetic voice, whose quality and tones vary by device and were not judged by ear. To add real audio: record per `audio-plan.csv`, drop MP3s in `public/audio/*`, add entries to `content/audio-manifest.json`, set `audioId`s, run `npm run validate`
- Syllable-by-syllable plays isolated characters, which a synthetic voice may pronounce unnaturally (labelled in the UI)
- Dialogue transcripts/Pinyin/Bangla not yet reviewed by experts; only 3 dialogues (a start, not a listening curriculum)
- Real microphone capture still only tested with mocks; recordings are not saved between visits (by design)
- No "listening score" aggregation yet (dashboard is Phase 11); speaking history is saved but not displayed

## Phase 9: done (tested)
- [x] Spaced repetition (`src/features/practice/srs.ts`): simplified SM-2 scheduler (Again = back in 10 min, ease floor 1.3; Good 1 day, 3 days, then x ease; Hard/Easy variants), pure and unit-tested; schedules persist in IndexedDB `srs`
- [x] Flashcards (`/flashcards`): Words deck (15) and Characters deck (41); due/new/started/well-known counts; Chinese-first or meaning-first; audio; keyboard (Space reveals, 1-4 grade); Again cards requeue in the session; session summary
- [x] Exercise dataset (`content/exercises/exercises.mjs` -> `exercises.json`, `npm run build:exercises`): translation (typed; characters or Pinyin with marks/numbers), fill-in-the-gap, error correction - 17 questions
- [x] `validateExercises` cross-checks against the validated grammar data: every translation answer and every filled blank must be a validated course sentence; Pinyin answers must equal the validated reading; distractors must not also be valid; error-correction answers must be a grammar-data correction and include the learner error
- [x] Writing page (`/writing`): the 3 exercise sets plus the writing tasks of each authored lesson; answers validated with explanations, saved scores, "Practise again". Link to stroke-order practice for character writing
- [x] Reading page (`/reading`): the passages of the authored lessons (Days 1-3), Pinyin toggle, translation hidden until asked, audio, scored questions
- [x] Tests: 115 passing (scheduler maths, session building, answer normalisation, validator negative cases, keyboard review flow, requeue, persistence, summary, writing/reading UI). Typecheck, build, validate pass (0 errors). Browser check at 346px: no overflow on /flashcards, /writing, /reading; flashcard session starts

## Not done / known gaps (Phase 9)
- Content is small: 15 words + 41 characters in flashcards, 3 reading passages, 17 sentence exercises. More arrive with lessons
- Free-form writing is not auto-graded (no reliable way); translation accepts only the listed answers, so a correct but different sentence is marked wrong (the feedback shows the expected answer)
- No sentence-level or vocabulary SRS for example sentences yet; flashcard stats are not on a dashboard yet (Phase 11). No "mastery" claims are made from SRS data
- Interval constants are standard defaults and not tuned on learner data
- Not verified: real-device touch use, screen-reader behaviour, a real multi-day review cycle (schedule maths is unit-tested only)
- All content is `needs-review`

## Phase 10: done (tested)
- [x] Assessment engine (`src/features/assess/engine.ts`): question bank built from the authored lesson questions (listening, reading, writing, quiz), grammar exercises, dialogue questions and exercise sets (85 unique questions). Lesson completion assessments are excluded so they stay unseen. Deterministic seeded selection rotating through skills; exams built from the curriculum plan's own assessment entries
- [x] Exam runner: no marking until Submit (answers only "recorded", one attempt per question); optional countdown (mock 30 min, final 45 min) that auto-submits at zero (self-enforced in the browser); unanswered = 0
- [x] Transparent results: score/max/%, practice pass mark 70% (this course's own, stated as unofficial), per-skill table, "what to review" links built from the questions actually missed, full question review with correct answers and explanations; attempt saved with per-skill detail and wrong-question ids
- [x] Pages: Daily quiz (`/quiz`, 10 mixed questions), Weekly exams (`/weekly`, 24 from the plan), Monthly assessments (`/monthly`, 6), HSK-style mock exams (`/hsk-mock`, mocks + final), each showing attempts and best score. An exam is offered only if >=5 authored questions exist AND a lesson from its own period exists (so cumulative Month 2-6 exams are not offered on Month 1 content). Now: Week 1 and Month 1 (partial: Days 1-3 only, shown as "3 of 7") plus daily quiz and mocks
- [x] Mock/final labelled "unofficial", no HSK level claimed or predicted; titles from the plan say "unofficial, HSK-style" (tested)
- [x] Tests: 129 passing (bank integrity, determinism, skill balance, availability rules, ordering, scoring and the exact 70% boundary, no-feedback-before-submit, saved detail, timer auto-submit with fake timers); run 3x without flakes. Typecheck, build, validate pass (0 errors). Browser check at 346px: all four pages, a full mock start/submit, no overflow
- [x] Fixed a latent race in `QuestionSet` (answers could be lost if the set remounted just after mount)

## Not done / known gaps (Phase 10)
- The mock does NOT replicate the real HSK format, timing or scoring: it is a timed mixed-skill practice built from this course's tiny question bank (30 questions, includes skills HSK does not test separately). Real HSK-style sections need many more authored items and the official specification (not obtained)
- Only Week 1 / Month 1 are available and those are partial (3 of 7 / 3 of 28 days written). Speaking and writing production are not assessed here (no reliable auto-scoring); weekly "skills" listed in the plan (e.g. pronunciation, speaking) are only covered by the question types available
- Question bank is small, so repeated attempts will repeat questions; the 70% pass mark is a course default, not validated against learner outcomes
- Timer is client-side only (can be bypassed); no proctoring is claimed
- Per-skill and history results are saved but not charted yet (Phase 11 dashboard)
- All content is `needs-review`

## Phase 11: done (tested)
- [x] Stats engine (`src/features/progress/stats.ts`, pure and unit-tested): lesson completion of 180, next lesson (first incomplete; flags days with no written lesson), daily streak (local calendar days; alive until the end of the next day; longest run), per-skill score = mean of the BEST score per activity, exam scores split into weekly/monthly/mock/daily, flashcard counts (due, started, "well known" = 21+ day gap), badges, recommendations
- [x] Dashboard (`/dashboard`): course progress, current lesson link, streak, flashcards due, skills with "practised X of N", weekly/monthly/mock/daily score bars, speaking self-check count, suggestions from actual results (due cards, next lesson, weakest skill under the 70% practice mark, untried skills, weakest skill in last exam). Honest empty state; invents nothing
- [x] Progress & Badges (`/progress`): 12 badges earned only from saved activity (locked ones state how to earn them) and a recent-activity table
- [x] Notebook (`/notebook`): add/edit/delete/search personal notes on course words or your own words; persisted in IndexedDB and included in backups
- [x] Backup and restore (Settings): download JSON; restore validates the file first (app, version, every record), shows what it contains, requires explicit confirmation, replaces data in one transaction; invalid files change nothing
- [x] Flashcard reviews now record `lastReviewedAt` so they count toward the streak
- [x] Tests: 150 passing, run 3x without flakes (streak edge cases across months/years, classification of every scope id, scoring by best attempt, recommendations, badges, backup validation, dashboard with and without data, notebook CRUD, export/restore flow). Typecheck, build, validate pass (0 errors). Browser check at 346px with seeded data: no overflow on dashboard, progress, notebook, settings. All 20 nav pages are now real (no "coming soon" stubs remain)

## Not done / known gaps (Phase 11)
- Scores are only as meaningful as the tiny question banks; "mastery" is NOT claimed. "Vocabulary mastered" is shown as "well known" (21+ day review gap), which cannot be non-zero until weeks of real review have passed
- No charts over time (bars for the latest attempts only); no per-topic grammar mastery breakdown; speaking history shows counts, not a list
- Preferences (theme, language, slow speed) are not part of the backup; restore replaces progress, there is no merge mode
- Streak uses the device clock/time zone; changing it changes the streak
- No sync between devices (stated in the UI). Data is lost if browser storage is cleared and no backup exists
- Not verified: screen-reader reading of the score bars, restore of a very large backup, real multi-day streak behaviour (unit-tested only)

## Phase 12: done (tested)
- axe-core test over 25 routes plus interactive states (0 violations); real-browser axe incl. contrast, light and dark, 21 routes: 0 violations.
- WCAG contrast maths test for all colour tokens; QA test for titles, focus handling, skip link.
- Per-page document titles; focus moves to main after in-app navigation only; 404 has an h1.
- Routes lazy-loaded; fonts moved to a post-paint chunk. Budget script (`npm run budget`): entry 99 KB gzip, critical CSS 4.9 KB gzip.
- No horizontal overflow at 346px on 22 routes; small link targets enlarged; stale "Phase N" copy replaced with accurate text.
- 227 tests pass (3x stable); typecheck, build, validate (0 errors) pass.

## Not done / known gaps (Phase 12)
- No real screen-reader testing; no real mic/touch device testing; Lighthouse not run; axe cannot catch everything.
- Browser checks used the Vite dev server, not the production build.
- 10.4 MB of fonts shipped (loaded by unicode-range subset only).
- Still open from earlier: no recorded audio, all content needs expert review, only 3 of 180 lessons written, no official HSK data, nothing committed to git.

## Phase 13: built, browser check pending
- Source moved to `apps/chinese/` (shared engine stays in `packages/core/`). Paths in tsconfig.json and vite.config.ts updated.
- `npm run deploy` (in apps/chinese) builds, checks the output uses the `/chinese/` base, and replaces ONLY the repo-root `chinese/` folder with the built site (+ `.nojekyll`).
- Live URL once pushed: https://skilldevacademy.khoozo.com/chinese/ (custom domain from CNAME; hash routing, so no 404 fallback needed).
- Verified: typecheck, 227 tests, validate and build all pass from the new location; built index.html references /chinese/assets/* and both files exist.
- Verified in browser: production build served under /chinese/ (home, characters + stroke JSON fetches all 200, Day 1 lesson, zero console errors, no failed requests). Deployed chinese/ folder is byte-identical to dist.
- Nothing committed or pushed. Repo-root japanese/, korean/, german/ folders currently hold only MASTER_PROMPT.md and would be publicly served as-is.

## Next: review, commit and push (needs your go-ahead)
