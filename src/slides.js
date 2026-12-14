/*! 일곱 빛깔 무지개 학급 — 발표 내용 (rainbow-class)
 *  © 2026 티쳐무 · 모든 권리 보유. 자세한 내용은 LICENSE 파일을 보세요.
 *
 *  ★ 발표 문구는 모두 이 파일 한 곳에 있다. 한국어(ko)와 영어(en)를 나란히 적는다.
 *    t('한국어', 'English') 가 한 쌍이다. 한쪽만 고치면 `npm run check` 가 잡는다.
 *  ★ 글자 꾸밈 — **굵게**, ==형광펜==, {{易地思之}} (한자·중국어는 대만 글꼴로 보인다)
 *  ★ 이 파일은 node 에서도 불러 점검하므로 DOM(document)을 쓰면 안 된다.
 */

/** 한국어·영어 한 쌍 */
export const t = (ko, en) => ({ ko, en });

/** 발표 정보 — 학회 이름·날짜가 비어 있으면 표지에 빨간 점선 칸이 뜬다 */
export const META = {
  // 영어 제목은 2026-11-30 학회(필립 씨)에 보낸 제목과 글자까지 같게 둔다 — 영국식 철자 Colour.
  title: t('일곱 빛깔 무지개 학급', 'The Seven-Colour Rainbow Class'),
  subtitle: t('한국 고등학교에서 생명의 가치를 가르치다',
    'Teaching the Value of Life in a Korean High School'),
  presenter: t('이은무', 'Enmoo Lee'),
  role: t('와우고등학교 정보 교사 · 담임', 'Informatics Teacher & Homeroom Teacher, Wawoo High School, Korea'),
  // 2026-11-11 초청 안내문 기준. 정식 대회 이름은 아직 없다(주제만 「Education of Life」) — 정해지면 바꾼다.
  // 靜宜大學 의 한국 한자음은 「정의」인데 正義 로 읽히기 쉬워 한국어에도 프로비던스대학교로 적었다.
  conference: t('생명교육 학술 대회 · 대만 프로비던스대학교({{靜宜大學}}), 타이중',
    'Conference on Education of Life · Providence University ({{靜宜大學}}), Taichung'),
  date: t('2027년 5월 7일 (금)', 'Friday, May 7, 2027'),
};

/** 일곱 빛깔 — 차례가 곧 무지개 차례다 */
export const COLORS = [
  { key: 'red',    name: t('빨강', 'Red'),    meaning: t('나눔 · 진로', 'Sharing & Career') },
  { key: 'orange', name: t('주황', 'Orange'), meaning: t('만남 · 대화', 'Encounters & Dialogue'), sub: t('관계 · 예절', 'relationships, manners') },
  { key: 'yellow', name: t('노랑', 'Yellow'), meaning: t('인성 · 내면성 · 평화', 'Character, Inner Self & Peace') },
  { key: 'green',  name: t('초록', 'Green'),  meaning: t('놀이 · 건강 · 안전', 'Play, Health & Safety') },
  { key: 'blue',   name: t('파랑', 'Blue'),   meaning: t('아름다움 · 조화', 'Beauty & Harmony'), sub: t('생활 습관 · 환경', 'daily habits, environment') },
  { key: 'indigo', name: t('남색', 'Indigo'), meaning: t('학업 · 탐구', 'Learning & Inquiry') },
  { key: 'violet', name: t('보라', 'Violet'), meaning: t('소통 · 자치 · IT', 'Communication, Self-Government & IT') },
];

/** 계획안의 ♥·★ 표시를 처음 보는 사람도 읽을 수 있게 글로 풀어 단 꼬리표.
 *  색깔 장 항목의 그림(icon)은 내용을 보여 주고, 이 꼬리표는 그 항목이 무엇인지(활동/약속)를 알려 준다. */
export const MARKS = {
  '♥':   { kind: 'heart', key: false, label: t('함께하는 활동', 'Activity') },
  '♥♥♥': { kind: 'heart', key: true,  label: t('가장 중요한 활동', 'Key activity') },
  '★':   { kind: 'star',  key: false, label: t('함께 지킬 약속', 'Rule') },
  '★★★': { kind: 'star',  key: true,  label: t('가장 중요한 약속', 'Key rule') },
};

/** 장 머리에 작게 붙는 묶음 이름 */
const SEC = {
  me:      t('소개', 'Introduction'),
  open:    t('여는 질문', 'An opening question'),
  why:     t('왜 무지개인가', 'Why a rainbow'),
  intro:   t('배경', 'Background'),
  idea:    t('생각', 'The idea'),
  colors:  t('일곱 빛깔', 'Seven colors'),
  practice: t('실제 운영', 'In practice'),
  wrap:    t('돌아보며', 'Looking back'),
};

/* 색깔 장 하나를 만든다 — 앞에서 정한 COLORS 와 이어 붙인다 */
const color = (key, rest) => {
  const c = COLORS.find((x) => x.key === key);
  return { id: key, layout: 'color', color: key, section: SEC.colors, name: c.name, meaning: c.meaning, sub: c.sub, ...rest };
};

