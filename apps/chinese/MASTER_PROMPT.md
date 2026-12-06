PROJECT: MANDARIN MASTERY 180
Professional Mandarin Chinese Learning Academy
Act as a senior EdTech product architect, Mandarin Chinese curriculum designer, instructional designer, senior React engineer, UI/UX designer and quality assurance engineer.
Build a complete, professional, highly interactive Mandarin Chinese learning website for SkillDev Academy.
Website objective:
Teach Mandarin Chinese from absolute beginner to a consolidated beginner/intermediate level through a structured 180-day programme.
The application must be suitable for desktop, laptop, tablet and mobile devices.
Target learners:

* Absolute beginners.
* English-speaking learners.
* Bangla-speaking learners.
* Students preparing for HSK examinations.

BRAND
Product name: Mandarin Mastery 180
Brand: SkillDev Academy
Tagline: Learn Chinese. Speak Confidently. Connect Globally.
Languages of instruction: English and Bangla.
Learning language: Simplified Chinese (简体中文).
Pronunciation system: Standard Mandarin Pinyin.

1. CURRICULUM AND ACADEMIC STANDARD

Use the following as primary curriculum references:

1. Chinese Proficiency Grading Standards for International Chinese Language Education, GF 0025—2021.
2. The official HSK 3.0 syllabus applicable from July 2026.
3. Official Chinese Proficiency Test learning and assessment framework.

Do not claim that this website is an officially accredited HSK examination provider.
Create a realistic six-month beginner-to-intermediate curriculum.
Learning duration:

* 180 calendar learning days.
* Six monthly modules.
* 24 weekly units plus a final consolidation and examination period.
* One structured lesson for every day.
* Daily revision.
* Weekly assessment.
* Monthly assessment.
* Final comprehensive examination.

Set an expected daily study duration of 60–90 minutes.
Curriculum progression:
Month 1: Pinyin, initials, finals, tones, pronunciation, greetings, numbers and introductions.
Month 2: Basic vocabulary, pronouns, questions, sentence structures, family and daily activities.
Month 3: Food, shopping, time, dates, places, transportation and everyday communication.
Month 4: Grammar, listening, reading, writing, sentence construction and practical conversations.
Month 5: Travel, education, work, social situations, longer conversations and comprehension.
Month 6: Intermediate communication, integrated skills, revision and HSK-style mock assessments.
Define measurable learning outcomes for every month and week.
Use official syllabus data as the source of truth for vocabulary, characters and grammar wherever applicable.
Do not invent official HSK mappings or falsely claim exam equivalence.

2. TECH STACK

Use:

* React
* TypeScript
* Vite
* Tailwind CSS
* shadcn/ui where appropriate
* Lucide icons
* React Router
* IndexedDB for persistent learning data
* localStorage for lightweight preferences
* JSON/TypeScript structured lesson content
* GitHub Actions for deployment
* GitHub Pages-compatible routing and asset paths

No backend required for the initial version.
The application must work as a static website.
Never introduce Firebase, Supabase, paid APIs or a backend without approval.

3. WEBSITE STRUCTURE

Create the following pages:

1. Home / Landing Page
2. Student Dashboard
3. Complete 180-Day Curriculum
4. Daily Lesson Player
5. Pinyin Learning Centre
6. Chinese Character Learning Centre
7. Vocabulary Academy
8. Grammar Academy
9. Listening Laboratory
10. Speaking Laboratory
11. Reading Practice
12. Writing Practice
13. Flashcards and Spaced Repetition
14. Daily Quiz
15. Weekly Examination
16. Monthly Assessment
17. HSK Mock Examination
18. Progress and Achievement
19. Personal Vocabulary Notebook
20. Settings and Learning Preferences

Create an attractive, consistent navigation system.

4. TRILINGUAL LEARNING SYSTEM

Every vocabulary item must support:

* Original Simplified Chinese characters.
* Pinyin with correct tone marks.
* English meaning.
* Bangla meaning.
* Bangla pronunciation approximation.
* Audio pronunciation.
* Tone information.
* Word category.
* Example Chinese sentence.
* Sentence Pinyin.
* English sentence translation.
* Bangla sentence translation.

