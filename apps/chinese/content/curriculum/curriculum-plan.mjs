// Hand-authored source of the 180-day plan. `npm run build:curriculum` expands it into curriculum.json.
// Skill codes: P pronunciation, L listening, S speaking, R reading, W writing, H characters,
// V vocabulary, G grammar. Day entry: [title, skills, objective].
// Status: authored by the course builder, NOT yet reviewed by a Mandarin teacher (reviewStatus: needs-review).
// No HSK level or word-list mapping is asserted here; that needs the official syllabus (see references).

export const references = [
  { id: 'ref-gf0025', name: 'Chinese Proficiency Grading Standards for International Chinese Language Education (GF 0025-2021)', status: 'to-verify', note: 'Used as planning orientation only. Level/word-list mapping not imported yet.' },
  { id: 'ref-hsk3', name: 'Official HSK 3.0 syllabus (applicable from July 2026)', status: 'to-verify', note: 'Source file not yet obtained; no vocabulary, character or grammar mapping is claimed.' },
  { id: 'ref-cpt', name: 'Official Chinese Proficiency Test learning and assessment framework', status: 'to-verify', note: 'Informs the skill split of assessments (listening, reading, writing); not an exam-equivalence claim.' },
];

export const months = [
  {
    title: 'Pinyin, Pronunciation and First Communication', titleBn: 'পিনইন, উচ্চারণ ও প্রাথমিক যোগাযোগ',
    outcomes: [
      'Can read any Pinyin syllable aloud with tone marks and tell the four tones apart by ear.',
      'Can greet, thank, apologise and introduce oneself in simple spoken Mandarin.',
      'Can understand and say numbers from 0 to 99.',
    ],
    requiredTopics: [
      { label: 'Pinyin', match: 'pinyin' }, { label: 'initials', match: 'initials' }, { label: 'finals', match: 'finals' },
      { label: 'tones', match: 'tones?' }, { label: 'pronunciation', match: 'pronounc|pronunciation' }, { label: 'greetings', match: 'greeting' },
      { label: 'numbers', match: 'numbers' }, { label: 'introductions', match: 'introduc' },
    ],
  },
  {
    title: 'Basic Vocabulary, Sentence Structures and Daily Life', titleBn: 'মৌলিক শব্দভাণ্ডার, বাক্যগঠন ও দৈনন্দিন জীবন',
    outcomes: [
      'Can build simple subject-verb-object sentences and ask and answer basic questions.',
      'Can talk about family, nationality, occupation and age.',
      'Can describe simple daily activities and likes.',
    ],
    requiredTopics: [
      { label: 'vocabulary', match: 'vocabulary' }, { label: 'pronouns', match: 'pronouns' }, { label: 'questions', match: 'questions?' },
      { label: 'sentence structures', match: 'sentence structures?' }, { label: 'family', match: 'family' }, { label: 'daily activities', match: 'daily activities' },
    ],
  },
  {
    title: 'Food, Shopping, Time and Getting Around', titleBn: 'খাবার, কেনাকাটা, সময় ও যাতায়াত',
    outcomes: [
      'Can tell the time, say dates and talk about a daily schedule.',
      'Can order food and drink and buy simple items, understanding prices.',
      'Can ask for and follow simple directions and name common means of transport.',
    ],
    requiredTopics: [
      { label: 'food', match: 'food' }, { label: 'shopping', match: 'shopping' }, { label: 'time', match: 'time' }, { label: 'dates', match: 'dates' },
      { label: 'places', match: 'places' }, { label: 'transportation', match: 'transportation' }, { label: 'everyday communication', match: 'everyday' },
    ],
  },
  {
    title: 'Grammar, Listening, Reading and Writing', titleBn: 'ব্যাকরণ, শোনা, পড়া ও লেখা',
    outcomes: [
      'Can use aspect markers, modal verbs and common complements in correct word order.',
      'Can link ideas with common conjunctions and express duration.',
      'Can follow short listening passages, read short notices and write a short paragraph.',
    ],
    requiredTopics: [
      { label: 'grammar', match: 'grammar|aspect|modal' }, { label: 'listening', match: 'listening' }, { label: 'reading', match: 'reading' },
      { label: 'writing', match: 'writing' }, { label: 'sentence construction', match: 'sentence construction' }, { label: 'practical conversations', match: 'practical conversations?' },
    ],
  },
  {
    title: 'Travel, Study, Work and Social Situations', titleBn: 'ভ্রমণ, শিক্ষা, কাজ ও সামাজিক পরিস্থিতি',
    outcomes: [
      'Can handle simple travel situations: tickets, hotel, sightseeing and weather talk.',
      'Can talk about study and work, including schedules, tasks and phone messages.',
      'Can take part in longer social conversations and understand short texts with comprehension questions.',
    ],
    requiredTopics: [
      { label: 'travel', match: 'travel' }, { label: 'education', match: 'education|school|study' }, { label: 'work', match: 'work' },
      { label: 'social situations', match: 'social|invit' }, { label: 'longer conversations', match: 'longer conversations?' }, { label: 'comprehension', match: 'comprehension' },
    ],
  },
  {
    title: 'Intermediate Communication, Integrated Skills and Mock Practice', titleBn: 'মধ্যবর্তী যোগাযোগ, সমন্বিত দক্ষতা ও মক অনুশীলন',
    outcomes: [
      'Can narrate past events and give opinions with reasons using more complex structures.',
      'Can integrate listening, speaking, reading and writing in a single task.',
      'Can complete HSK-style unofficial practice papers and use the results to target revision.',
    ],
    requiredTopics: [
      { label: 'intermediate communication', match: 'intermediate' }, { label: 'integrated skills', match: 'integrated skills' },
      { label: 'revision', match: 'revision' }, { label: 'HSK-style mock', match: 'HSK-style mock' },
    ],
  },
];

