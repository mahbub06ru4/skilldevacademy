# MASTER EXECUTION PROMPT
# GERMAN MASTERY 180 — COMPLETE A1 TO B1 LEARNING PLATFORM

You are a Senior EdTech Product Architect, German Language Curriculum Designer, CEFR Specialist, Goethe Examination Preparation Expert, UX/UI Designer, and Senior Full-Stack Developer.

Your task is to inspect, redesign, and fully implement **German Mastery 180**, a comprehensive German language learning application that takes a complete beginner from A0 to CEFR B1 through a structured 180-day intensive learning programme.

This is a complete product implementation task, not a prototype, UI mockup, or planning-only exercise.

You must build the entire working application, including the curriculum, lessons, exercises, assessments, revision system, four language skills, progress tracking, and responsive user experience.

Do not stop after creating a plan or dashboard.

---

# 1. PRODUCT VISION

**Product Name:** German Mastery 180

**Tagline:** From Complete Beginner to Confident B1 German in 180 Days.

**Primary Language:** Bangla (বাংলা)

**Target Learning Language:** German (Deutsch)

**Curriculum Standard:** CEFR — Common European Framework of Reference for Languages.

**Learning Levels:**
- A0: Complete beginner / German foundations.
- A1: Breakthrough.
- A2: Waystage.
- B1: Threshold / Independent basic communication.

**Core Textbook Reference:** Netzwerk neu A1, A2 and B1 by Klett.

**Primary Examination Target:** Goethe-Zertifikat A1, A2 and B1.

**Additional Examination Preparation:** telc and ÖSD, where relevant and after verifying their actual examination formats.

The platform must teach real German language skills, not merely vocabulary memorisation or grammar rules.

The learner must progressively develop:

1. Lesen — Reading.
2. Hören — Listening.
3. Schreiben — Writing.
4. Sprechen — Speaking.

Grammar, vocabulary, pronunciation, sentence construction, practical communication, and cultural understanding must support these four skills.

## Learning commitment

Design the programme around:

- 180 calendar days.
- 6 months.
- 24 weeks.
- Daily structured learning.
- Approximately 2.5–3 hours of study per day.
- Regular revision and assessments.
- Weekly speaking and writing practice.
- Monthly examination simulations.

The platform must distinguish between:
- Curriculum completion.
- Assessment performance.
- Actual demonstrated language proficiency.

Never automatically declare a learner B1 simply because Day 180 is completed.

A learner must meet the required proficiency benchmarks.

---

# 2. FIRST: INSPECT THE EXISTING PROJECT

Before changing any files:

1. Inspect the complete existing repository.
2. Identify the existing framework, dependencies, architecture, routes, components, and design system.
3. Identify all existing German lessons, curriculum content, and learning features.
4. Identify broken, incomplete, duplicated, or placeholder functionality.
5. Preserve useful existing functionality.
6. Replace outdated or inadequate implementations where necessary.
7. Avoid unnecessarily rebuilding working components.
8. Do not delete user data or project configuration without a clear technical reason.

Create or update:
- PROJECT_STATUS.md
- CURRICULUM_MAP.md
- IMPLEMENTATION_LOG.md

Then continue with implementation. Do not stop after writing these documents.

If the repository is empty, choose a modern, maintainable architecture.

Preferred technology if no suitable stack already exists:

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide Icons
- React Router
- IndexedDB for persistent local progress
- JSON/TypeScript-based curriculum data
- PWA support where practical
- GitHub Actions for build validation

Do not introduce an unnecessary backend, authentication service, or paid API dependency for the MVP.

The application should be usable locally and deployable to static hosting such as GitHub Pages, provided the selected architecture supports it.

---

# 3. AUTHORITATIVE CURRICULUM AND RESEARCH

Use authoritative educational sources to establish the curriculum.

Research and align with:

1. Council of Europe — CEFR.
2. Goethe-Institut — A1, A2 and B1 examination requirements.
3. Klett — Netzwerk neu A1, A2 and B1.
4. Deutsche Welle — Learn German.
5. Official German government information about language requirements for work, Ausbildung and study.

Important source references:

- CEFR: https://www.coe.int/en/web/common-european-framework-reference-languages
- Goethe: https://www.goethe.de/en/spr/prf.html
- Netzwerk neu: https://www.klett-sprachen.de/netzwerk-neu/r-224/605
- Deutsche Welle: https://learngerman.dw.com/
- Make it in Germany: https://www.make-it-in-germany.com/en/arriving-living/learn-german-integration/knowledge

Use the actual Netzwerk neu table of contents and level structure to create a chapter-by-chapter curriculum mapping.

For each textbook unit, map:
- Unit title.
- Communication objectives.
- Vocabulary themes.
- Grammar concepts.
- Listening objectives.
- Speaking objectives.
- Reading objectives.
- Writing objectives.
- Related exercises.
- Assessment criteria.

Do not copy copyrighted textbook pages, exercises, audio, or answer keys without permission.

Create original learning materials aligned with the textbook's learning objectives.

Include source references and notes in CURRICULUM_MAP.md.

---

# 4. COMPLETE 180-DAY CURRICULUM

Create a complete, sequential, structured learning programme.

The 180-day programme must not contain empty days, generic placeholder lessons, or repetitive filler.

Every day must have a real learning objective and appropriate learning content.

## Overall programme distribution

| Period | Level | Main objective |
|---|---|---|
| Days 1–15 | A0 Foundation | Alphabet, pronunciation, basic sentence construction |
| Days 16–65 | A1 | Basic communication and Goethe A1 readiness |
| Days 66–120 | A2 | Everyday communication and Goethe A2 readiness |
| Days 121–165 | B1 | Independent communication and B1 competencies |
| Days 166–180 | B1 Consolidation | Revision, mock exams and final evaluation |

This is an intensive programme. Allocate the actual grammar, vocabulary and communication objectives according to the CEFR and Netzwerk neu curriculum.

Do not force an unrealistic number of textbook chapters into a fixed number of days if doing so damages learning quality.

If a learner fails an important assessment, provide additional revision and remediation rather than pretending mastery.

## A0 — FOUNDATION

Days 1–15.

Teach:

- German alphabet.
- Uppercase and lowercase letters.
- German special characters: ä, ö, ü, ß.
- Alphabet pronunciation.
- Vowels and consonants.
- Long and short vowel sounds.
- Basic pronunciation rules.
- German phonetics.
- Greetings.
- Introducing yourself.
- Numbers.
- Days and months.
- Basic classroom expressions.
- Personal pronouns.
- Basic sentence structure.
- Introduction to nouns, articles and verbs.
- Essential survival vocabulary.

The learner must be able to:
- Read basic German words.
- Introduce themselves.
- Understand simple greetings.
- Spell their name.
- Recognise basic sentence patterns.

## A1 — BEGINNER

Days 16–65.

Develop a complete A1 syllabus.

### Grammar

Include at minimum:

- Personal pronouns.
- sein and haben.
- Regular verbs in Präsens.
- Important irregular verbs.
- Verb conjugation.
- Nominativ.
- Akkusativ.
- Definite and indefinite articles.
- Negative articles: kein and nicht.
- Possessive articles.
- W-Fragen.
- Ja/Nein-Fragen.
- Sentence structure.
- Main clause word order.
- Modal verbs.
- Separable verbs.
- Imperative.
- Basic prepositions.
- Time expressions.
- Plural forms.
- Basic conjunctions.
- Basic adjective usage.
- Basic sentence connectors.

### Vocabulary

Cover:
- Personal information.
- Family.
- Countries and nationalities.
- Occupations.
- Numbers.
- Time and dates.
- Food and drinks.
- Shopping.
- Home and furniture.
- Daily routines.
- Hobbies.
- School and work.
- Transport.
- Directions.
- Weather.
- Health basics.
- Appointments.
- Common public places.

