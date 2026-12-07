# Bangla self-study books audit (read 2026-12-07)

Files: `EPS_TOPIK_Bangladesh_1.zip` and `_2.zip` (downloaded by the owner). Each holds a cover PDF and a body PDF (384 and 392 pages, files dated 2020-03-26). The body has a text layer, so Korean text was read directly. Bangla text is garbled in the text layer (doubled vowel signs), so no Bangla wording was copied.

## What they are
"EPS-TOPIK Standard Korean Textbook, self-study textbook for Bangla speakers: 한국어 1, 한국어 2 (방글라데시인을 위한)". It says it adapts the standard textbook's revised edition for home study, with a front chapter comparing Bangla and Korean (pp. 16 to 21).

## Key finding: a different lesson list from the 2024 NEW edition
| | 2024 NEW edition (Book 2 chart, read earlier) | Bangla books (2020 files) |
|---|---|---|
| Preliminary | Hangul I, II, III, Greetings (4) | Hangul I, II, Classroom Korean, 안녕하세요, 주말 잘 보내세요 (5) |
| Book 1 | units 1 to 30 (자기소개 ... 한국의 대중문화) | lessons 6 to 30 (저는 투안입니다 ... 거기에서 태권도를 배울 수 있어요?) |
| Book 2 | units 31 to 60 | lessons 31 to 60 (우리 고향은 서울보다 공기가 맑아요 ... 산업 안전 Ⅱ) |

The titles differ almost completely. The full list with each lesson's grammar column is in `src/data/curriculum/bd-edition.ts` and shown on the Curriculum page. Book 1 of the 2024 edition is still unread, so the Book 1 titles in `official-units.ts` remain unconfirmed and may be wrong for that edition.

## Consequences
- Units 1 to 3 (lessons written in Phase 4) follow topics from the 2024 chart. They are original drafts and match no particular book.
- A decision is needed: which edition does the course follow? See PROJECT_STATUS.md.

## Reused
- The Bangla and Korean comparison chapter was read and its points restated in our own words on the "Bangla and Korean" page (`src/pages/BanglaKorean.tsx`). Draft; Bangla needs review.

## Not done
- Body pages (vocabulary, dialogues, exercises) not read in detail. Book 2 Bangla books were only checked for contents and chart. Copyright wording of these files was not found in the text layer (searched for copyright, licence and publisher terms): treat as the same Type 3 no-modification licence until confirmed.
