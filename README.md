# E-vite — 모바일 초대장

**양식은 하나입니다.** 넣는 내용에 따라 청첩장이 되기도 하고, 모임 초대장이 되기도 하고,
돌잔치 초대장이 되기도 합니다. 빌드 도구 없이 정적 파일만으로 동작합니다.

**샘플 보기 → https://milkyikevia.github.io/E-vite/**

```
index.html               페이지의 뼈대 (쓸 초대장을 여기서 고릅니다)
version.json             이름 · 버전

data/wedding.js          ← 청첩장. 내용은 여기만 고칩니다 (한/일 2개국어)
data/meetup.js           모임 예시
data/first-birthday.js   돌잔치 예시

assets/js/render.js      내용을 읽어 화면을 그림 (건드릴 일 없음)
assets/js/i18n.js        버튼 문구 · 날짜 표기 (한국어 / 日本語)
assets/js/utils.js       달력 · D-day · 복사 · 공유 · 사진 확대 같은 공통 기능
assets/css/base.css      색 · 글꼴 · 버튼 등 기본 스타일
assets/css/sections.css  섹션별 스타일과 색 테마
assets/img/              사진 (기본은 임시 이미지)
                         favicon.svg · apple-touch-icon.png (봉투 아이콘)
assets/audio/            배경음악 (없어도 됩니다)
.github/workflows/       1.0.0 브랜치에 머지되면 Pages 에 배포
```

## 실행

```bash
python3 -m http.server 5173
```

http://localhost:5173 을 브라우저에서 열면 됩니다. 휴대폰 화면 크기로 보면 실제와 가장 비슷합니다.

## 만드는 법

1. `data/` 에서 가장 비슷한 파일을 고릅니다. 기본은 `wedding.js` 입니다.
2. `index.html` 의 script 를 그 파일로 바꿉니다.

```html
<script src="data/meetup.js"></script>
```

3. 이름·날짜·장소·연락처 같은 값만 고칩니다.
4. 필요 없는 섹션은 `sections` 배열에서 이름만 지웁니다.

새 종류(집들이, 개업식, 환갑, 동창회…)를 만들려면 `data/` 안의 파일 하나를
복사해서 이름을 바꾸고, `index.html` 에서 그 파일을 가리키면 됩니다.

### 주요 설정값

| 항목 | 설명 |
| --- | --- |
| `id` | 브라우저에 저장할 때 쓰는 이름. 초대장마다 다르게 두면 참석·방명록·언어 선택이 섞이지 않습니다 |
| `theme` | `"ivory"`(차분한 명조) · `"coral"`(산뜻한 고딕) · `"pastel"`(부드러운 파스텔) |
| `documentTitle` | 브라우저 탭 · 공유 시 제목 |
| `sections` | 보여줄 섹션과 순서 |
| `event.startAt` | `"2026-11-14T13:00"` 형식. 달력·D-day·캘린더 저장이 전부 이 값을 씁니다.<br>보는 사람 기기의 시간대로 해석되므로, 해외 하객이 있으면 `"2026-11-14T13:00+09:00"` 처럼 시간대를 붙이세요 |
| `event.durationMinutes` | 캘린더 저장(`.ics`)에 들어갈 진행 시간(분) |
| `event.place.mapQuery` | 지도 검색어. 없으면 `address` 를 씁니다 |
| `event.place.zoom` | 지도 배율. 기본 16(건물 기준), 넓은 지역은 9~12 |
| `event.place.embed` | 지도를 띄울지 여부. `false` 면 주소 안내판만 나옵니다 |
| `bgm` | 배경음악 파일 경로. `null` 이면 버튼도 숨겨집니다 |
| `languages` | 언어 목록. **2개 이상이면 언어 전환 버튼이 생깁니다** |
| `gallery.limit` | 처음에 보여줄 사진 장수 (기본 6). 넘으면 "사진 더보기" 버튼이 생깁니다 |
| `rsvp.maxCount` | 참석 인원 입력 상한 (기본 99) |

화면 문구도 설정에서 바꿀 수 있습니다. 안 적으면 언어에 맞는 기본값이 쓰입니다.

