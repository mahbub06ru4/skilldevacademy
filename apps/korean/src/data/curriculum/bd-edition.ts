// Lesson list of the HRD Korea Bangladeshi self-study textbooks "한국어 1" and "한국어 2" (files dated 2020-03-26).
// This is the edition our course follows (owner decision 2026-12-07). Korean titles and the grammar column are read
// from the books' own contents page and composition chart (PDF text layer), accessed 2026-12-07. English titles and
// theme names are OUR translations, not printed in the books. Bangla titles are not stored: the PDF text layer garbles Bangla.
// Lessons 51 to 60 are activity-based and print no grammar column.
// It differs from the 2024 NEW edition list in official-units.ts, which we do not follow.

export interface BdLesson {
  n: number; book: 1 | 2; titleKo: string; titleEn: string; themeKo: string; themeEn: string;
  /** Draft plan month (docs/CURRICULUM_180_DAYS.md). */
  month: number; grammar: string[];
}

export const BD_EDITION_SOURCE = 'HRD Korea, EPS-TOPIK Standard Korean Textbook, self-study edition for Bangla speakers (한국어 1, 한국어 2), 2020 files';

export const BD_LESSONS: BdLesson[] = [
  { n: 1, book: 1, titleKo: "한글 익히기Ⅰ", titleEn: "Learning Hangul I", themeKo: "예비편", themeEn: "Preliminary section", month: 1, grammar: [] },
  { n: 2, book: 1, titleKo: "한글 익히기Ⅱ", titleEn: "Learning Hangul II", themeKo: "예비편", themeEn: "Preliminary section", month: 1, grammar: [] },
  { n: 3, book: 1, titleKo: "교실 한국어", titleEn: "Classroom Korean", themeKo: "예비편", themeEn: "Preliminary section", month: 1, grammar: [] },
  { n: 4, book: 1, titleKo: "안녕하세요", titleEn: "Hello", themeKo: "예비편", themeEn: "Preliminary section", month: 1, grammar: [] },
  { n: 5, book: 1, titleKo: "주말 잘 보내세요", titleEn: "Have a good weekend", themeKo: "예비편", themeEn: "Preliminary section", month: 1, grammar: [] },
  { n: 6, book: 1, titleKo: "저는 투안입니다", titleEn: "I am Tuan", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["입니다", "입니까"] },
  { n: 7, book: 1, titleKo: "여기가 사무실이에요", titleEn: "This is the office", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["이/가", "이에요/예요"] },
  { n: 8, book: 1, titleKo: "12시 30분에 점심을 먹어요", titleEn: "I eat lunch at 12:30", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["-아요/어요", "에(시간)"] },
  { n: 9, book: 1, titleKo: "가족이 몇 명이에요?", titleEn: "How many people are in your family?", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["하고", "에(장소)"] },
  { n: 10, book: 1, titleKo: "어제 도서관에서 한국어를 공부했어요", titleEn: "Yesterday I studied Korean at the library", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["-았/었-", "에서"] },
  { n: 11, book: 1, titleKo: "사과 다섯 개 주세요", titleEn: "Five apples, please", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["주세요", "-아/어 주세요"] },
  { n: 12, book: 1, titleKo: "병원 옆에 약국이 있어요", titleEn: "There is a pharmacy next to the hospital", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["-(으)세요", "(으)로"] },
  { n: 13, book: 1, titleKo: "시청 앞에서 일곱 시에 만나요", titleEn: "Let us meet in front of City Hall at seven", themeKo: "기본 생활", themeEn: "Basic life", month: 1, grammar: ["-고 싶다", "-(으)ㄹ까요"] },
  { n: 14, book: 1, titleKo: "저는 비빔밥을 먹을래요", titleEn: "I will have bibimbap", themeKo: "기본 생활", themeEn: "Basic life", month: 2, grammar: ["-(으)ㄹ래요", "안"] },
  { n: 15, book: 1, titleKo: "날씨가 맑아서 기분이 좋아요", titleEn: "The weather is clear, so I feel good", themeKo: "기본 생활", themeEn: "Basic life", month: 2, grammar: ["-네요", "-아서/어서"] },
  { n: 16, book: 1, titleKo: "시간이 있을 때 주로 테니스를 치러 가요", titleEn: "When I have time I mostly go to play tennis", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-(으)ㄹ 때", "-(으)러 가다"] },
  { n: 17, book: 1, titleKo: "휴가 때 제주도에 다녀올 거예요", titleEn: "I will go to Jeju Island on holiday", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-아/어 보다", "-(으)ㄹ 거예요"] },
  { n: 18, book: 1, titleKo: "버스나 지하철을 타고 가요", titleEn: "I go by bus or subway", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["(이)나", "에서 까지"] },
  { n: 19, book: 1, titleKo: "거기 한국가구지요?", titleEn: "Is that Korea Furniture?", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-지요", "-고"] },
  { n: 20, book: 1, titleKo: "저는 설거지를 할게요", titleEn: "I will do the dishes", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-(으)ㄹ게요", "-는 것"] },
  { n: 21, book: 1, titleKo: "상 차리는 것을 도와줄까요?", titleEn: "Shall I help set the table?", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-는데/-(으)ㄴ데", "-(으)ㄹ까요"] },
  { n: 22, book: 1, titleKo: "무단횡단을 하면 안 돼요", titleEn: "You must not jaywalk", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-(으)면 안 되다", "-(으)니까"] },
  { n: 23, book: 1, titleKo: "어른께는 두 손으로 물건을 드려야 돼요", titleEn: "You should give things to elders with two hands", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-(으)시-", "-아야/어야 되다/하다"] },
  { n: 24, book: 1, titleKo: "한국 영화를 보면서 공부해요", titleEn: "I study while watching Korean movies", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["-(으)면서", "-기 쉽다/어렵다"] },
  { n: 25, book: 1, titleKo: "일요일마다 교회에 가요", titleEn: "I go to church every Sunday", themeKo: "일상 및 여가 생활", themeEn: "Daily life and leisure", month: 2, grammar: ["마다", "-았으면/었으면 좋겠다"] },
  { n: 26, book: 1, titleKo: "밥을 먹은 후에 이 약을 드세요", titleEn: "Take this medicine after meals", themeKo: "공공기관", themeEn: "Public institutions", month: 3, grammar: ["-(으)ㄴ 후에", "-지 마세요"] },
  { n: 27, book: 1, titleKo: "어디가 아프십니까?", titleEn: "Where does it hurt?", themeKo: "공공기관", themeEn: "Public institutions", month: 3, grammar: ["-(으)면", "-ㅂ/습니까, -ㅂ/습니다"] },
  { n: 28, book: 1, titleKo: "통장을 만들려고 왔어요", titleEn: "I came to open a bank account", themeKo: "공공기관", themeEn: "Public institutions", month: 3, grammar: ["-(으)려고", "-(으)면 되다"] },
  { n: 29, book: 1, titleKo: "필리핀으로 엽서를 보내고 싶은데요", titleEn: "I would like to send a postcard to the Philippines", themeKo: "공공기관", themeEn: "Public institutions", month: 3, grammar: ["(으)로", "-(으)십시오"] },
  { n: 30, book: 1, titleKo: "거기에서 태권도를 배울 수 있어요?", titleEn: "Can I learn taekwondo there?", themeKo: "공공기관", themeEn: "Public institutions", month: 3, grammar: ["-(으)ㄹ 수 있다/없다", "-(으)려면"] },
  { n: 31, book: 2, titleKo: "우리 고향은 서울보다 공기가 맑아요", titleEn: "The air in my hometown is cleaner than in Seoul", themeKo: "한국에 대한 이해", themeEn: "Understanding Korea", month: 3, grammar: ["-지만", "보다"] },
  { n: 32, book: 2, titleKo: "복날에는 삼계탕을 먹어요", titleEn: "We eat samgyetang on the hottest days", themeKo: "한국에 대한 이해", themeEn: "Understanding Korea", month: 3, grammar: ["-(으)ㄴ", "-아서/어서"] },
  { n: 33, book: 2, titleKo: "송편을 만드는 체험도 할 수 있어요", titleEn: "You can also try making songpyeon", themeKo: "한국에 대한 이해", themeEn: "Understanding Korea", month: 3, grammar: ["-겠-", "-는"] },
  { n: 34, book: 2, titleKo: "아기 옷을 선물하는 게 어때요?", titleEn: "How about giving baby clothes as a gift?", themeKo: "한국에 대한 이해", themeEn: "Understanding Korea", month: 3, grammar: ["-는 게 어때요", "-고 나서"] },
  { n: 35, book: 2, titleKo: "한국 드라마가 재미있잖아요", titleEn: "Korean dramas are fun, you know", themeKo: "한국에 대한 이해", themeEn: "Understanding Korea", month: 3, grammar: ["-잖아요", "-는/(으)ㄴ 것 같다"] },
  { n: 36, book: 2, titleKo: "단정한 모습이 좋아 보여요", titleEn: "You look good when neat and tidy", themeKo: "직장문화", themeEn: "Workplace culture", month: 4, grammar: ["-아/어 보이다", "-게"] },
  { n: 37, book: 2, titleKo: "출입문을 꼭 닫읍시다", titleEn: "Let us be sure to close the entrance door", themeKo: "직장문화", themeEn: "Workplace culture", month: 4, grammar: ["-(으)ㅂ시다", "-는 동안"] },
  { n: 38, book: 2, titleKo: "일할 맛이 나요", titleEn: "Working here is enjoyable", themeKo: "직장문화", themeEn: "Workplace culture", month: 4, grammar: ["-는/-(으)ㄴ 편이다", "-다고 하다"] },
  { n: 39, book: 2, titleKo: "오늘 회식을 하자고 해요", titleEn: "I heard there is a staff dinner tonight", themeKo: "직장문화", themeEn: "Workplace culture", month: 4, grammar: ["-자고 하다", "-(으)라고 하다"] },
  { n: 40, book: 2, titleKo: "불쾌감을 느꼈다면 그건 성희롱이에요", titleEn: "If you felt uncomfortable, that is sexual harassment", themeKo: "직장문화", themeEn: "Workplace culture", month: 4, grammar: ["-냐고 하다", "간접화법의 축약형"] },
  { n: 41, book: 2, titleKo: "드라이버로 해 보세요", titleEn: "Try it with a screwdriver", themeKo: "직장생활", themeEn: "Workplace life", month: 4, grammar: ["(으)로", "-고 있다"] },
  { n: 42, book: 2, titleKo: "이 기계 어떻게 작동하는지 알아요?", titleEn: "Do you know how this machine works?", themeKo: "직장생활", themeEn: "Workplace life", month: 4, grammar: ["-는지 알다/모르다", "-(으)ㄹ 것 같다"] },
  { n: 43, book: 2, titleKo: "철근을 옮겨 놓으세요", titleEn: "Please move the rebar", themeKo: "직장생활", themeEn: "Workplace life", month: 4, grammar: ["-아/어 놓다", "-지요"] },
  { n: 44, book: 2, titleKo: "페인트 작업을 했거든요", titleEn: "Because I did paint work", themeKo: "직장생활", themeEn: "Workplace life", month: 4, grammar: ["-거든요", "-아지다/어지다"] },
  { n: 45, book: 2, titleKo: "호미를 챙겼는데요", titleEn: "I packed a hoe, but...", themeKo: "직장생활", themeEn: "Workplace life", month: 4, grammar: ["-는데요", "-기 전에"] },
  { n: 46, book: 2, titleKo: "더 신경 쓰도록 하자", titleEn: "Let us be more careful", themeKo: "직장생활", themeEn: "Workplace life", month: 4, grammar: ["-도록 하다", "-게 되다"] },
  { n: 47, book: 2, titleKo: "재고를 파악하는 것이 중요해요", titleEn: "Checking stock is important", themeKo: "직장생활", themeEn: "Workplace life", month: 4, grammar: ["-는 것이 중요하다", "-(으)ㄹ 것이다"] },
  { n: 48, book: 2, titleKo: "다치지 않도록 조심하세요", titleEn: "Be careful not to get hurt", themeKo: "직장생활", themeEn: "Workplace life", month: 5, grammar: ["-(으)ㄴ 적이 있다/없다", "-지 않도록 조심하다"] },
  { n: 49, book: 2, titleKo: "안전화를 안 신으면 다칠 수 있어요", titleEn: "If you do not wear safety shoes you can get hurt", themeKo: "직장생활", themeEn: "Workplace life", month: 5, grammar: ["-(으)ㄹ 수 있다", "-기 때문에"] },
  { n: 50, book: 2, titleKo: "열심히 해 준 덕분이에요", titleEn: "It is thanks to your hard work", themeKo: "직장생활", themeEn: "Workplace life", month: 5, grammar: ["-(으)ㄴ 덕분에", "-기로 하다"] },
  { n: 51, book: 2, titleKo: "한국에 가서 일을 하고 싶은데요", titleEn: "I would like to go to Korea and work", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 52, book: 2, titleKo: "근로 조건이 좋은 편이에요", titleEn: "The working conditions are fairly good", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 53, book: 2, titleKo: "외국인 등록을 하러 가요", titleEn: "I am going to register as a foreigner", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 54, book: 2, titleKo: "보험금을 신청하려고요", titleEn: "I am applying for insurance money", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 55, book: 2, titleKo: "급여 명세서를 확인해 보세요", titleEn: "Please check your pay statement", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 56, book: 2, titleKo: "이번 여름 휴가 계획은 세웠어?", titleEn: "Have you made your summer holiday plans?", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 57, book: 2, titleKo: "사업장을 변경하고 싶은데", titleEn: "I want to change my workplace", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 58, book: 2, titleKo: "체류 기간을 연장한 후에 꼭 신고해야 해", titleEn: "You must report after extending your stay", themeKo: "법령 및 제도", themeEn: "Laws and systems", month: 5, grammar: [] },
  { n: 59, book: 2, titleKo: "산업 안전 Ⅰ", titleEn: "Industrial safety I", themeKo: "직장생활용어", themeEn: "Workplace terms", month: 5, grammar: [] },
  { n: 60, book: 2, titleKo: "산업 안전 Ⅱ", titleEn: "Industrial safety II", themeKo: "직장생활용어", themeEn: "Workplace terms", month: 6, grammar: [] },
];

export const bdLesson = (n: number) => BD_LESSONS.find((l) => l.n === n);

/**
 * Draft calendar: in each 30-day month, days 7, 14, 21, 28 are weekly revision and day 30 is the monthly assessment,
 * so teaching days are the other 25. Preliminary items 1 to 5 take the first 9 teaching days; each lesson takes 2.
 */
export const TEACHING_DAYS: number[] = Array.from({ length: 180 }, (_, i) => i + 1).filter((d) => ![7, 14, 21, 28, 0].includes(d % 30));
const MONTH_START_INDEX: Record<number, [number, number]> = { 1: [9, 6], 2: [25, 14], 3: [50, 26], 4: [75, 36], 5: [100, 48], 6: [125, 60] };
/** Index into TEACHING_DAYS where each preliminary item starts: Hangul I 2 days, Hangul II 2, items 3 and 4 two days each, item 5 one day (9 in all). */
const PREP_START_INDEX: Record<number, number> = { 1: 0, 2: 2, 3: 4, 4: 6, 5: 8 };
/** First plan day of an item or lesson (1 to 60). */
export function lessonDay(n: number): number {
  if (n <= 5) return TEACHING_DAYS[PREP_START_INDEX[n]];
  const m = bdLesson(n)?.month ?? 1;
  const [startIdx, firstLesson] = MONTH_START_INDEX[m];
  return TEACHING_DAYS[startIdx + 2 * (n - firstLesson)];
}
