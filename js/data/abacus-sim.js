/** Copy for the Abacus Simulator page (Bangla + English). Numbers on the abacus are always shown in Latin digits. */
import { L } from '../core/i18n.js';

export const SIM = {
  title: L('অ্যাবাকাস সিমুলেটর', 'Abacus Simulator'),
  lead: L(
    'সোরোবান অ্যাবাকাস অনলাইনে ব্যবহার করে শিখুন — বিড সরান, সংখ্যা দেখুন এবং যোগ-বিয়োগ অনুশীলন করুন।',
    'Learn the Soroban abacus online — move the beads, read the numbers and practise addition and subtraction.'
  ),
  metaDescription: L(
    'বিনামূল্যে ইন্টারেক্টিভ সোরোবান অ্যাবাকাস সিমুলেটর: গাইডেড শেখা, সংখ্যা চেনা, যোগ-বিয়োগ অনুশীলন, র‍্যান্ডম প্রশ্ন ও স্কোর।',
    'Free interactive Soroban abacus simulator: guided lessons, number representation, addition and subtraction practice, random questions and score.'
  ),

  tabs: { learn: L('গাইডেড শেখা', 'Guided learning'), practice: L('অনুশীলন', 'Practice'), free: L('ফ্রি প্লে', 'Free play') },
  tablist: L('সিমুলেটরের মোড', 'Simulator mode'),

  ui: {
    value: L('অ্যাবাকাসের মান', 'Abacus value'),
    rods: L('রডের সংখ্যা', 'Number of rods'),
    rodsUnit: L('টি রড', 'rods'),
    soundOn: L('শব্দ চালু', 'Sound on'),
    soundOff: L('শব্দ বন্ধ', 'Sound off'),
    reset: L('অ্যাবাকাস রিসেট', 'Reset abacus'),
    boardLabel: L('সোরোবান অ্যাবাকাস। বিড সরাতে টানুন অথবা ট্যাপ করুন।', 'Soroban abacus. Drag or tap the beads to move them.'),
    rodLabel: L('রড', 'Rod'),
    digit: L('অঙ্ক', 'digit'),
    upperBead: L('ওপরের বিড (৫)', 'Upper bead (5)'),
    lowerBead: L('নিচের বিড (১)', 'Lower bead (1)'),
    moveHint: L('বিড টানুন বা ট্যাপ করুন · কিবোর্ডে রডে ফোকাস করে ↑ ↓ চাপুন', 'Drag or tap a bead · with a keyboard, focus a rod and press ↑ ↓'),
    placeNamesTitle: L('স্থানীয় মান', 'Place values'),
  },

  /** short place labels printed under each rod (index = power of ten) */
  placeShort: ['1', '10', '100', '1K', '10K', '100K', '1M', '10M', '100M', '1B', '10B', '100B', '1T'],
  placeName: [
    L('একক', 'Ones'),
    L('দশক', 'Tens'),
    L('শতক', 'Hundreds'),
    L('হাজার', 'Thousands'),
    L('অযুত (দশ হাজার)', 'Ten thousands'),
    L('লক্ষ', 'Hundred thousands'),
    L('দশ লক্ষ', 'Millions'),
    L('কোটি', 'Ten millions'),
    L('দশ কোটি', 'Hundred millions'),
    L('শত কোটি', 'Billions'),
    L('হাজার কোটি', 'Ten billions'),
    L('অযুত কোটি', 'Hundred billions'),
    L('লক্ষ কোটি', 'Trillions'),
  ],

  how: {
    title: L('শুরু করার আগে — সোরোবান কীভাবে পড়বেন', 'Before you start — how to read a Soroban'),
    items: [
      { i: 'abacus', t: L('ওপরের বিড = ৫', 'Upper bead = 5'), d: L('প্রতিটি রডে ওপরে ১টি বিড থাকে। বারের দিকে নামালে ৫ গোনা হয়।', 'Each rod has one upper bead. Move it down to the bar and it counts as 5.') },
      { i: 'plus', t: L('নিচের ৪টি বিড = ১ করে', 'Lower beads = 1 each'), d: L('নিচের বিড বারের দিকে ওপরে ঠেললে প্রতিটি ১ গোনা হয়। একটি ঠেললে তার নিচের বিডগুলোও সাথে ওঠে।', 'Push a lower bead up to the bar and it counts as 1. Beads stack, so pushing one carries the beads below it.') },
      { i: 'target', t: L('শুধু বারের গায়ের বিড গোনা হয়', 'Only beads touching the bar count'), d: L('বার থেকে দূরে থাকা বিড গোনা হয় না। একটি রডে সর্বোচ্চ ৫ + ৪ = ৯ দেখানো যায়।', 'Beads away from the bar do not count. One rod shows at most 5 + 4 = 9.') },
      { i: 'layers', t: L('ডান থেকে বামে স্থানীয় মান', 'Place value from right to left'), d: L('ডানের প্রথম রড একক, তারপর দশক, শতক, হাজার… ১০ হলে পরের রডে এক যোগ হয়।', 'The rightmost rod is ones, then tens, hundreds, thousands… At 10 you carry one to the next rod.') },
    ],
  },

  learn: {
    stepOf: L('ধাপ {n} / {total}', 'Step {n} of {total}'),
    prev: L('আগের ধাপ', 'Previous'),
    next: L('পরের ধাপ', 'Next'),
    restart: L('আবার শুরু করুন', 'Start again'),
    goal: L('লক্ষ্য', 'Goal'),
    show: L('অ্যাবাকাসে {n} দেখান', 'Show {n} on the abacus'),
    reached: L('সঠিক! লক্ষ্যে পৌঁছেছেন।', 'Correct! You reached the goal.'),
    notYet: L('এখন আপনার অ্যাবাকাসে {v} আছে।', 'Your abacus shows {v} right now.'),
    finished: L('অভিনন্দন! গাইডেড শেখা শেষ। এবার “অনুশীলন” ট্যাবে চেষ্টা করুন।', 'Well done! You finished the guided lessons. Now try the “Practice” tab.'),
    steps: {
      parts: {
        t: L('সোরোবানের সাথে পরিচিত হই', 'Meet the Soroban'),
        d: L('প্রতিটি রডে ওপরে ১টি বিড (মান ৫) এবং নিচে ৪টি বিড (মান ১) থাকে। মাঝের আড়াআড়ি দণ্ডের নাম রেকনিং বার। ডানের প্রথম রড একক, তারপর দশক, শতক, হাজার। বিডগুলো একটু নাড়িয়ে দেখুন!', 'Each rod has 1 upper bead (worth 5) and 4 lower beads (worth 1). The horizontal bar in the middle is the reckoning bar. The rightmost rod is ones, then tens, hundreds, thousands. Try moving a few beads!'),
      },
      ones: {
        t: L('নিচের বিড — প্রতিটি ১', 'Lower beads — 1 each'),
        d: L('একদম ডানের (একক) রডের নিচের ৩টি বিড ওপরে বারের দিকে ঠেলুন।', 'On the rightmost (ones) rod, push 3 lower beads up to the bar.'),
      },
      five: {
        t: L('ওপরের বিড — ৫', 'Upper bead — 5'),
        d: L('এবার একক রডের ওপরের বিডটি নিচে বারের দিকে নামান। ৫ দেখাতে হবে।', 'Now bring the upper bead of the ones rod down to the bar. It should show 5.'),
      },
      combine: {
        t: L('৫ + ৩ = ৮', '5 + 3 = 8'),
        d: L('ওপরের বিড নামান এবং নিচের ৩টি বিড ওপরে ঠেলুন। ৮ = ৫ + ৩।', 'Bring the upper bead down and push 3 lower beads up. 8 = 5 + 3.'),
      },
      nine: {
        t: L('এক রডে সর্বোচ্চ ৯', 'The most one rod can show is 9'),
        d: L('ওপরের বিড (৫) + নিচের ৪টি বিড (৪) = ৯। এর বেশি এক রডে দেখানো যায় না।', 'Upper bead (5) + four lower beads (4) = 9. A single rod cannot show more than that.'),
      },
      ten: {
        t: L('১০ — পরের রডে যাই', '10 — carry to the next rod'),
        d: L('এককে ৯ আছে। ১০ করতে একক রডের সব বিড বার থেকে সরিয়ে দিন এবং দশক রডে ১টি নিচের বিড ওপরে তুলুন।', 'The ones rod shows 9. To make 10, clear all beads on the ones rod and push 1 lower bead up on the tens rod.'),
      },
      place: {
        t: L('স্থানীয় মান — ২৪৬', 'Place value — 246'),
        d: L('শতক রডে ২, দশক রডে ৪ এবং একক রডে ৬ দেখান। (৪ = নিচের ৪টি বিড; ৬ = ওপরের বিড + ১টি নিচের বিড)', 'Show 2 on the hundreds rod, 4 on the tens rod and 6 on the ones rod. (4 = four lower beads; 6 = upper bead + one lower bead)'),
      },
      thousand: {
        t: L('বড় সংখ্যা — ১৫০৮', 'Bigger numbers — 1,508'),
        d: L('হাজারে ১, শতকে ৫ (শুধু ওপরের বিড), দশকে ০ (সব বিড বার থেকে দূরে), এককে ৮ (ওপরের বিড + ৩টি নিচের বিড)।', 'Thousands 1, hundreds 5 (upper bead only), tens 0 (all beads away from the bar), ones 8 (upper bead + 3 lower beads).'),
      },
      add: {
        t: L('যোগ — ২৩ + ১৪', 'Addition — 23 + 14'),
        d: L('অ্যাবাকাসে ২৩ আছে। এখন ১৪ যোগ করুন: দশকে ১ যোগ, এককে ৪ যোগ। টিপ: এককে ৩-এর সাথে ৪ যোগ করতে ৪ = ৫ − ১ ভাবুন — ওপরের বিড নামান, ১টি নিচের বিড সরান। ফল ৩৭।', 'The abacus shows 23. Now add 14: add 1 to the tens and 4 to the ones. Tip: to add 4 to the 3 on the ones rod, think 4 = 5 − 1 — bring the upper bead down and take one lower bead away. The answer is 37.'),
      },
      sub: {
        t: L('বিয়োগ — ৫২ − ২১', 'Subtraction — 52 − 21'),
        d: L('অ্যাবাকাসে ৫২ আছে। দশক থেকে ২ এবং একক থেকে ১ বিয়োগ করুন। টিপ: ৫ থেকে ২ বিয়োগ করতে ৫ − ২ = ৩ ভাবুন — ওপরের বিড সরান, ৩টি নিচের বিড ওপরে তুলুন। ফল ৩১।', 'The abacus shows 52. Subtract 21: take 2 from the tens and 1 from the ones. Tip: to take 2 from the 5 on the tens rod, think 5 − 2 = 3 — lift the upper bead away and push 3 lower beads up. The answer is 31.'),
      },
    },
  },

  practice: {
    type: L('প্রশ্নের ধরন', 'Question type'),
    types: {
      represent: L('সংখ্যা দেখান', 'Show the number'),
      add: L('যোগ', 'Addition'),
      sub: L('বিয়োগ', 'Subtraction'),
      mix: L('র‍্যান্ডম মিক্স', 'Random mix'),
    },
    digits: L('সংখ্যার অঙ্ক', 'Number size'),
    digitOption: L('{n}-অঙ্ক', '{n}-digit'),
    preset: L('যোগ/বিয়োগে প্রথম সংখ্যাটি অ্যাবাকাসে আগে থেকে দেওয়া থাকুক', 'For add/subtract, start with the first number already on the abacus'),
    question: L('প্রশ্ন', 'Question'),
    show: L('অ্যাবাকাসে এই সংখ্যাটি দেখান', 'Show this number on the abacus'),
    addHelp: L('অ্যাবাকাসে হিসাব করুন, তারপর উত্তর চেক করুন।', 'Work it out on the abacus, then check your answer.'),
    check: L('উত্তর চেক করুন', 'Check answer'),
    showAnswer: L('উত্তর দেখান', 'Show answer'),
    next: L('পরের প্রশ্ন', 'Next question'),
    newQuestion: L('নতুন প্রশ্ন', 'New question'),
    correct: L('সঠিক! চমৎকার।', 'Correct! Well done.'),
    correctRetry: L('সঠিক! (আগের চেষ্টায় ভুল ছিল, তাই স্কোর বাড়েনি)', 'Correct! (an earlier try was wrong, so no score added)'),
    wrong: L('ভুল হয়েছে — আপনার অ্যাবাকাসে {v} আছে। আবার চেষ্টা করুন।', 'Not quite — your abacus shows {v}. Try again.'),
    revealed: L('উত্তর {a}। অ্যাবাকাসে দেখানো হয়েছে।', 'The answer is {a}. It is now shown on the abacus.'),
    score: L('স্কোর', 'Score'),
    scoreOf: L('{c} / {t}', '{c} / {t}'),
    streak: L('টানা সঠিক', 'Streak'),
    scoreNote: L('প্রথমবারেই সঠিক হলে স্কোর বাড়ে।', 'A point is scored when you are right on the first check.'),
    resetScore: L('স্কোর রিসেট', 'Reset score'),
    empty: L('শুরু করতে “নতুন প্রশ্ন” চাপুন।', 'Press “New question” to begin.'),
  },

  free: {
    title: L('ফ্রি প্লে', 'Free play'),
    text: L('বিড সরিয়ে নিজে নিজে চেষ্টা করুন, অথবা একটি সংখ্যা লিখে সোরোবানে সেটি কেমন দেখায় দেখুন।', 'Move the beads however you like, or type a number to see how it looks on the Soroban.'),
    label: L('একটি সংখ্যা লিখুন', 'Type a number'),
    button: L('অ্যাবাকাসে দেখান', 'Show on abacus'),
    invalid: L('০ থেকে {max} এর মধ্যে একটি পূর্ণসংখ্যা লিখুন।', 'Enter a whole number from 0 to {max}.'),
  },

  cta: {
    title: L('সোরোবান ভালো লাগছে?', 'Enjoying the Soroban?'),
    text: L('নিয়মিত অনুশীলনের জন্য ৮ লেভেলের পূর্ণ অ্যাবাকাস কোর্সে শিখুন — ফ্রি ইন্ট্রোডাক্টরি ক্লাসের সুযোগ আছে।', 'Learn step by step in the full 8-level Abacus course — a free introductory class is available.'),
    course: L('অ্যাবাকাস কোর্স দেখুন', 'View the Abacus course'),
  },
};