export const SLIDES = [
  /* 1 ─────────────────────────────── 표지 */
  {
    id: 'title', layout: 'title',
    kicker: t('학급 경영 사례 발표', 'Practice Report · Homeroom Class Management'),
    notes: t(
      '【첫 화면을 띄운 채 청중을 보며】\n大家好. 【다자하오】 안녕하세요.\n초대해 주셔서 진심으로 감사드립니다. 저는 한국의 고등학교에서 정보를 가르치고, 담임을 맡고 있는 이은무입니다.\n오늘 학회의 주제는 「생명교육」입니다. 저는 생명교육을, 한 사람의 삶 전체를 귀하게 여기는 교육이라고 이해했습니다. (쉼)\n오늘은 제 교실 이야기, 「일곱 빛깔 무지개 학급」을 나누겠습니다. 무지개의 색깔 하나하나가, 우리 반이 한 해 동안 지키려는 가치 하나입니다.',
      'Hello everyone, and thank you for having me. My name is Enmoo Lee. I teach informatics — programming and AI — at a high school in Korea, and I am also a homeroom teacher. Today I would like to share one simple idea I use to run my homeroom class: the seven colors of a rainbow. Each color stands for one value that my students and I try to live by, all year long.'),
  },

  /* 2 ─────────────────────────────── 제가 근무하는 학교 */
  // 근거: 26_wawoo_comedu/ 의 2026 AI 중점학교 운영계획서 · 2025 결과보고서 · 2026 성과집 (2026-12-14 사용자 지시 — 아주 짧게)
  //  ⚠ 무지개 학급은 이전 학교에서 2024년에 시작했다 — 이전 학교 이름은 싣지 않는다
  //  ⚠ 「AI·정보교육 중심학교」(2024·2025)와 「AI 중점학교」(2026)는 이름만 다른 교육부 AI 교육 국가 사업이다(2026-12-14 사용자 설명)
  {
    id: 'school', layout: 'school', section: SEC.me,
    title: t('제가 근무하는 학교', 'Where I teach'),
    name: t('와우고등학교', 'Wawoo High School'),
    where: t('경기도 화성시 · 공립 일반 고등학교', 'Hwaseong, Gyeonggi Province · a public general high school'),
    me: t('정보 교사 · 담임 교사', 'Informatics teacher · homeroom teacher'),
    facts: [
      { icon: '🏫', head: t('2023년 개교 · 학생 1,203명', 'Opened in 2023 · 1,203 students'), sub: t('36학급 (2026년)', '36 classes (2026)') },
      { icon: '🤖', head: t('AI 중점학교', 'An AI-focused school'), sub: t('교육부 AI 교육 사업 · 2024년부터', 'Ministry of Education AI program, since 2024') },
      { icon: '📊', head: t('1학년 모두 정보 · 데이터 과학', 'Every first-year: Informatics & Data Science'), sub: t('학교가 정한 필수 과목', 'required by the school') },
      { icon: '💻', head: t('1인 1 크롬북', 'A Chromebook for every student'), sub: t('컴퓨터실 3곳', 'three computer labs') },
    ],
    note: t('기술계 학교가 아니라 대학 진학을 준비하는 **일반 고등학교**이고, 그 안에서 AI · 정보 교육에 힘을 쏟고 있습니다.',
      'Not a vocational school — an **academic high school** where students prepare for university, with a strong focus on AI and informatics.'),
    notes: t(
      '먼저 제 학교를 짧게 소개하겠습니다.\n【왼쪽 이름표】 와우고등학교는 경기도 화성시에 있는 공립 고등학교입니다. 2023년에 문을 연 새 학교입니다. 36학급에, 학생은 1,200명쯤입니다.\n【아래 한 줄】 직업계 학교가 아니라, 대학 진학을 준비하는 일반 고등학교입니다. 그러면서 2024년부터 교육부의 AI 교육 국가 사업에 참여하고 있습니다. 「AI·정보교육 중심학교」에서 「AI 중점학교」로 이름만 바뀌었을 뿐, 둘 다 AI 교육을 강조하는 교육부 사업입니다. 1학년은 모두 정보와 데이터 과학을 배우고, 학생마다 크롬북이 한 대씩 있습니다.\n무지개 학급은 이전 학교에서 2024년에 시작했고, 지금 이 학교에서 이어 가고 있습니다.',
      'First, let me briefly introduce my school. Wawoo High School is a public general high school in Hwaseong, in Gyeonggi Province, south of Seoul. It is a new school — it opened in 2023 — and in 2026 it had 36 classes and 1,203 students. It is not a vocational school; it is an academic high school where students prepare for university. At the same time, it puts a strong focus on AI and informatics. Since 2024 it has been part of the Ministry of Education’s national AI education program. Until 2025 it was called an “AI and informatics education hub school,” and from 2026 an “AI-focused school” — only the name changed; both put AI education first. Every first-year student takes Informatics and Data Science, and every student has their own Chromebook. I teach informatics here and serve as a homeroom teacher. The rainbow class I will talk about today began at my previous school in 2024, and I am continuing it here.'),
  },

  /* 3 ─────────────────────────────── 여는 질문 */
  // 2026-12-14 선생님이 준 질문과 답(대화 · 관계 · 경청 · 친절)을 그대로 옮겼다
  {
    id: 'question', layout: 'question', section: SEC.open,
    title: t('거대한 변화 앞에서', 'In the face of great change'),
    changes: [
      { icon: '🤖', text: t('AI', 'AI') },
      { icon: '🌍', text: t('기후 변화', 'Climate change') },
    ],
    question: t('우리는 AI와 기후 변화 같은 거대한 변화 속에서 ==길을 잃지 않을 수 있는가?==',
      'Amid great changes like AI and climate change, ==can we keep from losing our way?=='),
    answerHead: t('더욱 중요해지는 가치', 'Values that matter more than ever'),
    values: [
      { icon: '💬', word: t('대화', 'Dialogue'), color: 'orange' },
      { icon: '🤝', word: t('관계', 'Relationships'), color: 'yellow' },
      { icon: '👂', word: t('경청', 'Listening'), color: 'green' },
      { icon: '🌷', word: t('친절', 'Kindness'), color: 'blue' },
    ],
    notes: t(
      '이제 질문 하나로 시작하겠습니다.\n【물음을 가리키며, 천천히】 우리는 AI와 기후 변화 같은 거대한 변화 속에서, 길을 잃지 않을 수 있을까요? (쉼)\n저는 정보 교사로서, AI가 얼마나 빨리 바뀌는지 날마다 느낍니다. 학생들이 살아갈 세상은, 우리가 자란 세상과 많이 다를 것입니다.\n✂ 기후 변화도 마찬가지입니다. 지금의 학생들은, 우리가 겪어 보지 못한 문제를 함께 풀어야 하는 세대입니다.\n그런데 변화가 클수록, 더 중요해지는 것이 있습니다.\n【가치 카드 넷을 차례로】 대화. 관계. 경청. 친절. (쉼)\n기술은 바뀌어도, 이 가치들은 바뀌지 않습니다. 저는 이 가치들이, 변화 속에서 우리를 이끄는 나침반이라고 믿습니다.',
      'Now, let me begin with a question. Amid great changes like AI and climate change, can we keep from losing our way? The world our students will live in will be very different from the one we grew up in. But I believe that the bigger the change, the more some things matter: talking with each other, building relationships, listening carefully, and being kind. Dialogue, relationships, listening and kindness — I believe these values are what keep us from losing our way.'),
  },

  /* 4 ─────────────────────────────── 지식과 입시에서, 삶의 교육으로 */
  {
    id: 'life', layout: 'life', section: SEC.why,
    title: t('지식과 입시에서, 삶의 교육으로', 'From knowledge and exams to an education for life'),
    from: { icon: '📚', head: t('지식 · 입시 위주의 교육', 'Education centered on knowledge and entrance exams') },
    to: { icon: '🌱', head: t('학생의 전인적 성장을 돕는 삶의 교육', 'An education for life that helps the whole person grow') },
    needsHead: t('삶이 요구하는 배움', 'What life asks students to learn'),
    needs: [
      { icon: '⚖️', head: t('노동법', 'Labor law'), body: t('일하는 사람의 권리', 'Rights at work') },
      { icon: '📜', head: t('민법', 'Civil law'), body: t('계약과 생활 속 약속', 'Contracts and everyday agreements') },
      { icon: '🎨', head: t('취미 · 여가 생활', 'Hobbies & leisure'), body: t('나를 돌보는 시간', 'Time to care for myself') },
    ],
    honest: t('이 모든 것을 사회의 언어로 하나하나 구체적으로 가르치지는 못했습니다. 다만 학생들이 생각하는 ==밑바탕==이 되도록 돕고 싶었고, 그래서 **무지개 일곱 빛깔로 삶의 여러 면을 비추어** 보기로 했습니다.',
      'I could not teach each of these concretely, in formal social terms. But I wanted them to become the ==ground my students think from== — so I chose to **light up the many sides of life with the seven colors of a rainbow**.'),
    notes: t(
      '그래서 교육도 달라져야 합니다.\n【왼쪽 회색 상자】 한국의 학교는 오랫동안 지식과 입시를 중심으로 움직였습니다.\n【오른쪽 무지개 상자】 하지만 학생들에게 필요한 것은, 한 사람으로 온전히 자라도록 돕는 삶의 교육입니다.\n【아래 카드 셋】 삶은 학교가 잘 가르치지 않는 것을 요구합니다. 아르바이트를 하면, 일하는 사람의 권리를 알아야 합니다. 노동법입니다. 휴대폰을 개통하거나 방을 구하면, 계약과 약속의 책임을 알아야 합니다. 민법입니다. 그리고 바쁜 삶 속에서, 나를 돌보는 취미와 여가도 배워야 합니다.\n(쉼) 솔직히 말씀드리면, 저는 이것들을 하나하나 구체적으로 가르치지는 못했습니다. 다만 학생들이 생각하는 밑바탕이 되도록 돕고 싶었습니다. 그래서 삶의 여러 면을, 무지개의 일곱 빛깔로 비추어 보기로 했습니다.',
      'That is why I believe education needs to change, too. For a long time, our schools have revolved around knowledge and university entrance exams. But what students need is an education for life — one that helps each of them grow as a whole person. Life also asks for things schools rarely teach: labor law, which protects people at work; civil law, which covers contracts and the agreements of everyday life; and hobbies and leisure, the time we spend caring for ourselves. To be honest, I could not teach all of this concretely, in formal social terms. But I wanted these ideas to become the ground my students think from. So I thought: why not light up the many sides of life with the seven colors of a rainbow?'),
  },

  /* 5 ─────────────────────────────── 담임은 성적만 보지 않습니다 */
  {
    id: 'whole', layout: 'whole', section: SEC.why,
    title: t('담임은 성적만 보지 않습니다', 'A homeroom teacher who sees more than grades'),
    lead: t('무지개 일곱 빛깔 가운데 공부는 **한 빛깔**입니다.', 'Of the seven colors, studying is **just one**.'),
    // 색깔마다 학생의 말로 옮긴 삶의 한 면 — COLORS 의 의미와 맞춘다
    aspects: [
      { color: 'red',    icon: '🎯', text: t('진로 · 나눔', 'Career & sharing') },
      { color: 'orange', icon: '🤝', text: t('친구 관계 · 예절', 'Friends & manners') },
      { color: 'yellow', icon: '💛', text: t('마음 · 인성', 'Feelings & character') },
      { color: 'green',  icon: '⚽', text: t('취미 · 건강', 'Hobbies & health') },
      { color: 'blue',   icon: '🌿', text: t('생활 습관 · 환경', 'Daily habits & environment') },
      { color: 'indigo', icon: '📚', text: t('공부 · 성적', 'Studying & grades'), here: true },
      { color: 'violet', icon: '💬', text: t('소통 · 자치', 'Talking & self-government') },
    ],
    hereTag: t('성적은 이 한 칸', 'Grades: just here'),
    outcomes: [
      { icon: '🔦', head: t('학생에게 보내는 신호', 'A signal to students'),
        body: t('「선생님은 내 성적과 성과만이 아니라 내 마음 · 예절 · 친구 관계 · 취미 · 건강에도 관심이 많구나.」',
          '“My teacher cares not only about my grades, but about how I feel, my manners, my friends, my hobbies and my health.”') },
      { icon: '🧭', head: t('평생 쓰는 삶의 양식', 'A way of living, for life'),
        body: t('학교를 떠나서도 내 삶을 일곱 빛깔로 두루 살피는 틀이 됩니다.',
          'A frame students can keep using to look after every side of their lives — long after school.') },
    ],
    notes: t(
      '【띠를 왼쪽부터 훑으며】 일곱 빛깔 가운데, 공부는 남색 한 빛깔뿐입니다. 나머지 여섯은 진로와 나눔, 친구 관계와 예절, 마음과 인성, 취미와 건강, 생활 습관, 그리고 소통과 자치입니다.\n그래서 무지개는 학생들에게 신호를 보냅니다.\n【왼쪽 아래 카드】 「우리 담임 선생님은 내 성적만이 아니라, 내 마음과 예절, 친구 관계, 취미, 건강에도 관심이 많구나.」 (쉼) 성적은 삶의 한 칸일 뿐이라고, 담임이 먼저 말해 주는 것입니다.\n【오른쪽 아래 카드】 그리고 이 틀은 학교를 떠난 뒤에도 쓸 수 있습니다. 내 삶을 일곱 빛깔로 두루 살피는 것. 평생 쓰는 삶의 양식입니다.',
      'The rainbow has one more strength. Of the seven colors, studying is indigo — just one color. The other six are career and sharing, friendships and manners, feelings and character, hobbies and health, daily habits, and communication. So the rainbow plan sends students a clear signal: “My homeroom teacher cares not only about my grades and achievements, but also about how I feel, my manners, my friendships, my hobbies and my health.” And this frame works beyond school, too. Looking after every side of your life, color by color, can become a way of living that students keep for the rest of their lives.'),
  },

  /* 6 ─────────────────────────────── 제가 맡아 온 반 */
  {
    id: 'journey', layout: 'journey', section: SEC.intro,
    title: t('제가 맡아 온 반', 'My homeroom classes'),
    lead: t('계획안으로 남아 있는 네 해', 'Four years of class plans on file'),
    items: [
      { year: '2021', cls: t('3학년 5반', 'Grade 12 · Class 5'), name: t('Live in the Present Moment', '“Live in the Present Moment”'), form: t('번호 매긴 목록', 'A numbered list') },
      { year: '2023', cls: t('3학년 4반', 'Grade 12 · Class 4'), name: t('서로 돕고 4랑하는 반', '“Help and 4-rang (love) each other”'), form: t('번호 매긴 목록', 'A numbered list') },
      { year: '2024', cls: t('1학년 7반', 'Grade 10 · Class 7'), name: t('일곱 빛깔 무지개', 'The Seven-Colour Rainbow'), form: t('일곱 빛깔 표 · 처음', 'Seven-colour table · first year'), rainbow: true },
      { year: '2026', cls: t('2학년 2반', 'Grade 11 · Class 2'), name: t('일곱 빛깔 무지개', 'The Seven-Colour Rainbow'), form: t('일곱 빛깔 표 · 이어서', 'Seven-colour table · continued'), rainbow: true },
    ],
    foot: t('한국 고등학교 1학년 = 10학년 = 대만의 {{高一}}', 'Korean high school year 1 = Grade 10 = {{高一}} in Taiwan'),
    notes: t(
      '그러면 무지개는 어떻게 생겨났을까요?\n【왼쪽부터 차례로】 2021년과 2023년의 학급 운영 계획안은, 번호를 매긴 긴 목록이었습니다. 2024년에 1학년을 맡으면서 이것을 무지개로 다시 썼고, 2026년에도 이어서 썼습니다.\n✂ 참고로 한국의 고등학교 1학년은, 대만의 高一【가오이】과 같습니다.',
      'Here are the classes I have planned for, based on the plans I still have on file. In 2021 and 2023 I had senior classes, and my plans were long numbered lists. In 2024, with a new first-year class, I rewrote the plan as a seven-color rainbow. This year, 2026, I am using the same rainbow again with second-year students. By the way, the first year of high school in Korea is grade ten — the same as 高一 in Taiwan.'),
  },

  /* 7 ─────────────────────────────── 한국 고등학교의 담임 */
  {
    id: 'context', layout: 'context', section: SEC.intro,
    title: t('한국 고등학교의 담임', 'What a homeroom teacher does in Korea'),
    tag: t('대만의 {{導師}}와 비슷합니다', 'Much like the {{導師}} in Taiwan'),
    cards: [
      { icon: '🏫', head: t('한 해 동안 한 반', 'One class, one whole year'),
        body: t('3월에 새 학년이 시작되고, 담임 한 명이 한 반을 1년 동안 맡습니다.', 'The school year starts in March. One teacher looks after one class for the whole year.') },
      { icon: '🔔', head: t('매일 조회 · 종례', 'Morning and closing meetings'),
        body: t('아침 조회와 하교 전 종례로 하루를 열고 닫습니다. 출결과 생활 지도도 담임의 몫입니다.', 'Each day opens and closes with a short class meeting. Attendance and daily guidance are also the homeroom teacher’s job.') },
      { icon: '💬', head: t('학생 · 학부모 상담', 'Counseling students and parents'),
        body: t('학기 초 기초 조사와 수시 상담으로 학생 한 명 한 명을 알아 갑니다.', 'An early-semester survey and regular conversations help me get to know each student.') },
      { icon: '📝', head: t('학교생활기록부', 'The School Life Record'),
        body: t('선생님이 지켜본 모습을 기록합니다. 대학은 이 기록으로 학업 · 진로 · 공동체 역량을 봅니다.', 'Teachers write down what they observe. Universities read it for academic, career and community competencies.') },
    ],
    punch: t('그래서 3월 첫 오리엔테이션에 나눠 주는 **학급 운영 계획**이 한 해의 첫 약속이 됩니다.',
      'So the **class plan** I hand out at the March orientation becomes our first promise for the year.'),
    notes: t(
      '한국의 담임은 대만의 導師【다오스】와 비슷합니다.\n담임 한 명이 한 반을 1년 동안 맡습니다. 아침 조회로 하루를 열고, 종례로 하루를 닫습니다. 출결을 챙기고, 학생과 학부모를 상담합니다.\n담임은 학교생활기록부도 씁니다. 대학은 이 기록으로 학생의 학업과 진로, 공동체 역량을 봅니다. 그래서 매우 중요합니다.\n(쉼) 그래서 3월 첫 주에 나눠 주는 학급 운영 계획이, 한 해의 첫 약속이 됩니다.',
      'For those less familiar with Korean schools: our school year begins in March, and one homeroom teacher looks after one class for the entire year. We open and close every day with a short class meeting, take care of attendance, and counsel students and parents. We also write the School Life Record, and in Korea this record matters a lot, because universities read it to judge a student’s academic, career and community competencies. That is why the class plan I hand out in the first week of March is so important. It is our first promise to each other.'),
  },

  /* 8 ─────────────────────────────── 규칙은 그대로, 틀을 바꾸다 */
  {
    id: 'frame', layout: 'frame', section: SEC.idea,
    title: t('규칙은 그대로, 틀을 바꾸다', 'Same rules, a new frame'),
    before: {
      head: t('2023 계획안', 'My 2023 plan'),
      lines: [
        t('1. 학생/학부모 상담 활동', '1. Counseling students & parents'),
        t('2. 학교생활', '2. School life'),
        t('　가. 기본 생활 습관 정착', '　a. Basic habits'),
        t('　　- 교복·생활복·체육복 착용', '　　- Wear the uniform or PE clothes'),
        t('　　- 쓰레기에 내 이름이 적혀 있다는 생각으로', '　　- Recycle as if your name is on the trash'),
        t('　　- 1인 1역, 청소에 책임감 있게', '　　- One role each; clean responsibly'),
        t('　나. 면학 분위기 조성', '　b. Study atmosphere'),
        t('　　- 8시 50분까지 교실 입실', '　　- In the classroom by 8:50'),
        t('　　- 휴대폰은 휴대폰 가방에', '　　- Phones go into the phone bag'),
        t('3. 시간표 안내  4. 학급 운영 도구', '3. Timetable  4. Class tools'),
        t('5. 출결 유의사항  6. 보호자님께', '5. Attendance  6. To parents'),
      ],
    },
    after: { head: t('2024 무지개 계획안', 'My 2024 rainbow plan') },
    caption: t('2023년에 이미 있던 규칙 대부분이 2024년 무지개 표 안으로 옮겨 갔습니다. 바뀐 것은 내용이 아니라 ==틀==입니다.',
      'Most rules in the 2024 rainbow were already in my 2023 plan. What changed was not the content — it was the ==frame==.'),
    questions: [
      t('기억에 남을까?', 'Will students remember it?'),
      t('규칙 뒤의 「왜」가 보일까?', 'Can they see the “why” behind each rule?'),
      t('함께 쓰는 말이 될까?', 'Can it become a shared language?'),
    ],
    notes: t(
      '【왼쪽】 왼쪽은 2023년 계획안입니다. 공문서 같은 차례 아래에 규칙이 줄지어 있습니다.\n【오른쪽】 오른쪽은 2024년 무지개 계획안입니다.\n그런데 규칙은 거의 그대로입니다. 교복, 분리배출, 1인 1역, 8시 50분 입실, 휴대폰 가방. (쉼) 바꾼 것은, 틀이었습니다.\n【아래 질문 셋】 저는 세 가지를 물었습니다. 학생들이 기억할까? 규칙마다 「왜」가 보일까? 함께 쓰는 말이 될까?',
      'Let me show you what changed. On the left is part of my 2023 plan. It looks like an official document — counseling, school life, basic habits, study atmosphere — with rule after rule underneath. On the right is the 2024 rainbow. Interestingly, most of the rules were already there in 2023: the uniform, recycling, one role for each student, arriving by 8:50, the phone bag. What I changed was the frame. I asked myself three questions. Will students remember it? Can they see the reason behind each rule? And can it become a language we share?'),
  },

  /* 9 ─────────────────────────────── 이름에 담은 말놀이 */
  {
    id: 'naming', layout: 'naming', section: SEC.idea,
    title: t('이름에 담은 말놀이', 'A name with wordplay'),
    // 원문 그대로(두 언어 모두 한글로 보인다). [글자, 강조 여부]
    phrase: [['은', 0], ['무', 1], ['샘과 함께하고 ', 0], ['지', 1], ['성과 ', 0], ['개', 1], ['성이 넘치는', 0]],
    gloss: t('은무 선생님과 함께하고, 지성과 개성이 넘치는',
      'With teacher Eun-**MU**, full of **JI**-seong (intellect) and **GAE**-seong (individuality)'),
    result: t('무 · 지 · 개 = 무지개 🌈', 'MU · JI · GAE = “rainbow” 🌈'),
    also: {
      head: t('2023년에도', 'In 2023, too'),
      text: t('서로 돕고 ==4==랑하는 3학년 4반', 'Seo-ro dop-go ==4==-rang-ha-neun · Class 3-4'),
      note: t('숫자 4를 「사」로 읽으면 「사랑」이 됩니다.', 'The number 4 is read “sa,” so 4-rang sounds like sarang — love.'),
    },
    notes: t(
      '첫 번째 답은 이름이었습니다. 저는 해마다 반 이름에 작은 말놀이를 넣습니다.\n【글자가 모이는 것을 보며】 「무지개」는 제 이름 은무의 「무」, 지성의 「지」, 개성의 「개」를 모은 말입니다. 이름이 재미있으면, 학생들이 먼저 기억해 줍니다.',
      'Every year I give my class a name with a little wordplay. In 2024 the name was mu-ji-gae, which means rainbow in Korean. Mu comes from my own name, Eun-mu. Ji comes from jiseong, intellect, and gae from gaeseong, individuality. So the full title reads, “With teacher Eun-mu, full of intellect and individuality,” and the highlighted sounds spell rainbow. In 2023 I did something similar: the number four is pronounced sa in Korean, so “4-rang” sounds like sarang — love — for Class 4.'),
  },

  /* 10 ────────────────────────────── 학급 운영 방침 — 나 → 상대 → 세상 */
  {
    id: 'principles', layout: 'principles', section: SEC.idea,
    title: t('학급 운영 방침 세 가지', 'Three guiding principles'),
    lead: t('**나**에게서 출발해 **상대**에게, 그리고 **세상**으로 — 마음이 넓어지는 차례입니다.',
      'From **me**, to **the person next to me**, to **the world** — a circle that keeps widening.'),
    // 나 → 상대(역지사지) → 세상(홍익인간): 2026-11-11 선생님이 알려 준 세 방침의 짜임.
    // 홍익인간은 교육기본법 제2조(교육이념)에 적힌 말이다.
    items: [
      { scope: t('나', 'Me'),
        text: t('나에게 주어진 삶을 충실하게 살자.', 'Live the life given to you faithfully.') },
      { scope: t('상대', 'Others'),
        text: t('역지사지의 마음을 갖고 친구를 배려하고 사랑하자.', 'Put yourself in others’ shoes — care for and love your friends.'),
        hanja: '易地思之', gloss: t('역지사지 · 처지를 바꾸어 생각한다', 'yeok-ji-sa-ji · think from the other’s place') },
      { scope: t('세상', 'The world'),
        text: t('세상을 바라보는 눈을 넓히자.', 'Broaden the way you see the world.'),
        hanja: '弘益人間', gloss: t('홍익인간 · 널리 사람을 이롭게 한다', 'Hongik Ingan · live to benefit all people'),
        aside: t('한국 교육기본법이 밝힌 교육 이념', 'the aim of education in Korean law') },
    ],
    foot: t('무지개는 이 세 문장을 날마다의 생활로 옮기는 방법입니다.', 'The rainbow is how these three sentences become everyday life.'),
    notes: t(
      '색깔들 뒤에는 세 가지 방침이 있습니다.\n나에게서 상대로, 그리고 세상으로. 마음이 넓어지는 차례입니다.\n【왼쪽 카드】 첫째, 나. 「나에게 주어진 삶을 충실하게 살자.」\n【가운데 카드】 둘째, 상대. 「역지사지의 마음으로 친구를 배려하고 사랑하자.」 易地思之는 처지를 바꾸어 생각한다는 뜻입니다.\n【오른쪽 카드】 셋째, 세상. 「세상을 바라보는 눈을 넓히자.」 그 끝에는 弘益人間이 있습니다. 널리 사람을 이롭게 한다는 뜻입니다. 한국의 교육기본법이 밝힌, 교육의 이념입니다.\n(쉼) 나를 소중히 여기고, 친구를 거쳐, 세상으로. 저는 이것이 생명을 귀하게 여기는 마음이 자라는 차례라고 생각합니다. 무지개는 이 세 문장을, 날마다의 생활로 옮기는 방법입니다.',
      'Behind the colors there are three principles. They are ordered like a circle that keeps widening: from me, to the person next to me, to the world. The first is about me: live the life given to you faithfully. The second is about others: put yourself in their shoes, and care for and love your friends. In Korean we say yeok-ji-sa-ji — you can read it in Chinese characters, 易地思之: think from the other person’s place. The third is about the world: broaden the way you see it. At the end of that road stands Hongik Ingan, 弘益人間 — to live for the benefit of all people. It is the founding ideal of Korea, and our education law names it as the aim of education. The rainbow is how I turn these three sentences into everyday life.'),
  },

  /* 11 ────────────────────────────── 역지사지를 가르친 방법 — 황금률 */
  // 근거: 2024-10 조·종례 훈화 자료 「#같이 버려야 할 모난 모습」(작성 근거: 학급 설문 「내 마음의 받아쓰기」 24.10.11.)
  //  「내 마음의 받아쓰기」 는 학년 초에 정한 학급 가이드라인을 바탕으로 학생이 스스로를 돌아보는 활동이다(2026-12-14 선생님 설명).
  //  그래서 흐름 첫 단계에 3월 가이드라인을 두고, 왼쪽 위에 우리 반 게시판 사진(운영 계획 · 가이드라인 · 포스트잇이 한 판에)을 싣는다.
  //  ⚠ 게시판 사진에는 이전 학교 이름(인스타그램 · 이용 규칙 포스터) · 학번과 이름(회장 후보 포스터) · 서약서 성명 · 운영 계획의 연락처가 있다 — 모두 가린 뒤 넣을 것.
  //  ⚠ 그 자료는 이슬람교 문장의 출처를 「코란」 이라 적었으나 실제로는 하디스(나와위 40선 13번)다 — 여기서는 하디스로 적는다.
  {
    id: 'golden', layout: 'golden', section: SEC.idea,
    title: t('{{易地思之}}, 이렇게 가르쳤습니다', 'How I taught {{易地思之}}'),
    photos: [
      { key: 'class-board', label: t('우리 반 게시판 (학급 운영 계획 · 함께 정한 가이드라인)', 'Our class board (class plan & the guidelines we made)'),
        caption: t('우리 반 게시판', 'Our class board') },
      { key: 'golden-rule', label: t('2024년 10월 조·종례 훈화 자료', 'My homeroom talk handout, October 2024'),
        caption: t('10월 · 조·종례 훈화 자료', 'October: my homeroom talk handout') },
    ],
    flow: [
      t('3월 · 함께 정한 가이드라인', 'March: class guidelines'),
      t('「내 마음의 받아쓰기」로 돌아보기', 'Looking back: “Writing down my heart”'),
      t('버릴 「모난 모습」 셋', 'Three “rough edges”'),
      t('황금률로 풀기', 'The Golden Rule'),
    ],
    rulesHead: t('황금률 — 여러 종교와 사상이 같은 말을 합니다', 'The Golden Rule — many traditions say the same thing'),
    rules: [
      { trad: t('유교', 'Confucianism'), zh: '己所不欲，勿施於人', key: true,
        text: t('내가 원하지 않는 바를 남에게 행하지 마라.', 'What you do not wish for yourself, do not do to others.'),
        src: t('논어', 'The Analects') },
      { trad: t('그리스도교', 'Christianity'),
        text: t('남이 너희에게 해 주기를 바라는 그대로 너희도 남에게 해 주어라.', 'Do to others what you would have them do to you.'),
        src: t('마태복음 7:12', 'Matthew 7:12') },
      { trad: t('불교', 'Buddhism'),
        text: t('너에게 해가 되는 것이라면 남에게도 하지 마라.', 'Do not hurt others in ways you would find hurtful.'),
        src: t('우다나품', 'Udānavarga') },
      { trad: t('유대교', 'Judaism'),
        text: t('네가 싫어하는 것은 다른 사람에게도 하지 마라.', 'What is hateful to you, do not do to others.'),
        src: t('탈무드', 'The Talmud') },
      { trad: t('이슬람교', 'Islam'),
        text: t('나를 위하는 만큼 남을 위하지 않는 자는 참된 신앙인이 아니다.', 'None of you truly believes until you wish for others what you wish for yourself.'),
        src: t('하디스', 'Hadith') },
      { trad: t('힌두교', 'Hinduism'),
        text: t('내게 고통스러운 것을 남에게 강요하지 마라.', 'Do not do to others what would cause you pain.'),
        src: t('마하바라타', 'The Mahābhārata') },
    ],
    quote: t('완벽한 사람은 없지요. **나의 모자람을 누군가는 존중하고 배려해 주고 있는 것**이랍니다.',
      'No one is perfect. **Someone is already respecting — and making room for — my shortcomings.**'),
    notes: t(
      '역지사지를 어떻게 가르쳤는지, 네 걸음으로 보여 드리겠습니다.\n【흐름 1 · 왼쪽 위 게시판 사진】 첫째, 3월에 학생들과 함께 학급 가이드라인을 정합니다. 「화목한 반」을 위해 할 말과 할 일입니다. 사진은 그 가이드라인이 붙은 우리 반 게시판입니다.\n【흐름 2】 둘째, 학기 중에 「내 마음의 받아쓰기」를 합니다. 우리가 정한 가이드라인을 나는 잘 지키는지, 스스로 돌아보는 활동입니다.\n【흐름 3 · 왼쪽 아래 자료】 셋째, 2024년 10월에는 학생들의 글을 바탕으로 훈화 자료를 만들었습니다. 제목은 「같이 버려야 할 모난 모습」입니다. 험한 말, 상대를 함부로 평가하는 말 같은 것들입니다.\n✂ 서서 공부하는 책상을 혼자 오래 쓰는 것, 너무 큰 목소리도 들어 있었습니다.\n【흐름 4 · 황금률 카드】 넷째, 그 아래에 황금률을 붙였습니다. 여러 종교와 사상이 거의 같은 말을 합니다. 여러분께 가장 익숙한 문장은 이것일 것입니다.\n【노란 카드를 가리키며. 중국어로 「지 쑤오 부 위, 우 스 위 런」】 己所不欲，勿施於人. 내가 원하지 않는 것을 남에게 하지 말라. (쉼)\n역지사지는 한국만의 덕목이 아니라, 인류가 오래 지켜 온 약속입니다. 그래서 우리 반의 약속도 될 수 있습니다.\n【아래 인용】 자료 맨 아래에는 이렇게 적었습니다. (쉼) 「완벽한 사람은 없지요. 나의 모자람을 누군가는 존중하고 배려해 주고 있는 것이랍니다.」',
      'Here is how I taught yeok-ji-sa-ji. In March, my students and I make our class guidelines together: what to say and what to do for “a harmonious class.” The photo at the top left is our class board: the guidelines and our “class we wish for” sticky notes hang right below the rainbow class plan. Then, during the year, we do an activity called “Writing down my heart.” Students look back on themselves against the guidelines we made at the start of the year — am I keeping them? In October 2024, based on what they wrote, I made a short handout for our morning and closing meetings. Its title was “Rough edges we should let go of together”: words that ignore the moment — harsh words, or judging others carelessly; hogging the standing desk; and being too loud. Underneath, I added the Golden Rule. Many religions and philosophies say almost the same thing, and the version you know best is probably this one: 己所不欲，勿施於人 — what you do not wish for yourself, do not do to others. I wanted my students to see that thinking from another person’s place is not just a Korean virtue. It is one of humanity’s oldest promises — so it can be our class promise, too. At the bottom of the handout I wrote: “No one is perfect. Someone is already respecting, and making room for, my shortcomings.”'),
  },

  /* 12 ────────────────────────────── 일곱 빛깔 한눈에 */
  {
    id: 'overview', layout: 'overview', section: SEC.idea,
    title: t('일곱 빛깔, 일곱 가치', 'Seven colors, seven values'),
    lead: t('색깔마다 「의미」가 먼저 있고, 그 아래에 실천 과제가 놓입니다.', 'Each color starts with a meaning; the practices come underneath.'),
    hint: t('색을 누르면 그 장으로 갑니다', 'Click a color to jump there'),
    notes: t(
      '【무지개 전체】 이것이 무지개 전체입니다. 색깔마다 「의미」가 먼저 있고, 그 아래에 함께하는 활동과 함께 지킬 약속이 놓입니다. 가장 중요한 것에는, 색을 꽉 채운 꼬리표를 달았습니다.\n이제 한 색깔씩, 짧게 보겠습니다.',
      'Here is the whole rainbow. Red is sharing and career. Orange is encounters and dialogue. Yellow is character, the inner self and peace. Green is play, health and safety. Blue is beauty and harmony — daily habits and our environment. Indigo is learning and inquiry. And violet is communication, self-government and IT. On each color, a small tag tells you whether an item is something we do together or a rule we keep together, and a filled tag means: this one matters most. Let me walk you through the colors, one by one.'),
  },

  /* 13 ────────────────────────────── 빨강 */
  color('red', {
    items: [
      { mark: '♥', icon: '🧩', head: t('1인 1역', 'One person, one role'),
        body: t('첫 2주 안에 모두가 반에서 맡을 역할을 하나씩 정합니다.', 'Within the first two weeks, every student takes on one role in the class.') },
      { mark: '★', icon: '🤝', head: t('학생 주도 봉사', 'Student-led volunteering'),
        body: t('학생이 기획한 프로젝트 봉사와 도우미 활동도 교내 봉사 시간이 됩니다.', 'Service projects that students plan themselves, and helper roles, count as school volunteer hours.') },
      { mark: '♥', icon: '👥', head: t('또래 학습 멘토링', 'Peer learning mentoring'),
        body: t('친구끼리 가르치고 배우는 짝을 잇습니다.', 'Students teach and learn from each other in mentoring pairs.') },
      { mark: '♥♥♥', icon: '🧭', head: t('진로', 'Career'),
        body: t('1학기 안에 다음 학년 선택 과목을 정합니다. 적성 · 흥미 · 직업 가치관을 알아 가고, 기록에 학업 · 진로 · 공동체 역량이 고루 담기게 합니다.',
          'Choose next year’s elective subjects in the first semester. Explore your aptitude, interests and work values, and let your record show academic, career and community competencies.') },
    ],
    quote: t('당장의 목표나 꿈이 없더라도, 지금 하는 모든 경험이 신기하게도 나중에 다 도움이 됩니다.',
      'Even without a goal or a dream right now, every experience you have now will, surprisingly, help you later.'),
    notes: t(
      '빨강은 나눔과 진로입니다.\n모두가 반에서 역할을 하나씩 맡습니다. 1인 1역입니다. 학생이 직접 기획한 봉사 활동도 있습니다.\n✂ 친구끼리 가르치고 배우는 또래 멘토링도 있습니다.\n가장 중요하게 꼽은 것은 진로입니다. 한국의 고등학생은 1학기 안에 다음 학년 과목을 골라야 합니다. 그래서 자신의 적성과 흥미를 알아 가도록 이끕니다.\n【아래 인용】 그리고 이렇게 말해 줍니다. 꿈이 아직 없어도, 지금 하는 모든 경험이 나중에 다 도움이 된다고요.',
      'Red is sharing and career. In the first two weeks, every student takes on one role in the class — one person, one role. Students can also plan their own volunteer projects. The most important item here, with three hearts, is career: in the first semester, students must choose next year’s elective subjects, so I encourage them to explore their aptitudes and interests. My favorite sentence in this section is this one: “Even without a dream right now, every experience you have now will help you later.”'),
  }),

  /* 14 ────────────────────────────── 주황 */
  color('orange', {
    items: [
      { mark: '', icon: '🗣️', head: t('학생 · 학부모 상담', 'Counseling students & parents'),
        body: t('상담으로 학생과 가정을 알아 갑니다.', 'Regular conversations with students and their families.') },
      { mark: '♥', icon: '🍱', head: t('점심 데이트', 'Lunch date'),
        body: t('학기 중 점심시간에 담임과 학생이 함께하는 「데이트」입니다.', 'During the semester, I have a “lunch date” with my students at lunchtime.') },
      { mark: '♥♥♥', icon: '💌', head: t('배려하는 말 쓰기', 'Considerate words'),
        body: t('비속어 대신 긍정어를 씁니다. 친구 사이여도 장난을 가볍게 여기지 않습니다 — 내 뜻과 상관없이 상대는 상처받을 수 있습니다.',
          'Positive words instead of slang. Don’t take pranks lightly, even between friends — someone can be hurt, whatever you meant.') },
    ],
    reframe: {
      head: t('말 바꾸어 보기', 'Reframe it'),
      from: t('“내가 할 수 있는 건 아무것도 없어.”', '“There’s nothing I can do.”'),
      to: t('“나는 다른 방법도 생각해 볼 수 있어.”', '“I can think of another way.”'),
    },
    // 2024년 3월 학생들과 함께 정한 학급 가이드라인(교실 게시판 사진). 포스트잇 하나의 학번은 가렸다
    photosHead: t('3월, 학생들과 함께 정했습니다', 'Made with my students in March'),
    photos: [
      { key: 'class-wish-board', label: t('학급 가이드라인 「화목한 반」', 'Our class guidelines'),
        caption: t('「화목한 반」 — 할 말 · 할 일', '“A harmonious class”: say & do') },
      { key: 'class-wish-notes', label: t('포스트잇 「이런 반이면 좋겠다!」', 'Sticky notes: “The class we wish for”'),
        caption: t('「이런 반이면 좋겠다!」', '“The class we wish for!”') },
    ],
    notes: t(
      '주황은 만남과 대화입니다.\n학생과 학부모를 상담하며 서로를 알아 갑니다. 「점심 데이트」도 있습니다. 담임과 학생이 점심을 함께 먹는 시간입니다.\n가장 중요하게 꼽은 것은 배려하는 말입니다. 장난이라도, 상대는 상처받을 수 있기 때문입니다.\n✂ 말을 바꾸어 보는 연습도 합니다. 「내가 할 수 있는 건 아무것도 없어.」 대신, 「나는 다른 방법도 생각해 볼 수 있어.」\n【오른쪽 사진 둘】 이 가이드라인은 3월에 학생들이 직접 만들었습니다. 포스트잇에 가장 많이 나온 말은 「화목」과 「친한」이었습니다. 그 바람을 할 말과 할 일로 나누었습니다. 「고마워」, 「사과」, 「용서」. 그리고 「상처 주는 말은 하지 않기」.\n(쉼) 학생들이 정한 약속이라서, 1년 내내 힘이 있었습니다.',
      'Orange is about encounters and dialogue. I counsel students and parents, and I have what I call a “lunch date” — I eat lunch with my students during the semester. The three-heart item here is considerate language: use positive words instead of slang, and never take jokes lightly, even between friends, because a small joke can hurt someone, whatever you meant. I also ask students to reframe negative self-talk. Instead of “There’s nothing I can do,” try “I can think of another way.” The photos on the right are our class guidelines, made together with my students in March. On sticky notes, they wrote the kind of class they wished for — the words that came up most were “harmonious” and “close to each other.” Then we turned that wish into two lists: things to say — “thank you,” “sorry,” “I forgive you,” and no swearing, no hurtful words — and things to do. These were not my rules. They were promises the students made, and that is why they held up all year.'),
  }),

  /* 15 ────────────────────────────── 노랑 */
  color('yellow', {
    items: [
      { mark: '♥♥♥', icon: '🙇', head: t('인사 예절', 'Greetings'),
        body: t('「안녕하세요」 「감사합니다」 「안녕히 계세요」만 잘해도 절반은 성공입니다.', '“Hello,” “Thank you,” “Goodbye” — say these well, and you are halfway there.') },
      { mark: '♥', icon: '👂', head: t('경청과 말하기', 'Listening & speaking'),
        body: t('친구의 발표를 잘 듣고, 궁금하면 꼭 묻습니다. 또박또박 말하는 연습은 발표와 면접에도 도움이 됩니다.',
          'Listen when classmates present, and always ask when you are curious. Practicing clear speech helps in presentations and interviews.') },
      { mark: '', icon: '✅', head: t('책임감', 'Responsibility'),
        body: t('사회에 나가면 누구에게나 역할이 있습니다. 1인 1역과 청소를 책임 있게.', 'Out in society, everyone has a role. Take your class role and cleaning seriously.') },
      { mark: '♥♥♥', icon: '🙋', head: t('적극성과 주체성', 'Initiative & ownership'),
        body: t('수업 활동과 수행평가를 대충 하지 않습니다.',
          'Do class activities and assessments sincerely.') },
    ],
    message: {
      head: t('선생님께 메시지를 보낼 때', 'When you message a teacher'),
      steps: [t('인사', 'Greeting'), t('자기소개 (학번 · 이름)', 'Who you are (class · number · name)'), t('용건', 'Your request')],
      sample: t('“선생님 안녕하세요, 1학년 7반 0번 홍길동입니다. 다름이 아니오라 ~ 이유로 연락드렸습니다. 감사합니다.”',
        '“Hello, teacher. This is Hong Gil-dong, Class 1-7, No. 0. I am writing because … Thank you.”'),
      note: t('한 메시지에 한꺼번에', 'All in one message'),
    },
    notes: t(
      '노랑은 인성과 내면의 평화입니다.\n가장 중요하게 꼽은 것은 인사입니다. 「안녕하세요」, 「감사합니다」, 「안녕히 계세요」. 이 세 마디면 절반은 성공입니다.\n【왼쪽 아래 메시지 예시】 선생님께 메시지를 보내는 법도 가르칩니다. 인사, 이름, 그리고 용건. 받는 사람을 존중하는 연습입니다.\n✂ 노랑에는 경청과 책임감도 있습니다. 친구의 발표를 잘 듣고, 궁금하면 꼭 묻습니다. 맡은 역할은 책임 있게 해냅니다.',
      'Yellow is character, the inner self and peace. Greetings get three hearts: just saying “hello,” “thank you” and “goodbye” well is half of success. I even teach students how to message a teacher: first a greeting, then who you are — your class, number and name — and then your request, all in one message. Yellow also covers listening, responsibility and initiative. I tell students that the School Life Record is written from what teachers have seen, so the time to show who you are is now, not after the semester ends.'),
  }),

  /* 16 ────────────────────────────── 초록 */
  color('green', {
    items: [
      { mark: '♥', icon: '🎉', head: t('학급 이벤트', 'Class events'),
        body: t('좋은 아이디어는 학급 회의에서 누구나 제안합니다.', 'Anyone can propose an idea at our class meeting.') },
      { mark: '♥', icon: '🏫', head: t('함께하는 학교 행사', 'School events together'),
        body: t('현장체험학습 · 수학여행 · 체육한마당 · 학교 축제 · 동아리 축제',
          'Field trips, school trips, sports day, the school festival and the club festival') },
      { mark: '★', icon: '🍚', head: t('식사', 'Meals'),
        body: t('밥은 꼭 먹기! 공복에 단 음식은 「당 스파이크」를 부릅니다.', 'Never skip meals! Sweets on an empty stomach bring a “sugar spike.”') },
      { mark: '♥', icon: '🩺', head: t('몸과 마음의 건강', 'Body & mind'),
        body: t('내 상태를 스스로 살피고, 필요하면 보건실 · 위(Wee) 클래스 · 담임에게 도움을 청합니다.', 'Check on yourself, and ask for help — the nurse’s office, the Wee Class counseling room, or me.') },
      { mark: '', icon: '🛡️', head: t('안전', 'Safety'),
        body: t('금연, 학교폭력의 일곱 갈래 알기, 무면허 전동킥보드 금지.', 'No smoking, know the seven types of school violence, no unlicensed e-scooters.') },
    ],
    pun: {
      head: t('No담!', 'No-dam!'),
      text: t('「노 담배」를 줄인 말놀이 — 담 = 담배', 'Wordplay: “dam” from dambae, tobacco'),
    },
    notes: t(
      '초록은 놀이와 건강과 안전입니다.\n학급 행사는 학생들이 회의에서 직접 정합니다. 수학여행과 체육대회 같은 학교 행사도 함께 즐깁니다. 그리고 밥은 꼭 먹으라고 늘 말합니다.\n몸과 마음이 힘들면, 보건실이나 상담실, 또는 담임을 찾게 합니다.\n【왼쪽 아래 「No담!」】 안전도 초록입니다. 금연, 그리고 학교폭력 예방입니다. 금연은 「No담」이라고 부릅니다. 「노 담배」를 줄인 말입니다.\n(쉼) 생명을 귀하게 여기는 일은, 내 몸과 마음을 돌보는 데서 시작한다고 생각합니다.',
      'Green is play, health and safety. Class events come from students’ own ideas at our class meetings, and we enjoy school events together. I always tell them: never skip meals, and be careful with sweets on an empty stomach. I ask students to watch their own physical and mental health, and to ask for help — from the school nurse, the Wee Class counseling room, or from me. Green also covers safety: no smoking — we call it “No-dam” — knowing the types of school violence, and no unlicensed e-scooters.'),
  }),

  /* 17 ────────────────────────────── 파랑 */
  color('blue', {
    items: [
      { mark: '★★★', icon: '👔', head: t('용의 복장', 'Dress code'),
        body: t('교복 · 생활복 · 체육복을 입고, 슬리퍼로 등교하지 않습니다.', 'Wear the uniform or PE clothes; no slippers to school.') },
      { mark: '★★★', icon: '⏰', head: t('등교 시간', 'Arriving on time'),
        body: t('8시 50분까지 입실(2026년은 8시 40분). 늦으면 먼저 수업에 들어가고, 다음 쉬는 시간에 담임에게 얼굴을 보입니다.',
          'In the classroom by 8:50 (8:40 in 2026). If you are late, go to class first, then come and see me at the next break.') },
      { mark: '★★★', icon: '📋', head: t('출결', 'Attendance'),
        body: t('지각 · 결석은 부모님이 연락하고, 증빙 서류는 다음 날까지 냅니다.', 'Parents contact me about lateness or absence; documents are due the next day.') },
      { mark: '★★★', icon: '♻️', head: t('분리배출', 'Recycling'),
        body: t('비닐은 떼고, 플라스틱은 헹궈서.', 'Peel off the plastic wrap, rinse the bottle.') },
      { mark: '★', icon: '🧹', head: t('청소', 'Cleaning'),
        body: t('다 같이 집에 가는 우리 반. 청소 시간에는 청소 대장이 담임에 준하는 권한을 가집니다.',
          'Our class goes home together. During cleaning time, the cleaning captain has the homeroom teacher’s authority.') },
    ],
    quote: t('쓰레기에 내 이름이 적혀 있다는 생각으로 분리배출하기', 'Recycle as if your own name were written on the trash.'),
    notes: t(
      '파랑은 생활 습관과, 함께 쓰는 공간입니다. 대부분 꼭 지킬 약속입니다. 교복, 등교 시간, 출결, 분리배출.\n✂ 늦었을 때의 약속도 있습니다. 먼저 수업에 들어가고, 다음 쉬는 시간에 담임에게 얼굴을 보입니다.\n【아래 인용】 제가 가장 좋아하는 문장이 여기 있습니다. (쉼) 「쓰레기에 내 이름이 적혀 있다는 생각으로 분리배출하기.」\n청소는 「다 같이 집에 가는 우리 반」입니다. 청소 시간에는 청소 대장이 담임만큼의 권한을 가집니다.',
      'Blue is beauty and harmony — daily habits and the space we share. Almost everything here has three stars, because these are the rules we must keep: dress code, arriving on time, attendance and recycling. My favorite line in the whole plan is here: “Recycle as if your own name were written on the trash.” For cleaning, our motto in 2024 was “Our class goes home together,” and during cleaning time the cleaning captain has the same authority as the homeroom teacher.'),
  }),

  /* 18 ────────────────────────────── 남색 */
  color('indigo', {
    items: [
      { mark: '★', icon: '✏️', head: t('수업 준비', 'Ready for class'),
        body: t('종이 치면 자리에 앉아 수업 준비. 필기구는 늘 챙깁니다.', 'When the bell rings, be seated and ready. Always bring a pen.') },
      { mark: '', icon: '🗓️', head: t('정진반 (자기 주도 학습)', 'Self-directed study hall'),
        body: t('방과 후 스스로 계획을 세워 공부하는 습관을 기릅니다.', 'After school, students build the habit of planning and studying on their own.') },
      { mark: '', icon: '📚', head: t('학급책방 107 → 202', 'Class bookshop 107 → 202'),
        body: t('독서는 모든 교과의 핵심 역량. 이름의 숫자는 우리 반 번호(1-7, 2-2)에서 왔습니다.', 'Reading is at the core of every subject. The number comes from our class: 1-7, then 2-2.') },
      { mark: '', icon: '🎤', head: t('3분 스피치', 'Three-minute speech'),
        body: t('한 사람씩 앞에 서서 말하는 개인 발표입니다.', 'Each student gives a short speech in front of the class.') },
      { mark: '', icon: '🧠', head: t('집단지성 프로젝트', 'Collective-intelligence project'),
        body: t('모둠이 함께 탐구하고 발표합니다.', 'Groups explore a topic together and present it.') },
    ],
    quote: t('중학교 때 성적이 어떠했건, 「새로 시작한다」는 마음으로 하루하루를 소중하게.',
      'Whatever your middle-school grades were, start anew — and treat each day as precious.'),
    notes: t(
      '남색은 학업과 탐구입니다. 공부는 이 한 빛깔입니다.\n【아래 인용】 1학년에게 저는 이렇게 썼습니다. 「중학교 때 성적이 어떠했건, 새로 시작한다는 마음으로.」\n기본은 단순합니다. 종이 치면 자리에 앉고, 필기구를 챙깁니다. 방과 후에는 스스로 계획을 세워 공부하는 반이 있습니다.\n✂ 학급책방도 있습니다. 이름의 숫자는 반 번호입니다. 1학년 7반일 때는 「학급책방 107」이었습니다.\n그리고 한 사람씩 앞에 서서 말하는 3분 스피치와, 모둠으로 탐구하는 프로젝트를 합니다.',
      'Indigo is learning and inquiry. For my first-year students, I wrote: “Whatever your middle-school grades were, start anew.” The basics are simple — be seated when the bell rings, and always bring a pen. We also have a self-directed study hall after school, and a class bookshop: in 2024 it was “Bookshop 107” for Class 1-7, and now it is “Bookshop 202.” Students also give a three-minute speech, and work in groups on a collective-intelligence project.'),
  }),

  /* 19 ────────────────────────────── 보라 */
  color('violet', {
    items: [
      { mark: '★★★', icon: '📱', head: t('휴대폰', 'Phones'),
        body: t('등교하면 전원을 끄고 휴대폰 가방의 내 자리에 넣습니다.', 'On arrival, phones are switched off and go into your own slot in the class phone bag.') },
      { mark: '★★★', icon: '💻', head: t('태블릿 · 노트북', 'Tablets & laptops'),
        body: t('학교에서는 「전원 OFF」가 기본, 허락받고 공부에만.', 'Off by default; with permission, for study only.') },
      { mark: '★★★', icon: '🗳️', head: t('학급 자치', 'Class self-government'),
        body: t('회장 · 부회장에 나서려면 공약문과 포스터를 준비합니다.', 'Want to be class president? Prepare a pledge and a poster.') },
      { mark: '★', icon: '💬', head: t('단톡방 규칙', 'Class group-chat rules'),
        body: t('공지에는 답장 대신 하트 하나. 비방글이나 불법 게시물을 보면 바로 어른에게 알립니다.', 'Answer a notice with a heart, not a reply. Report hateful or illegal posts to an adult right away.') },
      { mark: '★', icon: '🔔', head: t('구글 클래스룸 · e알리미', 'Google Classroom & school app'),
        body: t('수업 자료와 가정통신문을 온라인으로 받습니다.', 'Class materials and school letters arrive online.') },
    ],
    chat: {
      head: t('우리 반 단톡방', 'Our class chat'),
      msg: t('📢 내일 체육복 챙겨 오세요!', '📢 Bring your PE clothes tomorrow!'),
      react: t('확인', 'read'),
      why: t('읽지 않으면 종례가 길어지고, 하교가 늦어집니다.', 'If no one reads it, the closing meeting gets longer — and everyone goes home later.'),
    },
    notes: t(
      '보라는 소통과 자치, 그리고 IT입니다. 정보 교사로서 특히 마음을 쓰는 색입니다.\n휴대폰은 아침에 끄고, 휴대폰 가방에 넣습니다. 노트북과 태블릿도 학교에서는 꺼 두는 것이 기본입니다.\n학급 자치도 보라입니다. 회장과 부회장에 나서려면, 공약문과 포스터를 준비합니다.\n【오른쪽 단톡방 그림】 작은 규칙이 하나 있습니다. 반 단체 대화방의 공지에는, 답장 대신 하트 하나를 남깁니다. 다 읽었다는 표시입니다. 공지를 안 읽으면 종례가 길어지고, 모두가 늦게 집에 가니까요.\n(쉼) 그리고 비방 글을 보면, 바로 어른에게 알립니다. 온라인에서도 서로를 지키는 것입니다.',
      'Violet is communication, self-government and IT — and as an informatics teacher, I care about this one in particular. Phones go into the phone bag in the morning, and laptops and tablets are off by default. Students run their own class government, with pledges and posters. And here is a small rule: in our class group chat, you don’t reply to a notice — you leave a heart. If notices aren’t read, the closing meeting gets longer, and everyone goes home later. And if anyone sees hateful posts, they tell an adult right away. We protect each other.'),
  }),

  /* 20 ────────────────────────────── 실제 배부 자료 */
  {
    id: 'handout', layout: 'handout', section: SEC.practice,
    title: t('3월 첫 주에 나눠 준 실제 자료', 'The real handout from the first week of March'),
    lead: t('2024 1학년 7반 계획안 1쪽 (모두 4쪽)', '2024 plan for Class 1-7, page 1 of 4'),
    callouts: [
      t('말놀이 제목', 'The wordplay title'),
      t('학급 운영 방침 세 가지', 'The three guiding principles'),
      t('색깔 · 의미 · 실천 과제 표', 'The color · meaning · practice table'),
      t('♥ 활동 · ★ 약속, 개수는 강조', '♥ activities · ★ rules; more marks, more weight'),
    ],
    foot: t('3월 학급 오리엔테이션 자료로 썼습니다. 개인 연락처는 비운 판입니다.', 'Used as our March orientation material. Personal phone numbers are left blank.'),
    zoom: t('그림을 누르면 크게 봅니다', 'Click the page to enlarge'),
    notes: t(
      '【그림을 눌러 크게】 이것이 3월 첫 주에 실제로 나눠 준 자료입니다. 맨 위에 반 이름, 그 아래에 방침 세 가지, 그리고 색깔 표가 있습니다. 표의 하트는 함께하는 활동, 별은 함께 지킬 약속입니다.\n학생들은 학교에 온 첫 주에, 무지개를 만났습니다.',
      'This is the real handout — page one of four from my 2024 plan. You can see the wordplay title at the top, the three principles, and then the table: color, meaning and practices. Notice the hearts and stars. This was our orientation material in March, so students met the rainbow in their very first week of school.'),
  },

  /* 21 ────────────────────────────── 대표 실천 */
  {
    id: 'practices', layout: 'practices', section: SEC.practice,
    title: t('무지개 속 대표 실천', 'Signature practices inside the rainbow'),
    cards: [
      { color: 'orange', icon: '🍱', head: t('점심 데이트', 'Lunch date'), body: t('점심시간에 담임과 함께', 'Lunch with the homeroom teacher') },
      { color: 'red', icon: '🧩', head: t('1인 1역', 'One person, one role'), body: t('모두에게 반의 역할 하나', 'A class role for everyone') },
      { color: 'indigo', icon: '🎤', head: t('3분 스피치', 'Three-minute speech'), body: t('한 사람씩 앞에 서서', 'Everyone takes the floor') },
      { color: 'indigo', icon: '🧠', head: t('집단지성 프로젝트', 'Collective-intelligence project'), body: t('모둠 탐구와 발표', 'Group inquiry and presentation') },
      { color: 'indigo', icon: '📚', head: t('학급책방', 'Class bookshop'), body: t('107 → 202', '107 → 202') },
      { color: 'violet', icon: '💜', head: t('단톡방 하트 규칙', 'The group-chat heart rule'), body: t('답장 대신 하트', 'A heart, not a reply') },
      { color: 'violet', icon: '📱', head: t('휴대폰 가방', 'The phone bag'), body: t('아침에 끄고, 넣고', 'Switched off and bagged each morning') },
      { color: 'blue', icon: '🧹', head: t('청소 대장', 'The cleaning captain'), body: t('청소 시간엔 담임만큼', 'A teacher’s authority at cleaning time') },
    ],
    foot: t('하나하나는 특별하지 않습니다. 무지개는 저마다에 ==자리와 까닭==을 줍니다.', 'None of these is unusual on its own. The rainbow gives each one a ==place and a reason==.'),
    notes: t(
      '【화면을 잠시 보여 주며】 대표 실천을 모아 보면 이렇습니다. 점심 데이트, 1인 1역, 3분 스피치, 단톡방 하트, 청소 대장.\n(쉼) 하나하나는 특별하지 않습니다. 무지개는 이 실천들에게, 자리와 까닭을 줍니다.',
      'Here are some signature practices, each with its color: lunch dates, one role for everyone, three-minute speeches, collective-intelligence projects, our class bookshop, the heart rule in the group chat, the phone bag, and the cleaning captain. None of these is unusual on its own. What the rainbow does is give each one a place — and a reason.'),
  },

  /* 22 ────────────────────────────── 학생들이 고른 한 단어 */
  // 근거: 2024 1학년 7반 학급 문집 4쪽 「우리반을 한 단어로 표현하자면?」(학생 답 33칸, 학생 글 그대로).
  //  ⚠ 문집의 「사랑」 칸은 학생 실명이 들어 있어 싣지 않는다. 사진을 넣을 때도 그 칸은 가린다.
  //  거친 말(또라이)과 뜻이 헷갈리는 답(공허함 등)은 칩에서 뺐다 — 노트의 「서른 개 남짓」 에는 들어 있다.
  {
    id: 'voices', layout: 'voices', section: SEC.wrap,
    title: t('학생들이 고른 한 단어', 'Our class in one word — by the students'),
    lead: t('학년 말, 학생들이 직접 엮은 학급 문집의 첫 꼭지 — **「우리 반을 한 단어로 표현하자면?」**',
      'From the class anthology my students made at the end of the year — **“Describe our class in one word.”**'),
    featured: [
      { color: 'red', word: t('무지개', 'Rainbow'),
        why: t('각자의 색을 갖고 있는 친구들이 모여 웃으며 지내던 우리 반의 모습이 무지개처럼 예뻤기 때문이다.',
          'Friends, each with a color of their own, laughing together — our class was as beautiful as a rainbow.') },
      { color: 'orange', word: t('비빔밥', 'Bibimbap'),
        why: t('모두 서로 다른 성격을 가지고 모였지만 조화가 엄청 잘 되기 때문.',
          'We all came with different personalities, yet we mix together really well.') },
      { color: 'yellow', word: t('오케스트라', 'Orchestra'),
        why: t('각자의 역할을 잘하기 때문이다.', 'Everyone plays their own part well.') },
      { color: 'green', word: t('공존', 'Coexistence'),
        why: t('다 다르지만 공존하고 있기 때문이다.', 'We are all different, yet we live together.') },
      { color: 'blue', word: t('물', 'Water'),
        why: t('아무리 쪼개져도 다시 모이는 물처럼 우리 반도 같다.', 'Like water — however often we split apart, we flow back together.') },
      { color: 'violet', word: t('무지개', 'Rainbow'),
        why: t('서로 다른 성격과 매력을 가졌지만, 무지개의 일곱 색깔처럼 함께 있을 때 조화롭다.',
          'Different personalities and charms — but like the seven colors of a rainbow, we are in harmony together.') },
    ],
    moreHead: t('그 밖의 답', 'Other answers'),
    words: [
      { word: t('시끌벅적', 'Bustling') }, { word: t('탄산', 'Fizzy soda') }, { word: t('주사위', 'Dice') },
      { word: t('개성', 'Individuality') }, { word: t('매력', 'Charm') }, { word: t('점', 'Dots') },
      { word: t('양파', 'Onion') }, { word: t('두루치기', 'Stir-fry') }, { word: t('짬뽕', 'Medley') },
      { word: t('좋은 친구', 'Good friends') }, { word: t('활기', 'Lively') }, { word: t('장난꾸러기들', 'Pranksters') },
      { word: t('자유분방', 'Free spirits') }, { word: t('시장', 'Marketplace') }, { word: t('소음', 'Noise') },
      { word: t('「수업 시간에만 조용하다」', '“Quiet only in class”') },
      { word: t('대환장', 'Total chaos'), fun: true },
      { word: t('불가사의', 'A mystery'), fun: true },
      { word: t('무개지 — 「무지개는 아닌 것 같다」', 'Rianbow — “not quite a rainbow”'), fun: true },
    ],
    photos: [
      { key: 'anthology-page', label: t('문집 「우리 반을 한 단어로」 쪽', 'The anthology page') },
      { key: 'cake', label: t('종업식 날 학생들이 준비한 케이크', 'The cake from my students on the last day'),
        caption: t('「1년 동안 감사했습니다! 사랑해요」 — 1학년 7반', '“Thank you for this year! We love you.” — Class 1-7') },
    ],
    punch: t('「무지개」라고 쓴 학생은 둘뿐이었지만, 많은 답이 같은 말을 합니다 — ==서로 다르지만, 함께==.',
      'Only two students wrote “rainbow” — but many answers say the same thing: ==different, yet together==.'),
    notes: t(
      '학생들은 무지개를 어떻게 받아들였을까요?\n학년 말에 학생들이 스스로, 180쪽이 넘는 학급 문집을 만들었습니다. 첫 꼭지의 질문은 「우리 반을 한 단어로 표현하자면?」이었습니다.\n【오른쪽 위 문집 사진】 「무지개」라고 쓴 학생은 두 명뿐이었습니다. 한 학생은 이렇게 썼습니다. 「각자의 색을 갖고 있는 친구들이 모여 웃으며 지내던 우리 반의 모습이, 무지개처럼 예뻤기 때문이다.」\n【카드를 차례로】 그런데 다른 답들도 같은 이야기를 합니다. 비빔밥, 다른 성격이 잘 섞인다. 오케스트라, 저마다 역할을 잘한다. 공존, 다 다르지만 함께 산다. 물, 쪼개져도 다시 모인다.\n✂ 【보라색 칩】 물론 솔직한 답도 있었습니다. 「대환장」, 그리고 「불가사의」. 저는 이 답들도 좋았습니다.\n(쉼) 무지개는 외우는 구호가 아니라, 학생들이 자기 말로 다시 말하는 생각이 되었습니다. 서로 다르지만, 함께.\n【오른쪽 아래 케이크 사진】 그리고 종업식 날, 학생들은 무지개를 그린 케이크를 들고 왔습니다. 「1년 동안 감사했습니다! 사랑해요.」',
      'At the end of the year, my students formed an editorial committee and made a class anthology of more than 180 pages. Its first section asked: “Describe our class in one word.” Out of about thirty answers, only two students wrote “rainbow.” One wrote that friends, each with a color of their own, laughing together, made our class as beautiful as a rainbow. But many answers that never used the word say the same thing. Bibimbap — the Korean mixed-rice dish: different personalities, mixed well. Orchestra: everyone plays their part. Coexistence: all different, yet living together. Water: however often we split apart, we flow back together. Of course, there were honest ones, too — “total chaos,” “a mystery,” and my favorite, a scrambled word that means “not quite a rainbow.” I loved those as well. They tell me the rainbow was not a slogan my students memorized; it became an idea they could say again in their own words. And on the last day of school, they brought me a cake — with rainbows drawn on it.'),
  },

  /* 23 ────────────────────────────── 돌아보며 */
  {
    id: 'reflection', layout: 'reflection', section: SEC.wrap,
    title: t('무지개 틀이 하는 일', 'What the rainbow frame does'),
    points: [
      { icon: '🗣️', head: t('함께 쓰는 말', 'A shared language'),
        body: t('모든 약속에 색깔이 있어, 규칙을 말할 때 그 뒤의 가치를 함께 말하게 됩니다.', 'Every rule has a color, so talking about a rule means talking about the value behind it.') },
      { icon: '🌱', head: t('가치가 먼저', 'Values first'),
        body: t('색깔마다 「하지 마라」보다 「왜」가 먼저 옵니다. 지킬 약속만이 아니라 함께하는 활동도 같은 색 안에 담깁니다.', 'Each color starts with “why,” not “don’t.” And it holds not only rules to keep, but things we do together.') },
      { icon: '⚖️', head: t('빠짐없이, 고르게', 'Balanced, nothing left out'),
        body: t('진로 · 관계 · 인성 · 건강 · 생활 · 학업 · 디지털, 일곱 영역을 고루 챙깁니다.', 'Career, relationships, character, health, habits, learning and digital life — seven areas, in balance.') },
      { icon: '🔁', head: t('해마다 다시 쓰기 쉬움', 'Easy to renew'),
        body: t('1학년(2024)에서 2학년(2026)으로 가도 같은 틀이 그대로 통합니다.', 'From a grade-10 class (2024) to a grade-11 class (2026), the same frame still works.') },
    ],
    notes: t(
      '돌아보면, 무지개 틀은 네 가지 일을 합니다.\n【왼쪽 위】 첫째, 함께 쓰는 말을 줍니다. 규칙을 말하면, 그 뒤의 가치도 함께 말하게 됩니다.\n【오른쪽 위】 둘째, 가치가 먼저입니다. 「하지 마라」보다 「왜」가 먼저 옵니다. 지킬 약속만이 아니라, 함께하는 활동도 함께 담깁니다.\n【왼쪽 아래】 셋째, 삶의 일곱 영역을 고르게 챙깁니다. 공부만이 아니라, 삶 전체를요.\n【오른쪽 아래】 넷째, 해마다 다시 쓰기 쉽습니다. 1학년에서 2학년으로 가도, 같은 틀이 그대로 통했습니다.',
      'Looking back, here is what I think the rainbow frame does. It gives us a shared language — every rule comes with a color and a value. It puts values first: each color starts with “why,” not “don’t,” and it holds not only rules to keep but also things we do together. It keeps seven areas of school life in balance. And it is easy to renew from one year to the next.'),
  },

  /* 24 ────────────────────────────── 여러분의 교실로 */
  {
    id: 'adapt', layout: 'adapt', section: SEC.wrap,
    title: t('여러분의 교실로 옮기려면', 'Bringing it to your classroom'),
    steps: [
      { head: t('우리 반의 가치 고르기', 'Choose your values'),
        body: t('일곱이 아니어도 됩니다. 한 해 동안 지키고 싶은 가치 몇 가지를 정합니다.', 'It doesn’t have to be seven. Pick the few values you want your class to live by this year.') },
      { head: t('규칙을 가치 아래로', 'Sort rules under values'),
        body: t('규칙마다 「왜」에 해당하는 색을 붙이고, 지킬 약속 옆에 함께할 활동도 넣습니다.', 'Give every rule a color for its “why,” and put things to do together next to the rules to keep.') },
      { head: t('기억에 남는 이름 붙이기', 'Give it a memorable name'),
        body: t('말놀이든 별명이든, 학생이 기억할 이름이면 됩니다. 해마다 다시 고칩니다.', 'Wordplay or a nickname — anything students will remember. Revise it every year.') },
    ],
    quiz: {
      head: t('맞혀 보세요 — 무슨 색일까요?', 'Quick quiz — which color?'),
      hint: t('카드를 누르면 답이 보입니다', 'Click a card to reveal'),
      cards: [
        { q: t('8시 50분까지 입실', 'Arrive by 8:50'), a: 'blue' },
        { q: t('담임과 점심 데이트', 'Lunch date with the teacher'), a: 'orange' },
        { q: t('단톡방 공지에 하트 남기기', 'Leave a heart on chat notices'), a: 'violet' },
        { q: t('선생님께 인사하기', 'Greet your teachers'), a: 'yellow' },
        { q: t('다음 학년 과목 고르기', 'Choose next year’s subjects'), a: 'red' },
        { q: t('3분 스피치', 'Three-minute speech'), a: 'indigo' },
      ],
    },
    notes: t(
      '여러분의 교실에서도, 세 걸음이면 됩니다.\n첫째, 우리 반의 가치를 고릅니다. 일곱 개가 아니어도 됩니다.\n둘째, 규칙을 그 가치 아래에 놓습니다. 규칙마다 「왜」가 보이게 하고, 함께할 활동도 넣습니다.\n셋째, 학생들이 기억할 이름을 붙입니다.\n【맞히기 카드】 맞혀 볼까요? 「8시 50분까지 입실」, 무슨 색일까요? 【통역이 끝나고 3초쯤 기다린 뒤 누른다】 파랑, 생활 습관입니다. 「점심 데이트」는요? 【기다렸다가 누른다】 주황, 만남과 대화입니다.\n(쉼) 처음 보신 분들도 쉽게 맞히셨을 것입니다. 이것이 함께 쓰는 말의 힘입니다.',
      'If you would like to try this in your own classroom, there are three steps. First, choose your values — it doesn’t have to be seven. Second, sort your rules under those values, so every rule has a reason, and put shared activities next to the rules. Third, give it a name your students will remember. Shall we try a quick quiz? Arriving by 8:50 — which color? … Blue: daily habits. And a lunch date? Orange: encounters and dialogue.'),
  },

  /* 25 ────────────────────────────── 감사합니다 */
  {
    id: 'thanks', layout: 'thanks',
    big: '謝謝大家',
    sub: t('감사합니다', 'Thank you'),
    qa: t('질문과 이야기를 기다립니다', 'Questions & discussion'),
    notes: t(
      '이제 마치겠습니다.\n거대한 변화 앞에서, 무지개 일곱 빛깔이 학생들에게 작은 나침반이 되기를 바랍니다. 나를 소중히 여기고, 친구의 처지에서 생각하고, 세상을 넓게 보는 사람으로 자라도록요.\n들어 주셔서 감사합니다. 謝謝大家. 【씨에씨에 다자】',
      'Thank you very much for listening. 謝謝大家. I would be happy to take your questions.'),
  },
];