| 문구 항목 | 안 적었을 때 |
| --- | --- |
| `calendar.ddayText` | `{days} 남았습니다.` |
| `calendar.doneText` | `오늘입니다. 함께해 주셔서 감사합니다.` |
| `rsvp.buttonLabel` | `참석 여부 알리기` |
| `rsvp.nameLabel` | `성함` |
| `rsvp.countLabel` · `rsvp.memoLabel` | 칸 자체가 나오지 않음 |

### 쓸 수 있는 섹션

`cover` 표지 · `greeting` 인사말 · `info` 일시/장소 · `calendar` 달력과 D-day ·
`gallery` 사진 · `timeline` 진행 순서 · `notice` 안내사항 · `map` 오시는 길 ·
`contact` 연락처 · `accounts` 계좌 안내 · `rsvp` 참석 여부 · `guestbook` 방명록 · `footer` 마무리

### 참석 여부 질문 바꾸기

`rsvp.questions` 에 필요한 질문만 넣으면 됩니다. 질문이 없으면 `questions: []`.

```js
questions: [
  { name: "side", type: "buttons", label: "어느 분의 하객이신가요?", options: ["신랑측", "신부측"] },
  { name: "meal", type: "select",  label: "식사 여부",              options: ["식사함", "식사 안 함"] }
]
```

`type` 은 `buttons`(버튼 선택) 또는 `select`(드롭다운) 두 가지입니다.

### 두 가지 언어로 만들기 (한국어 + 일본어 등)

`languages` 에 두 개 이상 적으면 화면 왼쪽 위에 전환 버튼이 생깁니다.

```js
languages: [
  { code: "ko", label: "한국어" },
  { code: "ja", label: "日本語" }
],
```

그다음 **바꾸고 싶은 값만** 언어별로 적으면 됩니다. 설정 파일을 언어마다
따로 만들 필요가 없습니다.

```js
title: { ko: "인사말", ja: "ごあいさつ" },
place: {
  name: { ko: "그랜드 웨딩홀", ja: "グランドウェディングホール" },
  tel: "02-1234-5678"        // 번역이 필요 없는 값은 그냥 한 번만
}
```

- 버튼·토스트·날짜 표기(`2026년 11월 14일 토요일` ↔ `2026年11月14日 土曜日`)와
  달력 요일 머리글은 `assets/js/i18n.js` 가 알아서 바꿉니다. **ko · ja** 가 들어 있고,
  다른 언어는 같은 형식으로 한 벌 더 만들면 됩니다.
- 처음 여는 사람에게는 **브라우저 언어에 맞는 쪽**이 먼저 보이고,
  한 번 고른 언어는 다음에 열 때도 유지됩니다.
- 번역을 빠뜨린 값은 첫 번째 언어의 값으로 나옵니다.

### 사진 교체

`assets/img/` 에 사진을 넣고 `cover.image`, `gallery.images` 의 경로만 바꾸면 됩니다.

**크기**

| | 권장 | 이유 |
| --- | --- | --- |
| 표지 | 세로로 긴 사진, 폭 **1200~1500px** | 화면 전체를 채웁니다 (고해상도 폰 기준 최대 1440px) |
| 갤러리 | 세로 4:5, 폭 **1000~1200px** | 격자에서는 작게 보이지만, 탭하면 화면 가득 확대됩니다 |

**용량이 더 중요합니다.** 카메라나 폰에서 바로 꺼낸 사진은 한 장에 3~8MB 인데,
그대로 6장을 올리면 하객이 데이터로 열 때 수십 초를 기다립니다.

- 한 장당 **300KB 이하**, 전체 합쳐 **2MB 이하**를 목표로 줄이세요
- 형식은 `jpg` 가 무난하고, `webp` 로 바꾸면 같은 화질에 용량이 절반쯤 됩니다
- 맥은 미리보기 앱의 `도구 → 크기 조절`, 윈도우는 그림판으로도 줄일 수 있습니다

**잘림 주의**

사진은 칸 크기에 맞춰 **가운데를 기준으로 잘립니다.** 인물이 사진 왼쪽이나 오른쪽
가장자리에 있으면 얼굴이 잘릴 수 있으니, 중요한 부분이 가운데 오도록 미리 잘라두세요.
표지는 아래쪽에 이름과 날짜가 겹치므로 **아래 1/3 이 비어 있는 사진**이 잘 어울립니다.

**장수**

갤러리는 처음에 6장만 보여주고 나머지는 "사진 더보기" 를 눌렀을 때 나옵니다
(`gallery.limit` 으로 조절). 뒤쪽 사진은 화면에 나올 때 불러오므로 장수가 많아도
첫 화면이 느려지지는 않습니다.