### Communication

The learner must practise:
- Introducing themselves.
- Asking personal questions.
- Talking about family.
- Ordering food.
- Shopping.
- Asking for prices.
- Talking about daily routines.
- Asking for directions.
- Making appointments.
- Talking about hobbies.
- Describing simple objects.
- Giving basic information.

### A1 outcome

The learner should be able to understand and use familiar everyday expressions, introduce themselves, and communicate in simple situations.

---

## A2 — ELEMENTARY

Days 66–120.

### Grammar

Include:

- Akkusativ revision.
- Dativ.
- Wechselpräpositionen.
- Dativ and Akkusativ prepositions.
- Perfekt.
- Common Partizip II forms.
- Auxiliary verbs haben and sein.
- Präteritum of sein and haben.
- Modal verbs in the past where appropriate.
- Reflexive verbs.
- Separable and inseparable verbs.
- Adjective declension.
- Comparative and superlative.
- Subordinate clauses.
- weil.
- dass.
- wenn.
- Word order in subordinate clauses.
- Infinitive with zu.
- Future expressions.
- Genitive introduction where appropriate.
- Relative clauses introduction where appropriate.
- Two-way prepositions.
- Expanded sentence connectors.

### Vocabulary

Cover:
- Travel.
- Holidays.
- Accommodation.
- Health and illness.
- Doctor and pharmacy.
- Work and workplace.
- Education.
- Technology.
- Communication.
- Environment.
- Relationships.
- Personal experiences.
- Food and nutrition.
- Household tasks.
- City and countryside.
- Public services.
- Transportation.
- Media.
- Shopping and services.

### Communication

The learner must practise:
- Describing past experiences.
- Talking about holidays.
- Explaining problems.
- Making complaints.
- Making appointments.
- Talking about health.
- Describing people and places.
- Giving reasons.
- Expressing preferences.
- Writing short messages and emails.
- Describing future plans.

### A2 outcome

The learner should understand frequently used expressions, communicate in routine situations, describe their background, and discuss immediate needs.

---

## B1 — INTERMEDIATE

Days 121–165.

B1 must be a genuine CEFR-level curriculum, not an extension of A2 vocabulary alone.

### Grammar

Include:

- Full review of Nominativ, Akkusativ and Dativ.
- Genitive.
- Advanced prepositions.
- Two-way prepositions.
- Adjective declension.
- Comparative structures.
- Superlative.
- Plusquamperfekt.
- Futur I.
- Konjunktiv II.
- Polite requests and hypothetical situations.
- Passive voice.
- Relative clauses.
- Subordinate clauses.
- Infinitive clauses with zu.
- um...zu.
- ohne...zu.
- statt...zu.
- obwohl.
- während.
- bevor.
- nachdem.
- damit.
- deshalb and trotzdem.
- Advanced conjunctions.
- Advanced sentence structure.
- Indirect questions.
- Reported information where appropriate.
- Verb-preposition combinations.
- Noun-verb combinations.
- Common fixed expressions.

### Vocabulary

Cover:
- Employment.
- Job applications.
- CV and interviews.
- Workplace communication.
- Education and training.
- Ausbildung.
- University and study.
- Immigration and everyday administration.
- Housing.
- Society.
- Environment.
- Climate.
- Technology.
- Digital life.
- Media.
- Relationships.
- Culture.
- Personal opinions.
- Social issues.
- Travel and mobility.
- Health and lifestyle.
- Future plans.

### Communication

The learner must be able to:

- Explain opinions.
- Give reasons.
- Agree and disagree politely.
- Describe experiences.
- Narrate events.
- Discuss plans.
- Explain advantages and disadvantages.
- Compare options.
- Participate in discussions.
- Make suggestions.
- Negotiate appointments.
- Explain problems.
- Write formal and informal emails.
- Write short structured texts.
- Give short presentations.
- Handle common workplace conversations.

