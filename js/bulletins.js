/* ============================================================
   주보 데이터 — 맨 앞이 이번 주입니다. 새 주보는 배열 맨 앞에 추가하세요.

   morning : 주일 낮 예배 — 예배 순서를 그대로 적습니다.
             stand: true 를 넣으면 "일어섭니다(※)" 표시가 붙습니다.
   services: 주일 오후 예배 · 수요 예배 — 제목, 본문, 기도자만 적습니다.
   ============================================================ */
window.BULLETINS = [
  {
    date: "2026-12-13",
    dateLabel: "2026. 12. 13",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "이사야 11:1-10",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "40장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "최미숙 권사" },
        { part: "찬송", detail: "298장", who: "다 같이" },
        { part: "성경봉독", detail: "이사야 11:1-10절", who: "다 같이" },
        { part: "설교", detail: "그루터기의 침묵을 깨우는 숨결", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "104장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "크리스마스 칸타타 연습",
        scripture: "베드로전서 2:9",
        prayer: "오옥희 집사"
      },
      {
        name: "수요 예배",
        title: "시험앞에서도 당당한 믿음이 되라!",
        scripture: "야고보서 1:1-8",
        prayer: "강판순 권사"
      }
    ]
  },
  {
    date: "2026-12-06",
    dateLabel: "2026. 12. 06",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "이사야 9:1-7",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "26장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "이재복 장로" },
        { part: "찬송", detail: "186장", who: "다 같이" },
        { part: "성경봉독", detail: "이사야 9:1-7절", who: "다 같이" },
        { part: "설교", detail: "그늘진 땅에 빛이 비치도다", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "428장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "전성도 김장담그기",
        scripture: "베드로전서 2:9",
        prayer: "이향숙 권사"
      },
      {
        name: "수요 예배",
        title: "그 날이 오면",
        scripture: "말라기 4:1-6",
        prayer: "김미남 집사"
      }
    ]
  },
  {
    date: "2026-11-29",
    dateLabel: "2026. 11. 29",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "누가복음 6:6-11",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "44장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "강판순 권사" },
        { part: "찬송", detail: "273장", who: "다 같이" },
        { part: "성경봉독", detail: "누가복음 6:6-11절", who: "다 같이" },
        { part: "설교", detail: "다시 손을 펼 수 있다면", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "404장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "제직 연합 영성 수련회",
        scripture: "베드로전서 2:9",
        prayer: "장군 집사"
      },
      {
        name: "수요 예배",
        title: "그 날이 오면",
        scripture: "말라기 4:1-6",
        prayer: "박수자 권사"
      }
    ]
  },
  {
    date: "2026-11-22",
    dateLabel: "2026. 11. 22",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "요한복음 3:16-18",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "620장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "김용순 권사" },
        { part: "찬송", detail: "521장", who: "다 같이" },
        { part: "성경봉독", detail: "요한복음 3:16-18절", who: "다 같이" },
        { part: "설교", detail: "가장 귀한 선물", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "304장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "K-Pop 선구자 박진영! 왜 한국교회 논란의 중심에 섰는가?",
        scripture: "베드로전서 2:9",
        prayer: "황윤찬 집사"
      },
      {
        name: "수요 예배",
        title: "대조되는 두부류의 사람들",
        scripture: "말라기 3:13-18",
        prayer: "서소희 집사"
      }
    ]
  },
  {
    date: "2026-11-15",
    dateLabel: "2026. 11. 15",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "로마서 3:20-26",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "15장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "권교순 권사" },
        { part: "찬송", detail: "289장", who: "다 같이" },
        { part: "성경봉독", detail: "롬 3:20-26절", who: "다 같이" },
        { part: "설교", detail: "성경이 말하는 복음이 필요한 이유", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "260장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "교회와 성도의 교회생활",
        scripture: "베드로전서 2:9",
        prayer: "서소희 집사"
      },
      {
        name: "수요 예배",
        title: "하나님의 것은 하나님께",
        scripture: "말라기 3:7-12",
        prayer: "남경희 장로"
      }
    ]
  },
  {
    date: "2026-11-08",
    dateLabel: "2026. 11. 8",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "누가복음 15:1-7",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "40장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "황윤찬 집사" },
        { part: "찬송", detail: "369장", who: "다 같이" },
        { part: "성경봉독", detail: "누가복음 15:1-7절", who: "다 같이" },
        { part: "설교", detail: "수군거림을 넘어 잔치로", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "305장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "교회와 성도의 교회생활",
        scripture: "베드로전서 2:9 (세례교육 3차)",
        prayer: "이송희 집사"
      },
      {
        name: "수요 예배",
        title: "백성들의 질문에 대한 하나님의 답변",
        scripture: "말라기 2:17-3:7",
        prayer: "김용순 집사"
      }
    ]
  },
  {
    date: "2026-11-01",
    dateLabel: "2026. 11. 1",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "빌립보서 4:6-7",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "32장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "남경희 장로" },
        { part: "찬송", detail: "591장", who: "다 같이" },
        { part: "성경봉독", detail: "빌 4:6-7절", who: "다 같이" },
        { part: "설교", detail: "감사가 우리 안에 일으키는 네 가지 변화", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "310장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "그리스도인이 가져야 할 신앙",
        scripture: "베드로전서 1:15",
        prayer: "김용순 집사"
      },
      {
        name: "수요 예배",
        title: "자기 백성을 향한 하나님의 요청",
        scripture: "말라기 2:1-9",
        prayer: "권교순 권사"
      }
    ]
  },
  {
    date: "2026-10-25",
    dateLabel: "2026. 10. 25",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "디모데후서 3:14-17",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "31장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "이향숙 권사" },
        { part: "찬송", detail: "334장", who: "다 같이" },
        { part: "성경봉독", detail: "딤후 3:14-17절", who: "다 같이" },
        { part: "설교", detail: "오직 성경으로(Sola Scriptura)!", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "586장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "세례란 무엇인가?",
        scripture: "마태복음 28:18-20",
        prayer: "박수자 권사"
      },
      {
        name: "수요 예배",
        title: "하나님을 경외하는 자의 사명",
        scripture: "말라기 2:1-9",
        prayer: "최설자 집사"
      }
    ]
  },
  {
    date: "2026-10-18",
    dateLabel: "2026. 10. 18",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "요한복음 9:35-41",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "620장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "최미숙 권사" },
        { part: "찬송", detail: "274장", who: "다 같이" },
        { part: "성경봉독", detail: "요 9:35-41절", who: "다 같이" },
        { part: "설교", detail: "주여, 내가 믿나이다", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "366장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "왜 기독교인들은 안식일이 아닌 주일을 지키는가?",
        scripture: "골로새서 2:16-17",
        prayer: "김명옥 사모"
      },
      {
        name: "수요 예배",
        title: "하나님이 받으시는 합당한 예배",
        scripture: "말라기 1:11-14",
        prayer: "이송희 집사"
      }
    ]
  },
  {
    date: "2026-10-04",
    dateLabel: "2026. 10. 4",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "시편 119:145-152",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "36장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "이재복 장로" },
        { part: "찬송", detail: "309장", who: "다 같이" },
        { part: "성경봉독", detail: "시 119:145-152절", who: "다 같이" },
        { part: "설교", detail: "믿음의 사람이 가져야 할 세 가지 기둥", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "456장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "왜 기독교인들은 안식일이 아닌 주일을 지키는가?",
        scripture: "골로새서 2:16-17",
        prayer: "황윤찬 집사"
      },
      {
        name: "수요 예배",
        title: "내가 너희를 사랑하였노라",
        scripture: "말라기 1:1-5",
        prayer: "김용순 집사"
      }
    ]
  },
  {
    date: "2026-09-06",
    dateLabel: "2026. 9. 6",
    motto: "야곱의 축복을 받는 해",

    // 홈 화면 "최근 주보" 칸에 쓰입니다
    title: "주일예배 주보",
    scripture: "갈라디아서 5:16-21",
    preacher: "이재용 목사",

    morning: {
      name: "주일 낮 예배",
      time: "오전 11시",
      note: "10시 45분부터 경배와 찬양으로 · 찬양인도 중창단",
      verse: "“하나님은 영이시니 영과 진리로 예배할지니라” (요 4:24)",
      order: [
        { part: "예배의 부름", detail: "지존하신 주님 이름 앞에", who: "인도자", stand: true },
        { part: "감사와 자백의 기도", detail: "", who: "다 같이", stand: true },
        { part: "신앙고백", detail: "사도신경", who: "다 같이", stand: true },
        { part: "찬송", detail: "620장", who: "다 같이" },
        { part: "대표기도", detail: "", who: "남경희 장로" },
        { part: "찬송", detail: "288장", who: "다 같이" },
        { part: "성경봉독", detail: "갈 5:16-21절", who: "다 같이" },
        { part: "설교", detail: "성령을 따라 행하라!", who: "이재용 목사", highlight: true },
        { part: "합심기도", detail: "", who: "다 같이" },
        { part: "봉헌 및 찬송", detail: "406장", who: "다 같이" },
        { part: "광고", detail: "", who: "인도자" },
        { part: "폐회송", detail: "54장", who: "다 함께" },
        { part: "축도", detail: "", who: "이재용 목사", stand: true }
      ]
    },

    services: [
      {
        name: "주일 오후 예배",
        title: "기독교인이 가져야 할 국가관",
        scripture: "디모데전서 2:1-4",
        prayer: "이송희 집사"
      },
      {
        name: "수요 예배",
        title: "부르짖는 믿음의 힘",
        scripture: "시편 119:145-152절",
        prayer: "박수자 권사"
      }
    ]
  }
];
