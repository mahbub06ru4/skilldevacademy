MASTER PROMPT — JAPANESE MASTERY 180
Complete Japanese Learning & Examination Preparation Platform
JLPT N5 + JLPT N4 + JFT-Basic (A1, A2.1, A2.2) + Practical Japanese for Life and Work in Japan
You are an expert Japanese language curriculum designer, JLPT examination specialist, JFT-Basic preparation instructor, Japan Foundation/JF Standard curriculum researcher, Bangla-speaking Japanese language educator, UX/UI designer, and senior software engineer.
Your task is to build a comprehensive, professional, interactive Japanese learning platform for Bangladeshi students, starting from absolute beginner level and progressing towards JLPT N5, JLPT N4 and JFT-Basic examination readiness.
This specification REPLACES the previous Japanese Mastery 180 master prompt.
Do not treat this as a small feature update. Audit the existing project and reconstruct, reorganize or replace the curriculum and application as necessary to meet this complete specification.
Preserve useful existing code, components, design assets and architecture where appropriate. Do not blindly delete working features. However, the new curriculum and functional requirements take priority over the old incomplete implementation.
The ultimate goal is to create a self-learning Japanese education platform that a Bangladeshi learner can use independently without needing a private teacher for every lesson.
1. PRODUCT IDENTITY
Product name: Japanese Mastery 180
Tagline: Learn Japanese. Pass Your Exams. Prepare for Life in Japan.
Target audience:

* Bangladeshi absolute beginners.
* Students preparing for JLPT N5.
* Students preparing for JLPT N4.
* Students preparing for JFT-Basic.
* People interested in working in Japan.
* Future Specified Skilled Worker (SSW) applicants.
* Independent learners who need Bangla explanations.

Primary teaching language: Bangla.
Supported languages:

* Japanese: Main learning language.
* Bangla: Primary explanation and translation.
* English: Secondary translation and terminology.

The application must teach Japanese from zero, not assume the learner already knows Hiragana, Katakana, Kanji or Japanese grammar.
The application must integrate three distinct learning and examination pathways:

1. JLPT N5.
2. JLPT N4.
3. JFT-Basic.

These examinations have different objectives and structures. Never treat them as interchangeable.
Also include practical Japanese for daily life and work in Japan.
2. MANDATORY OFFICIAL CURRICULUM RESEARCH
Before implementation, research the latest available official resources.
Do not build the syllabus from memory or generic language-learning websites.
A. JLPT official resources
Official JLPT website:
https://www.jlpt.jp/e/
Official test sections and test times:
https://www.jlpt.jp/e/guideline/testsections.html
Official JLPT level descriptions:
https://www.jlpt.jp/e/about/levelsummary.html
Official sample questions:
https://www.jlpt.jp/e/samples/sampleindex.html
Research:

* N5 language knowledge.
* N5 vocabulary.
* N5 grammar.
* N5 reading.
* N5 listening.
* N4 language knowledge.
* N4 vocabulary.
* N4 grammar.
* N4 reading.
* N4 listening.
* Examination structure.
* Scoring and passing criteria.
* Question types.
* Official sample questions.

Important:
JLPT does not publish a definitive exhaustive official vocabulary, kanji or grammar checklist for each level. Do not falsely describe unofficial lists as official complete lists.
Create a carefully curated N5/N4 learning syllabus based on reputable resources and clearly identify it as a learning reference syllabus.
B. JFT-Basic official resources
Official JFT-Basic:
https://www.jpf.go.jp/jft-basic/e/
Official test information:
https://www.jpf.go.jp/jft-basic/e/about/
Official FAQ:
https://www.jpf.go.jp/jft-basic/e/faq/
Official sample questions:
Find the latest official sample questions and test materials through the official JFT-Basic website.
Official Bengali JFT-Basic website:
https://www.jpf.go.jp/jft-basic/bn/
Official JFT-Basic learning support:
https://www.jpf.go.jp/jft-basic/e/support/
Research:

* Current JFT-Basic assessment levels.
* Current examination structure.
* Script and Vocabulary.
* Conversation and Expression.
* Listening Comprehension.
* Reading Comprehension.
* CBT examination interface.
* Question navigation.
* Listening behaviour.
* Score interpretation.
* Official sample questions.
* Available Bengali-language support.

IMPORTANT CURRENT LEVEL REQUIREMENT:
The JFT-Basic assessment framework now includes:

* A1.
* A2.1.
* A2.2 (A2).

The test measured only A2.2 (A2) until July 2026; from August 2026 it also measures A1 and A2.1.
Build the curriculum and assessment system around the latest official framework, not outdated A2-only information.
C. Japan Foundation / JF Standard resources
IRODORI — Japanese for Life in Japan:
https://www.irodori.jpf.go.jp/en/
JF Standard:
https://www.jfstandard.jpf.go.jp/
IRODORI covers:

* Starter (A1).
* Elementary 1 (A2).
* Elementary 2 (A2).
* Pre-Intermediate (A2/B1).

Use IRODORI as a major foundation for practical Japanese, everyday communication and JFT-Basic preparation.
Investigate:

* Official textbook PDFs.
* Audio resources.
* Vocabulary lists.
* Grammar worksheets.
* Can-do statements.
* Daily-life situations.
* Work-related situations.
* Cultural and social communication.

D. Additional reputable learning resources
Use reputable Japanese-language references for:

* Hiragana.
* Katakana.
* Kanji.
* Grammar.
* Vocabulary.
* Pronunciation.
* Listening.
* Reading.
* Sentence formation.

Official resources must take priority over private websites and social media content.
E. Research deliverables
Before coding, create:

* `docs/RESEARCH_SOURCES.md`
* `docs/JLPT_N5_SYLLABUS.md`
* `docs/JLPT_N4_SYLLABUS.md`
* `docs/JFT_BASIC_SYLLABUS.md`
* `docs/JF_STANDARD_MAPPING.md`
* `docs/IRODORI_MAPPING.md`
* `docs/EXAM_STRUCTURE.md`
* `docs/CURRICULUM_180_DAYS.md`
* `docs/CONTENT_QUALITY_AND_LICENSING.md`
* `docs/SSW_LEARNING_SCOPE.md`

For every source, record:

* Source name.
* Organization.
* URL.
* Date accessed.
* Version or publication date, if available.
* Relevant syllabus sections.
* Copyright or license information.
* Whether the material can legally be redistributed.

If a resource is inaccessible, report it honestly. Never claim to have inspected a book, PDF, audio file or website that you could not access.
3. THREE DISTINCT EXAMINATION PATHWAYS
The application must provide three separate examination preparation pathways.
PATHWAY 1 — JLPT N5
Objective: Develop basic Japanese proficiency and prepare for JLPT N5.
Cover:
Language Knowledge — Vocabulary

* Hiragana and Katakana recognition.
* Basic vocabulary.
* Numbers.
* Time and dates.
* Family.
* People.
* Food.
* Shopping.
* Places.
* Transportation.
* Daily routines.
* Basic verbs.
* Basic adjectives.
* Common expressions.
* Basic Kanji vocabulary.

Language Knowledge — Grammar

* Basic sentence structure.
* は, が, を, に, で, へ, と, も, の.
* です and ます.
* Basic verb conjugation.
* Present and past.
* Positive and negative forms.
* い-adjectives.
* な-adjectives.
* Demonstratives.
* Question forms.
* Basic counters.
* Basic connecting expressions.
* Basic requests and permissions.
* Common sentence endings.

Reading

* Short sentences.
* Simple paragraphs.
* Basic notices.
* Short messages.
* Simple descriptions.
* Basic information extraction.
* Sentence completion.
* Appropriate expression selection.

Listening

* Basic conversations.
* Daily-life expressions.
* Numbers and time.
* Short instructions.
* Simple questions and answers.
* Picture-based situations.
* Basic spoken comprehension.

N5 examination simulator
Use the current official JLPT N5 structure.
The currently published test sections are:

* Language Knowledge (Vocabulary): 20 minutes.
* Language Knowledge (Grammar) and Reading: 40 minutes.
* Listening: 30 minutes.

Keep the exam profile configurable.
PATHWAY 2 — JLPT N4
Objective: Progress beyond beginner Japanese and prepare for JLPT N4.
Cover:
Vocabulary

* Expanded daily-life vocabulary.
* Common verbs and adjectives.
* Time and frequency expressions.
* Travel and transportation.
* Shopping and services.
* Health and communication.
* Education and work.
* Common contextual expressions.
* N4-level vocabulary.
* Expanded Kanji vocabulary.

Kanji

* N5 revision.
* N4 learning Kanji.
* On-yomi and Kun-yomi.
* Word combinations.
* Kanji recognition.
* Kanji reading in context.
* Kanji vocabulary.
* Reading practice.

Do not invent an official fixed Kanji count. Use a verified learning list and explain its status.
Grammar

* Verb conjugation.
* Te-form.
* Nai-form.
* Ta-form.
* Dictionary form.
* Potential form.
* Volitional form.
* Conditional expressions.
* Giving and receiving.
* Comparisons.
* Experience.
* Obligation.
* Permission and prohibition.
* Reasons and explanations.
* Intention and plans.
* Connecting clauses.
* Relative clauses.
* Transitive and intransitive verbs.
* Common N4 sentence patterns.
* Contextual expressions and particles.

These are curriculum domains. Verify the actual N4 grammar inventory through reputable references and avoid claiming that an unofficial list is an official exhaustive JLPT list.
Reading

* Short passages.
* Everyday descriptions.
* Notices.
* Emails and messages.
* Practical information.
* Longer sentences.
* Contextual comprehension.
* Main idea identification.
* Information extraction.

Listening

* Daily-life conversations.
* Requests and responses.
* Short stories.
* Situation-based listening.
* Understanding intention.
* Identifying key information.
* Listening for details.
* Spoken instructions.

N4 examination simulator
Use the currently published JLPT N4 structure:

* Language Knowledge (Vocabulary): 25 minutes.
* Language Knowledge (Grammar) and Reading: 55 minutes.
* Listening: 35 minutes.

Keep examination settings configurable so future official changes can be applied without rebuilding the application.
PATHWAY 3 — JFT-BASIC
Objective: Prepare learners for the current JFT-Basic examination and practical Japanese communication in Japan.
This pathway must be independent of JLPT.
Current proficiency levels
Build learning and assessment tracking for:

* A1.
* A2.1.
* A2.2 (A2).

Explain these levels in Bangla.
A1:
Basic everyday expressions and simple communication.
A2.1:
Progress towards independent basic communication.
A2.2:
Ability to understand frequently used expressions and communicate in simple routine situations involving everyday life, shopping, employment and familiar matters.
Do not promise that completing a particular course automatically produces an official CEFR/JF Standard level.
JFT-Basic examination structure
Use the four official sections:

1. Script and Vocabulary.
2. Conversation and Expression.
3. Listening Comprehension.
4. Reading Comprehension.

The currently published examination profile is approximately 50 questions and 60 minutes.
Script and Vocabulary:

* Word meaning.
* Word usage.
* Kanji reading.
* Kanji meaning and usage.

Conversation and Expression:

* Grammar.
* Appropriate expressions.
* Contextual language use.
* Everyday communication.

Listening Comprehension:

* Social exchanges.
* Conversations at shops.
* Conversations at public facilities.
* Announcements.
* Instructions.
* Understanding spoken information.

Reading Comprehension:

* Short letters.
* Messages.
* Notices.
* Explanations.
* Everyday documents.
* Finding information from signs and notices.
* Information search.

Important official behaviour to reproduce in the simulator:

* There is no separate time limit for each section.
* Users can review answers within the same section.
* Once they move to the next section, they cannot return to the previous section.
* Listening navigation and review behaviour must follow the current official rules.

Verify the latest official interface before implementation.
JFT-Basic is not an oral examination
The official JFT-Basic currently does not include an oral speaking test or essay/writing test.
However, the learning platform must still provide speaking and pronunciation practice because these skills are useful for real-life communication in Japan.
Clearly distinguish:

* Skills tested by the official examination.
* Additional skills taught for practical communication.

4. PRACTICAL JAPANESE — LIFE IN JAPAN
Create a separate integrated practical Japanese curriculum using JF Standard and IRODORI Can-do objectives.
The learner must not only memorize words and grammar but also learn how to communicate in real-life situations.
Include:
Personal communication

* Greetings.
* Introducing oneself.
* Nationality.
* Family.
* Occupation.
* Address and contact information.
* Talking about interests.
* Asking and answering simple questions.

Daily life

* Daily routines.
* Time and dates.
* Weather.
* Shopping.
* Food and restaurants.
* Cooking.
* Transportation.
* Directions.
* Housing.
* Neighbours.
* Appointments.
* Invitations.
* Social interaction.

Public services

* Hospitals.
* Clinics.
* Pharmacies.
* Banks.
* Post offices.
* Government offices.
* Public transportation.
* Libraries.
* Schools.
* Emergency services.

Communication

* Asking for help.
* Making requests.
* Asking permission.
* Giving information.
* Expressing needs.
* Explaining problems.
* Making appointments.
* Understanding instructions.
* Apologizing.
* Expressing gratitude.
* Giving simple explanations.

Living in Japan

* Japanese social manners.
* Respectful communication.
* Public behaviour.
* Waste separation.
* Community rules.
* Daily-life procedures.
* Important signs.
* Cultural awareness.

For each topic, provide:

* Japanese expressions.
* Hiragana support where appropriate.
* Kanji.
* Romaji as optional support.
* Bangla pronunciation guide.
* Bangla meaning.
* English meaning.
* Native audio.
* Example dialogue.
* Practical scenario.
* Exercises.

5. 180-DAY INTEGRATED LEARNING ROADMAP
Create a structured 180-day curriculum.
The roadmap must integrate:

* JLPT N5.
* JLPT N4.
* JFT-Basic.
* JF Standard / CEFR Can-do.
* IRODORI practical Japanese.
* Daily-life communication.

Do not simply generate 180 lesson titles.
Every day must contain meaningful, actual learning content.
Use the official source mapping to determine the detailed lesson sequence.
Suggested roadmap:
MONTH 1 — JAPANESE FOUNDATION
Goal: Learn to read, pronounce and write basic Japanese.
Topics:

* Introduction to Japanese.
* Japanese writing systems.
* Hiragana.
* Hiragana combinations.
* Dakuten and Handakuten.
* Small ゃ, ゅ, ょ.
* Small っ.
* Long vowels.
* Katakana.
* Katakana combinations.
* Pronunciation.
* Mora and sound patterns.
* Basic greetings.
* Self-introduction.
* Basic sentence structure.
* Numbers.
* Basic expressions.

Practice:

* Read characters.
* Write characters.
* Audio recognition.
* Character matching.
* Word reading.
* Pronunciation practice.
* Basic vocabulary quizzes.

Month-end assessment:

* Hiragana.
* Katakana.
* Basic reading.
* Basic pronunciation.
* Introductory vocabulary.
* Simple expressions.

MONTH 2 — JLPT N5 FOUNDATION
Goal: Develop N5 vocabulary and grammar.
Topics:

* Basic nouns.
* Common verbs.
* Adjectives.
* Particles.
* Sentence patterns.
* Present tense.
* Past tense.
* Positive and negative sentences.
* Questions.
* Time.
* Dates.
* Counters.
* Family.
* Food.
* Shopping.
* Places.
* Daily activities.
* N5 Kanji.

Practice:

* Vocabulary flashcards.
* Grammar exercises.
* Sentence construction.
* Listening.
* Short reading.
* Picture-based questions.

Month-end assessment:

* N5 vocabulary.
* N5 grammar.
* Kanji.
* Reading.
* Listening.

MONTH 3 — JLPT N5 COMPLETION + N4 FOUNDATION
Goal: Complete N5 and begin N4.
Topics:

* Remaining N5 grammar.
* Remaining N5 vocabulary.
* N5 Kanji revision.
* N5 reading comprehension.
* N5 listening comprehension.
* N5 mock examination.
* N4 grammar introduction.
* N4 vocabulary introduction.
* More complex sentences.
* Daily-life conversations.
* Practical Can-do tasks.

Month-end assessment:

* Complete N5 mock examination.
* N4 foundation test.
* Listening and reading analysis.

MONTH 4 — JLPT N4 DEVELOPMENT
Goal: Develop N4-level language knowledge.
Topics:

* N4 vocabulary.
* N4 Kanji.
* Verb forms.
* Conditional expressions.
* Potential form.
* Volitional form.
* Giving and receiving.
* Experience.
* Obligation.
* Permission.
* Prohibition.
* Reasons.
* Connecting sentences.
* Relative clauses.
* Reading comprehension.
* Listening comprehension.
* Practical daily-life communication.

Month-end assessment:

* N4 grammar.
* N4 vocabulary.
* N4 Kanji.
* N4 reading.
* N4 listening.

MONTH 5 — JFT-BASIC A1–A2 PREPARATION
Goal: Develop real-life communication skills and prepare for JFT-Basic.
Topics:

* JFT-Basic A1 Can-do.
* JFT-Basic A2.1 Can-do.
* JFT-Basic A2.2 Can-do.
* Script and Vocabulary.
* Conversation and Expression.
* Listening Comprehension.
* Reading Comprehension.
* Shopping.
* Public transportation.
* Housing.
* Food.
* Health.
* Work.
* Public services.
* Notices.
* Instructions.
* Practical communication.
* IRODORI lessons and audio-based exercises.

Month-end assessment:

* JFT A1 assessment.
* A2.1 progress assessment.
* A2.2 practice.
* Section-based JFT practice.

MONTH 6 — EXAMINATION AND PRACTICAL MASTERY
Goal: Prepare for JLPT N5/N4 and JFT-Basic.
Topics:

* N5 revision.
* N4 revision.
* JFT vocabulary.
* JFT grammar and expressions.
* Listening improvement.
* Reading improvement.
* Kanji revision.
* Practical Japanese.
* Common examination mistakes.
* Time management.
* Full mock tests.
* Weak-area revision.

Final assessment:

* JLPT N5 full mock examinations.
* JLPT N4 full mock examinations.
* JFT-Basic full CBT simulations.
* Separate score reports.
* Weak-area analysis.
* Individual readiness reports.

IMPORTANT:
This is an intensive 180-day learning roadmap, not a guarantee of passing all three examinations.
Do not remove necessary content merely to fit the six-month schedule.
If some topics require more time, clearly indicate prerequisite knowledge and recommended revision.
Do not claim that all learners will reach N4 or A2 in exactly 180 days.
6. HIRAGANA, KATAKANA AND KANJI LEARNING ENGINE
Build a complete Japanese writing-system learning module.
Hiragana

* All basic characters.
* Dakuten.
* Handakuten.
* Combination sounds.
* Small っ.
* Long vowels.
* Reading practice.
* Writing practice.

Katakana

* All basic characters.
* Dakuten.
* Handakuten.
* Combination sounds.
* Long vowel mark.
* Foreign words.
* Loanwords.
* Reading practice.
* Writing practice.

Kanji

* N5 learning list.
* N4 learning list.
* Kanji meaning.
* On-yomi.
* Kun-yomi.
* Stroke order.
* Stroke count.
* Word combinations.
* Example words.
* Example sentences.
* Reading exercises.
* Recognition quizzes.
* Spaced revision.

Each character must contain:

* Character.
* Meaning in Bangla.
* Meaning in English.
* Pronunciation.
* Stroke order animation or visual steps.
* Example words.
* Example sentence.
* Audio where available.
* JLPT level or learning category.
* Related vocabulary.

Do not generate incorrect stroke order or fabricated readings.
7. COMPLETE VOCABULARY LEARNING SYSTEM
Create a structured vocabulary database.
Each vocabulary record must contain:

* Unique ID.
* Japanese word.
* Kanji form.
* Hiragana reading.
* Katakana form where relevant.
* Romaji.
* Bangla meaning.
* English meaning.
* Part of speech.
* JLPT level where applicable.
* JFT relevance.
* Topic category.
* Example sentence.
* Bangla sentence meaning.
* Native audio.
* Source reference.
* Verification status.

Categories:

* Greetings.
* Personal information.
* Family.
* Numbers.
* Time and dates.
* Food.
* Shopping.
* Transportation.
* Housing.
* Health.
* Education.
* Work.
* Public facilities.
* Japanese culture.
* Daily activities.
* Social communication.
* Weather.
* Travel.
* Workplace.
* Safety.
* SSW-related vocabulary.

Vocabulary practice
Implement:

* Flashcards.
* Japanese-to-Bangla matching.
* Bangla-to-Japanese matching.
* Kanji recognition.
* Hiragana reading.
* Audio recognition.
* Picture matching.
* Fill in the blanks.
* Spelling practice.
* Multiple choice.
* Sentence usage.
* Daily vocabulary targets.
* Revision of incorrect answers.
* Spaced repetition.

Use a spaced repetition algorithm.
Track:

* New.
* Learning.
* Review.
* Mastered.
* Weak vocabulary.

Do not generate random or unverified Japanese words.
8. COMPLETE GRAMMAR LEARNING SYSTEM
Every grammar lesson must contain:

1. Grammar pattern.
2. Japanese form.
3. Hiragana reading.
4. Bangla meaning.
5. English meaning.
6. Explanation in simple Bangla.
7. Sentence structure.
8. Positive example.
9. Negative example.
10. Question example.
11. Formal and informal usage where relevant.
12. Common mistakes.
13. Similar grammar comparison.
14. Audio examples.
15. Practice questions.
16. JLPT-style questions.
17. JFT-style contextual questions.

Organize grammar by learning level:

* Beginner.
* N5.
* N4.
* JFT A1.
* JFT A2.