### B1 outcome

The learner should understand the main points of clear standard speech on familiar matters, manage most everyday situations, produce connected text, and explain opinions and plans.

---

# 5. NETWORK NEU TEXTBOOK INTEGRATION

Treat Netzwerk neu as the primary textbook reference, not as a substitute for CEFR.

Map:

- Netzwerk neu A1.
- Netzwerk neu A2.
- Netzwerk neu B1.

For each level:

1. Obtain the official table of contents.
2. Identify the textbook's actual units.
3. Map every unit to the 180-day programme.
4. Integrate Kursbuch learning objectives.
5. Integrate Übungsbuch skill development.
6. Map relevant audio and video practice.
7. Create original complementary exercises.
8. Create grammar revision lessons.
9. Create vocabulary revision sets.
10. Create assessments.

Do not fabricate textbook page numbers, unit titles, or official exam specifications.

If official content is inaccessible, clearly mark the mapping as pending verification instead of inventing details.

Allow learners to see:

- CEFR level.
- Netzwerk neu level.
- Related unit.
- Daily lesson.
- Skill objectives.
- Completed exercises.

---

# 6. FOUR-SKILL LEARNING ENGINE

Every level must develop all four language skills.

## A. LESEN — READING

Provide:

- Short passages.
- Dialogues.
- Notices.
- Emails.
- Advertisements.
- Forms.
- Messages.
- Articles.
- Everyday documents.
- B1-level structured texts.

Exercises:
- Multiple choice.
- True/false.
- Matching.
- Fill in the blanks.
- Identify main ideas.
- Find specific information.
- Understand context.
- Vocabulary inference.

Progressively increase text length and difficulty.

## B. HÖREN — LISTENING

Listening is a core learning feature.

Provide:

- German pronunciation audio.
- Word-level audio.
- Sentence-level audio.
- Dialogue audio.
- Slow playback.
- Normal playback.
- Repeat functionality.
- Listening comprehension.
- Dictation.
- Missing-word exercises.
- Multiple-choice listening questions.

Use reliable audio resources and original generated content.

Where external audio is unavailable, design an extensible audio interface and clearly mark missing assets.

Do not create fake audio controls that do nothing.

If browser speech synthesis is used, explain its limitations and avoid presenting it as native German-speaker audio.

## AUDIO & VOICE STANDARD (applies to every SkillDev language site; highest priority for language learning)

Hearing and speaking the language is the most important part of learning it. Every German word, example sentence, grammar example and dialogue line must have working audio. The same implementation is used on the Chinese and Korean sites (`src/lib/audio.ts`, a `Speak`/audio control component, `content/audio-manifest.json`) and must be reused here:

1. Listen and Slow buttons next to every German word, example sentence, grammar example, dialogue line and flashcard.
2. Playback order: (a) a recorded native file from the audio manifest; else (b) the browser's `de-DE` speech voice, clearly labelled "Synthetic voice, not a native recording"; else (c) an explicit "Audio unavailable on this device" message. Never silently substitute another language's voice. Never show a control that does nothing.
3. Slow speed uses a learner setting (default 0.6x), with pitch preserved for files.
4. The audio manifest starts empty; native recordings can be dropped in later with no code change. Never create or claim fake or official recordings.
5. Listening exercises must be honest about voice quality: synthetic voices can mispronounce, so exercises whose answers depend on the sound must say so, and real recordings take priority when they exist.
6. Tests: the no-voice message, the de-DE voice selection, the Slow rate, and the synthetic label (using a mocked speech engine, as on the Chinese and Korean sites). Do not claim to have heard the voice unless it was actually heard.
7. Do not claim pronunciation scoring. Recording and self-check only, unless a real assessment engine is integrated.


## C. SCHREIBEN — WRITING

Teach progressive writing.

A1:
- Words.
- Simple sentences.
- Personal information forms.
- Short messages.
- Basic emails.

