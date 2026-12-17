// 피아노 테크닉 자료 데이터 — Claude가 관리하는 파일
// 한 항목 = 자료 하나. "내 관찰"은 observations.js에 따로 저장됨(이 파일엔 없음).
// 근거 수준: 실험 연구 / 교수법 전통·교본 / 연주자 개인 의견
// 열람: 이 자료를 어디까지 직접 열어 봤는지
// summary = 자료가 말한 것 / claude = Claude 해석(자료 내용 아님)

window.TECH_TAGS = ["옥타브","도약","반음계","트릴·연타","4·5번 독립","스케일","아르페지오","화음","레가토·스타카토","손목·팔 쓰기"];

window.TECH_DATA = [
{
  id: "R001",
  title: "Control of upper extremity movements in expert pianists when striking the piano keys at various combinations of sound volume and striking tempo",
  url: "https://www.jstage.jst.go.jp/article/sobim/30/3/30_3_151/_article/-char/en",
  type: "논문", author: "Furuya, Aoki, Kinoshita", year: 2006,
  tags: ["옥타브","트릴·연타","손목·팔 쓰기"],
  summary: "전문 피아니스트 8명이 옥타브를 스타카토로 연타하며 세기 5단계·빠르기 5단계(초당 1~6회)를 바꿨다. 크게 칠 땐 몸통 쪽 관절(특히 f~ff에서 팔꿈치·어깨) 기여가 커지고, 빠르게 칠 땐 어깨부터 움직임이 줄어 손목·팔꿈치 위주가 됐다. 크고 빠르게는 팔꿈치가 중심. 닿는 순간 관절 각도는 모든 조건에서 같았다.",
  evidence: "실험 연구", scope: "본문 전체",
  claude: "빠른 연타 옥타브일수록 큰 관절을 덜 쓴다는 결과라, '빠른 옥타브는 손목' 쪽 교수법과 방향이 맞는다."
},
{
  id: "R002",
  title: "Organization of the upper limb movement for piano key-depression differs between expert pianists and novice players",
  url: "https://link.springer.com/doi/10.1007/s00221-007-1184-9",
  type: "논문", author: "Furuya, Kinoshita", year: 2008,
  tags: ["옥타브","손목·팔 쓰기"],
  summary: "오른손 옥타브 한 번 치기를 숙련자 7명·초보 7명이 네 가지 세기로 비교. 숙련자는 어깨를 앞으로 굽혀 팔뚝을 앞으로 밀며 손가락을 세워 누르고(손가락 각도 큼), 초보는 어깨를 펴서 팔 전체를 내리눌렀다. 숙련자는 손가락 관절에 걸리는 힘과 손가락 근육의 동시 수축이 더 작았다.",
  evidence: "실험 연구", scope: "초록",
  claude: ""
},
{
  id: "R003",
  title: "Distinct inter-joint coordination during fast alternate keystrokes in pianists with superior skill",
  url: "https://frontiersin.org/articles/10.3389/fnhum.2011.00050/full",
  type: "논문", author: "Furuya, Goda, Katayose, Miwa, Nagata", year: 2011,
  tags: ["옥타브","트릴·연타","손목·팔 쓰기"],
  summary: "엄지·새끼로 두 건반을 번갈아 치는 과제(옥타브 트레몰로 형태)를 전문가 5명·아마추어 5명이 여러 빠르기로 수행. 전문가는 손가락은 천천히, 팔꿈치 돌리기(엎침·뒤침)는 빠르게 썼고, 안 쓰는 검지·중지를 덜 폈다. 최고 속도의 개인차는 손가락 속도가 아니라 팔꿈치 속도로 설명됐다.",
  evidence: "실험 연구", scope: "본문(앞부분)",
  claude: "표본이 그룹당 5명으로 작다(저자들도 한계로 밝힘). 트릴·연타 정리 때 다시 볼 자료."
},
{
  id: "R004",
  title: "Flexibility of movement organization in piano performance",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3712142",
  type: "논문", author: "Furuya, Altenmüller", year: 2013,
  tags: ["옥타브","트릴·연타","손목·팔 쓰기"],
  summary: "옥타브·트레몰로 실험들을 묶은 리뷰. 숙련자는 옥타브를 내려칠 때 어깨→팔꿈치→손목 순서로 관절이 차례로 돌고, 큰 소리는 근육 힘보다 어깨 감속으로 생기는 연쇄 효과와 중력을 이용한다. 손가락 같은 끝 관절의 일을 몸통 쪽 관절로 넘기는 것이 숙련의 특징으로 정리됨.",
  evidence: "실험 연구", scope: "본문 전체",
  claude: "리뷰라서 개별 실험(Furuya & Kinoshita 2007·2008a, Furuya 2009)의 요약판으로 쓰면 된다."
},
{
  id: "R005",
  title: "Are the forearm muscles excited equally in different, professional piano players?",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8939780",
  type: "논문", author: "Thio-Pera 외", year: 2022,
  tags: ["옥타브","손목·팔 쓰기"],
  summary: "전문 피아니스트 8명의 아래팔 근전도를 96개 전극으로 측정. 옥타브를 칠 때는 사람에 상관없이 아래팔 등쪽(펴는 근육) 쪽이 가장 많이 일했고, 곡 발췌를 칠 때는 안쪽(굽히는 근육)이었다. 저자들은 옥타브가 손목을 고정한 채 어깨·팔꿈치로 움직이는 동작이라 펴는 근육이 계속 버티는 것이라고 해석했다.",
  evidence: "실험 연구", scope: "본문",
  claude: "‘손목 고정 + 큰 관절로 움직임’이라는 저자 해석은 R008·R013처럼 ‘손목이 움직여 친다’는 교수법과 정반대 그림이다. 다만 측정 범위가 아래팔 윗부분 일부라 일반화엔 제한이 있다고 저자들이 밝힘."
},
{
  id: "R006",
  title: "The Muscle Activities in the Upper Extremities with Piano Playing Style (ピアノ演奏形態による上肢筋群の活動度)",
  url: "https://www.jstage.jst.go.jp/article/jsehs/64/4/64_293/_article/-char/en",
  type: "논문", author: "Takakuwa, Ishigaki, Kakeya", year: 2019,
  tags: ["옥타브","화음","손목·팔 쓰기"],
  summary: "피아노 전공생 16명이 ♩=60 ff로 G 옥타브와 화음을 네 가지 자세로 쳤다(평소 / 손목이 손끝보다 위 / 손목=손끝 높이 / 손목이 손끝보다 아래, 위아래는 최대치). 손목=손끝 높이에서 근활동이 가장 작았다(목 근육만 예외). 손목 높게는 어깨·목 근육, 손목 낮게는 아래팔 폄근 부담이 컸다.",
  evidence: "실험 연구", scope: "본문 전체",
  claude: "이 논문의 ‘중립’은 손목–아래팔 일직선이 아니라 ‘손목 높이 = 손끝 높이’. 느린 템포 한 조건뿐이라 빠른 옥타브엔 바로 적용 못 함."
},
{
  id: "R007",
  title: "The biomechanics of piano playing: a systematic review of kinematic, kinetic, and electromyographic literature",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12812707/",
  type: "논문", author: "Jurinić, Pranjić, Huang, Burkhart, Tan, Namburi", year: 2026,
  tags: ["옥타브","도약","트릴·연타","4·5번 독립","손목·팔 쓰기"],
  summary: "피아노 생체역학 연구 53편을 묶은 체계적 리뷰. 옥타브: 숙련자의 관절 순서·낮은 근육 부담, 중립 손목이 크게 칠 때 아래팔 근육 부담을 줄임(Oikawa 2011), 숙련자는 엄지·새끼 힘이 더 고름(Lai 2023). 옥타브·화음 생체역학은 아직 연구가 적다고 결론.",
  evidence: "실험 연구", scope: "본문 전체(표 2 포함)",
  claude: "도약·트릴·손가락 독립 쪽 인용 목록이 있어서 다음 테크닉 찾을 때 출발점으로 쓸 수 있다."
},
{
  id: "R008",
  title: "A Qualitative Content Analysis Examining the Biomechanical Implications of “Curling” and “Keybedding” in the Taubman Approach (MA thesis)",
  url: "https://ruor.uottawa.ca/bitstreams/af1f6302-e6ab-4513-aabd-81729d51180b/download",
  type: "글", author: "J. Sabo (University of Ottawa)", year: 2020,
  tags: ["옥타브","손목·팔 쓰기"],
  summary: "타우브만 자료 분석. 타우브만 쪽 주장: 옥타브는 손가락·손·팔이 한 덩어리로 떨어지고, 손끝을 살짝 튕기는 것만 능동 동작이다. 큰 화음·음정은 손목을 수평보다 약간 높게 두며, 손목이 너무 낮으면 손가락이 오그라든다. 저자는 튕길 때 엄지·새끼 끝마디가 굽으면 매번 다시 벌리느라 일이 늘어난다고 풀었다.",
  evidence: "교수법 전통·교본", scope: "4.2.7~4.2.8절",
  claude: "손목 높이에 대해 R011(중립 정렬)·R012(손목을 떨어뜨려 풀기)와 다른 입장."
},
{
  id: "R009",
  title: "The Taubman Approach — Basic Principles (Golandsky Institute)",
  url: "https://www.golandskyinstitute.org/?p=23057",
  type: "글", author: "Golandsky Institute (Taubman / Golandsky)", year: null,
  tags: ["옥타브","화음","손목·팔 쓰기"],
  summary: "먼저 손을 늘리지 않고 최대로 여는 법을 배운 뒤 옥타브·화음으로 간다. 정렬된 한 덩어리 상태로 건반에서 건반으로 되튀어 오르며, 착지할 때 손목 높이를 맞추고 중력을 써서 근육 힘을 줄인다.",
  evidence: "교수법 전통·교본", scope: "해당 절",
  claude: ""
},
{
  id: "R010",
  title: "The Choreography of Subtle In and Out Movements at the Keyboard with the Taubman Approach (MTNA 2017 handout)",
  url: "https://www.mtna.org/downloads/Conference/Handouts/2017/Sunday/TheChoreographyOfSubtleInAndOut.pdf",
  type: "글", author: "Sondra Tammam", year: 2017,
  tags: ["손목·팔 쓰기"],
  summary: "건반 안쪽·바깥쪽으로 들어가고 나오는 작은 움직임은 아래팔에서 시작하며, 필요한 음보다 한두 건반 앞에서 미리 시작한다(예: 엄지가 검은건반으로 갈 때). 손가락·손·아래팔은 한 덩어리로, 손목을 옆으로 꺾지 않는다.",
  evidence: "교수법 전통·교본", scope: "전체",
  claude: "옥타브 직접 언급은 없음. 손목·팔 쓰기 일반 자료로 넣어 둠."
},
{
  id: "R011",
  title: "The nuts and bolts of piano technique – Part 1: Octaves",
  url: "https://gramophone.co.uk/international-piano/articles/the-nuts-and-bolts-of-piano-technique-part-1-octaves",
  type: "글", author: "Murray McLachlan", year: 2024,
  tags: ["옥타브","손목·팔 쓰기"],
  summary: "손목은 아래팔과 일직선(중립)이 기본이고, 다음 옥타브 전에 손목을 살짝 들어 준비. 부채를 펴고 접듯 칠 때 벌리고 치고 나서 엄지·새끼를 모은다. 소리 없이 손모양만 미리 짚어 보기, 세 개씩 묶어 끊기, 거울·촬영으로 손목 정렬 확인을 권함.",
  evidence: "연주자 개인 의견", scope: "전체",
  claude: ""
},
{
  id: "R012",
  title: "Top Tips for Practising Octaves",
  url: "https://melaniespanswick.com/2015/12/07/9-top-tips-for-practising-octaves/",
  type: "글", author: "Melanie Spanswick", year: 2015,
  tags: ["옥타브","4·5번 독립","레가토·스타카토","손목·팔 쓰기"],
  summary: "옥타브를 잡은 채 손목을 떨어뜨리고 돌려 보며 풀고, 닿으려고 손목을 드는 습관을 피한다. 새끼만 먼저 손목 튕김으로 치고 엄지를 나중에 더하는 연습, 레가토 옥타브는 4·5번을 번갈아 쓰라고 함.",
  evidence: "연주자 개인 의견", scope: "전체(링크된 PDF는 안 열어 봄)",
  claude: ""
},
{
  id: "R013",
  title: "How to Develop Brilliant Octaves in Your Piano Playing (영상 스크립트)",
  url: "https://virtualsheetmusic.com/experts/robert/delevop-brilliant-octaves",
  type: "영상", author: "Robert Estrin", year: 2021,
  tags: ["옥타브","손목·팔 쓰기"],
  summary: "엄지–새끼 사이 아치를 만들고 나머지 손가락은 들어 비킨다. 속도는 손목에서 나오고 팔은 좌우 이동만 한다. 건반 밖에서 손목만 흔드는 연습 → 메트로놈 60 옥타브 스케일 → 두 음, 세 음씩 늘리며 빠르게, 빨라질수록 건반 가까이 가볍게.",
  evidence: "연주자 개인 의견", scope: "페이지의 영상 스크립트 전체",
  claude: "‘팔은 위아래로 움직이지 않는다’는 주장은 R002·R004(숙련자는 어깨·팔꿈치부터 차례로 움직임)와 충돌. 다만 그 실험들은 단발·느린 옥타브 위주라 같은 상황 비교는 아니다."
},
{
  id: "R014",
  title: "Octave technique (안 쓰는 가운데 손가락 처리)",
  url: "https://www.pianistmagazine.com/octave-technique",
  type: "글", author: "Robert Estrin", year: null,
  tags: ["옥타브"],
  summary: "가운데 세 손가락을 들어 비켜야 사이 음을 건드리지 않는다는 Estrin의 입장과, 들면 팔까지 긴장되니 건반 위에 편히 얹으라는 반대 입장(시청자의 선생)을 함께 소개.",
  evidence: "연주자 개인 의견", scope: "전체",
  claude: "R003 실험에선 숙련자가 안 쓰는 검지·중지를 오히려 덜 폈다 — ‘들어 올리기’보다 ‘얹기’ 쪽에 가까운 결과."
},
{
  id: "R015",
  title: "How to Play Octaves on Piano and Keyboard",
  url: "https://hub.yamaha.com/keyboards/k-how-to/how-to-play-octaves-on-piano-and-keyboard/",
  type: "글", author: "Jerry Kovarsky (Yamaha Music Hub)", year: 2022,
  tags: ["옥타브","4·5번 독립","반음계","손목·팔 쓰기"],
  summary: "팔을 피스톤처럼 쓰지 말고 팔은 두고 손목을 살짝 축으로 움직인다(처음엔 과장해서 연습). 검은건반 옥타브는 위 음을 4번, 흰건반은 5번. 반복 C 옥타브 → 메트로놈으로 마디마다 두 배 → 다섯 음 → 스케일 → 반음계를 스타카토·레가토로.",
  evidence: "연주자 개인 의견", scope: "전체",
  claude: ""
},
{
  id: "R016",
  title: "Fundamentals of Piano Practice — (34) Fast Octaves, Small/Big Hands",
  url: "https://tgq.gitbooks.io/fpp3/content/34.html",
  type: "교본", author: "페이지에 저자명 없음 (Claude 판단: Chuan C. Chang의 FPP)", year: null,
  tags: ["옥타브","트릴·연타","손목·팔 쓰기"],
  summary: "빠른 연타 옥타브는 두 개 → 세 개 → 네 개씩 한 덩어리로 묶어 연습(평행 세트). 손 벌리기는 손가락 근육이 아니라 손바닥 근육으로 하고, 매 옥타브 뒤 바로 푼다. 방법 두 가지 제시: 느슨한 손목을 공처럼 튕기기 / 묶음마다 아래팔 한 번 내리기.",
  evidence: "연주자 개인 의견", scope: "해당 장",
  claude: "두 방법을 함께 제시해서 손목파·팔파 사이 다리 역할."
},
{
  id: "R017",
  title: "Piano Mastery: Talks with Master Pianists and Teachers",
  url: "https://gutenberg.org/cache/epub/15604/pg15604-images.html",
  type: "교본", author: "Harriette Brower (인터뷰집)", year: 1915,
  tags: ["옥타브","트릴·연타","손목·팔 쓰기"],
  summary: "셸링: 아치를 단단히, 손목은 느슨하게 위아래로, 옥타브 스케일을 한 음당 4회 이상 반복(느리게는 무게로, 빠르게는 스타카토). 슈모프스카: 느슨한 손목 + 스타카토. 레긴스카: 손가락을 공중에서 준비하지 않고 무게와 누르기로 건반을 잡아 힘을 낸다.",
  evidence: "연주자 개인 의견", scope: "앞 1/3(마테이 장 이후는 못 봄)",
  claude: ""
},
{
  id: "R018",
  title: "Principles of piano playing I wish I knew before music university (backed by science)",
  url: "https://sites.music.mcgill.ca/mpbs/no-pain-no-gain/principles-of-piano-playing-i-wish-i-knew-before-music-university-backed-by-science",
  type: "글", author: "McGill Music Performance and Body Seminar (저자 미표기)", year: 2024,
  tags: ["옥타브","손목·팔 쓰기"],
  summary: "무게 주법(위팔을 늘어뜨리고 중력으로 아래팔을 건반에 얹음)과 손가락 주법(어깨가 팔을 매달고 마디마다 근육으로 고정)을 구분. 손목을 늘 일직선으로 고정하는 건 아래팔 근육끼리 서로 버티게 하므로 권하지 않고, 원을 그리는 움직임을 권함.",
  evidence: "실험 연구", scope: "전체",
  claude: "연구를 인용한 2차 정리 글. ‘손목 일직선 고정 비추천’은 R011(중립 정렬 기본)과 표현이 엇갈리지만, R011은 ‘중립에서 움직임’이고 이 글은 ‘항상 고정’을 문제 삼아 실제로는 양립 가능(Claude 해석)."
}
];

