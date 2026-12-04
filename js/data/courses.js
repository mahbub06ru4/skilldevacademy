/**
 * COURSE CATALOG — single source of truth for cards, detail pages, cart and checkout.
 * Every text field is a { bn, en } pair. Edit freely: pages are fully data-driven.
 *
 * price shapes
 *   price: { amount, unit: 'month' | 'course' }      single fixed fee
 *   variants: [{ id, label, amount, unit, from? }]   fee depends on the selected option
 *   (neither)                                        "contact for details" — no price is invented
 *
 * modes: delivery modes the course is designed for. Which ones can actually be ordered is decided
 *        by SITE.modes in js/config.js (today: online only). Variants may carry a `mode` too.
 * qtyUnit: 'month'  -> cart quantity means "months paid now" (max = maxQty)
 */
const L = (bn, en) => ({ bn, en });
const list = (...pairs) => pairs.map(([bn, en]) => L(bn, en));

const FREE_NOTE = L(
  'শুরুর আগে একটি ফ্রি ইন্ট্রোডাক্টরি ক্লাসে অংশ নিয়ে কোর্সটি বুঝে নিতে পারেন।',
  'You can join a free introductory class first to understand the course before enrolling.'
);

/* ------------------------------------------------------------------ */
/* ABACUS levels (editable) — 8 levels x 3 months = 24 months          */
/* ------------------------------------------------------------------ */
const abacusLevels = [
  {
    t: L('লেভেল ১ — Foundation', 'Level 1 — Foundation'),
    items: list(
      ['সংখ্যা চেনা ও গণনা (Number recognition)', 'Number recognition and counting'],
      ['অ্যাবাকাসের গঠন ও সঠিকভাবে ধরার নিয়ম', 'Parts of the abacus and correct finger posture'],
      ['বিডের মৌলিক নড়াচড়া (Bead movement)', 'Basic bead movement'],
      ['এক অঙ্কের যোগ-বিয়োগ', 'Single-digit addition and subtraction']
    ),
  },
  {
    t: L('লেভেল ২ — Basic Abacus', 'Level 2 — Basic Abacus'),
    items: list(
      ['দুই অঙ্কের যোগ ও বিয়োগ', 'Two-digit addition and subtraction'],
      ['ছোট বন্ধু ও বড় বন্ধু সূত্রের ভূমিকা', 'Introduction to small-friend and big-friend formulas'],
      ['নিয়মিত অনুশীলন ও শ্রুতি-গণনা', 'Regular drills and dictation practice'],
      ['লেভেল ২ মূল্যায়ন', 'Level 2 assessment']
    ),
  },
  {
    t: L('লেভেল ৩ — Intermediate', 'Level 3 — Intermediate'),
    items: list(
      ['তিন অঙ্কের যোগ-বিয়োগ', 'Three-digit addition and subtraction'],
      ['সূত্রের মিশ্র প্রয়োগ', 'Mixed use of formulas'],
      ['গতি ও নির্ভুলতার প্রাথমিক অনুশীলন', 'Early speed-and-accuracy practice'],
      ['লেভেল ৩ মূল্যায়ন', 'Level 3 assessment']
    ),
  },
  {
    t: L('লেভেল ৪ — Advanced Basic Calculations', 'Level 4 — Advanced Basic Calculations'),
    items: list(
      ['গুণের পরিচিতি (Multiplication)', 'Introduction to multiplication'],
      ['ভাগের পরিচিতি (Division)', 'Introduction to division'],
      ['চার অঙ্ক পর্যন্ত যোগ-বিয়োগ', 'Addition and subtraction up to four digits'],
      ['লেভেল ৪ মূল্যায়ন', 'Level 4 assessment']
    ),
  },
  {
    t: L('লেভেল ৫ — Advanced Mental Arithmetic', 'Level 5 — Advanced Mental Arithmetic'),
    items: list(
      ['মানসিক অ্যাবাকাসের ছবি কল্পনা (Visualization)', 'Visualizing the abacus in the mind'],
      ['অ্যাবাকাস ছাড়া সহজ হিসাব', 'Simple calculations without the physical abacus'],
      ['গুণ-ভাগের অনুশীলন', 'Multiplication and division drills'],
      ['লেভেল ৫ মূল্যায়ন', 'Level 5 assessment']
    ),
  },
  {
    t: L('লেভেল ৬ — Speed Calculation', 'Level 6 — Speed Calculation'),
    items: list(
      ['সময়-নির্ধারিত অনুশীলন', 'Timed practice sets'],
      ['গতি ও নির্ভুলতার ভারসাম্য', 'Balancing speed and accuracy'],
      ['দীর্ঘ সংখ্যার মানসিক যোগ-বিয়োগ', 'Mental addition and subtraction of longer numbers'],
      ['লেভেল ৬ মূল্যায়ন', 'Level 6 assessment']
    ),
  },
  {
    t: L('লেভেল ৭ — Advanced Mental Math', 'Level 7 — Advanced Mental Math'),
    items: list(
      ['জটিল গুণ ও ভাগ মনে মনে', 'Complex multiplication and division mentally'],
      ['মিশ্র অপারেশন সমস্যা', 'Mixed-operation problems'],
      ['একাগ্রতা ও স্মৃতি-শক্তি অনুশীলন', 'Concentration and memory exercises'],
      ['লেভেল ৭ মূল্যায়ন', 'Level 7 assessment']
    ),
  },
  {
    t: L('লেভেল ৮ — Mastery', 'Level 8 — Mastery'),
    items: list(
      ['সব দক্ষতার সমন্বিত পুনরাবৃত্তি', 'Integrated revision of all skills'],
      ['উচ্চ-গতির মানসিক গণনা', 'High-speed mental calculation'],
      ['চূড়ান্ত পরীক্ষা ও ফিডব্যাক', 'Final assessment and feedback'],
      ['পরবর্তী শেখার পরামর্শ', 'Guidance for further learning']
    ),
  },
].map((lv) => ({ ...lv, meta: L('৩ মাস', '3 months') }));

/* ------------------------------------------------------------------ */
/* Shared FAQ builders                                                 */
/* ------------------------------------------------------------------ */
const faqOnline = {
  q: L('ক্লাস কি অনলাইনে হবে?', 'Are the classes online?'),
  a: L(
    'হ্যাঁ, বর্তমানে ক্লাস সম্পূর্ণ অনলাইনে পরিচালিত হয়। ভবিষ্যতে অফলাইন ক্লাস চালু হলে এখানে জানানো হবে।',
    'Yes, classes are currently 100% online. If offline classes start in future, it will be announced here.'
  ),
};
const faqPay = {
  q: L('কীভাবে ভর্তি ও পেমেন্ট করব?', 'How do I enroll and pay?'),
  a: L(
    'কোর্স কার্টে যোগ করে Checkout-এ যান, bKash-এ Send Money করে Transaction ID দিয়ে Enroll Request পাঠান। কর্তৃপক্ষ ম্যানুয়ালি পেমেন্ট যাচাই করে আপনার সাথে যোগাযোগ করবে।',
    'Add the course to your cart, go to Checkout, send money via bKash and submit the enroll request with your Transaction ID. The academy verifies payment manually and will contact you.'
  ),
};
const faqFree = {
  q: L('ফ্রি ক্লাস কীভাবে পাব?', 'How can I get a free class?'),
  a: L(
    'ফ্রি ক্লাস পেজ থেকে অনুরোধ পাঠান বা WhatsApp-এ যোগাযোগ করুন। আমরা সময় জানিয়ে দেব।',
    'Send a request from the Free Class page or message us on WhatsApp. We will confirm a suitable time.'
  ),
};