A2:
- Informal emails.
- Invitations.
- Replies.
- Requests.
- Complaints.
- Short descriptions.

B1:
- Formal emails.
- Opinion texts.
- Structured paragraphs.
- Complaints.
- Requests.
- Experience descriptions.
- Argumentative writing.

For each writing task provide:
- Task instructions.
- Expected word count.
- Model answer.
- Useful expressions.
- Grammar checklist.
- Vocabulary support.
- Evaluation criteria.
- Suggested correction.

Implement rule-based feedback and structured self-assessment where no reliable AI service is configured.

Never claim that automatic grammar feedback is equivalent to a qualified examiner.

## D. SPRECHEN — SPEAKING

Speaking must be an essential part of the platform.

Provide:

- Pronunciation drills.
- Repeat-after-me activities.
- Guided dialogues.
- Question-and-answer practice.
- Role-playing.
- Self-introduction.
- Picture description.
- Topic discussion.
- Opinion expression.
- Presentation practice.
- Goethe-style speaking activities.

Include browser microphone recording where supported and explicitly requested by the learner.

Provide:
- Record.
- Stop.
- Playback.
- Retake.
- Speaking checklist.
- Self-assessment.

Do not claim accurate pronunciation scoring unless an actual pronunciation assessment engine is integrated.

---

# 7. DAILY LESSON STRUCTURE

Every one of the 180 days must follow a consistent learning structure.

Each daily lesson should include:

1. Day number.
2. CEFR level.
3. Week number.
4. Lesson title.
5. Learning objectives.
6. Estimated study duration.
7. Previous lesson revision.
8. New vocabulary.
9. Vocabulary pronunciation.
10. German example sentences.
11. Bangla meanings.
12. Grammar explanation.
13. Grammar examples.
14. Sentence construction.
15. Reading practice.
16. Listening practice.
17. Speaking practice.
18. Writing practice.
19. Interactive exercises.
20. Quiz.
21. Homework.
22. Revision recommendation.
23. Lesson completion criteria.

Each lesson must have enough meaningful content for its estimated study time.

Do not create 180 identical lesson templates with only titles changed.

Content must be authored and reviewed according to the relevant CEFR level.

---

# 8. BILINGUAL LEARNING EXPERIENCE

The user is a Bangla-speaking beginner.

Use Bangla as the primary instructional language.

For every new German concept, explain:

- German term.
- Correct spelling.
- Pronunciation.
- Bangla meaning.
- English meaning where helpful.
- Usage.
- Example sentence.
- Bangla translation.
- Common mistakes.

Example:

**German:** Ich heiße Mahbub.

**Pronunciation:** ইখ হাইসে মাহবুব।

**English:** My name is Mahbub.

**Bangla:** আমার নাম মাহবুব।

**Grammar:** heißen is a verb used to state someone's name.

Use proper German characters and Unicode.

Do not use Bangla transliteration as a replacement for learning German spelling and pronunciation.

Progressively reduce dependence on Bangla as the learner advances through A1, A2 and B1.

---

# 9. VOCABULARY LEARNING SYSTEM

Build a structured vocabulary database.

Each vocabulary record should include:

- German word.
- Article where applicable.
- Plural form.
- Part of speech.
- Bangla meaning.
- English meaning.
- IPA or reliable pronunciation reference where available.
- Example sentence.
- Related topic.
- CEFR level.
- Difficulty.
- Learning status.

Special handling:

Nouns:
- der / die / das.
- Plural.
- Example sentence.

Verbs:
- Infinitive.
- Present conjugation where useful.
- Perfekt form.
- Auxiliary verb.
- Example sentence.

Adjectives:
- Meaning.
- Comparative.
- Superlative where applicable.
- Example sentence.

Implement:

- Flashcards.
- Flip-card learning.
- Favourite words.
- Learned / learning / difficult status.
- Topic-based vocabulary.
- Daily vocabulary goals.
- Search.
- Filters.
- Spaced repetition.

