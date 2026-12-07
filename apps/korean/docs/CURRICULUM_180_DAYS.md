# 180-day curriculum: draft allocation (for owner review)

**Decision 2026-12-07: the course follows the Bangla self-study books** (5 preliminary items + numbered lessons 6 to 60; see BANGLA_BOOKS_AUDIT.md and `src/data/curriculum/bd-edition.ts`). The earlier 60-unit allocation below the line was built on the 2024 NEW edition and is superseded; it is kept for reference.

## Current plan (Bangla edition)
- 6 months of 30 days. Days 7, 14, 21, 28 are weekly revision, day 30 is the monthly assessment; 25 teaching days a month, 150 in total.
- Preliminary items 1 to 5 take the first 9 teaching days. Each numbered lesson takes 2 teaching days.
- Months: 1 = lessons 6 to 13; 2 = 14 to 25; 3 = 26 to 35 (+5 skill-drill days); 4 = 36 to 47; 5 = 48 to 59; 6 = lesson 60 plus practice exams, error analysis and weak-area revision. Check: 8 + 12 + 10 + 12 + 12 + 1 = 55.
- `lessonDay(n)` in bd-edition.ts gives each lesson's first plan day and is tested never to land on a revision or assessment day.
- Month 6 (days 151 to 180) is laid out day by day in `src/features/final/plan.ts` and shown on the Final Month page: lesson 60 on days 151 and 152; five timed reading papers (days 153, 158, 165, 172, 176), each followed by an error-analysis day; weak-area quizzes, flashcards and topic practice on the other days; weekly tests on 157, 164, 171, 178; monthly assessment 6 on day 180. Day 179 is the readiness report.
- Mastery gate: a lesson counts as done only after passing its check (70%, our own mark).
- Open: the lesson plan keeps the books' own order. Industry lessons 41 to 50 are taught to everyone.

---
# Superseded: allocation on the 2024 NEW edition

Status: **proposal**, built only on the verified unit list in OFFICIAL_SYLLABUS_MAPPING.md. It is a learning plan, not an HRD Korea syllabus. No lesson content is written yet.

## Rules the plan follows

- Every official unit (1 to 60) and the four preliminary items (Hangul I, II, III; Greetings) must appear. No unit is dropped to fit a month.
- 6 months of 30 days. In each month: days 7, 14, 21 and 28 are revision days (weekly test), day 30 is the monthly assessment. That leaves 25 teaching days per month, 150 in total. (Four weekly revision days per month give 24 weekly units, as in the master prompt.)
- Each unit is taught over two days:
  - Day A: Introduction, Vocabulary (both halves), Grammar (the unit's 2 grammar points).
  - Day B: Conversation 1 and 2, Pronunciation, Useful Expressions, Culture and Information, EPS-TOPIK practice (listening and reading).
- Mastery gate (not click-through): a unit counts as done only after the learner passes its daily check. This reuses the Chinese site's completion rule.

## Allocation

| Month | Teaching days | Official content | Notes |
|---|---|---|---|
| 1 (Days 1 to 30) | 25 | Preliminary: Hangul I, II, III, Greetings (9 days). Units 1 to 8, Basic life (16 days) | Reading and writing Hangul first; units 1 to 8 start immediately after |
| 2 (31 to 60) | 25 | Units 9 to 20, Daily life (24 days) + 1 review day | Food, shopping, housework, transport, directions, clothing, housing, holidays, hobbies, cooking, internet |
| 3 (61 to 90) | 25 | Units 21 to 30: Public institutions and Korean culture (20 days) + 5 days of EPS-TOPIK skill drills on Book 1 content | End of Book 1. First full practice listening and reading sets |
| 4 (91 to 120) | 25 | Units 31 to 42: Workplace culture and the first job units (24 days) + 1 review | Units 31 to 34 culture, 35 to 42 work and industries |
| 5 (121 to 150) | 25 | Units 43 to 54: remaining industry units and the first safety units (24 days) + 1 review | Units 53 and 54: safety signs and regulations |
| 6 (151 to 180) | 25 | Units 55 to 60: safety equipment, accidents and first aid, EPS, Labor Standards Act, Immigration Act, insurance (12 days) + 13 days of timed mock exams, error analysis, weak-area revision | Final readiness report. Legal content here needs dated official sources |

Total: 4 preliminary items plus 60 units, all mapped. Checked: 8 + 12 + 10 + 12 + 12 + 6 = 60.

## Differences from the master prompt's month themes

The prompt put safety in Month 5 and all workplace Korean in Month 4. The official order interleaves Book 2's industry units (37 to 52) before the safety signs (53 to 56). The plan follows the official order. The prompt's generic topics (numbers, time, money, family, transport and so on) are covered inside units 1 to 20 and are tagged by topic, so they can still be found in the vocabulary categories.

## Decisions needed from the owner

1. **Industry units 37 to 52.** Teach all 16 to every learner, or let the learner choose their industry and keep the others as lighter reading? (Recommendation: teach all, but with an "my industry" filter for revision.)
2. **Lesson content authoring.** Writing 180 real lessons with reviewed Korean and Bangla is a large job. Proposal: build a few lessons completely, show "not written yet" for the rest (as on the Chinese site), and extend in stages. Which units first? Recommendation: preliminary Hangul and units 1 to 3.
3. **Licence.** Official material is "attribution, no modification". Original lessons only until HRD Korea's permission is clarified.

## Coverage test (to build in Phase 2)

An automated check will fail the build if any official unit 1 to 60, or any of the four preliminary items, is not referenced by at least one lesson, and will list the missing ones.
