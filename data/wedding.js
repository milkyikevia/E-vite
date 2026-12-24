/*
  초대장에 들어갈 내용. 여기만 고치면 된다.
  양식은 하나뿐이고, 무엇을 넣느냐에 따라 청첩장이 되기도 모임이 되기도 한다.
  다른 종류로 바꾸려면 index.html 의 script 를 data/ 안의 다른 파일로 바꾸면 된다.

  sections   화면에 보여줄 섹션과 순서. 이름을 지우면 그 섹션은 나오지 않는다.
             cover greeting info calendar gallery timeline notice map
             contact accounts rsvp guestbook footer
  다국어     값을 { ko: "...", ja: "..." } 로 적으면 언어에 맞춰 바뀐다.
             번역이 필요 없는 값(사진 경로, 계좌번호 등)은 한 번만 적는다.
*/

var INVITE = {
  /* 초대장마다 다르게 적는다. 저장한 내용이 서로 섞이지 않게 하는 이름 */
  id: "gildong-chunhyang",

  /* 두 개 이상이면 왼쪽 위에 전환 버튼이 생긴다.
     처음 여는 사람에게는 브라우저 언어에 맞는 쪽을 먼저 보여준다 */
  languages: [
    { code: "ko", label: "한국어" },
    { code: "ja", label: "日本語" }
  ],

  /* 배경음악 파일. null 이면 버튼도 나오지 않는다 */
  bgm: "assets/audio/bgm.m4a",
  theme: "ivory",

  documentTitle: {
    ko: "길동 ♥ 춘향 결혼합니다",
    ja: "ギルドン ♥ チュニャン 結婚します"
  },

  sections: [
    "cover", "greeting", "info", "calendar", "gallery",
    "timeline", "map", "contact", "accounts", /* "rsvp", "guestbook", */ "footer"
  ],

  cover: {
    image: "assets/img/cover.svg",
    label: "We're getting married",
    headline: { ko: "홍길동 · 성춘향", ja: "ホン・ギルドン ・ ソン・チュニャン" },
    sub: {
      ko: "저희 두 사람이 하나가 되는 날,\n귀한 걸음으로 축복해 주세요.",
      ja: "私たち二人が一つになる日、\nぜひ足をお運びいただき祝福ください。"
    }
  },

  greeting: {
    label: "Invitation",
    title: { ko: "인사말", ja: "ごあいさつ" },
    body: {
      ko:
        "서로 다른 길을 걸어온 두 사람이\n" +
        "이제 같은 길을 함께 걷고자 합니다.\n\n" +
        "저희가 첫걸음을 내딛는 자리에\n" +
        "따뜻한 마음으로 함께해 주시면\n" +
        "더없이 큰 기쁨으로 간직하겠습니다.",
      ja:
        "違う道を歩んできた二人が\n" +
        "これからは同じ道を歩んでまいります。\n\n" +
        "新しい一歩を踏み出す日に\n" +
        "皆さまに見守っていただければ\n" +
        "この上ない喜びです。"
    },
    sign: [
      { left: { ko: "홍판서 · 춘섬", ja: "ホン・パンソ ・ チュンソム" },
        relation: { ko: "의 장남", ja: " の長男" },
        name: { ko: "길동", ja: "ギルドン" } },
      { left: { ko: "성참판 · 월매", ja: "ソン・チャムパン ・ ウォルメ" },
        relation: { ko: "의 차녀", ja: " の次女" },
        name: { ko: "춘향", ja: "チュニャン" } }
    ]
  },

  event: {
    /* label: "Information",   섹션 위 영문 라벨 */
    startAt: "2026-11-14T13:00",
    durationMinutes: 120,
    title: { ko: "홍길동 · 성춘향 결혼식", ja: "ホン・ギルドン ・ ソン・チュニャン 結婚式" },
    place: {
      name: { ko: "그랜드 웨딩홀", ja: "グランドウェディングホール" },
      hall: { ko: "5층 그레이스홀", ja: "5階 グレイスホール" },
      address: {
        ko: "백두산",
        ja: "白頭山"
      },
      tel: "02-1234-5678",
      /* 지도 검색어는 번역하지 말고 현지 주소 그대로 두는 편이 정확하다 */
      mapQuery: "백두산",
      /* 지도 배율. 건물이면 16 정도, 넓은 지역이면 낮게 (기본 16) */
      zoom: 9,
      embed: true,
      transport: [
        { label: { ko: "지하철", ja: "地下鉄" },
          desc: { ko: "예시역 3번 출구에서 도보 5분",
                  ja: "イェシ駅 3番出口から徒歩5分" } },
        { label: { ko: "버스", ja: "バス" },
          desc: { ko: "예시 정류장 하차\n간선 100, 200 / 지선 3000",
                  ja: "イェシバス停で下車\n幹線 100, 200 / 支線 3000" } },
        { label: { ko: "주차", ja: "駐車場" },
          desc: { ko: "건물 지하 1~4층 (2시간 무료)",
                  ja: "地下1〜4階（2時間無料）" } }
      ]
    }
  },

  calendar: {
    label: "Save the date",
    title: { ko: "예식일", ja: "挙式日" },
    ddayText: {
      ko: "{name}의 결혼식까지 {days} 남았습니다.",
      ja: "{name} の結婚式まであと{days}です。"
    },
    doneText: {
      ko: "오늘은 저희가 부부가 되는 날입니다. 함께해 주셔서 감사합니다.",
      ja: "本日、私たちは夫婦になります。お越しくださりありがとうございます。"
    }
  },

  gallery: {
    label: "Gallery",
    title: { ko: "우리의 순간", ja: "二人の記録" },
    images: [
      "assets/img/photo-1.svg", "assets/img/photo-2.svg", "assets/img/photo-3.svg",
      "assets/img/photo-4.svg", "assets/img/photo-5.svg", "assets/img/photo-6.svg",
    ]
  },

  timeline: {
    label: "Ceremony",
    title: { ko: "예식 순서", ja: "当日の流れ" },
    items: [
      { time: "12:30",
        title: { ko: "하객 입장", ja: "ご来場・受付" },
        desc: { ko: "5층 로비에서 접수해 주세요", ja: "5階ロビーで受付をお願いします" } },
      { time: "13:00",
        title: { ko: "예식 시작", ja: "挙式" },
        desc: { ko: "그레이스홀", ja: "グレイスホール" } },
      { time: "13:40",
        title: { ko: "사진 촬영", ja: "写真撮影" },
        desc: { ko: "가족 · 친구 순으로 진행됩니다", ja: "ご家族・ご友人の順に進みます" } },
      { time: "14:00",
        title: { ko: "식사", ja: "お食事" },
        desc: { ko: "3층 뷔페 레스토랑", ja: "3階 ビュッフェレストラン" } }
    ]
  },

  map: { label: "Location", title: { ko: "오시는 길", ja: "アクセス" } },

  contact: {
    label: "Contact",
    title: { ko: "연락하기", ja: "お問い合わせ" },
    people: [
      { role: { ko: "신랑", ja: "新郎" }, name: { ko: "홍길동", ja: "ホン・ギルドン" }, phone: "010-1234-5678" },
      { role: { ko: "신부", ja: "新婦" }, name: { ko: "성춘향", ja: "ソン・チュニャン" }, phone: "010-8765-4321" }
    ]
  },

  accounts: {
    label: "Gift",
    title: { ko: "마음 전하실 곳", ja: "ご祝儀のご案内" },
    desc: {
      ko: "참석이 어려우신 분들을 위해\n계좌번호를 안내드립니다.",
      ja: "ご出席が難しい方のために\n口座番号をご案内いたします。"
    },
    groups: [
      {
        label: { ko: "신랑측", ja: "新郎側" },
        items: [
          { name: { ko: "신랑 홍길동", ja: "新郎 ホン・ギルドン" }, bank: "국민은행", number: "123456-01-123456" }
        ]
      },
      {
        label: { ko: "신부측", ja: "新婦側" },
        items: [
          { name: { ko: "신부 성춘향", ja: "新婦 ソン・チュニャン" }, bank: "카카오뱅크", number: "3333-01-1234567" }
        ]
      }
    ]
  },

  /* 응답이 보낸 사람 기기에만 남고 주최자에게는 오지 않아서 꺼둔 상태.
     쓸 수 있게 되면 위 sections 에서 "rsvp" 주석을 풀면 된다. */
  rsvp: {
    label: "R.S.V.P",
    title: { ko: "참석 여부 전달", ja: "ご出欠のお知らせ" },
    desc: {
      ko: "정확한 준비를 위해\n참석 여부를 알려주시면 감사하겠습니다.",
      ja: "準備の都合上、\nご出欠をお知らせいただけますと幸いです。"
    },
    options: [
      { ko: "참석합니다", ja: "出席します" },
      { ko: "참석이 어렵습니다", ja: "欠席します" }
    ],
    countLabel: { ko: "총 참석 인원", ja: "ご出席人数" },
    memoLabel: { ko: "전달사항 (선택)", ja: "メッセージ（任意）" },
    questions: [
      {
        name: "side",
        type: "buttons",
        label: { ko: "어느 분의 하객이신가요?", ja: "どちらのご関係ですか？" },
        options: [{ ko: "신랑측", ja: "新郎側" }, { ko: "신부측", ja: "新婦側" }]
      },
      {
        name: "meal",
        type: "select",
        label: { ko: "식사 여부", ja: "お食事" },
        options: [{ ko: "식사함", ja: "いただきます" }, { ko: "식사 안 함", ja: "遠慮します" }]
      }
    ]
  },

  /* 메시지도 쓴 사람 기기에만 남아서 같이 꺼둔 상태.
     쓸 수 있게 되면 위 sections 에서 "guestbook" 주석을 풀면 된다. */
  guestbook: {
    label: "Guestbook",
    title: { ko: "축하의 말씀", ja: "お祝いメッセージ" },
    placeholder: {
      ko: "따뜻한 축하 메시지를 남겨주세요",
      ja: "お祝いのメッセージをお願いします"
    }
  },

  footer: {
    mark: "GILDONG & CHUNHYANG",
    note: "2026. 11. 14"
  }
};