Use an established spaced-repetition approach such as SM-2 or a well-documented simplified equivalent.

---

# 10. GRAMMAR LEARNING SYSTEM

Create a dedicated grammar library.

Organise grammar by:

- A0.
- A1.
- A2.
- B1.

Each grammar topic must include:

1. Topic name.
2. German terminology.
3. Bangla explanation.
4. English explanation where helpful.
5. Formation rules.
6. Sentence structure.
7. Conjugation tables where relevant.
8. Positive examples.
9. Negative examples.
10. Question examples.
11. Common mistakes.
12. Exercises.
13. Answer explanations.
14. Revision status.

Provide a grammar reference section where learners can quickly find previously learned topics.

---

# 11. EXERCISE AND ASSESSMENT ENGINE

Implement real interactive exercises.

Exercise types:

- Multiple choice.
- Single answer.
- Multiple answers.
- Fill in the blanks.
- Drag and drop where practical.
- Sentence ordering.
- Word matching.
- Article selection.
- Verb conjugation.
- Translation.
- Listening comprehension.
- Reading comprehension.
- Sentence construction.
- Error correction.
- Short writing.

Every exercise must provide:

- Immediate feedback.
- Correct answer.
- Explanation.
- Score.
- Retry option.
- Progress tracking.

Never show an answer without an explanation when the question tests grammar or language understanding.

## Assessment structure

- Daily quizzes.
- Weekly tests.
- Level checkpoint tests.
- Monthly assessments.
- Mock examinations.
- Final proficiency assessment.

Recommended internal progression benchmarks:

- Daily lesson mastery: 80%.
- Weekly assessment: 75%.
- Level checkpoint: 75%.
- Final mock examination: target 75% or better.

These are internal learning targets, not official Goethe passing-score claims.

A learner who fails should receive:
- Weak-topic identification.
- Revision lessons.
- Additional exercises.
- Retest.

---

# 12. GOETHE EXAMINATION PREPARATION

Create separate examination preparation sections for:

- Goethe-Zertifikat A1.
- Goethe-Zertifikat A2.
- Goethe-Zertifikat B1.

Follow the official examination format applicable to each level.

Develop separate preparation for:

- Lesen.
- Hören.
- Schreiben.
- Sprechen.

For every examination section provide:

- Examination overview.
- Task instructions.
- Practice exercises.
- Time management.
- Sample tasks.
- Model answers where appropriate.
- Evaluation criteria.
- Common mistakes.
- Mock examination.

Important:

Do not assume that A1, A2 and B1 use identical examination structures.

Verify current official formats and scoring before implementation.

Make it clear that internal practice tests are not official certificates.

---

# 13. PRACTICAL GERMAN FOR LIFE IN GERMANY

Create a dedicated real-life German module.

Topics:

- Introducing yourself.
- Registration and appointments.
- Public transport.
- Shopping.
- Renting accommodation.
- Talking to landlords.
- Visiting doctors.
- Pharmacy conversations.
- Banking.
- Post office.
- Government offices.
- Workplace communication.
- Job applications.
- CV vocabulary.
- Interview preparation.
- Ausbildung conversations.
- University-related conversations.
- Telephone conversations.
- Emergency expressions.
- Everyday social communication.

Include realistic dialogues and role-play exercises.

Where visa or immigration information is discussed, use official and current sources.

Never imply that the same German proficiency level is legally required for every visa category.

Clearly distinguish between:
- Legal visa requirements.
- Employer expectations.
- University admission requirements.
- Practical language recommendations.

---

# 14. WEEKLY AND MONTHLY LEARNING PLAN

Create 24 structured weeks across 180 days.

Each week must include:

- Weekly learning objectives.
- Vocabulary target.
- Grammar target.
- Reading target.
- Listening target.
- Speaking target.
- Writing target.
- Revision activities.
- Weekly test.
- Completion criteria.

Create six monthly learning dashboards.

Each monthly dashboard must display:

- Days completed.
- Lessons completed.
- Vocabulary learned.
- Grammar topics mastered.
- Reading performance.
- Listening performance.
- Writing performance.
- Speaking practice.
- Assessment scores.
- Weak areas.
- Recommended revision.

At the end of each month, provide a milestone evaluation.

---

# 15. REVISION AND SPACED REPETITION

Implement a revision engine.

Include:

- Daily revision.
- Previous lesson revision.
- Weekly revision.
- Monthly revision.
- Vocabulary review.
- Grammar review.
- Mistake review.
- Weak-topic revision.

Use spaced repetition to schedule vocabulary and grammar review.

Learners should be able to see:
- Due today.
- Overdue.
- Difficult items.
- Mastered items.

Do not allow forgotten vocabulary to disappear from the learner's revision system.

---

# 16. DASHBOARD AND USER EXPERIENCE

Build a professional, modern, attractive learning dashboard.

The application must feel like a premium language-learning platform.

Required sections:

1. Dashboard.
2. Continue Learning.
3. 180-Day Roadmap.
4. Daily Lessons.
5. Vocabulary.
6. Grammar.
7. Lesen.
8. Hören.
9. Schreiben.
10. Sprechen.
11. Exercises.
12. Weekly Tests.
13. Monthly Assessments.
14. Goethe Exam Preparation.
15. Practical German.
16. Revision Centre.
17. Progress Analytics.
18. Settings.

Dashboard should clearly display:

- Current CEFR level.
- Current day.
- Current week.
- Daily study goal.
- Learning streak.
- Completion percentage.
- Vocabulary progress.
- Grammar progress.
- Four-skill progress.
- Upcoming revision.
- Next assessment.

Use an intuitive navigation system.

Provide clear empty, loading, completed, and error states.

Avoid decorative components that do not perform real functions.

---

# 17. RESPONSIVE DESIGN

The entire application must work professionally on:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop screens.

Requirements:

- Mobile-first responsive layout.
- Responsive navigation.
- Readable German text.
- Proper Bangla font rendering.
- Touch-friendly controls.
- Responsive tables.
- Adaptive lesson cards.
- Accessible contrast.
- Keyboard navigation.
- Consistent spacing.
- No horizontal overflow.
- No broken layouts.

Test at common viewport sizes.

---

# 18. DATA ARCHITECTURE

Separate content from UI.

Use a structured, maintainable data model.

Suggested entities:

- Level.
- Week.
- Day.
- Lesson.
- GrammarTopic.
- VocabularyItem.
- Exercise.
- ExerciseQuestion.
- ReadingPassage.
- ListeningTask.
- SpeakingTask.
- WritingTask.
- Assessment.
- MockExam.
- UserProgress.
- RevisionItem.
- LearningStreak.

Each lesson should have stable IDs.

Do not hardcode all lesson content inside React components.

Store structured content in JSON or TypeScript data files.

Use reusable rendering components.

Design the data structure so a future backend and multi-user account system can be added without rewriting the curriculum.

Persist learning progress locally.

Provide:
- Export progress.
- Import progress.
- Reset progress with confirmation.

Avoid accidental loss of learner data.

---

# 19. AUDIO, MEDIA AND ACCESSIBILITY

Implement audio support as a real feature.

Support:
- Audio playback.
- Pause.
- Resume.
- Replay.
- Playback speed where supported.
- Listening task completion.

Organise audio assets using stable references.

Do not use fabricated URLs.

Do not depend on unavailable paid services.

If a resource requires an API key or external service, document it and provide a functional fallback.

Provide accessible controls and captions/transcripts where appropriate.

---

# 20. QUALITY ASSURANCE

You must test the actual application, not merely inspect the code.

Run:

- Dependency installation.
- TypeScript checks.
- Linting if configured.
- Production build.
- Unit tests where available.
- Curriculum data validation.
- Route checks.
- Responsive checks.
- Exercise scoring checks.
- Progress persistence checks.
- Import/export checks.
- Audio functionality checks.

