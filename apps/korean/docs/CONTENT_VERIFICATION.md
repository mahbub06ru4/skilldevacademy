# Content verification rules

These rules apply to every Korean, Bangla and English string, every audio item and every question in the app.

## Statuses

`draft` → `reviewed-korean` (a Korean language reviewer) → `reviewed-bangla` (a Bangla reviewer who can read Korean) → `verified` (both reviews, source recorded). Every item starts as `draft`. The master prompt's `review_required` maps to anything not `verified`. Only `verified` items may be shown as authoritative. Everything else carries a visible "needs review" label, as on the Chinese site.

## What counts as a source

- **Official**: HRD Korea portal pages and the standard textbooks (licence: attribution, no modification).
- **Original**: written by us, aligned to the official unit list. Labelled "Practice question, not an official HRD Korea question".
- **Supplementary**: named reference with licence recorded in RESEARCH_SOURCES.md before use.

Never labelled official: any generated question, any coaching-site or social-media material.

## Hard rules

1. No invented Korean words, grammar rules, chapter titles, exam questions, answer keys, audio, safety-sign meanings or legal facts.
2. Every question stores its answer, a Bangla explanation, a source status and the unit it belongs to. A validator fails the build if any is missing.
3. Korean text is validated for Hangul only (no stray characters), and example sentences are checked against the unit's grammar and vocabulary lists.
4. Audio: native recordings only; no browser or AI speech as a pronunciation model. Missing audio shows "no recorded audio yet". The manifest records source, licence and verification per file.
5. Legal and procedural facts (wages, contracts, immigration, insurance, recruitment) carry a source URL and an "as of" date, and are shown with the notice "Exam format and selection rules may change. Always check the latest official HRD Korea and BOESL announcements."
6. Bangla pronunciation guides are labelled supplementary. They never replace native audio.

## Verified so far (Phase 1)

| Claim | Evidence |
|---|---|
| Regular EPS-TOPIK: 40 questions, 100 marks, 50 minutes; Reading 20/50/25; Listening 20/50/25 | Official page S1, read 2026-12-07 |
| Both sections test Korean competence, Korean culture and occupational safety and health | Official page S2 |
| Special EPS-TOPIK: 40 questions, 200 points, 8 job-related + 12 common in R/C; pass 120+ | Official page S3 (job categories not yet read) |
| Official textbook has 30 + 30 units, 8 themes, 60 functions, 120 grammar points | Book 2 p. 4 text |
| Book 2 unit titles 31 to 60 | Book 2 TOC, read by eye from a rendered page |
| Book 1 unit titles 1 to 30 | Read from the composition chart in the Book 2 PDF; **not yet confirmed against Book 1** |

## Not verified yet

Book 1 PDF; both Bangladeshi self-study books; open question book contents; the 8 Special EPS job categories; per-unit vocabulary and grammar lists; any audio. Items depending on these must not be written until verified.