// 서로 다른 방법·학파 비교 — Claude가 자료를 묶어 정리한 것
window.TECH_ISSUES = [
{
  tech: "옥타브",
  title: "동력은 어디서? 손목 vs 팔(큰 관절)",
  sides: [
    {label: "손목이 주동", ids: ["R013","R015","R017","R016"]},
    {label: "큰 관절이 주동·손목은 고정에 가까움", ids: ["R002","R004","R005"]}
  ],
  note: "실험 쪽도 빠르기에 따라 다르다: 빨라질수록 어깨 기여가 줄고 손목·팔꿈치 위주, 크고 빠르면 팔꿈치 중심(R001). 큰 관절 주동 결과(R002·R004)는 느린 단발 옥타브. 빠르기·세기를 나눠 보면 덜 충돌함."
},
{
  tech: "옥타브",
  title: "손목 높이",
  sides: [
    {label: "중립(아래팔과 일직선)", ids: ["R011"]},
    {label: "손목 = 손끝 높이(수평)", ids: ["R006"]},
    {label: "큰 음정은 약간 높게", ids: ["R008","R009"]},
    {label: "떨어뜨려 풀기·들지 말 것", ids: ["R012"]}
  ],
  note: ""
},
{
  tech: "옥타브",
  title: "안 쓰는 가운데 손가락",
  sides: [
    {label: "들어서 비키기", ids: ["R013","R014"]},
    {label: "건반 위에 얹기", ids: ["R014","R003"]}
  ],
  note: ""
},
{
  tech: "옥타브",
  title: "위 음 손가락(4번 vs 5번)",
  sides: [
    {label: "검은건반 4·흰건반 5", ids: ["R015"]},
    {label: "레가토용 4·5 교대", ids: ["R012"]}
  ],
  note: "4·5번 독립과 연결되는 지점."
}
];