/* ------------------------------------------------------------------ */
/* COURSES                                                             */
/* ------------------------------------------------------------------ */
export const COURSES = [
  /* ============================ ABACUS ============================ */
  {
    id: 'abacus',
    cat: 'abacus',
    icon: 'abacus',
    tone: 'orange',
    title: L('অ্যাবাকাস ট্রেনিং', 'Abacus Training'),
    short: L(
      'বিডের মাধ্যমে যোগ-বিয়োগ-গুণ-ভাগ শিখে মানসিক গণনা, একাগ্রতা ও গতি বাড়ান।',
      'Learn calculation with beads and grow mental arithmetic, concentration and speed.'
    ),
    overview: L(
      'অ্যাবাকাস ট্রেনিং একটি ধাপে ধাপে পরিকল্পিত কোর্স। ৮টি লেভেলের প্রতিটিতে ৩ মাস করে মোট ২৪ মাসে শিক্ষার্থী বিডের নড়াচড়া থেকে শুরু করে মানসিক গণনা পর্যন্ত দক্ষতা অর্জন করে। প্রতিটি লেভেলের নিজস্ব কারিকুলাম ও মূল্যায়ন রয়েছে।',
      'Abacus Training is a step-by-step programme. Across 8 levels of 3 months each (24 months in total), learners move from bead movement to full mental arithmetic. Every level has its own curriculum and assessment.'
    ),
    duration: L('৮ লেভেল × ৩ মাস = ২৪ মাস', '8 levels × 3 months = 24 months'),
    price: { amount: 1000, unit: 'month' },
    qtyUnit: 'month',
    maxQty: 24,
    learn: list(
      ['সংখ্যা চেনা ও গণনা', 'Number recognition and counting'],
      ['অ্যাবাকাসের মূল ধারণা', 'Abacus fundamentals'],
      ['বিডের সঠিক নড়াচড়া', 'Correct bead movement'],
      ['যোগ ও বিয়োগ', 'Addition and subtraction'],
      ['গুণ ও ভাগ', 'Multiplication and division'],
      ['মানসিক গণনা (Mental arithmetic)', 'Mental arithmetic'],
      ['ভিজ্যুয়ালাইজেশন ক্ষমতা', 'Visualization skills'],
      ['গতি ও নির্ভুলতা', 'Speed and accuracy']
    ),
    curriculum: abacusLevels,
    curriculumTitle: L('৮ লেভেলের কারিকুলাম', '8-level curriculum'),
    curriculumNote: L(
      'লেভেলের নাম ও বিষয়বস্তু প্রয়োজন অনুযায়ী পরিবর্তনযোগ্য। প্রতিটি লেভেল শেষে মূল্যায়ন হয়।',
      'Level names and topics are editable and may be adjusted. Each level ends with an assessment.'
    ),
    outcomes: list(
      ['দ্রুত ও নির্ভুলভাবে হিসাব করার আত্মবিশ্বাস', 'Confidence in fast and accurate calculation'],
      ['উন্নত মনোযোগ ও একাগ্রতা', 'Better focus and concentration'],
      ['মনে মনে গণনা করার সক্ষমতা', 'Ability to calculate mentally'],
      ['গণিতের প্রতি আগ্রহ ও ভীতি দূর', 'More interest in, and less fear of, maths']
    ),
    whoFor: list(
      ['গণিতে ভিত্তি মজবুত করতে চাওয়া শিশু-কিশোর', 'Children who want a stronger maths foundation'],
      ['মনোযোগ ও স্মৃতি-শক্তি বাড়াতে আগ্রহী শিক্ষার্থী', 'Learners who want better focus and memory'],
      ['অভিভাবক যারা কাঠামোবদ্ধ কোর্স চান', 'Parents looking for a structured course']
    ),
    prereq: list(
      ['কোনো পূর্ব অভিজ্ঞতা লাগবে না', 'No prior experience needed'],
      ['১ থেকে ১০০ পর্যন্ত সংখ্যা পড়তে পারলে সুবিধা হয়', 'Being able to read numbers up to 100 helps'],
      ['ইন্টারনেট সংযোগসহ ফোন/ট্যাব/কম্পিউটার', 'A phone/tablet/computer with internet']
    ),
    structure: list(
      ['লাইভ অনলাইন ক্লাস ও নির্দেশনা', 'Live online classes with guidance'],
      ['প্রতিদিন অনুশীলনের জন্য হোমওয়ার্ক', 'Daily practice homework'],
      ['প্রতি লেভেল শেষে মূল্যায়ন', 'Assessment at the end of every level'],
      ['অভিভাবকের সাথে অগ্রগতি আলোচনা', 'Progress discussion with parents']
    ),
    faqs: [
      {
        q: L('অ্যাবাকাস কোর্সের মাসিক ফি কত?', 'What is the monthly fee?'),
        a: L('প্রতি মাসে ৳১,০০০।', '৳1,000 per month.'),
      },
      {
        q: L('পুরো কোর্স শেষ করতে কত সময় লাগে?', 'How long does the full course take?'),
        a: L('৮টি লেভেল, প্রতিটি ৩ মাস — মোট ২৪ মাস।', '8 levels of 3 months each — 24 months in total.'),
      },
      {
        q: L('মাঝপথে লেভেল পরিবর্তন করা যায়?', 'Can a learner start at a higher level?'),
        a: L(
          'শিক্ষার্থীর বর্তমান দক্ষতা দেখে উপযুক্ত লেভেল নির্ধারণের বিষয়ে যোগাযোগ করুন।',
          'Please contact us — we can discuss the right starting level based on the learner’s current skill.'
        ),
      },
      faqFree,
      faqOnline,
      faqPay,
    ],
    freeClass: true,
    related: ['phonics', 'school-programming', 'chinese'],
  },

  /* ============================ PHONICS ============================ */
  {
    id: 'phonics',
    cat: 'phonics',
    icon: 'abc',
    tone: 'blue',
    title: L('ফনিক্স ট্রেনিং', 'Phonics Training'),
    short: L(
      'ইংরেজি বর্ণের ধ্বনি, ব্লেন্ডিং ও পড়ার দক্ষতা — শুরু থেকে ধাপে ধাপে।',
      'English letter sounds, blending and reading skills — step by step from the basics.'
    ),
    overview: L(
      'ফনিক্স কোর্সে শিক্ষার্থীরা ইংরেজি বর্ণের ধ্বনি চিনে, শব্দ গঠন করে এবং আত্মবিশ্বাসের সাথে পড়তে ও উচ্চারণ করতে শেখে। কোর্সটি শুরুর স্তর থেকে উন্নত স্তর পর্যন্ত মডিউলে সাজানো।',
      'In Phonics, learners recognise English letter sounds, form words, and learn to read and pronounce with confidence. The course is organised in modules from beginner to advanced.'
    ),
    duration: L('যোগাযোগ করে জানুন', 'Contact for details'),
    learn: list(
      ['বর্ণের ধ্বনি (Alphabet sounds)', 'Alphabet sounds'],
      ['বর্ণ চেনা (Letter recognition)', 'Letter recognition'],
      ['স্বর ও ব্যঞ্জন ধ্বনি', 'Vowel and consonant sounds'],
      ['ব্লেন্ডিং (Blending)', 'Blending'],
      ['শব্দ গঠন (Word formation)', 'Word formation'],
      ['সঠিক উচ্চারণ', 'Pronunciation'],
      ['সাবলীল পড়া (Reading fluency)', 'Reading fluency'],
      ['প্রাথমিক বানান', 'Basic spelling'],
      ['শোনা ও বলার অনুশীলন', 'Listening and speaking practice']
    ),
    curriculum: [
      {
        t: L('মডিউল ১ — বর্ণ ও ধ্বনি', 'Module 1 — Letters and Sounds'),
        items: list(
          ['A–Z বর্ণ ও তাদের প্রধান ধ্বনি', 'A–Z letters and their main sounds'],
          ['বর্ণ চেনা ও লেখার অনুশীলন', 'Letter recognition and writing practice']
        ),
      },
      {
        t: L('মডিউল ২ — স্বর, ব্যঞ্জন ও ব্লেন্ডিং', 'Module 2 — Vowels, Consonants and Blending'),
        items: list(
          ['স্বর ও ব্যঞ্জন ধ্বনির পার্থক্য', 'Vowel and consonant sounds'],
          ['দুই ও তিন ধ্বনির ব্লেন্ডিং', 'Blending two and three sounds']
        ),
      },
      {
        t: L('মডিউল ৩ — শব্দ গঠন ও বানান', 'Module 3 — Word Formation and Spelling'),
        items: list(
          ['সহজ শব্দ গঠন', 'Forming simple words'],
          ['প্রাথমিক বানান অনুশীলন', 'Basic spelling practice']
        ),
      },
      {
        t: L('মডিউল ৪ — পড়া ও বলা', 'Module 4 — Reading and Speaking'),
        items: list(
          ['সহজ বাক্য পড়া', 'Reading simple sentences'],
          ['উচ্চারণ, শোনা ও বলার অনুশীলন', 'Pronunciation, listening and speaking practice']
        ),
      },
    ],
    curriculumTitle: L('শিখন মডিউল', 'Learning modules'),
    curriculumNote: L(
      'মডিউল ও সময়সূচি শিক্ষার্থীর স্তর অনুযায়ী সমন্বয় করা হতে পারে।',
      'Modules and schedule may be adjusted to the learner’s level.'
    ),
    outcomes: list(
      ['ইংরেজি শব্দ নিজে নিজে পড়তে পারা', 'Ability to read English words independently'],
      ['স্পষ্ট ও আত্মবিশ্বাসী উচ্চারণ', 'Clearer, more confident pronunciation'],
      ['বানানে ভালো ভিত্তি', 'A good foundation in spelling']
    ),
    whoFor: list(
      ['ইংরেজি পড়া শুরু করা শিশু', 'Children beginning to read English'],
      ['উচ্চারণ ও পড়ায় দুর্বল শিক্ষার্থী', 'Learners who need help with pronunciation and reading'],
      ['যে কেউ ইংরেজির ভিত্তি শক্ত করতে চান', 'Anyone who wants to strengthen English basics']
    ),
    prereq: list(
      ['কোনো পূর্ব অভিজ্ঞতা লাগবে না', 'No prior experience required'],
      ['ইন্টারনেট সংযোগসহ ডিভাইস', 'A device with internet']
    ),
    structure: list(
      ['লাইভ অনলাইন ক্লাস', 'Live online classes'],
      ['শোনা ও বলার ইন্টারেক্টিভ অনুশীলন', 'Interactive listening and speaking practice'],
      ['নিয়মিত পড়ার হোমওয়ার্ক', 'Regular reading homework']
    ),
    faqs: [
      {
        q: L('ফি ও সময়কাল কত?', 'What are the fee and duration?'),
        a: L(
          'ফি ও সময়কাল নির্ধারিত হওয়ার পর জানানো হবে — বিস্তারিত জানতে WhatsApp-এ যোগাযোগ করুন।',
          'Fee and duration are confirmed on enquiry — please contact us on WhatsApp for details.'
        ),
      },
      faqFree,
      faqOnline,
      faqPay,
    ],
    freeClass: true,
    related: ['abacus', 'chinese', 'school-programming'],
  },

  /* ============================ LANGUAGES ============================ */
  ...[
    {
      id: 'chinese',
      glyph: '汉',
      title: L('চাইনিজ ভাষা (বেসিক)', 'Chinese Language (Basic)'),
      name: L('চাইনিজ (ম্যান্ডারিন)', 'Chinese (Mandarin)'),
      short: L(
        'ম্যান্ডারিনের প্রাথমিক শব্দ, উচ্চারণ ও দৈনন্দিন কথোপকথন শিখুন।',
        'Learn basic Mandarin vocabulary, pronunciation and everyday conversation.'
      ),
      script: L('পিনইন ও হ্যানজি (চীনা অক্ষর)-এর পরিচিতি', 'Introduction to Pinyin and Hanzi characters'),
      tones: L('চারটি টোন ও উচ্চারণ', 'The four tones and pronunciation'),
      related: ['korean', 'japanese', 'visa'],
    },
    {
      id: 'korean',
      glyph: '한',
      title: L('কোরিয়ান ভাষা (বেসিক)', 'Korean Language (Basic)'),
      name: L('কোরিয়ান', 'Korean'),
      short: L(
        'হাঙ্গুল বর্ণমালা, প্রাথমিক শব্দ ও সহজ কথোপকথন শিখুন।',
        'Learn the Hangul alphabet, basic vocabulary and simple conversation.'
      ),
      script: L('হাঙ্গুল বর্ণমালা পড়া ও লেখা', 'Reading and writing the Hangul alphabet'),
      tones: L('উচ্চারণ ও ধ্বনি-নিয়ম', 'Pronunciation and sound rules'),
      related: ['chinese', 'japanese', 'visa'],
    },
    {
      id: 'japanese',
      glyph: 'あ',
      title: L('জাপানি ভাষা (বেসিক)', 'Japanese Language (Basic)'),
      name: L('জাপানি', 'Japanese'),
      short: L(
        'হিরাগানা-কাতাকানা, প্রাথমিক শব্দ ও দৈনন্দিন বাক্য শিখুন।',
        'Learn Hiragana and Katakana, basic vocabulary and everyday sentences.'
      ),
      script: L('হিরাগানা ও কাতাকানার পরিচিতি', 'Introduction to Hiragana and Katakana'),
      tones: L('উচ্চারণ ও ছন্দ', 'Pronunciation and rhythm'),
      related: ['chinese', 'korean', 'visa'],
    },
  ].map((lang) => ({
    id: lang.id,
    cat: 'language',
    icon: 'languages',
    glyph: lang.glyph,
    tone: 'navy',
    title: lang.title,
    short: lang.short,
    overview: L(
      `এই কোর্সে ${lang.name.bn} ভাষার প্রাথমিক স্তরে দৈনন্দিন যোগাযোগের মূল দক্ষতা শেখানো হয়। লেখার পদ্ধতির পরিচয়, প্রাথমিক শব্দভান্ডার, অভিবাদন, উচ্চারণ এবং সহজ কথোপকথনের অনুশীলন এতে রয়েছে। এটি শুধু শুরুর স্তরের কোর্স।`,
      `This course teaches the core skills for everyday communication in ${lang.name.en} at beginner level: an introduction to the writing system, basic vocabulary, greetings, pronunciation and simple conversation practice. It is a beginner-level course only.`
    ),
    duration: L('যোগাযোগ করে জানুন', 'Contact for details'),
    price: { amount: 5000, unit: 'course' },
    learn: [
      lang.script,
      L('প্রাথমিক শব্দভান্ডার', 'Basic vocabulary'),
      L('দৈনন্দিন ব্যবহারের বাক্য', 'Everyday expressions'),
      lang.tones,
      L('অভিবাদন ও নিজের পরিচয় দেওয়া', 'Greetings and introductions'),
      L('প্রাথমিক কথোপকথন', 'Basic conversations'),
      L('শোনা ও বলার অনুশীলন', 'Listening and speaking practice'),
      L('প্রাথমিক ব্যাকরণ', 'Beginner grammar'),
    ],
    curriculum: [
      {
        t: L('ধাপ ১ — লেখার পদ্ধতি ও উচ্চারণ', 'Step 1 — Writing System and Pronunciation'),
        items: [lang.script, lang.tones],
      },
      {
        t: L('ধাপ ২ — শব্দ ও অভিবাদন', 'Step 2 — Vocabulary and Greetings'),
        items: list(
          ['প্রাথমিক শব্দভান্ডার', 'Basic vocabulary'],
          ['অভিবাদন ও পরিচয়', 'Greetings and introductions']
        ),
      },
      {
        t: L('ধাপ ৩ — বাক্য ও ব্যাকরণ', 'Step 3 — Sentences and Grammar'),
        items: list(
          ['সহজ বাক্য গঠন ও প্রাথমিক ব্যাকরণ', 'Simple sentence building and beginner grammar'],
          ['দৈনন্দিন ব্যবহারের বাক্যাংশ', 'Everyday expressions']
        ),
      },
      {
        t: L('ধাপ ৪ — কথোপকথন', 'Step 4 — Conversation'),
        items: list(
          ['প্রাথমিক কথোপকথনের অনুশীলন', 'Basic conversation practice'],
          ['শোনা ও বলার অনুশীলন', 'Listening and speaking practice']
        ),
      },
    ],
    curriculumTitle: L('শিখন ধাপ', 'Learning steps'),
    curriculumNote: L(
      'সময়কাল ও সূচি যোগাযোগের মাধ্যমে নির্ধারিত হয়।',
      'Duration and schedule are confirmed on enquiry.'
    ),
    outcomes: list(
      ['সহজ পরিচয় ও অভিবাদন বলতে পারা', 'Introduce yourself and greet people'],
      ['প্রাথমিক শব্দ ও বাক্য বুঝতে ও ব্যবহার করতে পারা', 'Understand and use basic words and sentences'],
      ['পরবর্তী স্তরে শেখার জন্য ভিত্তি', 'A foundation for continuing to the next level']
    ),
    whoFor: list(
      ['যারা নতুন ভাষা শিখতে চান', 'Anyone who wants to start a new language'],
      ['পড়াশোনা বা ভ্রমণ/কর্মের পরিকল্পনাকারী', 'People planning study, travel or work abroad'],
      ['ভাষার প্রতি আগ্রহী শিক্ষার্থী', 'Language enthusiasts']
    ),
    prereq: list(
      ['কোনো পূর্ব অভিজ্ঞতা লাগবে না', 'No prior knowledge needed'],
      ['ইন্টারনেট সংযোগসহ ডিভাইস', 'A device with internet']
    ),
    structure: list(
      ['লাইভ অনলাইন ক্লাস', 'Live online classes'],
      ['কথোপকথন ও উচ্চারণ অনুশীলন', 'Conversation and pronunciation practice'],
      ['শব্দ মুখস্থ ও রিভিশন কাজ', 'Vocabulary and revision tasks']
    ),
    faqs: [
      {
        q: L('এই কোর্স কি সরকারি পরীক্ষার সনদ দেয়?', 'Does this course give an official exam certificate?'),
        a: L(
          'না। এটি একটি প্রাথমিক স্তরের প্রশিক্ষণ কোর্স। HSK, TOPIK বা JLPT-এর মতো কোনো আনুষ্ঠানিক সনদ দেওয়ার দাবি করা হয় না।',
          'No. This is a beginner-level training course. We do not claim any official certification such as HSK, TOPIK or JLPT.'
        ),
      },
      {
        q: L('কোর্স ফি কত?', 'What is the course fee?'),
        a: L('প্রতি কোর্স ৳৫,০০০।', '৳5,000 per course.'),
      },
      faqFree,
      faqOnline,
      faqPay,
    ],
    freeClass: true,
    related: lang.related,
    notes: [
      L(
        'এটি আনুষ্ঠানিক পরীক্ষার (HSK / TOPIK / JLPT) প্রস্তুতির সনদ কোর্স নয়।',
        'This is not an official exam-certification course (HSK / TOPIK / JLPT).'
      ),
    ],
  })),

  /* ============================ VISA ============================ */
  {
    id: 'visa',
    cat: 'visa',
    icon: 'file',
    tone: 'blue',
    title: L('ভিসা প্রসেস ট্রেনিং', 'Visa Process Training'),
    short: L(
      'বিভিন্ন দেশের ভিসা আবেদন, ডকুমেন্ট প্রস্তুতি ও প্রক্রিয়ার ব্যবহারিক প্রশিক্ষণ।',
      'Practical training on visa applications, document preparation and procedures for different countries.'
    ),
    overview: L(
      'এই কোর্সে বিভিন্ন দেশের ভিসা প্রসেসের ধাপ, ভিসার ধরন, ডকুমেন্ট প্রস্তুতি, অনলাইন আবেদন, অ্যাপয়েন্টমেন্ট এবং ট্র্যাকিং শেখানো হয়। বাস্তব কেস স্টাডির মাধ্যমে সাধারণ ভুলগুলো চেনানো হয়।',
      'This course covers visa processes for different countries: visa categories, document preparation, online applications, appointments and tracking. Real-style case studies highlight common mistakes.'
    ),
    duration: L('যোগাযোগ করে জানুন', 'Contact for details'),
    variantTitle: L('লার্নিং মোড নির্বাচন করুন', 'Choose learning mode'),
    variants: [
      { id: 'online', mode: 'online', label: L('অনলাইন', 'Online'), amount: 5000, unit: 'course' },
      { id: 'offline', mode: 'offline', label: L('অফলাইন', 'Offline'), amount: 15000, unit: 'course' },
    ],
    learn: list(
      ['বিভিন্ন দেশের ভিসা প্রসেস', 'Visa process for different countries'],
      ['ভিসার ধরন (Visa categories)', 'Visa categories'],
      ['ডকুমেন্ট প্রস্তুতি', 'Document preparation'],
      ['আবেদনের ধাপ ও পদ্ধতি', 'Application procedures'],
      ['অনলাইন আবেদন সিস্টেম', 'Online application systems'],
      ['অ্যাপয়েন্টমেন্ট প্রক্রিয়া', 'Appointment procedures'],
      ['ডকুমেন্ট ভেরিফিকেশন', 'Document verification'],
      ['আবেদন ট্র্যাকিং', 'Application tracking'],
      ['সাধারণ ভুল ও এড়ানোর উপায়', 'Common mistakes and how to avoid them']
    ),
    curriculum: [
      {
        t: L('মডিউল ১ — ভিসার ভিত্তি', 'Module 1 — Visa Fundamentals'),
        items: list(
          ['ভিসার ধরন ও উদ্দেশ্য', 'Visa types and purposes'],
          ['দেশভেদে প্রক্রিয়ার পার্থক্য', 'How processes differ by country']
        ),
      },
      {
        t: L('মডিউল ২ — ডকুমেন্ট ও আবেদন', 'Module 2 — Documents and Applications'),
        items: list(
          ['প্রয়োজনীয় ডকুমেন্ট প্রস্তুতি', 'Preparing required documents'],
          ['অনলাইন আবেদন ফর্ম পূরণ', 'Filling online application forms']
        ),
      },
      {
        t: L('মডিউল ৩ — অ্যাপয়েন্টমেন্ট ও ভেরিফিকেশন', 'Module 3 — Appointments and Verification'),
        items: list(
          ['অ্যাপয়েন্টমেন্ট বুকিং প্রক্রিয়া', 'Booking appointments'],
          ['ডকুমেন্ট ভেরিফিকেশন ও ট্র্যাকিং', 'Document verification and tracking']
        ),
      },
      {
        t: L('মডিউল ৪ — কেস স্টাডি', 'Module 4 — Practical Case Studies'),
        items: list(
          ['সাধারণ ভুলের কেস স্টাডি', 'Case studies of common mistakes'],
          ['ব্যবহারিক অনুশীলন', 'Hands-on practice']
        ),
      },
    ],
    curriculumTitle: L('কোর্স মডিউল', 'Course modules'),
    outcomes: list(
      ['ভিসা আবেদন প্রক্রিয়া সম্পর্কে স্পষ্ট ধারণা', 'A clear understanding of the visa application process'],
      ['ডকুমেন্ট গুছিয়ে প্রস্তুত করার সক্ষমতা', 'Ability to organise documents properly'],
      ['সাধারণ ভুল চিনে সতর্ক থাকা', 'Awareness of common mistakes']
    ),
    whoFor: list(
      ['যারা ভিসা প্রসেসিং-এ ক্যারিয়ার গড়তে চান', 'People interested in visa processing work'],
      ['নিজের ভিসা আবেদন সম্পর্কে জানতে আগ্রহী', 'People who want to understand their own application'],
      ['ট্রাভেল/কনসালটেন্সি ব্যবসায় জড়িত ব্যক্তি', 'People in travel or consultancy businesses']
    ),
    prereq: list(
      ['কোনো পূর্ব অভিজ্ঞতা লাগবে না', 'No prior experience required'],
      ['প্রাথমিক কম্পিউটার/ইন্টারনেট ব্যবহারের জ্ঞান', 'Basic computer and internet skills']
    ),
    structure: list(
      ['লাইভ ক্লাস ও প্রদর্শনী', 'Live classes and demonstrations'],
      ['কেস স্টাডি ও ব্যবহারিক কাজ', 'Case studies and practical tasks'],
      ['প্রশ্নোত্তর সেশন', 'Q&A sessions']
    ),
    faqs: [
      {
        q: L('এই প্রশিক্ষণ কি ভিসা পাওয়ার নিশ্চয়তা দেয়?', 'Does this training guarantee a visa?'),
        a: L(
          'না। এটি শুধুমাত্র প্রক্রিয়া শেখার প্রশিক্ষণ; ভিসা অনুমোদনের কোনো নিশ্চয়তা দেওয়া হয় না। সিদ্ধান্ত সংশ্লিষ্ট দূতাবাস/কর্তৃপক্ষের।',
          'No. This is training on the process only; visa approval is never guaranteed. Decisions are made by the relevant embassy/authority.'
        ),
      },
      {
        q: L('ফি কত?', 'What is the fee?'),
        a: L('অনলাইন ৳৫,০০০ এবং অফলাইন ৳১৫,০০০।', 'Online ৳5,000 and offline ৳15,000.'),
      },
      {
        q: L('অফলাইন ক্লাস কোথায় হয়?', 'Where are offline classes held?'),
        a: L(
          'অফলাইন ব্যাচের স্থান ও সময়সূচি জানতে WhatsApp-এ যোগাযোগ করুন।',
          'Please contact us on WhatsApp for offline batch location and schedule.'
        ),
      },
      faqPay,
    ],
    freeClass: false,
    related: ['ticketing', 'chinese', 'korean'],
    notes: [
      L(
        'এই প্রশিক্ষণ ভিসা অনুমোদনের নিশ্চয়তা দেয় না।',
        'This training does not guarantee visa approval.'
      ),
    ],
  },

  /* ============================ AIR TICKETING ============================ */
  {
    id: 'ticketing',
    cat: 'ticketing',
    icon: 'plane',
    tone: 'orange',
    title: L('এয়ার টিকেটিং ট্রেনিং', 'Air Ticketing Training'),
    short: L(
      'Amadeus, Sabre ও Galileo GDS-এ রিজার্ভেশন ও টিকেটিংয়ের ব্যবহারিক প্রশিক্ষণ।',
      'Hands-on reservation and ticketing training on Amadeus, Sabre and Galileo GDS.'
    ),
    overview: L(
      'এয়ার টিকেটিং কোর্সে এয়ারলাইন রিজার্ভেশনের মৌলিক বিষয় থেকে PNR, ফেয়ার রুল, টিকেট ইস্যু, রিইস্যু, ক্যানসেলেশন ও রিফান্ড পর্যন্ত ব্যবহারিক অনুশীলনসহ শেখানো হয়।',
      'The Air Ticketing course covers airline reservation fundamentals, PNRs, fare rules, ticket issuance, reissue, cancellation and refunds — with practical GDS exercises.'
    ),
    duration: L('যোগাযোগ করে জানুন', 'Contact for details'),
    variantTitle: L('লার্নিং মোড নির্বাচন করুন', 'Choose learning mode'),
    variants: [
      { id: 'online', mode: 'online', label: L('অনলাইন', 'Online'), amount: 5000, unit: 'course' },
      { id: 'offline', mode: 'offline', label: L('অফলাইন', 'Offline'), amount: 15000, unit: 'course' },
    ],
    learn: list(
      ['এয়ারলাইন রিজার্ভেশনের মৌলিক ধারণা', 'Airline reservation fundamentals'],
      ['Passenger Name Record (PNR)', 'Passenger Name Records (PNR)'],
      ['ফ্লাইট অ্যাভেইলেবিলিটি', 'Flight availability'],
      ['ফেয়ার রুলস', 'Fare rules'],
      ['বুকিং পদ্ধতি', 'Booking procedures'],
      ['টিকেট ইস্যুর মূল বিষয়', 'Ticket issuance fundamentals'],
      ['টিকেট রিইস্যু', 'Ticket reissue'],
      ['ক্যানসেলেশন', 'Cancellation'],
      ['রিফান্ড প্রক্রিয়া', 'Refund procedures'],
      ['প্র্যাক্টিক্যাল GDS অনুশীলন', 'Practical GDS exercises']
    ),
    curriculum: [
      {
        t: L('মডিউল ১ — ভিত্তি ও GDS পরিচিতি', 'Module 1 — Fundamentals and GDS Intro'),
        items: list(
          ['এয়ারলাইন রিজার্ভেশনের মৌলিক ধারণা', 'Airline reservation fundamentals'],
          ['Amadeus, Sabre ও Galileo-র পরিচিতি', 'Introduction to Amadeus, Sabre and Galileo']
        ),
      },
      {
        t: L('মডিউল ২ — অ্যাভেইলেবিলিটি, PNR ও ফেয়ার', 'Module 2 — Availability, PNR and Fares'),
        items: list(
          ['ফ্লাইট অ্যাভেইলেবিলিটি দেখা', 'Checking flight availability'],
          ['PNR তৈরি ও ফেয়ার রুলস', 'Creating PNRs and reading fare rules']
        ),
      },
      {
        t: L('মডিউল ৩ — বুকিং ও টিকেট ইস্যু', 'Module 3 — Booking and Ticket Issuance'),
        items: list(
          ['বুকিং পদ্ধতি', 'Booking procedures'],
          ['টিকেট ইস্যুর মূল বিষয়', 'Ticket issuance fundamentals']
        ),
      },
      {
        t: L('মডিউল ৪ — রিইস্যু, ক্যানসেল ও রিফান্ড', 'Module 4 — Reissue, Cancellation and Refund'),
        items: list(
          ['টিকেট রিইস্যু', 'Ticket reissue'],
          ['ক্যানসেলেশন ও রিফান্ড প্রক্রিয়া', 'Cancellation and refund procedures']
        ),
      },
      {
        t: L('মডিউল ৫ — প্র্যাক্টিক্যাল GDS', 'Module 5 — Practical GDS Exercises'),
        items: list(
          ['বাস্তবধর্মী বুকিং ও ইস্যু অনুশীলন', 'Realistic booking and issuance exercises']
        ),
      },
    ],
    curriculumTitle: L('কোর্স মডিউল', 'Course modules'),
    outcomes: list(
      ['রিজার্ভেশন ও টিকেটিং প্রক্রিয়ার স্পষ্ট ধারণা', 'A clear understanding of reservation and ticketing workflow'],
      ['GDS-এ ব্যবহারিক কাজ করার আত্মবিশ্বাস', 'Confidence working on a GDS'],
      ['ট্রাভেল এজেন্সির কাজের ভিত্তি', 'A foundation for travel-agency work']
    ),
    whoFor: list(
      ['ট্রাভেল ও এভিয়েশন সেক্টরে কাজ শুরু করতে আগ্রহী', 'People starting in travel and aviation'],
      ['ট্রাভেল এজেন্সির কর্মী বা উদ্যোক্তা', 'Travel agency staff or entrepreneurs'],
      ['নতুন পেশাগত দক্ষতা অর্জনকারী', 'Anyone upskilling professionally']
    ),
    prereq: list(
      ['কোনো পূর্ব অভিজ্ঞতা লাগবে না', 'No prior experience required'],
      ['প্রাথমিক ইংরেজি ও কম্পিউটার জ্ঞান', 'Basic English and computer skills']
    ),
    structure: list(
      ['লাইভ ক্লাস ও স্ক্রিন-ডেমো', 'Live classes with screen demonstrations'],
      ['ব্যবহারিক GDS অনুশীলন', 'Practical GDS exercises'],
      ['প্রশ্নোত্তর ও রিভিশন', 'Q&A and revision']
    ),
    faqs: [
      {
        q: L('এটি কি অফিসিয়াল GDS সনদ?', 'Is this an official GDS certification?'),
        a: L(
          'না। এটি একাডেমির নিজস্ব প্রশিক্ষণ কোর্স; অফিসিয়াল Amadeus/Sabre/Galileo সনদ দেওয়ার দাবি করা হয় না।',
          'No. This is the academy’s own training course; we do not claim official Amadeus/Sabre/Galileo certification.'
        ),
      },
      {
        q: L('ফি কত?', 'What is the fee?'),
        a: L('অনলাইন ৳৫,০০০ এবং অফলাইন ৳১৫,০০০।', 'Online ৳5,000 and offline ৳15,000.'),
      },
      faqPay,
    ],
    freeClass: false,
    related: ['visa', 'chinese', 'japanese'],
    notes: [
      L(
        'এটি অফিসিয়াল GDS সনদ কোর্স নয়।',
        'This is not an official GDS certification course.'
      ),
    ],
    systems: ['Amadeus', 'Sabre', 'Galileo'],
  },

  /* ============================ SCHOOL PROGRAMMING ============================ */
  {
    id: 'school-programming',
    cat: 'programming',
    icon: 'code',
    tone: 'blue',
    title: L('স্কুল প্রোগ্রামিং', 'School Programming'),
    short: L(
      'Python, C ও Java দিয়ে ৬ মাসে প্রোগ্রামিংয়ের ভিত্তি — একদম নতুনদের জন্য।',
      'Build programming foundations with Python, C and Java in 6 months — beginner friendly.'
    ),
    overview: L(
      'স্কুল প্রোগ্রামিং একটি বিগিনার-ফ্রেন্ডলি কোর্স। ছয় মাসের পরিকল্পিত কারিকুলামে লজিক ও সমস্যা সমাধান থেকে শুরু করে Python, C ও Java-র মৌলিক বিষয় এবং ছোট প্রজেক্ট শেখানো হয়।',
      'School Programming is a beginner-friendly course. Over a planned six months, learners go from logic and problem-solving to the fundamentals of Python, C and Java, finishing with small projects.'
    ),
    duration: L('৬ মাস', '6 months'),
    price: { amount: 1000, unit: 'month' },
    qtyUnit: 'month',
    maxQty: 6,
    learn: list(
      ['প্রোগ্রামিং লজিক ও অ্যালগরিদমিক চিন্তা', 'Programming logic and algorithmic thinking'],
      ['Python-এর মৌলিক বিষয়', 'Python fundamentals'],
      ['C প্রোগ্রামিং', 'C programming'],
      ['Java-র মৌলিক বিষয়', 'Java fundamentals'],
      ['সমস্যা সমাধান', 'Problem solving'],
      ['ছোট প্রজেক্ট তৈরি', 'Building small projects']
    ),
    curriculum: [
      {
        t: L('মাস ১ — প্রোগ্রামিং ফান্ডামেন্টালস ও লজিক', 'Month 1 — Programming Fundamentals and Logic'),
        items: list(
          ['ভেরিয়েবল, শর্ত ও লুপের ধারণা', 'Variables, conditions and loops'],
          ['ফ্লোচার্ট ও লজিক্যাল চিন্তা', 'Flowcharts and logical thinking']
        ),
      },
      {
        t: L('মাস ২ — Python ফান্ডামেন্টালস', 'Month 2 — Python Fundamentals'),
        items: list(
          ['Python সিনট্যাক্স ও ডেটা টাইপ', 'Python syntax and data types'],
          ['ফাংশন ও লিস্ট', 'Functions and lists']
        ),
      },
      {
        t: L('মাস ৩ — C প্রোগ্রামিং', 'Month 3 — C Programming'),
        items: list(
          ['C-র কাঠামো, ইনপুট/আউটপুট', 'C structure, input and output'],
          ['অ্যারে ও ফাংশন', 'Arrays and functions']
        ),
      },
      {
        t: L('মাস ৪ — Java ফান্ডামেন্টালস', 'Month 4 — Java Fundamentals'),
        items: list(
          ['Java-র কাঠামো ও ক্লাস-অবজেক্ট পরিচিতি', 'Java structure and classes/objects intro'],
          ['কন্ট্রোল স্টেটমেন্ট ও মেথড', 'Control statements and methods']
        ),
      },
      {
        t: L('মাস ৫ — সমস্যা সমাধান ও প্রজেক্ট', 'Month 5 — Problem Solving and Projects'),
        items: list(
          ['সমস্যা সমাধানের কৌশল', 'Problem-solving techniques'],
          ['ছোট প্রজেক্ট তৈরি', 'Building small projects']
        ),
      },
      {
        t: L('মাস ৬ — ফাইনাল প্রজেক্ট ও মূল্যায়ন', 'Month 6 — Final Project and Assessment'),
        items: list(
          ['ফাইনাল প্রজেক্ট', 'Final project'],
          ['চূড়ান্ত মূল্যায়ন ও ফিডব্যাক', 'Final assessment and feedback']
        ),
      },
    ],
    curriculumTitle: L('৬ মাসের কারিকুলাম', 'Six-month curriculum'),
    curriculumNote: L(
      'কারিকুলাম শিক্ষার্থীর গতি অনুযায়ী সামান্য সমন্বয় হতে পারে।',
      'The curriculum may be adjusted slightly to the learner’s pace.'
    ),
    outcomes: list(
      ['প্রোগ্রামিং লজিকে মজবুত ভিত্তি', 'A strong base in programming logic'],
      ['তিনটি ভাষায় প্রাথমিক কোড লেখার সক্ষমতা', 'Ability to write basic code in three languages'],
      ['নিজের তৈরি ছোট প্রজেক্ট', 'Small projects of your own']
    ),
    whoFor: list(
      ['স্কুল পর্যায়ের শিক্ষার্থী', 'School-level students'],
      ['প্রোগ্রামিংয়ে নতুন যে কেউ', 'Anyone new to programming'],
      ['ভবিষ্যতে সফটওয়্যার ক্যারিয়ারে আগ্রহী', 'Learners curious about a software career later']
    ),
    prereq: list(
      ['কোনো প্রোগ্রামিং অভিজ্ঞতা লাগবে না', 'No programming experience required'],
      ['কম্পিউটার বা ল্যাপটপ ও ইন্টারনেট', 'A computer or laptop with internet']
    ),
    structure: list(
      ['লাইভ অনলাইন ক্লাস', 'Live online classes'],
      ['প্রতি ক্লাসে কোডিং অনুশীলন', 'Coding practice every class'],
      ['মাসিক প্রজেক্ট/টাস্ক', 'Monthly projects and tasks']
    ),
    faqs: [
      {
        q: L('মাসিক ফি কত?', 'What is the monthly fee?'),
        a: L('প্রতি মাসে ৳১,০০০, কোর্সের সময়কাল ৬ মাস।', '৳1,000 per month; the course runs for 6 months.'),
      },
      {
        q: L('কোনো আগের অভিজ্ঞতা লাগবে?', 'Do I need previous experience?'),
        a: L('না, কোর্সটি একদম নতুনদের জন্য।', 'No, the course is designed for complete beginners.'),
      },
      faqFree,
      faqOnline,
      faqPay,
    ],
    freeClass: true,
    related: ['software', 'abacus', 'phonics'],
    languagesTaught: ['Python', 'C', 'Java'],
  },

  /* ============================ SOFTWARE DEVELOPMENT ============================ */
  {
    id: 'software',
    cat: 'software',
    icon: 'laptop',
    tone: 'navy',
    title: L('সফটওয়্যার ডেভেলপমেন্ট ট্রেনিং', 'Software Development Training'),
    short: L(
      'ওয়েবসাইট, মোবাইল অ্যাপ, বিজনেস সফটওয়্যার ও SaaS — প্রজেক্ট-ভিত্তিক প্রশিক্ষণ।',
      'Website, mobile app, business software and SaaS — project-based professional training.'
    ),
    overview: L(
      'এটি একটি প্রিমিয়াম, প্রজেক্ট-ভিত্তিক প্রফেশনাল ট্রেনিং। আপনি ফ্রন্টএন্ড, ব্যাকএন্ড ফান্ডামেন্টালস, ডাটাবেস, API, অথেন্টিকেশন, অ্যাডমিন ড্যাশবোর্ড থেকে ডিপ্লয়মেন্ট পর্যন্ত লাইভ প্র্যাক্টিক্যাল প্রজেক্টের মাধ্যমে শিখবেন। ফি নির্বাচিত প্যাকেজ অনুযায়ী চূড়ান্ত হয়।',
      'A premium, project-based professional training. You will learn frontend, backend fundamentals, databases, APIs, authentication, admin dashboards and deployment through live practical projects. The final fee depends on the selected package.'
    ),
    duration: L('প্যাকেজ অনুযায়ী', 'Depends on package'),
    variantTitle: L('ট্রেনিং প্যাকেজ নির্বাচন করুন', 'Choose a training package'),
    variantNote: L(
      'ফি ৳১০,০০০ থেকে শুরু। নির্বাচিত প্যাকেজ অনুযায়ী চূড়ান্ত ফি WhatsApp-এ নিশ্চিত করা হবে।',
      'Fees start from ৳10,000. The final fee for the selected package is confirmed on WhatsApp.'
    ),
    variants: [
      { id: 'web', label: L('কমপ্লিট ওয়েবসাইট ডেভেলপমেন্ট', 'Complete Website Development'), amount: 10000, unit: 'package', from: true },
      { id: 'android', label: L('অ্যান্ড্রয়েড মোবাইল অ্যাপ ডেভেলপমেন্ট', 'Android Mobile App Development'), amount: 10000, unit: 'package', from: true },
      { id: 'ios', label: L('আইওএস মোবাইল অ্যাপ ডেভেলপমেন্ট', 'iOS Mobile App Development'), amount: 10000, unit: 'package', from: true },
      { id: 'live', label: L('লাইভ অ্যাপ্লিকেশন ডেভেলপমেন্ট', 'Live Application Development'), amount: 10000, unit: 'package', from: true },
      { id: 'business', label: L('বিজনেস সফটওয়্যার ডেভেলপমেন্ট', 'Business Software Development'), amount: 10000, unit: 'package', from: true },
      { id: 'saas', label: L('SaaS প্রোডাক্ট ডেভেলপমেন্ট', 'SaaS Product Development'), amount: 10000, unit: 'package', from: true },
    ],
    learn: list(
      ['HTML, CSS ও JavaScript', 'HTML, CSS and JavaScript'],
      ['আধুনিক ফ্রন্টএন্ড ডেভেলপমেন্ট', 'Modern frontend development'],
      ['ব্যাকএন্ড ফান্ডামেন্টালস', 'Backend fundamentals'],
      ['ডাটাবেস ডিজাইন', 'Database design'],
      ['API ডেভেলপমেন্ট', 'API development'],
      ['অথেন্টিকেশন', 'Authentication'],
      ['অ্যাডমিন ড্যাশবোর্ড', 'Admin dashboards'],
      ['ই-কমার্স অ্যাপ্লিকেশন', 'E-commerce applications'],
      ['বিজনেস ম্যানেজমেন্ট সফটওয়্যার', 'Business management software'],
      ['SaaS আর্কিটেকচার', 'SaaS architecture'],
      ['ডিপ্লয়মেন্ট ও হোস্টিং', 'Deployment and hosting'],
      ['লাইভ প্র্যাক্টিক্যাল প্রজেক্ট', 'Live practical projects']
    ),
    curriculum: [
      {
        t: L('ফেজ ১ — ওয়েব ফান্ডামেন্টালস', 'Phase 1 — Web Fundamentals'),
        items: list(['HTML, CSS, JavaScript', 'HTML, CSS, JavaScript'], ['রেসপন্সিভ UI ও আধুনিক ফ্রন্টএন্ড', 'Responsive UI and modern frontend']),
      },
      {
        t: L('ফেজ ২ — ব্যাকএন্ড ও ডাটাবেস', 'Phase 2 — Backend and Database'),
        items: list(['ব্যাকএন্ড ফান্ডামেন্টালস', 'Backend fundamentals'], ['ডাটাবেস ডিজাইন ও API', 'Database design and APIs']),
      },
      {
        t: L('ফেজ ৩ — অথেন্টিকেশন ও ড্যাশবোর্ড', 'Phase 3 — Authentication and Dashboards'),
        items: list(['ইউজার অথেন্টিকেশন', 'User authentication'], ['অ্যাডমিন ড্যাশবোর্ড তৈরি', 'Building admin dashboards']),
      },
      {
        t: L('ফেজ ৪ — বাস্তব অ্যাপ্লিকেশন', 'Phase 4 — Real Applications'),
        items: list(['ই-কমার্স ও বিজনেস ম্যানেজমেন্ট সফটওয়্যার', 'E-commerce and business management software'], ['SaaS আর্কিটেকচারের ধারণা', 'SaaS architecture concepts']),
      },
      {
        t: L('ফেজ ৫ — ডিপ্লয়মেন্ট ও লাইভ প্রজেক্ট', 'Phase 5 — Deployment and Live Project'),
        items: list(['ডিপ্লয়মেন্ট ও হোস্টিং', 'Deployment and hosting'], ['লাইভ প্র্যাক্টিক্যাল প্রজেক্ট', 'Live practical project']),
      },
    ],
    curriculumTitle: L('প্রজেক্ট-ভিত্তিক শেখার যাত্রা', 'Project-based learning journey'),
    curriculumNote: L(
      'নির্বাচিত প্যাকেজ অনুযায়ী ফেজ ও বিষয়বস্তু নির্ধারিত হবে।',
      'Phases and topics are tailored to the selected package.'
    ),
    outcomes: list(
      ['নিজে একটি সম্পূর্ণ অ্যাপ্লিকেশন তৈরির সক্ষমতা', 'Ability to build a complete application yourself'],
      ['পোর্টফোলিওর জন্য বাস্তব প্রজেক্ট', 'Real projects for your portfolio'],
      ['ডিপ্লয়মেন্ট ও হোস্টিংয়ের ব্যবহারিক জ্ঞান', 'Practical knowledge of deployment and hosting']
    ),
    whoFor: list(
      ['সফটওয়্যার ডেভেলপার হতে আগ্রহী শিক্ষার্থী', 'Students who want to become developers'],
      ['নিজের ব্যবসার জন্য সফটওয়্যার বুঝতে চান এমন উদ্যোক্তা', 'Entrepreneurs who want to understand software for their business'],
      ['নতুন দক্ষতা অর্জনকারী পেশাজীবী', 'Professionals upskilling']
    ),
    prereq: list(
      ['প্রাথমিক কম্পিউটার ব্যবহারের জ্ঞান', 'Basic computer skills'],
      ['নিজস্ব ল্যাপটপ/কম্পিউটার ও ইন্টারনেট', 'Your own laptop/computer with internet'],
      ['প্রোগ্রামিং অভিজ্ঞতা বাধ্যতামূলক নয়', 'Programming experience is not mandatory']
    ),
    structure: list(
      ['লাইভ ক্লাস ও কোড-অ্যালং', 'Live classes with code-alongs'],
      ['প্রজেক্ট-ভিত্তিক অ্যাসাইনমেন্ট', 'Project-based assignments'],
      ['কোড রিভিউ ও ফিডব্যাক', 'Code review and feedback']
    ),
    faqs: [
      {
        q: L('এই কোর্সে চাকরির নিশ্চয়তা আছে?', 'Does this course guarantee a job?'),
        a: L(
          'না। এটি দক্ষতা-ভিত্তিক প্রশিক্ষণ; চাকরি বা নির্দিষ্ট আয়ের কোনো নিশ্চয়তা দেওয়া হয় না।',
          'No. This is skill-based training; we do not guarantee employment or any income.'
        ),
      },
      {
        q: L('ফি কত?', 'What is the fee?'),
        a: L(
          '৳১০,০০০ থেকে শুরু। নির্বাচিত প্যাকেজ অনুযায়ী চূড়ান্ত ফি নিশ্চিত করা হয়।',
          'Starting from ৳10,000. The final fee is confirmed according to the selected package.'
        ),
      },
      {
        q: L('একাধিক প্যাকেজ একসাথে নেওয়া যায়?', 'Can I take more than one package?'),
        a: L('হ্যাঁ, বিস্তারিত জানতে WhatsApp-এ যোগাযোগ করুন।', 'Yes — please contact us on WhatsApp for details.'),
      },
      faqPay,
    ],
    freeClass: false,
    related: ['school-programming', 'visa', 'ticketing'],
    notes: [
      L(
        'চাকরি বা নির্দিষ্ট আয়ের কোনো নিশ্চয়তা দেওয়া হয় না।',
        'No employment or income is guaranteed.'
      ),
    ],
  },
].map((c) => ({ modes: ['online', 'offline', 'hybrid'], freeNote: c.freeClass ? FREE_NOTE : null, ...c }));

export const getCourse = (id) => COURSES.find((c) => c.id === id) ?? null;
