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
 {"id": "gate", "kind": "gate", "style": "rainbow", "at": [440, 282], "name": ["무지개문", "Rainbow Gate"], "plate": ["부산대학교", "PUSAN NATIONAL UNIVERSITY"], "about": ["부산대 하면 떠오르는 무지개문. 알록달록한 아치를 지나면 캠퍼스가 시작돼요.", "The Rainbow Gate everyone pictures when they think of PNU. Walk under the colorful arch and campus begins."], "w": 18},
 {"id": "north", "kind": "gate", "style": "arch", "at": [336.5, -144.5], "name": ["부산대학교 북문", "PNU North Gate"], "plate": ["부산대학교", "PUSAN NATIONAL UNIVERSITY"], "about": ["금정산 쪽 북문. 기숙사와 산책로가 가까워요.", "The north gate toward Geumjeongsan, close to the dorms and hiking paths."]},
 {"id": "mascot", "kind": "animal", "at": [300, 205]}
];
