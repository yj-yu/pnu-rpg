/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "pnu",
 "short": [
  "부산대",
  "PNU"
 ],
 "full": [
  "부산대학교",
  "Pusan National University"
 ],
 "campus": [
  "부산캠퍼스",
  "Busan campus"
 ],
 "start": [
  414,
  278
 ],
 "yaw": -2.047,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "장전동 산책러",
   "Jangjeon-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "넉넉한터 단골",
   "Neongneokhanteo Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "새벽벌 독서가",
   "Saebyeokbeol Reader"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "금정산 바람",
   "Geumjeongsan Breeze"
  ],
  [
   30,
   "효원 전설",
   "Hyowon Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "새벽벌도서관과 중앙도서관 둘 다 찾기",
    "Find both Saebyeokbeol Library and the Central Library"
   ],
   "rx": "새벽벌도서관|중앙도서관",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "eng",
   "t": [
    "공학관 다섯 곳 둘러보기",
    "Tour five engineering buildings"
   ],
   "rx": "공학관",
   "goal": 5,
   "xp": 120
  },
  {
   "id": "hum",
   "t": [
    "인문관, 사회관, 법학관, 상학관 들러 보기",
    "Humanities, Social Science, Law and Business halls"
   ],
   "rx": "^인문관$|^사회관$|^법학관$|상학관",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "art",
   "t": [
    "예술관, 음악관, 미술관, 조형관 둘러보기",
    "Tour the Arts, Music, Art and Design halls"
   ],
   "rx": "^예술관$|^음악관$|^미술관$|^조형관$",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "dorm",
   "t": [
    "기숙사(진리관, 웅비관, 효원재) 찾기",
    "Find the dorms (Jinri, Woongbi, Hyowonjae)"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 3곳",
    "3 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "libs",
   "t": [
    "도서관 2곳 모두 들르기",
    "Stop by all 2 libraries"
   ],
   "kind": "library",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "qsci",
   "t": [
    "자연과학 건물 3곳",
    "3 natural science buildings"
   ],
   "rx": "자연과학|과학관|생명|화학|물리",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "중앙도서관 (제1도서관)"
};
document.documentElement.style.setProperty("--c1", "#005baa");
document.documentElement.style.setProperty("--c2", "#00a651");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#005baa",
  "accent": "#7cc4ff"
 },
 "mascot": {
  "kind": "eagle",
  "name": [
   "산지니",
   "Sanjini"
  ],
  "about": [
   "부산대 마스코트 산지니는 학교 상징 독수리를 친근하게 그린 캐릭터예요. 이름은 야생 매와 독수리를 이르는 순우리말에서 왔어요.",
   "Sanjini, PNU's mascot, is a friendly take on the school's eagle, named after an old Korean word for wild hawks and eagles."
  ],
  "lines": [
   [
    "금정산 바람 타고 날아왔어요!",
    "I rode the Geumjeongsan breeze down here!"
   ]
  ],
  "source": "https://www.pusan.ac.kr/kor/CMS/Contents/Contents.do?mCode=MN161",
  "emoji": "🦅"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [440, 282], "name": ["무지개문", "Rainbow Gate"], "plate": ["부산대학교", "PUSAN NATIONAL UNIVERSITY"], "about": ["1957년 개교 10주년에 세운 옛 교문 무지개문이에요. 높이 12.3m, 폭 15.8m의 흰 곡선 아치로, 이름은 색이 아니라 무지개처럼 휜 모양에서 왔어요. 국가등록문화재예요.", "The Rainbow Gate, the old school gate built in 1957 for the 10th anniversary. It is a white curved arch 12.3 m high and 15.8 m wide, named for its rainbow-like curve rather than its colors, and is a registered national heritage site."], "w": 16, "parts": [{"t": "arc", "s": [7.9, 1.0, 1.6, 180], "p": [0, 0, 0], "c": "#f2f1ec"}, {"t": "arc", "s": [6.4, 0.7, 1.2, 150], "p": [0, 1.0, 0.2], "c": "#e6e4de"}, {"t": "box", "s": [1.8, 0.6, 2], "p": [7.1, 0.3, 0], "c": "#c9c6bc", "m": 1}, {"t": "plate", "s": [5, 0.8], "p": [0, 9.6, 0.82], "bg": "#f2f1ec", "fg": "#1f3e78"}]},
 {"id": "north", "kind": "gate", "style": "arch", "at": [336.5, -144.5], "name": ["부산대학교 북문", "PNU North Gate"], "plate": ["부산대학교", "PUSAN NATIONAL UNIVERSITY"], "about": ["금정산 쪽 북문. 기숙사와 산책로가 가까워요.", "The north gate toward Geumjeongsan, close to the dorms and hiking paths."]},
 {"id": "mascot", "kind": "animal", "at": [300, 205]}
];