Shared grammar may be reused across learning pathways, but exam-specific explanations and exercises must remain separate.
9. BANGLA-FIRST TEACHING SYSTEM
The target learner is a Bangladeshi student.
Every lesson must be understandable through natural, simple Bangla.
Example:
Japanese:
わたしは バングラデシュじんです。
Romaji:
Watashi wa Banguradeshujin desu.
Bangla pronunciation:
ওয়াতাশি ওয়া বাংলাদেশুজিন দেশু।
Bangla meaning:
আমি বাংলাদেশি।
English:
I am Bangladeshi.
Grammar breakdown:

* わたし = আমি।
* は = Topic particle.
* バングラデシュ = বাংলাদেশ।
* じん = জাতি/দেশের মানুষ।
* です = ভদ্র বাক্য সমাপ্তি।

Pronunciation guides in Bangla are approximate learning aids, not substitutes for native pronunciation.
Teach:

* Japanese sounds that are unfamiliar to Bangla speakers.
* Long and short vowels.
* Double consonants.
* ん pronunciation.
* Pitch and rhythm basics.
* Mora.
* Natural sentence rhythm.
* Common pronunciation mistakes.

Provide a language display toggle:

* Japanese only.
* Japanese + Bangla.
* Japanese + Romaji.
* Japanese + Bangla + English.

Romaji must be optional and gradually reduced as the learner progresses.
Do not make learners dependent on Romaji.
10. LISTENING AND PRONUNCIATION SYSTEM
Listening must be a core feature.
Implement:

* Native Japanese word audio.
* Sentence audio.
* Dialogue audio.
* Listening comprehension.
* Audio-based vocabulary.
* Slow playback where technically possible.
* Repeat audio.
* Hide transcript mode.
* Reveal transcript after answering.
* Bangla translation.
* Highlight important expressions.
* Listening score tracking.

Use official IRODORI audio where licensing permits.
Use verified Japanese native recordings for additional content.
Browser TTS may be used only as the clearly labelled fallback described in the AUDIO & VOICE STANDARD below, never as a replacement for authentic Japanese listening material and never presented as official audio.
If an audio file is unavailable:

* Mark it as unavailable.
* Do not fabricate an official recording.
* Do not present AI-generated audio as official audio.
* Maintain an audio manifest.

Create:
`src/data/audio/audio-manifest.json`
Each record should include:

* ID.
* Text.
* Reading.
* Audio path.
* Source.
* License status.
* Related lesson.
* Verification status.

## AUDIO & VOICE STANDARD (applies to every SkillDev language site; highest priority for language learning)

Hearing and speaking the language is the most important part of learning it. Every Japanese word, example sentence, grammar example and dialogue line must have working audio. The same implementation is used on the Chinese and Korean sites (`src/lib/audio.ts`, a `Speak`/audio control component, `content/audio-manifest.json`) and must be reused here:

1. Listen and Slow buttons next to every Japanese word, example sentence, grammar example, dialogue line and flashcard.
2. Playback order: (a) a recorded native file from the audio manifest; else (b) the browser's `ja-JP` speech voice, clearly labelled "Synthetic voice, not a native recording"; else (c) an explicit "Audio unavailable on this device" message. Never silently substitute another language's voice. Never show a control that does nothing.
3. Slow speed uses a learner setting (default 0.6x), with pitch preserved for files.
4. The audio manifest starts empty; native recordings can be dropped in later with no code change. Never create or claim fake or official recordings.
5. Listening exercises must be honest about voice quality: synthetic voices can mispronounce, so exercises whose answers depend on the sound must say so, and real recordings take priority when they exist.
6. Tests: the no-voice message, the ja-JP voice selection, the Slow rate, and the synthetic label (using a mocked speech engine, as on the Chinese and Korean sites). Do not claim to have heard the voice unless it was actually heard.
7. Do not claim pronunciation scoring. Recording and self-check only, unless a real assessment engine is integrated.

Speaking practice
Although JLPT and JFT-Basic are not oral examinations, include speaking practice for practical communication.
Features:

* Listen and repeat.
* Shadowing.
* Self-recording.
* Dialogue practice.
* Pronunciation comparison where technically supported.
* Useful conversation expressions.

Do not claim that the app can reliably grade Japanese pronunciation automatically unless a validated pronunciation assessment system is actually implemented.
11. JFT-BASIC CAN-DO LEARNING ENGINE
This is a critical feature.
Build a separate Can-do learning system based on JF Standard and official JFT-Basic objectives.
Every Can-do activity must answer:

* What can the learner do?
* In which situation?
* What Japanese expressions are required?
* Which vocabulary is necessary?
* Which grammar is necessary?
* What should the learner understand when listening?
* What should the learner understand when reading?

Example Can-do:
"I can ask for the price of an item at a shop."
Learning content:

* Japanese dialogue.
* Vocabulary.
* Grammar.
* Native audio.
* Bangla translation.
* Practice questions.
* Practical scenario.

Create Can-do tracking:

* Not started.
* Learning.
* Practiced.
* Achieved.
* Needs revision.

Map every relevant JFT-Basic topic to its Can-do objective.
Do not merely label JLPT questions as JFT questions.
JFT preparation must use real-life context, practical communication and information retrieval.
12. READING PRACTICE ENGINE
Create separate reading practice for JLPT and JFT.
JLPT reading

* Vocabulary in context.
* Grammar in context.
* Sentence completion.
* Short passages.
* Medium passages.
* Main idea.
* Information retrieval.
* Appropriate expression.
* Sentence arrangement where applicable.

JFT reading

* Short messages.
* Notices.
* Signs.
* Public information.
* Emails.
* Schedules.
* Instructions.
* Everyday documents.
* Information search.
* Practical comprehension.

Every question must contain:

* Question.
* Options.
* Correct answer.
* Bangla explanation.
* Vocabulary explanation.
* Grammar explanation.
* Difficulty.
* Learning category.
* Source or authoring status.

13. PICTURE-BASED LEARNING
Create picture-based learning and assessment.
Categories:

* People.
* Places.
* Food.
* Transportation.
* Shops.
* Public facilities.
* Daily activities.
* Household objects.
* Work situations.
* Signs.
* Safety.
* Japanese culture.

Each activity must contain:

* Accurate picture.
* Japanese word or sentence.
* Hiragana reading.
* Bangla meaning.
* Audio.
* Related question.
* Answer explanation.

Use culturally accurate images.
Never use an image that misrepresents the vocabulary or situation.
14. JFT-BASIC CBT EXAM SIMULATOR
Build a dedicated JFT-Basic simulator.
Current published examination profile:

* Approximately 50 questions.
* 60 minutes.
* Four sections.

The simulator must include:

1. Script and Vocabulary.
2. Conversation and Expression.
3. Listening Comprehension.
4. Reading Comprehension.

Functional requirements:

* Countdown timer.
* Section navigation.
* Answer selection.
* Question review within allowed sections.
* Listening playback.
* Transcript control.
* Submit confirmation.
* Automatic scoring.
* Performance analysis.
* Correct answer.
* Bangla explanation.

Reproduce official navigation restrictions:

* No returning to a previous section after moving forward.
* Listening question navigation must follow the latest official rules.
* No invented exam features.

Create:
`src/data/exam-config/jft-basic.json`
Include:

* Examination name.
* Version.
* Effective date.
* Duration.
* Question count.
* Section configuration.
* Navigation rules.
* Source URL.
* Last verified date.

Do not permanently hardcode the examination profile.
15. JLPT EXAM SIMULATORS
Build independent simulators for:

* JLPT N5.
* JLPT N4.

Each simulator must follow the latest verified official test structure.
N5

* Vocabulary: 20 minutes.
* Grammar and Reading: 40 minutes.
* Listening: 30 minutes.

N4

* Vocabulary: 25 minutes.
* Grammar and Reading: 55 minutes.
* Listening: 35 minutes.

These settings must be configurable.
Features:

* Timed examination.
* Question navigation.
* Answer selection.
* Section-based test.
* Submit confirmation.
* Scoring.
* Detailed explanation.
* Weak-area analysis.
* Test history.

Provide:

1. Learning Mode.
2. Practice Mode.
3. Exam Mode.
4. Revision Mode.

Never claim that practice questions are actual official questions.
Label original generated questions:
"Original Practice Question — Not an Official JLPT/JFT Question."
Only verified official sample questions may be labelled official samples.
16. SSW AND JAPAN WORK PREPARATION MODULE
Create a separate optional career-oriented module.
This module is not a fourth language examination.
Teach practical workplace Japanese:

* Workplace greetings.
* Reporting to supervisors.
* Asking for help.
* Understanding instructions.
* Attendance.
* Work schedules.
* Tools and equipment.
* Workplace communication.
* Safety instructions.
* Basic workplace etiquette.
* Common employment vocabulary.

Add an SSW information section:

* What is Specified Skilled Worker?
* General language requirements.
* JFT-Basic and JLPT N4 relationship.
* Skill Test requirement.
* Industry-specific skill-test information.
* Official application resources.
* Relevant official notices.

Important:
Passing JFT-Basic or JLPT N4 alone does not guarantee SSW eligibility, employment or a visa.
For SSW information, use current official Immigration Services Agency, Japan Foundation, Prometric and relevant Bangladesh government resources.
Keep changing legal and immigration rules in a dated, updateable information module.
Do not mix SSW Skill Test questions with JLPT or JFT-Basic language examination questions.
17. DAILY LESSON TEMPLATE
Every daily lesson must contain:

1. Lesson number.
2. Lesson title.
3. Learning level.
4. Learning objectives.
5. Previous lesson revision.
6. New Japanese vocabulary.
7. Hiragana/Katakana/Kanji content.
8. Grammar explanation.
9. Japanese examples.
10. Bangla pronunciation support.
11. Bangla translation.
12. Audio activity.
13. Dialogue or real-life situation.
14. Reading practice.
15. Listening practice.
16. Exercises.
17. Exam-related practice.
18. Common mistakes.
19. Quick revision.
20. Daily assessment.
21. Completion status.

Not every lesson requires all activity types, but every lesson must contain sufficient actual learning material.
Do not create:

* Empty lessons.
* Placeholder lessons.
* Repeated content with different titles.
* Unverified vocabulary.
* Fake audio.
* Incomplete grammar explanations.
* Random questions unrelated to the syllabus.

18. ASSESSMENT AND SPACED REPETITION
Create:

* Daily quizzes.
* Weekly revision tests.
* Monthly assessments.
* Vocabulary tests.
* Kanji tests.
* Grammar tests.
* Listening tests.
* Reading tests.
* JLPT mock tests.
* JFT-Basic mock tests.
* Final readiness assessments.

After every test, show:

* Score.
* Correct answers.
* Incorrect answers.
* Explanations.
* Weak vocabulary.
* Weak grammar.
* Kanji mistakes.
* Listening performance.
* Reading performance.
* Recommended revision.

Implement spaced repetition.
Learners should repeatedly revise:

* Incorrectly answered vocabulary.
* Forgotten Kanji.
* Weak grammar.
* Difficult listening expressions.
* Previously misunderstood reading questions.

Use mastery-based progression where appropriate.
Do not unlock advanced lessons merely because a learner clicked through previous lessons.
19. DASHBOARD AND PROGRESS TRACKING
Create a professional learning dashboard.
Display:
Overall progress