## 기능

- 표지 확대 애니메이션 · 스크롤 등장 효과
- 달력 표시 + D-day 실시간 카운트다운 (문구는 설정에서 바꿀 수 있습니다)
- `.ics` 파일로 캘린더에 저장
- 갤러리 (6장까지 먼저 보여주고 나머지는 "더보기", 탭하면 확대·좌우 스와이프)
- 지도 임베드 + 카카오맵 · 네이버지도 · 구글맵 바로가기, 주소 복사
- 연락처 전화 · 문자 바로가기
- 계좌번호 아코디언 + 한 번에 복사
- 참석 여부(RSVP) 접수 · 방명록 — *지금은 둘 다 꺼져 있습니다 (아래 참고)*
- 공유하기 (모바일은 시스템 공유 시트, PC는 링크 복사)
- 언어를 두 개 이상 넣으면 전환 버튼 표시
- 배경음악 토글 (`bgm` 설정 시)

## 참석 여부 · 방명록 (현재 꺼둠)

두 기능은 코드가 들어 있지만 **기본으로 꺼져 있습니다.** 서버가 없어 응답이
**쓴 사람 브라우저에만** 저장되기 때문입니다. 주최자에게 오지 않고, 다른 하객도 볼 수 없으며,
사이트 데이터를 지우거나 다른 기기로 열면 사라집니다. (iOS 사파리는 일정 기간 뒤 자동 삭제)

켜려면 설정 파일 `sections` 배열에서 주석을 풀면 됩니다.

```js
"accounts", /* "rsvp", "guestbook", */ "footer"
```

실제로 응답을 모으려면 `assets/js/utils.js` 의 `store.get` / `store.set`
두 함수를 서버 API 호출로 바꿔야 합니다. 구글 폼, Supabase, Firebase 어느 쪽이든
이 두 함수만 교체하면 나머지 코드는 그대로입니다.

## 배포

`1.0.0` 브랜치에 머지하면 GitHub Actions 가 GitHub Pages 에 올리고,
아래 주소에서 바로 볼 수 있습니다.

```
https://milkyikevia.github.io/E-vite/
```

워크플로는 `.github/workflows/pages.yml` 에 있습니다. 처음 한 번은 저장소
**Settings → Pages → Source** 를 **GitHub Actions** 로 바꿔야 동작하고,
이후에는 Actions 탭에서 수동 실행도 됩니다.

저장소를 그대로 올립니다(`.git` 과 `.github` 는 빠집니다). 빌드 과정은 없고,
공유 미리보기에 쓸 값만 아래처럼 채워 넣습니다.

### 공유 미리보기

카카오톡·메신저에 링크를 보내면 뜨는 미리보기는 `og:` 태그가 결정합니다.
그런데 미리보기를 만드는 쪽은 **자바스크립트를 실행하지 않아서**, 화면에 보이는 제목이
아니라 HTML 원문에 적힌 값을 그대로 씁니다. 그래서 배포 직전에 값을 채워 넣습니다.

`index.html` 에는 자리만 표시돼 있고,

```html
<title>%TITLE%</title>
<meta property="og:title" content="%TITLE%">
<meta property="og:description" content="%DESC%">
<meta property="og:url" content="%BASE_URL%/">
<meta property="og:image" content="%BASE_URL%/assets/img/cover.svg">
```

배포할 때 `.github/fill-meta.js` 가 채웁니다. 제목과 설명은 지금 쓰고 있는 설정 파일의
`documentTitle` 과 `cover.sub` 에서 가져오므로 **따로 고칠 필요가 없습니다.**

```
제목  ← documentTitle    길동 ♥ 춘향 결혼합니다
설명  ← cover.sub        저희 두 사람이 하나가 되는 날, 귀한 걸음으로 축복해 주세요.
주소  ← 배포 주소         https://milkyikevia.github.io/E-vite
```

주소는 `actions/configure-pages` 가 알려주는 값이라, 저장소 이름이 바뀌어도
사용자 지정 도메인을 붙여도 그대로 맞습니다.

> 이 워크플로를 거치지 않고 올리면(예: Netlify 에 직접 올리기) 자리표시자가
> 그대로 남습니다. 그때는 `index.html` 의 값을 손으로 채우세요.
