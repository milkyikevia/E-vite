/* 돌잔치 예시. index.html 의 script 를 이 파일로 바꾸면 이 내용이 나온다. */

var INVITE = {
  /* 초대장마다 다르게 적는다. 저장한 내용이 서로 섞이지 않게 하는 이름 */
  id: "gildong-first-birthday",

  /* 두 개 이상이면 왼쪽 위에 전환 버튼이 생긴다. ko, ja 를 쓸 수 있다 */
  languages: [{ code: "ko", label: "한국어" }],
  theme: "pastel",
  documentTitle: "길동이의 첫 번째 생일에 초대합니다",

  /* 배경음악 파일. null 이면 버튼도 나오지 않는다 */
  bgm: null,

  sections: [
    "cover", "greeting", "info", "calendar", "gallery",
    "timeline", "notice", "map", "contact", "accounts", /* "rsvp", "guestbook", */ "footer"
  ],

  cover: {
    image: "assets/img/cover.svg",
    label: "First birthday",
    headline: "길동이의 첫 생일",
    sub: "우리 길동이가 태어난 지 벌써 일 년,\n첫걸음을 함께 축하해 주세요."
  },

  greeting: {
    label: "Invitation",
    title: "초대합니다",
    body:
      "작고 여리던 아이가\n" +
      "웃고 걷고 이름을 부르기까지\n" +
      "꼭 일 년이 걸렸습니다.\n\n" +
      "그 첫 번째 생일을 축하하는 자리에\n" +
      "귀한 걸음으로 함께해 주세요.",
    sign: [
      { left: "아빠 홍판서 · 엄마 춘섬", relation: "의 첫째", name: "길동" }
    ]
  },

  event: {
    /* label: "Information",   섹션 위 영문 라벨 */
    startAt: "2026-09-12T12:00",
    durationMinutes: 120,
    title: "홍길동 돌잔치",
    place: {
      name: "무궁화 컨벤션",
      hall: "3층 루비홀",
      address: "백두산",
      tel: "02-555-0000",
      mapQuery: "백두산",
      /* 지도 배율. 건물이면 16 정도, 넓은 지역이면 낮게 (기본 16) */
      zoom: 9,
      embed: true,
      transport: [
        { label: "지하철", desc: "예시역 3번 출구에서 도보 5분" },
        { label: "버스", desc: "예시 정류장 하차\n간선 100, 200 / 지선 3000" },
        { label: "주차", desc: "건물 주차장 3시간 무료\n출차 시 안내데스크에서 등록" }
      ]
    }
  },

  calendar: {
    label: "Save the date",
    title: "돌잔치 날짜",
    ddayText: "길동이의 첫 생일까지 {days} 남았습니다.",
    doneText: "오늘은 길동이의 첫 번째 생일입니다. 함께해 주셔서 감사합니다."
  },

  gallery: {
    label: "Gallery",
    title: "길동이의 일 년",
    images: [
      "assets/img/photo-1.svg", "assets/img/photo-2.svg", "assets/img/photo-3.svg",
      "assets/img/photo-4.svg", "assets/img/photo-5.svg", "assets/img/photo-6.svg"
    ]
  },

  timeline: {
    label: "Program",
    title: "행사 순서",
    items: [
      { time: "12:00", title: "입장 · 식사", desc: "3층 루비홀에서 접수해 주세요" },
      { time: "12:40", title: "돌잔치 시작", desc: "성장 영상 상영" },
      { time: "13:00", title: "돌잡이", desc: "함께 응원해 주세요" },
      { time: "13:20", title: "케이크 커팅 · 단체사진", desc: "가족 · 친구 순으로 촬영합니다" }
    ]
  },

  notice: {
    label: "Notice",
    title: "안내드립니다",
    items: [
      { title: "답례품", body: "돌아가실 때 안내데스크에서 받아 가세요." },
      { title: "아이 동반", body: "홀 옆에 유아 놀이 공간이 마련되어 있습니다." }
    ]
  },

  map: { label: "Location", title: "오시는 길" },

  contact: {
    label: "Contact",
    title: "연락하기",
    people: [
      { role: "아빠", name: "홍판서", phone: "010-1234-5678" },
      { role: "엄마", name: "춘섬", phone: "010-8765-4321" }
    ]
  },

  accounts: {
    label: "Gift",
    title: "마음 전하실 곳",
    desc: "참석이 어려우신 분들을 위해\n계좌번호를 안내드립니다.",
    groups: [
      {
        label: "축하금 계좌",
        items: [
          { name: "아빠 홍판서", bank: "국민은행", number: "123456-01-123456" },
          { name: "엄마 춘섬", bank: "카카오뱅크", number: "3333-01-1234567" }
        ]
      }
    ]
  },

  /* 응답이 보낸 사람 기기에만 남고 주최자에게는 오지 않아서 꺼둔 상태.
     쓸 수 있게 되면 위 sections 에서 "rsvp" 주석을 풀면 된다. */
  rsvp: {
    label: "R.S.V.P",
    title: "참석 여부 전달",
    desc: "식사 준비를 위해\n9월 5일까지 알려주시면 감사하겠습니다.",
    buttonLabel: "참석 여부 알리기",
    options: ["참석합니다", "참석이 어렵습니다"],
    nameLabel: "성함",
    countLabel: "총 참석 인원 (아이 포함)",
    memoLabel: "전달사항 (선택)",
    questions: [
      { name: "side", type: "buttons", label: "어느 쪽 손님이신가요?", options: ["아빠측", "엄마측"] },
      { name: "kids", type: "select", label: "유아 의자 필요 여부", options: ["필요 없음", "1개", "2개"] }
    ]
  },

  /* 메시지도 쓴 사람 기기에만 남아서 같이 꺼둔 상태.
     쓸 수 있게 되면 위 sections 에서 "guestbook" 주석을 풀면 된다. */
  guestbook: {
    label: "Guestbook",
    title: "축하 메시지",
    placeholder: "길동이에게 축하 한마디 남겨주세요"
  },

  footer: {
    mark: "GILDONG'S 1ST BIRTHDAY",
    note: "2026. 09. 12"
  }
};