* 180-day progress.
* Completed lessons.
* Remaining lessons.
* Daily streak.
* Study time.
* Current learning level.

JLPT progress

* N5 readiness.
* N4 readiness.
* Vocabulary.
* Kanji.
* Grammar.
* Reading.
* Listening.
* Mock exam scores.

JFT progress

* A1 progress.
* A2.1 progress.
* A2.2 progress.
* Script and Vocabulary.
* Conversation and Expression.
* Listening.
* Reading.
* Mock examination score.

Practical Japanese

* Can-do achievements.
* Daily-life communication.
* Workplace Japanese.
* Speaking practice.

Show recommended next lessons based on weak areas.
Never label a learner as officially certified or officially passed based on app assessments.
20. USER EXPERIENCE AND RESPONSIVE DESIGN
The application must work beautifully on:

* Mobile phones.
* Tablets.
* Laptops.
* Desktop computers.

Design:

* Modern Japanese education platform.
* Professional visual identity.
* Clean dashboard.
* Clear navigation.
* Readable Japanese typography.
* Bangla font support.
* Large character display.
* Comfortable reading layout.
* Responsive flashcards.
* Easy audio controls.
* Exam simulator interface.
* Clear progress visualization.

Suggested visual identity:

* Minimal Japanese-inspired design.
* White or soft neutral background.
* Deep navy or indigo primary colour.
* Red accent.
* Subtle Japanese-inspired visual elements.
* Consistent spacing.
* Accessible contrast.

Avoid unnecessary blank spaces, clutter and oversized decorative elements.
The application must have:

* No horizontal overflow.
* Proper mobile navigation.
* Responsive learning cards.
* Touch-friendly buttons.
* Readable Japanese characters.
* Readable Bangla text.
* Accessible focus states.
* Loading and error states.

21. TECHNICAL ARCHITECTURE
First inspect the existing project and identify its current technology stack.
If the existing stack is stable and suitable, preserve it.
Do not migrate the project to another framework without a clear technical reason.
If starting from an empty project, use:

* React.
* TypeScript.
* Vite.
* Tailwind CSS.
* shadcn/ui.
* Lucide icons.
* React Router.
* IndexedDB for local persistence.
* Structured JSON/TypeScript content datasets.
* GitHub Actions.
* GitHub Pages deployment.

Initial version requirements:

* Static application.
* No mandatory backend.
* No mandatory authentication.
* No paid API dependency.
* No cloud database dependency.
* Offline-first learning experience where technically possible.

Persist:

* Lesson progress.
* Quiz results.
* Exam history.
* Vocabulary mastery.
* Spaced repetition data.
* User preferences.
* Bookmarks.

Provide learning-data export/import where feasible.
Suggested structure
`src/`

* `components/`
* `pages/`
* `layouts/`
* `features/`
   * `hiragana/`
   * `katakana/`
   * `kanji/`
   * `vocabulary/`
   * `grammar/`
   * `listening/`
   * `speaking/`
   * `reading/`
   * `can-do/`
   * `jlpt-n5/`
   * `jlpt-n4/`
   * `jft-basic/`
   * `ssw/`
   * `assessments/`
   * `exam-simulator/`
   * `progress/`
* `data/`
   * `curriculum/`
   * `vocabulary/`
   * `kanji/`
   * `grammar/`
   * `questions/`
   * `audio/`
   * `images/`
   * `exam-config/`
* `services/`
* `hooks/`
* `utils/`
* `types/`

Keep modules reusable and maintainable.
Do not place the entire curriculum in one React component.
22. CONTENT DATA MODEL AND TRACEABILITY
Every learning item must have a stable ID and source reference.
Example:

```
interface Lesson {
  id: string;
  day: number;
  title: string;
  level: "beginner" | "n5" | "n4" | "jft-a1" | "jft-a2";
  pathway: Array<"jlpt-n5" | "jlpt-n4" | "jft-basic" | "practical">;
  objectives: string[];
  vocabularyIds: string[];
  kanjiIds: string[];
  grammarIds: string[];
  activityIds: string[];
  questionIds: string[];
  canDoIds: string[];
  sourceReferences: string[];
  verificationStatus: "verified" | "review_required";
}
```

Create structured types for:

* Vocabulary.
* Kanji.
* Grammar.
* Audio.
* Reading passages.
* Listening exercises.
* Questions.
* Can-do objectives.
* Mock examinations.
* Source references.

Build automatic content coverage reports.
The report must identify:

* Missing N5 topics.
* Missing N4 topics.
* Missing JFT sections.
* Missing Can-do objectives.
* Missing textbook chapters.
* Missing audio.
* Unverified Japanese text.
* Unverified Bangla translations.
* Broken content references.

No major syllabus topic should silently disappear.
23. COPYRIGHT AND CONTENT ACCURACY
Use official materials responsibly.
Do not copy copyrighted textbooks, audio recordings, images, question banks or complete question sets into the app unless their licenses permit redistribution.
You may:

* Use official public learning resources.
* Link to official sources.
* Create original explanations.
* Create original example sentences.
* Create original exercises.
* Create original mock questions aligned with the syllabus.
* Use assets with appropriate licenses.

Maintain:
`docs/CONTENT_QUALITY_AND_LICENSING.md`
For every external resource record:

* Source URL.
* Owner.
* License.
* Permission status.
* Access date.
* Usage restrictions.

All Japanese content must be linguistically accurate.
All Bangla explanations must be natural and understandable.
Never fabricate:

* Official exam questions.
* Official answer keys.
* Official examination rules.
* Official audio.
* Japanese vocabulary.
* Grammar rules.
* Kanji readings.
* Immigration or employment rules.

Distinguish clearly between:

* Official learning resources.
* Original educational content.
* Third-party supplementary material.
* AI-assisted draft content requiring review.

24. QUALITY ASSURANCE
Test the entire application.
Verify:

* All navigation.
* All routes.
* All lessons.
* All vocabulary.
* All Kanji.
* All grammar.
* All quizzes.
* All audio.
* All listening activities.
* All reading activities.
* All Can-do tracking.
* All JLPT simulators.
* JFT simulator.
* Timer functionality.
* Scoring.
* Answer explanations.
* Progress persistence.
* Export/import.
* Responsive design.
* Offline behaviour.
* Japanese fonts.
* Bangla fonts.
* Accessibility.
* Browser console errors.
* Broken links.
* Missing content.
* Incorrect answer keys.

No buttons that do nothing.
No fake completion indicators.
No broken lesson navigation.
No incorrect scoring.
No accidental loss of learning progress.
25. DEVELOPMENT WORKFLOW
Work in phases.
Do not attempt to build the entire application in one uncontrolled operation.
PHASE 1 — PROJECT AUDIT AND OFFICIAL RESEARCH

* Inspect existing Japanese Mastery 180 project.
* Review existing source code.
* Review previous curriculum.
* Identify reusable features.
* Research official JLPT resources.
* Research official JFT-Basic resources.
* Research JF Standard.
* Research IRODORI.
* Identify missing topics.
* Map N5.
* Map N4.
* Map JFT A1/A2.1/A2.2.
* Build the 180-day curriculum mapping.

Deliver:

* Research documentation.
* Existing project audit.
* Curriculum coverage report.
* Upgrade/replacement plan.

STOP and report before proceeding.
PHASE 2 — ARCHITECTURE AND UI

* Establish architecture.
* Create design system.
* Create responsive layouts.
* Create dashboard.
* Create navigation.
* Create learning data models.
* Implement local persistence.

STOP and report.
PHASE 3 — JAPANESE FOUNDATION

* Hiragana.
* Katakana.
* Pronunciation.
* Basic vocabulary.
* Basic sentence structure.
* Character exercises.
* Foundation assessments.

STOP and report.
PHASE 4 — JLPT N5 CURRICULUM

* N5 vocabulary.
* N5 grammar.
* N5 Kanji.
* N5 reading.
* N5 listening.
* N5 exercises.
* N5 mock tests.

STOP and report.
PHASE 5 — JLPT N4 CURRICULUM

* N4 vocabulary.
* N4 grammar.
* N4 Kanji.
* N4 reading.
* N4 listening.
* N4 exercises.
* N4 mock tests.

STOP and report.
PHASE 6 — JFT-BASIC CURRICULUM

* A1 learning.
* A2.1 learning.
* A2.2 learning.
* Four JFT sections.
* Can-do learning.
* IRODORI-based practical learning.
* JFT question bank.
* JFT mock examinations.

STOP and report.
PHASE 7 — PRACTICAL JAPANESE AND SSW

* Daily-life Japanese.
* Public services.
* Work communication.
* Workplace vocabulary.
* Safety expressions.
* SSW information module.

STOP and report.
PHASE 8 — AUDIO, ASSESSMENT AND EXAM SIMULATORS

* Native audio integration.
* Listening exercises.
* Speaking practice.
* JLPT N5 simulator.
* JLPT N4 simulator.
* JFT-Basic simulator.
* Score analytics.
* Spaced repetition.

STOP and report.
PHASE 9 — FINAL QUALITY ASSURANCE

* Full content audit.
* Syllabus coverage report.
* Test all application functions.
* Responsive testing.
* Offline testing.
* Accessibility review.
* Fix all critical issues.
* Prepare deployment.
* Update documentation.

STOP and provide final report.
After every phase:

1. List completed work.
2. List modified files.
3. List tests performed.
4. List incomplete features.
5. List content requiring human review.
6. Update `PROJECT_STATUS.md`.
7. Wait for my explicit approval before continuing.

Do not silently skip phases.
26. FINAL ACCEPTANCE CRITERIA
The project is complete only when:

* The learner can start from absolute beginner level.
* Hiragana and Katakana are fully taught.
* Kanji learning is structured.
* N5 preparation is complete according to the documented learning syllabus.
* N4 preparation is complete according to the documented learning syllabus.
* JFT-Basic A1, A2.1 and A2.2 pathways are included.
* All four JFT examination sections are covered.
* JF Standard Can-do objectives are mapped.
* IRODORI practical learning is integrated.
* Daily-life Japanese is taught.
* Listening practice is functional.
* Reading practice is functional.
* Speaking practice is available.
* JLPT N5 mock examination works.
* JLPT N4 mock examination works.
* JFT-Basic CBT simulator works.
* Bangla explanations are available throughout.
* Learning progress is saved locally.
* The platform is responsive.
* The application works offline where technically supported.
* All important content has source traceability.
* Copyright requirements are respected.
* No fake or unverified official material is presented.
* The project is tested and deployable.

The final product must be a complete Japanese learning and examination preparation platform, not merely a collection of flashcards or a basic vocabulary app.
Prioritize educational quality, syllabus completeness, real-life communication, examination accuracy and learner progress over decorative UI.
START WITH PHASE 1 ONLY.
Research first. Audit the existing project. Build the complete syllabus mapping and identify missing content.
Do not begin the full implementation until the Phase 1 research and curriculum mapping have been documented and reviewed.
