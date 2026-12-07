# EPS-TOPIK exam structure (verified against official pages)

Accessed: 2026-12-07. All items below were read directly from the official HRD Korea EPS-TOPIK portal (English pages). Pages carry no publication date, so "last verified" is our access date. Re-verify before every release.

## Regular EPS-TOPIK

Source: https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDesc.do?lang=en

| Item | Official value |
|---|---|
| Total questions | 40 |
| Total marks | 100 |
| Total time | 50 minutes |
| Reading | 20 questions, 50 marks, 25 minutes |
| Listening | 20 questions, 50 marks, 25 minutes |
| Reading evaluation fields | Vocabulary and grammar; practical data information; comprehension |
| Listening evaluation fields | Sound and notation; visual data; conversation or story |
| Evaluation content | Basic communication skill needed in everyday life in Korea; Korean language skills needed in industry; understanding of Korean business culture |
| Evaluation method | Relative evaluation |
| Successful candidate | Score above the lowest score per industry, then in order of merit within the selecting (anticipated) number of people |

Eligibility (as stated on the official page): age 18 to 39; no criminal record; no deportation experience; no immigration restriction; not more than 5 years in Korea on E-9, on E-10, or combined E-9 and E-10.

This course teaches the language. It does not decide eligibility. Always show the "check official announcements" notice.

## Testing module detail

Source: https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectStandardDesc.do?lang=en

Test content (both sections): 1. Korean language competence, 2. understanding of Korean culture, 3. occupational safety and health. Format: four-option multiple choice, 20 questions, 25 minutes per section.

### Reading
| Detail section | Sub criteria (official wording, lightly paraphrased) |
|---|---|
| Object and situation description (incl. occupational safety, work related) | Select the correct sentence after seeing a painting or picture |
| Vocabulary and grammar (occupational safety, work related) | Select vocabulary or a sentence that fits a blank, in context |
| Practical data information (occupational safety, work related) | Understand information on various signs (traffic, directional, occupational safety signs) |
| Comprehension (occupational safety, work, Korean culture) | Select a painting after reading a description (occupational safety); answer after reading a description; job advertisements, machinery manuals, Korean culture |

### Listening
| Detail section | Sub criteria |
|---|---|
| Sound and notation | Liaison and numbers in the phonological structure of words and sentences: word, sentence, number |
| Visual material (occupational safety, work related) | Select the exact description of a photo or picture; select the correct picture after hearing a conversation or sentence |
| Conversation (occupational safety, work related) | After hearing a two-person conversation (greeting, everyday life, work), select the most appropriate next sentence |
| Conversation and story (occupational safety, work, Korean culture) | Comprehend details and overall context of a two-person conversation; comprehend a story |

Note: the master prompt lists ten listening and eight reading categories. The official page groups them as above. The exam engine must use the official groupings and keep our finer categories only as internal tags.

## Special EPS-TOPIK (separate pathway)

Source: https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDescSpecial.do?lang=en

| Item | Official value |
|---|---|
| Purpose | Re-employment of foreign workers who voluntarily departed within their stay period (departure on or after 1 Jan 2010); also supports designated job placement for workers with 1+ year at the last workplace who pass the test in the same industry |
| Method | Computer-Based Test (CBT), Mobile-Based Test (UBT) |
| Total | 40 questions, 200 points, 50 minutes |
| Reading (R/C) | 25 minutes, 100 points: 8 job-related questions + 12 common questions, four-option multiple choice |
| Listening (L/C) | 25 minutes, 100 points, 20 questions |
| Job-related questions | Selected from 8 job classification categories; only for the manufacturing industry. Other industries have 20 common questions |
| Adding points (as listed) | 5/10/20/25 points (resettlement support training programs), 10 points (departure after seasonal work), 20 points (U-turn company worker with TOPIK level 3 or above) |
| Passing criteria | From those scoring 120 points or higher, candidates are selected by quota (the page text continues; read it in full before building) |

Open items: the eight job categories are not named in the portion read. Do not build Special-pathway job content until they are read from the official job-question file (listed in the open question book page as "Work related questions in Special EPS-TOPIK").

## Test delivery

The official schedule and announcement pages (accessed 2026-12-07) list tests as "CBT" (computer-based). Candidates must be shown a practice interface only as a familiarisation aid; we have not verified the official test software, so we make no claim of an exact replica.

## Not to be confused with

Regular EPS-TOPIK, Special EPS-TOPIK, TOPIK I and TOPIK II are different exams. The course must never describe EPS-TOPIK preparation as TOPIK certification preparation.

## Config implications (src/data/exam-config)

Two profiles, `regular-eps-topik.json` and `special-eps-topik.json`, each with: name, version, effective date (unknown: official pages show none, so store `null` and the access date), per-section question counts, marks, minutes, question-type tags, source URL, last verified date. Never hardcode these numbers in components.
