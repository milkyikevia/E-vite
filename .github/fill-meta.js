/*
  배포 직전에 index.html 의 %BASE_URL% · %TITLE% · %DESC% 를 실제 값으로 바꾼다.
  미리보기 크롤러는 자바스크립트를 실행하지 않으므로,
  초대장 제목을 HTML 원문에 직접 박아 넣어야 한다.

    node .github/fill-meta.js https://아이디.github.io/E-vite
*/

var fs = require("fs");
var base = (process.argv[2] || "").replace(/\/$/, "");

var html = fs.readFileSync("index.html", "utf8");

/* index.html 이 실제로 읽는 설정 파일을 찾는다 */
var m = /<script src="(data\/[^"]+\.js)"><\/script>/.exec(html);
if (!m) { console.error("index.html 에서 data/ 설정 파일을 찾지 못했습니다"); process.exit(1); }

var INVITE = new Function(fs.readFileSync(m[1], "utf8") + "; return INVITE;")();

/* 언어별 값을 고르는 규칙은 화면과 똑같아야 하므로 utils.js 것을 그대로 쓴다 */
var win = {};
new Function("window", fs.readFileSync("assets/js/utils.js", "utf8"))(win);

var codes = (INVITE.languages || []).map(function (l) { return l.code; });
var C = codes.length ? win.Evite.localize(INVITE, codes[0], codes) : INVITE;

function attr(s) {
  return String(s || "").replace(/\s+/g, " ").trim()
    .replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

var title = attr(C.documentTitle);
var desc = attr(C.cover && C.cover.sub);

html = html.split("%BASE_URL%").join(base)
           .split("%TITLE%").join(title)
           .split("%DESC%").join(desc);

fs.writeFileSync("index.html", html);
console.log("설정 파일 : " + m[1]);
console.log("제목      : " + title);
console.log("설명      : " + desc);
console.log("주소      : " + base);
