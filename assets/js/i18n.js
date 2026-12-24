// 언어별 화면 문구와 날짜 표기. 초대장 내용은 data/wedding.js 에 있다.
// 언어를 늘리려면 같은 형식으로 한 벌 더 만들면 된다. 없는 언어는 ko 로 대체된다.

var EviteLocales = {
  ko: {
    weekdaysShort: ["일", "월", "화", "수", "목", "금", "토"],
    weekday: function (w) { return this.weekdaysShort[w] + "요일"; },
    date: function (d) {
      return d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일";
    },
    time: function (h12, min, pm) {
      return (pm ? "오후 " : "오전 ") + h12 + "시" + (min ? " " + min + "분" : "");
    },
    ddayUnits: ["일", "시간", "분", "초"],
    dayUnit: "일",
    ddayDefault: "{days} 남았습니다.",
    doneDefault: "오늘입니다. 함께해 주셔서 감사합니다.",

    saveCalendar: "캘린더에 저장",
    share: "초대장 공유",
    shareShort: "공유하기",
    copyAddress: "주소 복사",
    copy: "복사",
    copied: "복사되었습니다",
    copyFailed: "복사에 실패했습니다",
    linkCopied: "링크가 복사되었습니다",
    maps: { kakao: "카카오맵", naver: "네이버지도", google: "구글맵" },
    call: "전화",
    sms: "문자",

    rsvpButton: "참석 여부 알리기",
    submit: "제출하기",
    name: "성함",
    needName: "성함을 입력해 주세요",
    rsvpThanks: "잘 전달되었습니다. 감사합니다!",

    gbName: "이름",
    gbSubmit: "남기기",
    gbEmpty: "첫 번째 메시지를 남겨보세요.",
    gbNeed: "이름과 메시지를 입력해 주세요",
    gbAdded: "메시지가 등록되었습니다",

    galleryMore: "사진 더보기",
    photo: "사진",
    mapTitle: "약도",
    bgmBlocked: "지금은 재생할 수 없습니다"
  },

  ja: {
    weekdaysShort: ["日", "月", "火", "水", "木", "金", "土"],
    weekday: function (w) { return this.weekdaysShort[w] + "曜日"; },
    date: function (d) {
      return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
    },
    time: function (h12, min, pm) {
      return (pm ? "午後" : "午前") + h12 + "時" + (min ? min + "分" : "");
    },
    ddayUnits: ["日", "時間", "分", "秒"],
    dayUnit: "日",
    ddayDefault: "あと{days}です。",
    doneDefault: "本日です。お越しくださりありがとうございます。",

    saveCalendar: "カレンダーに保存",
    share: "招待状をシェア",
    shareShort: "シェア",
    copyAddress: "住所をコピー",
    copy: "コピー",
    copied: "コピーしました",
    copyFailed: "コピーできませんでした",
    linkCopied: "リンクをコピーしました",
    maps: { kakao: "カカオマップ", naver: "NAVERマップ", google: "Googleマップ" },
    call: "電話",
    sms: "メッセージ",

    rsvpButton: "出欠を伝える",
    submit: "送信する",
    name: "お名前",
    needName: "お名前を入力してください",
    rsvpThanks: "送信しました。ありがとうございます！",

    gbName: "お名前",
    gbSubmit: "投稿する",
    gbEmpty: "最初のメッセージを残してみてください。",
    gbNeed: "お名前とメッセージを入力してください",
    gbAdded: "メッセージを投稿しました",

    galleryMore: "写真をもっと見る",
    photo: "写真",
    mapTitle: "地図",
    bgmBlocked: "いまは再生できません"
  }
};