/* shuttle-route: 교내 셔틀 노선(실제 노선을 따른 정류장). shuttle 고리는 campus.json 차길 마디를 이은 것(school-routes.js가 CampusTraffic[loop]로 읽는다) */
window.CampusTraffic = Object.assign(window.CampusTraffic || {}, { shuttle: [[448.6,288.5],[365.1,267],[356.2,255.5],[357.8,222.8],[381.1,149.6],[364.7,144.2],[362.2,143.4],[318.5,128.6],[314,141.7],[284.6,117.1],[291.6,75.1],[379.1,99.3],[395.2,105.3],[400.8,88.5],[322,15.9],[304.7,12.7],[286.1,50.7],[240.1,38.2],[164.1,16.8],[168.9,1.7],[233.4,-0.9],[231.3,-57.8],[230.9,-86.4],[229,-91.6],[235.2,-146.9],[161.5,-256.8],[102.1,-266.2],[17,-313.3],[1.5,-310.6],[-0.4,-316.6],[-68.7,-267.9],[-0.4,-316.6],[1.5,-310.6],[-37.3,-251.2],[-84.4,-92.4],[-110.6,15.4],[-114.9,33.6],[-120.1,59.2],[-142.2,62.8],[-120.1,59.2],[-140.9,183.2],[-172.6,174],[-140.9,183.2],[-155.3,228.1],[-238.6,207],[-277.3,199.9],[-326,200.8],[-337.3,193.6],[-346.5,48.7],[-258.5,62.7],[-244.9,-3.1],[-241.5,-30.9],[-328.7,-45.6],[-346.5,48.7],[-258.5,62.7],[-244.9,-3.1],[-114.9,33.6],[-71.8,41.8],[-15.2,51.9],[135,91.1],[166.3,97.6],[200,104.3],[225.9,109.2],[249.1,114.7],[261.2,117.7],[286.1,50.7],[304.7,12.7],[322,15.9],[337,-3.7],[359.2,11.3],[376.4,23.7],[426.2,59.6],[494.7,94.6],[485.7,134],[470.8,186.7],[448.6,288.5]] });
window.SCHOOL.shuttle = Object.assign({ name: ["금정7 마을버스", "Geumjeong 7 campus bus"], loop: "shuttle", stops: [
  ["gate", "정문", "Main Gate", null, [414, 278], 3.5],
  ["main", "본관", "Administration Building", "대학본부", null, 3.5],
  ["munchang", "문창회관", "Munchang Hall", "문창회관", null, 3.5],
  ["saebyeok", "새벽벌도서관", "Saebyeokbeol Library", "새벽벌도서관(제2도서관)", null, 3.5],
  ["law", "법학관", "Law Building", "법학관", null, 3.5],
  ["lib", "중앙도서관", "Central Library", "중앙도서관 (제1도서관)", null, 3.5],
  ["arts", "예술관", "Arts Building", "예술관", null, 3.5],
  ["gym", "경암체육관", "Kyungam Gymnasium", "경암체육관", null, 3.5]
] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["돼지국밥", "Pork and rice soup", "🍲", 1.14, 190], ["밀면", "Busan wheat noodles", "🍜", 1.18, 100]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 위키백과에 옛 본관(지금 인문관)과 초기 건물이 김중업의 모더니즘 콘크리트 작품, 1991년 새 본관, 새벽벌도서관은 2000년대 신축. 나머지는 섞기(자료 적음) 로드뷰(2026-12-04): 기계관 쪽은 흰 칠 고층 콘크리트에 띠창, 필로티.
window.SCHOOL.facades = { mix: {ribbon:.55, brick:.2, stone:.1, glass:.15}, names: [["^인문관$","ribbon"], ["대학본부","stone"], ["새벽벌도서관","glass"], ["중앙도서관","stone"], ["박물관","stone"]], tint: {ribbon:"#f4f4f2"} };
