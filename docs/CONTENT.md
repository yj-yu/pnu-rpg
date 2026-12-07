# 콘텐츠 출처

`content/facts.json`의 학교 이야기와 `content/roles.json`의 사실 부분은 아래 공개 자료로 확인했다. 역할별 장면(연구실, 행사, 첫 학식 등)은 지어낸 이야기다. 실존 인물 이름은 쓰지 않는다.

| 내용 | 출처 |
| --- | --- |
| 설립 연도, 연혁, 상징, 캠퍼스 구성 | 한국어 위키백과 「부산대학교」 https://ko.wikipedia.org/wiki/부산대학교 (2026-12-03 확인) |
| 건물, 연못, 공원, 운동장, 정문 정류장 이름과 위치 | OpenStreetMap(지도 이름) |
| 1946년 두 학부, 1954년 장전동 약 50만 평, 1955년 이전, 인문관 이름(1991년), 2014년 등록문화재, 박물관 1964년 5월, 캐릭터 산지니, 마을버스 7번, 부산대역 약 600m | https://ko.wikipedia.org/wiki/부산대학교 (2026-12-03 확인) |
| 교훈 진리, 자유, 봉사, 도서관 6곳과 장서 265만 권, 열람석 4,600석, 새벽뜰(옛 과학관 자리), 별칭 부대와 부대신문 1954년 창간 | 한국어 위키백과 「부산대학교」 https://ko.wikipedia.org/wiki/부산대학교 (2026-12-03 확인) |
| 2026년 대동제(5월 26~28일), 게임 속 이달의 행사 | https://philosophy.pusan.ac.kr/bbs/philosophy/1450/1440257/artclView.do |

학교 공식 연혁 페이지로 한 번 더 대조하면 좋다. 틀린 것을 찾으면 facts.json과 이 표를 같이 고친다.

## 이야기 길(tales.json)
이야기 길과 명물 찾기(campus-tales.js)는 위 facts.json 출처에 아래 공개 자료를 더해 새로 썼다. 문장은 옮기지 않았다.
- 사유의 길(대학본부, 미리내계곡, 박물관 별관, 생활환경관, 학생회관 순서): https://www.veritas-a.com/news/articleView.html?idxno=399953
- 무지개문 진입로 1954년 1.6km, 2014년 등록문화재, 박물관 1956년 건물과 1956~1962년 피란 문화재 보관, 새벽뜰(옛 자연과학관 자리), 부마민주항쟁 10월 16일: https://ko.wikipedia.org/wiki/부산대학교
- 시월광장 명명(2023년, 넉넉한터와 운동장 둘레), 10월 16일 대학 기념일: https://dhnews.co.kr/news/view/1065573209793501
- 축제 이름 대동제(1985년부터)에서 피우리오(2026년)로, 이름 뜻: https://pdf.channelpnu.pusan.ac.kr/1658/16581658.pdf
- 넉넉한터 줄임말 넉터: https://www.newsprime.co.kr/news/article/?no=751900
- 동아리: 부산대 동아리 소개 JUMP https://www.pusan.ac.kr/kor/CMS/CirclesMgr/View.do?mCode=MN090&cic_seq=61 , 효원기우회 https://www.pusan.ac.kr/kor/CMS/CirclesMgr/View.do?mCode=MN090&cic_seq=52 (요리 칸은 확인 못 해 기본 천막)
- 행사: https://www.wikitree.co.kr/articles/1137869

## 다듬기 출처 (2026-12-04)

| 내용 | 출처 |
| --- | --- |
| 웅비관 2009년 BTL 1,012명, 효원재 고시 준비생 304명, 기숙사 정원 3,852명(재학생 14%), 2005 밀양대 통합 승인과 2006-03 밀양캠퍼스 출범, 단과대학 1953년 6개와 2024년 15개 | 한국어 위키백과 「부산대학교」 https://ko.wikipedia.org/wiki/부산대학교 (2026-12-04 확인) |

lore.json에 더한 near, talk 대사는 지어낸 분위기 문장이다(온천천, 광안리, 사직구장 같은 지역 이름만 실제).

## 부산캠퍼스 건물 및 겨울 독서 역할 (2026-12-07)

- 시설과 건물현황 https://sisul.pusan.ac.kr/sisul/42285/subview.do : 708 학생회관 지상 4층, 419 금정회관 지상 2층, 202 운죽정 지상 2층, 312 공동실험실습관 지상 8층, 311 공동연구기기동 지상 6층. 모델 높이는 기존 생성식(층수 × 3.8 + 1.2m) 추정값이며 실측이 아니다. 기존 OSM 윤곽과 중심, 도로, 고도 유지. 외관 및 지붕 세부는 기존 추정 모델.
- 공식 캠퍼스맵 https://www.pusan.ac.kr/kor/CMS/Contents/Contents.do?mCode=MN212 및 복지시설 https://www.pusan.ac.kr/kor/CMS/Contents/Contents.do?mCode=MN233 : 금정회관의 편의시설과 운죽정 북카페를 기존 food 기능에 연결. 게임 메뉴는 창작이며 실제 판매 메뉴가 아니다.
- 공식 도서관 공지 https://lib.pusan.ac.kr/guide/notice : 2026-11-02 추천도서 전시 공지, 2026-12-03 소원카드 행사 공지. 공식 도서관 https://lib.pusan.ac.kr/ 와 한국어 위키백과 https://ko.wikipedia.org/wiki/부산대학교 의 캠퍼스/도서관 내용 대조. 나무위키 원문 접근 실패, 보조 미러 https://m.namu.moe/w/틀:부산대학교%20학식 은 식당 위치 참고만. 역할, 대사, 책갈피는 창작이며 실제 행사 참여 절차가 아니다.
- 외부 사진/텍스처를 복제하지 않음. Mapillary, OSM 원본 재조회, Blender 정밀 외관, 실제 브라우저 플레이 및 FPS는 미검증.
