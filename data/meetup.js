/* 모임 예시. index.html 의 script 를 이 파일로 바꾸면 이 내용이 나온다. */

var INVITE = {
  /* 초대장마다 다르게 적는다. 저장한 내용이 서로 섞이지 않게 하는 이름 */
  id: "autumn-meetup-2026",

  /* 두 개 이상이면 왼쪽 위에 전환 버튼이 생긴다. ko, ja 를 쓸 수 있다 */
  languages: [{ code: "ko", label: "한국어" }],
  theme: "coral",
  documentTitle: "가을 정기모임에 초대합니다",

  /* 배경음악 파일. null 이면 버튼도 나오지 않는다 */
  bgm: null,

  sections: [
    "cover", "greeting", "info", "calendar", "timeline",
    "notice", "map", "gallery", "contact", "accounts", /* "rsvp", "guestbook", */ "footer"
  ],

  cover: {
    image: "assets/img/cover.svg",
    label: "You're invited",
    headline: "가을 정기모임",
    sub: "한 해를 함께 마무리하는 자리,\n오랜만에 얼굴 보며 이야기 나눠요."
  },

  greeting: {
    label: "About",
    title: "모임 안내",
    body:
      "바쁜 일상 속에서도 잊지 않고\n" +
      "서로의 안부를 물어온 우리,\n\n" +
      "올해도 어김없이 함께 모여\n" +
      "맛있는 음식과 이야기를 나누려 합니다.\n" +
      "편한 마음으로 오세요!",
    sign: null
  },

  event: {
    /* label: "Information",   섹션 위 영문 라벨 */
    startAt: "2026-10-17T18:30",
    durationMinutes: 180,
    title: "가을 정기모임",
    place: {
      name: "예시 다이닝 라운지",
      hall: "2층 단체석",
      address: "백두산",
      tel: "02-987-6543",
      mapQuery: "백두산",
      /* 지도 배율. 건물이면 16 정도, 넓은 지역이면 낮게 (기본 16) */
      zoom: 9,
      embed: true,
      transport: [
        { label: "지하철", desc: "예시역 3번 출구에서 도보 7분" },
        { label: "버스", desc: "예시 정류장 하차\n간선 100, 200 / 지선 3000" },
        { label: "주차", desc: "건물 주차 불가\n인근 공영주차장 이용 권장" }
      ]
    }
  },

  calendar: {
    label: "Date",
    title: "모임 날짜",
    ddayText: "모임까지 {days} 남았습니다.",
    doneText: "오늘이 모임 날입니다. 이따 만나요!"
  },

  gallery: {
    label: "Album",
    title: "지난 모임",
    images: [
      "assets/img/photo-1.svg", "assets/img/photo-2.svg", "assets/img/photo-3.svg",
      "assets/img/photo-4.svg", "assets/img/photo-5.svg", "assets/img/photo-6.svg"
    ]
  },

  timeline: {
    label: "Rundown",
    title: "진행 순서",
    items: [
      { time: "18:30", title: "모임 시작 · 체크인", desc: "2층 단체석으로 바로 오세요" },
      { time: "19:00", title: "저녁 식사", desc: "코스 요리 (알레르기는 미리 알려주세요)" },
      { time: "20:00", title: "근황 토크 & 게임", desc: "소소한 경품이 준비되어 있어요" },
      { time: "21:30", title: "마무리 · 단체사진", desc: "2차는 자유롭게!" }
    ]
  },

  notice: {
    label: "Notice",
    title: "참고해 주세요",
    items: [
      { title: "회비", body: "1인 40,000원 (식사 + 음료 포함)\n모임 전날까지 아래 계좌로 보내주세요." },
      { title: "준비물", body: "편한 마음과 소소한 나눔 선물 하나 (1만원 내외)" },
      { title: "동반 참석", body: "가족·지인 동반 가능합니다. 인원만 미리 알려주세요." }
    ]
  },

  map: { label: "Place", title: "장소 안내" },

  contact: {
    label: "Contact",
    title: "주최자 연락처",
    people: [
      { role: "총무", name: "김철수", phone: "010-2222-3333" },
      { role: "회장", name: "이영희", phone: "010-4444-5555" }
    ]
  },

  accounts: {
    label: "Fee",
    title: "회비 입금 계좌",
    desc: "모임 전날(10월 16일)까지 입금 부탁드립니다.",
    groups: [
      {
        label: "회비 계좌 (1인 40,000원)",
        items: [{ name: "총무 김철수", bank: "토스뱅크", number: "1000-1234-5678" }]
      }
    ]
  },

  /* 응답이 보낸 사람 기기에만 남고 주최자에게는 오지 않아서 꺼둔 상태.
     쓸 수 있게 되면 위 sections 에서 "rsvp" 주석을 풀면 된다. */
  rsvp: {
    label: "R.S.V.P",
    title: "참석 여부 체크",
    desc: "식사 인원 예약이 필요해\n10월 10일까지 알려주세요.",
    buttonLabel: "참석 여부 체크",
    options: ["참석", "불참", "미정"],
    nameLabel: "이름",
    countLabel: "동반 포함 인원",
    memoLabel: "하고 싶은 말 (선택)",
    questions: [
      { name: "drink", type: "select", label: "주류", options: ["마셔요", "안 마셔요"] }
    ]
  },

  /* 메시지도 쓴 사람 기기에만 남아서 같이 꺼둔 상태.
     쓸 수 있게 되면 위 sections 에서 "guestbook" 주석을 풀면 된다. */
  guestbook: {
    label: "Board",
    title: "한마디 남기기",
    placeholder: "하고 싶은 말을 자유롭게 남겨주세요"
  },

  footer: {
    mark: "AUTUMN MEETUP",
    note: "2026. 10. 17"
  }
};