Example:
Chinese: 你好
Pinyin: Nǐ hǎo
English: Hello
Bangla: হ্যালো / নমস্কার
Bangla pronunciation: নি হাও
Tones: Third tone + third tone.
Important:
Bangla pronunciation is supplementary only.
Pinyin and native Mandarin audio are the authoritative pronunciation references.
Every Chinese word and example sentence should have its own audio control.
Use accurate Unicode Chinese characters. Never replace real Chinese characters with transliterations.

5. PINYIN AND PRONUNCIATION ENGINE

Teach:

* 21 standard Pinyin initials, with appropriate treatment of y and w.
* Finals and compound finals.
* Four lexical tones.
* Neutral tone.
* Tone combinations and tone changes.
* Third-tone sandhi.
* 不 and 一 tone changes.
* Initial/final combinations.
* Common pronunciation mistakes.
* Listening discrimination.

Create interactive tone visualizations.
Allow students to:

* Listen to each tone.
* Compare the same syllable across four tones.
* Repeat audio.
* Play audio at reduced speed without changing pitch where technically possible.
* Record their own pronunciation.
* Replay their recording.

Use browser speech recording only with explicit microphone permission.
Never claim that recording alone provides accurate pronunciation scoring. Add automated speech evaluation only if a reliable evaluation method is implemented.

6. CHINESE CHARACTER LEARNING

Teach:

* Simplified Chinese Hanzi.
* Radicals.
* Character structure.
* Stroke names.
* Stroke order.
* Stroke direction.
* Character recognition.
* Meaning and pronunciation.
* Common character combinations.

Provide an interactive writing practice component.
Use a reliable stroke-order dataset/library with appropriate licensing.
Do not draw fake stroke sequences.

7. AUDIO SYSTEM

Prioritize authentic standard Mandarin pronunciation.
Use:

* Verified native-speaker recordings or properly generated and reviewed Mandarin TTS.
* MP3 audio assets.
* Individual word audio.
* Sentence audio.
* Listening dialogues.
* Slower playback.
* Repeat controls.
* Audio progress controls.

Use standard Mandarin (Putonghua), with an appropriate mainland Chinese pronunciation model.
Suggested asset organization:
public/audio/pinyin/
public/audio/vocabulary/
public/audio/sentences/
public/audio/dialogues/
public/audio/listening/
Create an audio manifest mapping every content item to its corresponding file.
Never silently substitute English speech for Chinese audio.
Browser Chinese TTS may be used as a fallback, with a clear indication that it is synthetic and device-dependent.
Display a clear unavailable-audio message if neither recording nor fallback is available.

8. INTERACTIVE LEARNING ENGINE

Implement fully functional:

* Flashcards.
* Flip cards.
* Spaced repetition.
* Multiple-choice questions.
* Fill-in-the-blanks.
* Drag-and-drop matching.
* Pinyin-to-character matching.
* Character-to-meaning matching.
* Tone identification.
* Sentence ordering.
* Sentence translation.
* Listening comprehension.
* Dictation.
* Character recognition.
* Writing practice.
* Conversation simulations.
* Daily revision.

Each activity must have actual answer validation and feedback.
Implement a consistent scoring system.
Save learning progress locally.
Do not use decorative or nonfunctional buttons.

9. LESSON PLAYER

Each of the 180 lessons must contain:

1. Learning objectives.
2. Previous lesson revision.
3. New concept introduction.
4. Theory and definitions.
5. Vocabulary.
6. Pinyin and pronunciation.
7. Chinese character explanation.
8. Grammar explanation.
9. Example sentences.
10. English explanation.
11. Bangla explanation.
12. Audio practice.
13. Listening exercise.
14. Speaking exercise.
15. Reading exercise.
16. Writing exercise.
17. Interactive quiz.
18. Homework.
19. Lesson completion assessment.

A learner should not be able to mark a lesson complete merely by opening it.
Use meaningful completion criteria.
Implement lesson prerequisites and sequential progression, while allowing revision of previous lessons.

10. ASSESSMENT ENGINE

Create:

* Daily quizzes.
* Weekly assessments.
* Monthly examinations.
* Cumulative revision tests.
* HSK-style practice tests.
* Final examination.

Assessment must test:

* Listening.
* Reading.
* Vocabulary.
* Grammar.
* Character recognition.
* Sentence construction.
* Writing.
* Speaking practice.

Show:

* Score.
* Correct answers.
* Explanations.
* Weak areas.
* Recommended revision lessons.

Use a transparent marking scheme.
Do not generate random or incorrect answer keys.

11. DASHBOARD AND PROGRESS

Show:

* Total course completion.
* Completed lessons.
* Current lesson.
* Daily streak.
* Vocabulary mastered.
* Revision due.
* Quiz scores.
* Monthly performance.
* Skill-wise progress.
* Achievement badges.

Use charts only when they provide meaningful learning information.
Persist progress across browser sessions using IndexedDB.
Provide export/import of learning progress as a JSON backup.
Never promise cross-device synchronization in the backend-free version.

12. UI/UX REQUIREMENTS

Design a premium international EdTech experience.
Visual direction:

* Clean, modern, academic.
* White/light neutral background.
* Deep red and restrained Chinese-inspired accent colors.
* Excellent typography.
* Clear visual hierarchy.
* Professional dashboard.
* Beautiful Chinese typography.
* Carefully designed lesson cards.
* Smooth but restrained animations.

Responsive requirements:

* Mobile-first.
* Desktop.
* Tablet.
* Small-screen mobile.
* Touch-friendly buttons.
* No horizontal overflow.
* Accessible color contrast.
* Keyboard accessibility.
* Clear loading, empty and error states.

Provide a light/dark theme option.
The website must feel like a professional learning platform, not a generic template.

13. CONTENT QUALITY CONTROL

This is a critical requirement.
Do not generate fake educational content.
Do not use:

* Lorem ipsum.
* Placeholder lessons.
* Repeated vocabulary disguised as new content.
* Incorrect Pinyin.
* Incorrect tone marks.
* Invented grammar rules.
* Incorrect translations.
* Fake audio files.
* Fake assessment results.
* Unverified stroke order.

Create structured, traceable curriculum data.
Every vocabulary item must have a unique ID.
Every lesson must have a unique ID.
Every quiz question must have a verified answer key.
Every audio asset must be checked against the content manifest.
Create validation scripts to detect:

* Missing translations.
* Missing Pinyin.
* Missing audio.
* Duplicate vocabulary.
* Invalid lesson references.
* Missing quiz answers.
* Empty lessons.
* Invalid curriculum mappings.

Where content cannot be independently verified, flag it for human review instead of presenting it as authoritative.
Keep copyright and source attribution information for curriculum datasets and audio assets.

14. GITHUB PAGES DEPLOYMENT

Prepare:

* Correct Vite base path.
* GitHub Pages configuration.
* GitHub Actions workflow.
* Production build.
* Static asset path validation.
* SPA route fallback or hash-based routing.
* Deployment instructions.
* README.

Do not use server-side dependencies.
Before deployment, verify all internal links and audio paths.

15. DEVELOPMENT WORKFLOW

IMPORTANT: Do not attempt to implement everything in one step.
Work phase by phase.
Phase 1: Inspect the project directory and create the architecture.
Phase 2: Create the design system and responsive application shell.
Phase 3: Create and validate the 180-day curriculum structure.
Phase 4: Implement the trilingual lesson engine.
Phase 5: Implement the Pinyin and pronunciation modules.
Phase 6: Implement Hanzi and stroke-order learning.
Phase 7: Implement the vocabulary and grammar engines.
Phase 8: Implement audio and listening.
Phase 9: Implement interactive exercises.
Phase 10: Implement assessments.
Phase 11: Implement dashboard and progress persistence.
Phase 12: Implement accessibility, performance and responsive QA.
Phase 13: Implement GitHub Pages deployment.
At the end of each phase:

1. Explain what was completed.
2. List created and modified files.
3. Run relevant tests.
4. Identify incomplete items.
5. Fix errors before proceeding.
6. Wait for my approval before moving to the next phase.

Maintain a PROJECT_STATUS.md file to track completed tasks and outstanding work.
Never claim a feature is complete without testing it.
START NOW:
First inspect the existing working directory.
Do not overwrite existing files without understanding their purpose.
Present the proposed architecture, folder structure, technology decisions and Phase 1 implementation plan.
Wait for my approval before implementing Phase 1.