// weeks[i] belongs to months[Math.floor(i / 4)].
export const weeks = [
  // ---------- Month 1 ----------
  { title: 'Mandarin Sounds: Tones, Basic Finals and First Initials', titleBn: 'মান্দারিন ধ্বনি: টোন, মৌলিক স্বরধ্বনি ও প্রথম ব্যঞ্জনধ্বনি',
    outcomes: ['Can identify and produce the four tones and the neutral tone on single syllables.', 'Can read Pinyin syllables built from the initials b p m f d t n l and the finals a o e i u ü.'],
    days: [
      ['Welcome: Mandarin, Putonghua and the Chinese writing system', 'LV', 'Explain what Putonghua, Pinyin and Hanzi are and how the 180-day course is organised.'],
      ['The four tones and the neutral tone', 'PL', 'Hear and mark the four tones and the neutral tone, and match each tone to its contour.'],
      ['Simple finals: a o e i u ü', 'PL', 'Pronounce the six simple finals and distinguish u from ü.'],
      ['Initials group 1: b p m f', 'PS', 'Read and say syllables with b p m f, contrasting unaspirated b with aspirated p.'],
      ['Initials group 2: d t n l', 'PS', 'Read and say syllables with d t n l, contrasting d with t and n with l.'],
    ] },
  { title: 'Pinyin Initials and Compound Finals', titleBn: 'পিনইনের ব্যঞ্জনধ্বনি ও যৌগিক স্বরধ্বনি',
    outcomes: ['Can read all 21 Pinyin initials in combination with simple finals.', 'Can read the compound finals ai ei ao ou and apply the j q x spelling rule for ü.'],
    days: [
      ['Initials group 3: g k h', 'PS', 'Read and say syllables with g k h, contrasting g with k.'],
      ['Initials group 4: j q x and Pinyin spelling of ü', 'PR', 'Read j q x syllables and explain why ü is written u after j, q and x.'],
      ['Initials group 5: zh ch sh r (retroflex initials)', 'PL', 'Produce zh ch sh r and distinguish them from j q x by ear.'],
      ['Initials group 6: z c s and the zh/z contrast', 'PL', 'Produce z c s and contrast them with zh ch sh in listening discrimination.'],
      ['Compound finals: ai ei ao ou', 'PR', 'Read and say syllables with ai ei ao ou in all four tones.'],
    ] },
  { title: 'Nasal Finals and Tone Changes', titleBn: 'নাসিক্য ধ্বনি ও টোন পরিবর্তন',
    outcomes: ['Can distinguish front nasal (-n) from back nasal (-ng) finals in speech.', 'Can apply third-tone sandhi and the tone changes of 不 and 一.'],
    days: [
      ['Nasal finals: an en in un ün', 'PL', 'Read and say syllables ending in -n and hear the difference from -ng.'],
      ['Nasal finals: ang eng ing ong', 'PL', 'Read and say syllables ending in -ng and contrast them with -n finals.'],
      ['Finals beginning with i, u and ü, and the y/w spelling rules', 'PR', 'Read finals such as ia ie iao iu uo ui and spell them with y and w when there is no initial.'],
      ['Third-tone sandhi', 'PS', 'Apply the third-tone change rule when two third tones occur together and read it aloud.'],
      ['Tone changes of 不 and 一', 'PG', 'State and apply the tone changes of 不 and 一 before each tone.'],
    ] },
  { title: 'Greetings, Introductions and Numbers', titleBn: 'অভিবাদন, পরিচয় ও সংখ্যা',
    outcomes: ['Can greet people, say thank you and goodbye and apologise.', 'Can introduce oneself by name and count and read numbers from 0 to 99.'],
    days: [
      ['Greetings: 你好, 你们好 and 再见', 'LS', 'Use basic greetings and farewells appropriately with correct tones.'],
      ['Polite expressions: thanks, apologies and replies', 'LS', 'Say thank you, sorry and the standard replies in a short exchange.'],
      ['Introductions: saying your name with 我叫', 'SG', 'Introduce yourself and ask someone’s name in a short dialogue.'],
      ['Numbers 0 to 10', 'LVH', 'Recognise, say and write the numbers 0 to 10.'],
      ['Numbers 11 to 99', 'LVS', 'Build, say and understand numbers from 11 to 99.'],
    ] },
  // ---------- Month 2 ----------
  { title: 'Pronouns, 是 Sentences and Yes/No Questions', titleBn: 'সর্বনাম, 是 বাক্য ও হ্যাঁ/না প্রশ্ন',
    outcomes: ['Can use personal pronouns and the plural marker 们 correctly.', 'Can make and answer statements with 是 and yes/no questions with 吗.'],
    days: [
      ['Personal pronouns: 我, 你, 他, 她, 它 and 们', 'VG', 'Use the singular and plural personal pronouns in simple sentences.'],
      ['Sentence structures with 是 and 不是', 'GS', 'Form affirmative and negative sentences of the pattern A 是 B.'],
      ['Countries and nationalities', 'VL', 'Say where people are from and ask about nationality.'],
      ['Occupations and basic vocabulary for jobs', 'VR', 'Name common occupations and say what someone does.'],
      ['Yes/no questions with 吗', 'GS', 'Ask and answer yes/no questions with 吗.'],
    ] },
  { title: 'Question Words and Basic Sentence Structures', titleBn: 'প্রশ্নবাচক শব্দ ও মৌলিক বাক্যগঠন',
    outcomes: ['Can ask questions with 什么, 谁, 哪儿 and 怎么样 and answer them.', 'Can build subject-verb-object sentences with 也, 都, 的 and 有.'],
    days: [
      ['Questions with 什么 and 谁', 'GL', 'Ask what and who questions and answer them in full sentences.'],
      ['Questions about place and state: 哪儿 and 怎么样', 'GS', 'Ask where and how-is-it questions and respond appropriately.'],
      ['Sentence structures: subject-verb-object, 也 and 都', 'GW', 'Order words correctly in simple sentences and place 也 and 都 before the verb.'],
      ['Possession with 的 and the verb 有', 'GR', 'Express possession with 的 and say what one has or does not have with 有 and 没有.'],
      ['Measure words: 个 and the first common classifiers', 'VG', 'Use number + measure word + noun with a first set of common measure words.'],
    ] },
  { title: 'Family and Describing People', titleBn: 'পরিবার ও মানুষের বর্ণনা',
    outcomes: ['Can name family members and talk about family size and ages.', 'Can describe people with simple adjectives using 很.'],
    days: [
      ['Family members and relatives', 'VL', 'Name immediate and extended family members.'],
      ['Talking about family: 有 and asking 几 or 多少', 'GS', 'Say how many people are in a family and ask about family members.'],
      ['Ages and asking 多大', 'GL', 'Ask and tell ages for different kinds of people.'],
      ['Basic adjectives with 很', 'VG', 'Use common adjectives in the pattern subject + 很 + adjective.'],
      ['Describing appearance and personality (simple)', 'VW', 'Write and say two or three sentences describing a person.'],
    ] },
  { title: 'Daily Activities and Basic Vocabulary', titleBn: 'দৈনন্দিন কাজ ও মৌলিক শব্দভাণ্ডার',
    outcomes: ['Can use common verbs to describe daily activities and routines.', 'Can state where something or someone is with 在 and express likes with 喜欢.'],
    days: [
      ['Common verbs: 吃, 喝, 看, 去, 来', 'VGS', 'Use five high-frequency verbs in simple sentences.'],
      ['Daily activities: waking, working, studying and resting', 'VL', 'Describe a basic daily routine with a sequence of activities.'],
      ['Location with 在 and place words', 'GS', 'Say where a person or thing is using 在.'],
      ['Hobbies and likes with 喜欢', 'GVS', 'Talk about hobbies with 喜欢 + verb or noun.'],
      ['Negation with 不 and 没', 'G', 'Choose correctly between 不 and 没 in present and past statements.'],
    ] },
  // ---------- Month 3 ----------
  { title: 'Time and Dates', titleBn: 'সময় ও তারিখ',
    outcomes: ['Can tell the time and ask what time it is.', 'Can say days, months and dates and place time words correctly in a sentence.'],
    days: [
      ['Telling time: hours and minutes', 'LS', 'Read and say clock times with 点 and 分.'],
      ['Days of the week', 'VL', 'Say and recognise the seven days of the week.'],
      ['Months and dates', 'VS', 'Say a full date including month, day and weekday.'],
      ['Word order with time words', 'GW', 'Place time expressions before the verb in a sentence.'],
      ['Daily schedules with 每天', 'RS', 'Describe a schedule with time expressions and 每天.'],
    ] },
  { title: 'Food and Restaurants', titleBn: 'খাবার ও রেস্তোরাঁ',
    outcomes: ['Can name common foods and drinks and state preferences.', 'Can order a meal and ask for the bill in a restaurant role-play.'],
    days: [
      ['Common foods and drinks', 'VL', 'Name and recognise everyday foods and drinks.'],
      ['Ordering with 要 and 想要', 'GS', 'Order items using 我要 and polite request forms.'],
      ['Taste and preference adjectives', 'VG', 'Describe taste and say what you like or dislike eating.'],
      ['Restaurant everyday communication: menu and bill', 'LS', 'Complete a restaurant dialogue from seating to paying.'],
      ['Measure words for food and drink: 杯, 碗, 瓶', 'VG', 'Use measure words for food and drink when ordering.'],
    ] },
  { title: 'Shopping and Prices', titleBn: 'কেনাকাটা ও দাম',
    outcomes: ['Can ask for and understand prices.', 'Can buy simple items and make a basic comparison with 比.'],
    days: [
      ['Money and prices: 块, 元 and 多少钱', 'LV', 'Ask the price and understand amounts of money.'],
      ['Clothes and colours', 'VR', 'Name common clothing and colours and describe an item.'],
      ['Shopping phrases: 太...了 and bargaining basics', 'GS', 'Comment on price and size with 太...了 and make a simple bargaining exchange.'],
      ['Simple comparison with 比', 'GW', 'Compare two things with A 比 B + adjective.'],
      ['Shopping dialogue: everyday communication in a shop', 'LS', 'Complete a shop dialogue choosing, asking the price and paying.'],
    ] },
  { title: 'Places, Directions and Transportation', titleBn: 'স্থান, দিকনির্দেশ ও যাতায়াত',
    outcomes: ['Can name common places in a city and describe where they are.', 'Can ask for and give simple directions and choose a means of transportation.'],
    days: [
      ['Places in a city', 'VR', 'Name common public places and say where one is going.'],
      ['Location words: 上, 下, 前, 后, 里', 'GV', 'Describe positions using location words.'],
      ['Directions: 左, 右 and 一直走', 'LS', 'Give and follow simple directions.'],
      ['Transportation: 坐 and 怎么去', 'VGS', 'Say how you travel and ask how to get somewhere.'],
      ['Asking the way: a complete dialogue', 'LS', 'Complete a dialogue asking for directions to a place.'],
    ] },
  // ---------- Month 4 ----------
  { title: 'Aspect and Sentence Construction', titleBn: 'অ্যাসপেক্ট ও বাক্য নির্মাণ',
    outcomes: ['Can use 了, 过 and 在/正在 to express completed, experienced and ongoing actions.', 'Can assemble correctly ordered sentences from scrambled words.'],
    days: [
      ['Grammar: 了 for completed actions', 'GW', 'Use 了 after verbs to report completed actions.'],
      ['Grammar: 过 for past experience', 'GS', 'Talk about experiences with verb + 过.'],
      ['Ongoing actions with 在 and 正在', 'GL', 'Say what someone is doing now.'],
      ['Near future with 要...了 and 会', 'GS', 'Express an event about to happen and a prediction.'],
      ['Sentence construction and ordering practice', 'GW', 'Reorder scrambled words into correct Chinese sentences.'],
    ] },
  { title: 'Modal Verbs and Complements', titleBn: 'মডাল ক্রিয়া ও কমপ্লিমেন্ট',
    outcomes: ['Can use 想, 要, 能, 可以 and 会 to express wish, need, ability and permission.', 'Can use degree and basic resultative complements.'],
    days: [
      ['Wanting and needing: 想 and 要', 'GS', 'Distinguish and use 想 and 要.'],
      ['Ability and permission: 能 and 可以', 'GS', 'Ask for and give permission and express ability.'],
      ['Learned skill with 会', 'GS', 'Talk about what you know how to do.'],
      ['Degree complement with 得', 'GW', 'Describe how well someone does something with verb + 得 + adjective.'],
      ['Resultative complements: 看见, 听懂 and similar', 'GL', 'Use a first set of resultative complements correctly.'],
    ] },
  { title: 'Connecting Ideas and Duration', titleBn: 'ভাবের সংযোগ ও সময়কাল',
    outcomes: ['Can link clauses with 因为...所以, 但是 and 如果...就.', 'Can say how long something lasts and do things together with 和, 跟 and 一起.'],
    days: [
      ['Cause and result: 因为...所以', 'GW', 'Connect a reason and a result in one sentence.'],
      ['Contrast with 但是 and 可是', 'GS', 'Express contrast in a two-clause sentence.'],
      ['Conditions with 如果...就', 'GW', 'State a condition and its consequence.'],
      ['Doing things together: 和, 跟 and 一起', 'GS', 'Describe shared activities and make suggestions.'],
      ['Duration expressions: 一个小时 and similar', 'GL', 'Say how long an activity takes or lasted.'],
    ] },
  { title: 'Listening, Reading and Writing Skills', titleBn: 'শোনা, পড়া ও লেখার দক্ষতা',
    outcomes: ['Can follow a short dialogue and answer comprehension questions.', 'Can read a short notice and write a short paragraph of connected sentences.'],
    days: [
      ['Listening strategies: short dialogues', 'L', 'Apply listening strategies to short everyday dialogues and answer questions.'],
      ['Reading: short notices and messages', 'RH', 'Read short notices and extract key information.'],
      ['Writing: from Pinyin to characters', 'WH', 'Write common words in characters from Pinyin prompts.'],
      ['Writing a short self-introduction paragraph', 'WR', 'Write a short paragraph introducing yourself.'],
      ['Practical conversations: phone calls and appointments', 'LS', 'Make a simple appointment by phone in a role-play.'],
    ] },
  // ---------- Month 5 ----------
  { title: 'Travel', titleBn: 'ভ্রমণ',
    outcomes: ['Can buy tickets and check in at an airport or hotel in role-plays.', 'Can talk about the weather, seasons and simple travel plans.'],
    days: [
      ['Travel: airport and tickets', 'VLS', 'Buy a ticket and handle check-in in a role-play.'],
      ['Travel: hotel and booking', 'VLS', 'Book a room and ask about services.'],
      ['Sightseeing and asking for help', 'LSR', 'Ask for information and request photos politely.'],
      ['Weather and seasons', 'VL', 'Describe the weather and the four seasons.'],
      ['Travel plans with 打算', 'GS', 'Describe plans and intentions for a trip.'],
    ] },
  { title: 'Education and Study', titleBn: 'শিক্ষা ও পড়াশোনা',
    outcomes: ['Can talk about school subjects, classes and study habits.', 'Can read short comprehension texts about school life and answer questions.'],
    days: [
      ['Education: school subjects and places', 'VR', 'Name school subjects and places at school.'],
      ['Classroom activities and instructions', 'LS', 'Understand and give simple classroom instructions.'],
      ['Study habits and learning Chinese', 'SW', 'Describe how and when you study.'],
      ['Exams and results: reading comprehension', 'RV', 'Read a short text about exams and answer comprehension questions.'],
      ['Studying and plans: talking about university', 'S', 'Discuss study plans and future courses.'],
    ] },
  { title: 'Work', titleBn: 'কর্মক্ষেত্র',
    outcomes: ['Can describe a job and the workplace.', 'Can handle simple workplace communication: schedules, calls, messages and short emails.'],
    days: [
      ['Work: jobs and the workplace', 'VR', 'Name workplace roles and objects and describe a job.'],
      ['Meetings and schedules', 'LS', 'Arrange a meeting time and place.'],
      ['Telephone and messages at work', 'LS', 'Take and leave a simple phone message.'],
      ['Short emails and written notices', 'WR', 'Write and read a short work message.'],
      ['Describing responsibilities: longer conversations', 'SL', 'Hold a longer conversation about work duties.'],
    ] },
  { title: 'Social Life and Health', titleBn: 'সামাজিক জীবন ও স্বাস্থ্য',
    outcomes: ['Can invite, accept and decline politely and talk about festivals.', 'Can describe symptoms and handle a simple doctor or pharmacy visit.'],
    days: [
      ['Social situations: inviting, accepting and declining', 'LS', 'Make, accept and decline an invitation politely.'],
      ['Festivals and customs (neutral overview)', 'RV', 'Read about common festivals and say what people do.'],
      ['Health: body parts and symptoms', 'VL', 'Name body parts and describe simple symptoms.'],
      ['At the pharmacy and doctor', 'LS', 'Role-play a simple visit to a doctor or pharmacy.'],
      ['Opinions and feelings with 觉得', 'GS', 'Give an opinion and say how you feel with 觉得.'],
    ] },
  // ---------- Month 6 ----------
  { title: 'Longer Discourse and Intermediate Structures', titleBn: 'দীর্ঘ আলাপ ও মধ্যবর্তী বাক্যকাঠামো',
    outcomes: ['Can narrate a past event in connected sentences.', 'Can use introductory 把 and 被 sentences and extended comparisons.'],
    days: [
      ['Intermediate communication: narrating a past event', 'SW', 'Tell a short story about a past event in sequence.'],
      ['Introduction to 把 sentences', 'GW', 'Form simple 把 sentences and explain when they are used.'],
      ['Introduction to 被 sentences', 'GR', 'Recognise and form simple 被 sentences.'],
      ['Extended comparisons: 比, 没有 and 跟...一样', 'GS', 'Compare people and things with three comparison patterns.'],
      ['Giving opinions with reasons', 'SW', 'State an opinion and support it with two reasons.'],
    ] },
  { title: 'Extended Listening and Reading', titleBn: 'বিস্তৃত শোনা ও পড়া',
    outcomes: ['Can understand a longer dialogue and answer detail questions.', 'Can read a medium-length passage, find specific information and summarise it aloud.'],
    days: [
      ['Extended listening: longer dialogues', 'L', 'Follow a longer dialogue and answer detail and gist questions.'],
      ['Extended reading: medium-length passages', 'RH', 'Read a medium-length passage and answer comprehension questions.'],
      ['Scanning for information in texts', 'R', 'Find specific facts in notices, schedules and short articles.'],
      ['Guessing meaning from radicals and components', 'HV', 'Use radicals and components to infer the meaning of unfamiliar characters.'],
      ['Summarising a passage aloud', 'SR', 'Give an oral summary of a short text in your own words.'],
    ] },
  { title: 'Integrated Skills and Revision', titleBn: 'সমন্বিত দক্ষতা ও পুনরালোচনা',
    outcomes: ['Can revise Months 1 to 5 using targeted review of weak areas.', 'Can complete a task combining listening, speaking, reading and writing.'],
    days: [
      ['Revision: pronunciation, Pinyin and basics (Months 1 and 2)', 'PLS', 'Revise Pinyin, tones and basic sentences and fix recurring errors.'],
      ['Revision: food, shopping, time and places (Month 3)', 'VLS', 'Revise Month 3 vocabulary and structures through role-plays.'],
      ['Revision: grammar and skills (Month 4)', 'GRW', 'Revise aspect, modal verbs, complements and connectors.'],
      ['Revision: travel, study, work and social (Month 5)', 'VLS', 'Revise Month 5 situations through longer conversations.'],
      ['Integrated skills task: listen, speak, read and write', 'LSRW', 'Complete a four-skill task on a single everyday topic.'],
    ] },
  { title: 'HSK-Style Mock Practice', titleBn: 'HSK-ধাঁচের মক অনুশীলন',
    outcomes: ['Can complete HSK-style listening, reading and writing practice sections under time limits.', 'Can analyse mistakes and plan targeted revision from practice results.'],
    days: [
      ['HSK-style mock practice: listening section', 'L', 'Complete an unofficial listening practice section under timed conditions.'],
      ['HSK-style mock practice: reading section', 'R', 'Complete an unofficial reading practice section under timed conditions.'],
      ['HSK-style mock practice: writing and sentence construction', 'WG', 'Complete unofficial sentence-construction and writing tasks.'],
      ['Speaking scenarios (practical assessment, not an HSK section)', 'S', 'Complete role-play speaking scenarios for practical communication.'],
      ['Error analysis and targeted revision', 'GV', 'Analyse recurring mistakes and plan revision.'],
    ] },
];