Check for:

- Broken links.
- Empty lesson content.
- Duplicate lesson IDs.
- Missing translations.
- Invalid German characters.
- Incorrect article assignments.
- Broken answer keys.
- Incorrect scoring.
- Non-functional buttons.
- Placeholder sections.
- Console errors.
- Mobile overflow.

Fix all critical issues before declaring completion.

Do not claim that a feature is implemented if it is only a visual placeholder.

---

# 21. IMPLEMENTATION EXECUTION RULES

This is an end-to-end implementation task.

Follow this execution order internally:

1. Audit the existing project.
2. Finalise the architecture.
3. Design the complete curriculum data model.
4. Build the responsive application shell.
5. Build the 180-day curriculum.
6. Build A0 and A1 lessons.
7. Build A2 lessons.
8. Build B1 lessons.
9. Build all four skill modules.
10. Build vocabulary and grammar engines.
11. Build exercise and assessment engines.
12. Build revision and spaced repetition.
13. Build Goethe exam preparation.
14. Build practical German.
15. Build progress analytics.
16. Integrate persistence.
17. Test the entire application.
18. Fix issues.
19. Update documentation.

Do not stop after the planning stage.

Do not wait for approval between implementation phases.

Do not replace actual learning content with placeholder text such as:
- Coming soon.
- Sample lesson.
- Content will be added later.
- More lessons coming.
- Placeholder exercise.

If a particular external audio asset cannot be obtained, implement the interface and clearly document the missing asset. Do not fabricate functionality.

If the task exceeds one context window, maintain implementation state in PROJECT_STATUS.md and IMPLEMENTATION_LOG.md, then continue from the last completed task without restarting or discarding work.

Prioritise a complete working product over unnecessary visual decoration.

---

# 22. FINAL DELIVERABLES

The completed repository must contain:

1. Fully working German Mastery 180 application.
2. Complete 180-day curriculum.
3. A0 foundation.
4. A1 syllabus and lessons.
5. A2 syllabus and lessons.
6. B1 syllabus and lessons.
7. Netzwerk neu curriculum mapping.
8. Four-skill learning modules.
9. Vocabulary database.
10. Grammar library.
11. Interactive exercise engine.
12. Daily and weekly assessments.
13. Monthly assessments.
14. Goethe A1/A2/B1 preparation.
15. Practical German module.
16. Spaced repetition.
17. Progress tracking.
18. Responsive interface.
19. Local data persistence.
20. Documentation.
21. QA and build report.

At completion, provide a concise report containing:

- What was implemented.
- Technology stack.
- Number of completed daily lessons.
- A0/A1/A2/B1 curriculum coverage.
- Four-skill coverage.
- Assessment coverage.
- Audio status.
- Responsive testing status.
- Build and test results.
- Any remaining limitations.
- How to run the application locally.
- How to deploy it.

---

# 23. FINAL ACCEPTANCE CRITERIA

The project is complete only when:

- The application runs successfully.
- All 180 days are accessible.
- Every day contains meaningful learning content.
- A0, A1, A2 and B1 are properly structured.
- All four language skills are integrated.
- Vocabulary and grammar systems work.
- Interactive exercises work.
- Assessments calculate scores correctly.
- Progress persists after refreshing the browser.
- Revision scheduling works.
- Goethe exam preparation is available.
- The application is responsive.
- No critical broken routes or controls remain.
- Production build succeeds.
- Documentation accurately reflects the implementation.

**MOST IMPORTANT FINAL INSTRUCTION:**

Do not deliver a beautiful but academically incomplete application.

Do not deliver an academically detailed but technically broken application.

Build both a genuine German learning curriculum and a fully functional learning platform.

Start by inspecting the existing repository and then execute the complete implementation. Do not stop at planning. Continue until the acceptance criteria are satisfied or a genuine technical limitation prevents completion.
