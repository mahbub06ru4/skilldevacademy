// Content validation for the Korean site. Exits 1 on any error. Warnings (needs-review) do not fail the run.
import { OFFICIAL_UNITS, PREP_ITEMS } from '../src/data/curriculum/official-units';
import { BD_LESSONS } from '../src/data/curriculum/bd-edition';
import { LESSONS } from '../src/data/lessons';
import { validateLessons } from '../src/data/lessons/validate';
import { EXAM_PROFILES, validateProfile } from '../src/data/exam-config';

const errors: string[] = [];
const warnings: string[] = [];

if (OFFICIAL_UNITS.length !== 60) errors.push(`expected 60 official units, found ${OFFICIAL_UNITS.length}`);
if (PREP_ITEMS.length !== 4) errors.push(`expected 4 preliminary items, found ${PREP_ITEMS.length}`);
OFFICIAL_UNITS.forEach((u, i) => {
  if (u.unit !== i + 1) errors.push(`${u.id}: unit number out of sequence`);
  if (!/^[가-힣 ]+$/.test(u.titleKo)) errors.push(`${u.id}: Korean title has non-Hangul characters`);
  if (!u.titleEn.trim()) errors.push(`${u.id}: missing English title`);
  if (u.book !== (u.unit <= 30 ? 1 : 2)) errors.push(`${u.id}: wrong book`);
});
for (const p of Object.values(EXAM_PROFILES)) errors.push(...validateProfile(p));

if (BD_LESSONS.length !== 60) errors.push(`expected 60 Bangla-edition items, found ${BD_LESSONS.length}`);
BD_LESSONS.forEach((b, i) => { if (b.n !== i + 1 || !b.titleKo || !b.titleEn) errors.push(`bd lesson ${i + 1}: out of sequence or missing title`); });
warnings.push('English titles of all 60 Bangla-edition items are our translations and need review; the 2024-edition list in official-units.ts is reference only and its Book 1 titles are unconfirmed');
errors.push(...validateLessons());
warnings.push(`${LESSONS.length} of 58 lessons and items are written (items 3 to 5 and lessons 6 to 60); every lesson, word and question is a draft awaiting Korean and Bangla review; no audio exists`);

for (const w of warnings) console.log('WARNING ', w);
for (const e of errors) console.log('ERROR   ', e);
console.log(`Content validation: ${OFFICIAL_UNITS.length} units, ${PREP_ITEMS.length} preliminary items, ${Object.keys(EXAM_PROFILES).length} exam profiles: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