export const finalPeriod = {
  title: 'Final Consolidation and Examination', titleBn: 'চূড়ান্ত পুনরালোচনা ও পরীক্ষা',
  days: [
    ['Cumulative revision: pronunciation and Pinyin', 'PL', 'Revise the Pinyin system, tones and tone changes with listening discrimination.', 'consolidation'],
    ['Cumulative revision: vocabulary and characters', 'VH', 'Revise the course vocabulary and characters with spaced repetition.', 'consolidation'],
    ['Cumulative revision: grammar patterns', 'G', 'Revise all grammar patterns with correction exercises.', 'consolidation'],
    ['Cumulative revision: listening', 'L', 'Practise listening comprehension across all course topics.', 'consolidation'],
    ['Cumulative revision: reading', 'R', 'Practise reading comprehension across all course topics.', 'consolidation'],
    ['Cumulative revision: writing and sentence construction', 'WG', 'Practise writing and sentence construction across all course topics.', 'consolidation'],
    ['Cumulative revision: speaking scenarios', 'S', 'Practise speaking scenarios covering the whole course.', 'consolidation'],
    ['Full mock examination 1 (unofficial, HSK-style)', 'LRWG', 'Complete a full timed practice paper.', 'mock'],
    ['Review of mock examination 1 and weak areas', 'GV', 'Review mistakes in mock 1 and revise weak areas.', 'consolidation'],
    ['Full mock examination 2 (unofficial, HSK-style)', 'LRWG', 'Complete a second full timed practice paper.', 'mock'],
    ['Final comprehensive examination', 'LRWGV', 'Complete the final comprehensive course examination.', 'final'],
    ['Final review, results and next steps', 'V', 'Review the final results and plan the next stage of study.', 'consolidation'],
  ],
};
