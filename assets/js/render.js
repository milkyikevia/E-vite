// data/wedding.js 의 내용을 읽어 섹션을 순서대로 그린다.
// 양식은 하나고, 청첩장인지 모임인지는 내용이 정한다.

(function () {
  "use strict";

  var E = window.Evite;
  var app = document.getElementById("app");
  var RAW = window.INVITE;   // 원본 설정
  var C = RAW;               // 현재 언어로 풀어낸 설정
  var T = null;              // 현재 언어의 화면 문구
  var box = null;            // 라이트박스
  var timer = null;          // 카운트다운

  // LANGS 는 전환 버튼을 보여줄지 정할 때만 쓴다.
  var LANGS = RAW.languages && RAW.languages.length > 1 ? RAW.languages : null;
  var CODES = (RAW.languages || []).map(function (l) { return l.code; });
  var lang = CODES[0] || "ko";

  /* 유틸 */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function br(str) { return esc(str).replace(/\n/g, "<br>"); }

  function section(name, label, title, inner) {
    return (
      '<section class="section reveal" id="sec-' + name + '">' +
      (label ? '<p class="section__label">' + esc(label) + "</p>" : "") +
      (title ? '<h2 class="section__title">' + esc(title) + "</h2>" : "") +
      inner +
      "</section>"
    );
  }

  function lead(text) {
    return text
      ? '<p class="center muted small" style="margin:-14px 0 20px;white-space:pre-line">' + esc(text) + "</p>"
      : "";
  }

  /* 섹션 */
  var build = {
    cover: function () {
      var d = E.formatDate(C._start, T);
      var p = C.event.place;
      return (
        '<header class="cover">' +
        '<div class="cover__bg" style="background-image:url(' + esc(C.cover.image) + ')"></div>' +
        '<div class="cover__inner">' +
        (C.cover.label ? '<p class="cover__label">' + esc(C.cover.label) + "</p>" : "") +
        '<h1 class="cover__headline">' + br(C.cover.headline) + "</h1>" +
        (C.cover.sub ? '<p class="cover__sub">' + br(C.cover.sub) + "</p>" : "") +
        '<div class="cover__meta">' +
        "<span>" + d.full + " " + d.weekday + " " + d.time + "</span>" +
        "<span>" + esc([p.name, p.hall].filter(Boolean).join(" ")) + "</span>" +
        "</div></div>" +
        '<div class="cover__scroll"></div>' +
        "</header>"
      );
    },

    greeting: function () {
      var g = C.greeting;
      var sign = "";
      if (g.sign && g.sign.length) {
        sign = '<div class="greeting__sign">' + g.sign.map(function (s) {
          return "<div>" + esc(s.left) + esc(s.relation || "") + " <b>" + esc(s.name) + "</b></div>";
        }).join("") + "</div>";
      }
      return section("greeting", g.label, g.title,
        '<p class="greeting__body">' + esc(g.body) + "</p>" + sign);
    },

    info: function () {
      var d = E.formatDate(C._start, T);
      var p = C.event.place;
      return section("info", C.event.label || "Information", "",
        '<div class="info">' +
        '<p class="info__date">' + d.dot + "</p>" +
        '<p class="info__when">' + d.full + " " + d.weekday + " " + d.time + "</p>" +
        '<p class="info__place">' + esc(p.name) + "</p>" +
        '<p class="info__hall">' + esc([p.hall, p.address].filter(Boolean).join(" · ")) + "</p>" +
        '<div class="btn-row" style="margin-top:20px">' +
        '<a class="btn" href="' + E.icsHref({
          start: C._start,
          durationMinutes: C.event.durationMinutes,
          title: C.event.title,
          location: p.name + " " + p.address
        }) + '" download="event.ics">' + esc(T.saveCalendar) + "</a>" +
        '<button class="btn" data-act="share">' + esc(T.share) + "</button>" +
        "</div></div>");
    },

    calendar: function () {
      var cfg = C.calendar || {};
      return section("calendar", cfg.label, cfg.title,
        E.calendar(C._start, T) +
        '<div class="dday">' +
        ["days", "hours", "minutes", "seconds"].map(function (k, i) {
          return '<div class="dday__cell"><b class="dday__num" data-dday="' + k + '">0</b>' +
            '<span class="dday__unit">' + esc(T.ddayUnits[i]) + "</span></div>";
        }).join("") +
        "</div>" +
        '<p class="dday__text" data-dday-text></p>');
    },

    gallery: function () {
      if (!C.gallery || !C.gallery.images || !C.gallery.images.length) return "";
      var imgs = C.gallery.images;
      var limit = C.gallery.limit || 6;   // 처음에 보여줄 장수
      var rest = imgs.length - limit;
      return section("gallery", C.gallery.label, C.gallery.title,
        '<div class="gallery">' +
        imgs.map(function (src, i) {
          return '<button class="gallery__item' + (i >= limit ? " is-hidden" : "") +
            '" data-photo="' + i + '">' +
            '<img src="' + esc(src) + '" alt="' + esc(T.photo) + " " + (i + 1) +
            '" loading="lazy"></button>';
        }).join("") +
        "</div>" +
        (rest > 0
          ? '<button class="btn btn--full gallery__more" data-act="gallery-more">' +
            esc(T.galleryMore) + " (+" + rest + ")</button>"
          : ""));
    },

    timeline: function () {
      if (!C.timeline) return "";
      return section("timeline", C.timeline.label, C.timeline.title,
        '<ul class="timeline">' +
        C.timeline.items.map(function (it) {
          return '<li class="timeline__row">' +
            '<div class="timeline__time">' + esc(it.time) + "</div>" +
            '<div><div class="timeline__title">' + esc(it.title) + "</div>" +
            (it.desc ? '<div class="timeline__desc">' + esc(it.desc) + "</div>" : "") +
            "</div></li>";
        }).join("") +
        "</ul>");
    },

    notice: function () {
      if (!C.notice) return "";
      return section("notice", C.notice.label, C.notice.title,
        '<div class="card">' +
        C.notice.items.map(function (it) {
          return '<div class="notice__item"><p class="notice__title">' + esc(it.title) + "</p>" +
            '<p class="notice__body">' + esc(it.body) + "</p></div>";
        }).join("") +
        "</div>");
    },

    map: function () {
      var p = C.event.place;
      var links = E.mapLinks(p.mapQuery || p.address);
      var frame = p.embed
        ? '<iframe src="https://www.google.com/maps?q=' + encodeURIComponent(p.mapQuery || p.address) +
          '&hl=' + lang + '&z=' + (p.zoom || 16) + '&output=embed" loading="lazy" title="' + esc(T.mapTitle) + '"></iframe>'
        : '<div class="map__pin"><span>📍</span><span>' + esc(p.address) + "</span></div>";

      return section("map", (C.map && C.map.label) || "Location", (C.map && C.map.title) || "오시는 길",
        '<div class="map__frame">' + frame + "</div>" +
        '<div class="card center" style="margin-bottom:12px">' +
        '<p class="info__place">' + esc(p.name) + "</p>" +
        '<p class="info__hall">' + esc(p.address) + "</p>" +
        (p.tel ? '<p class="small muted" style="margin:4px 0 0">' + esc(p.tel) + "</p>" : "") +
        '<button class="btn btn--full" style="margin-top:12px" data-act="copy" data-copy="' +
        esc(p.address) + '">' + esc(T.copyAddress) + "</button>" +
        "</div>" +
        '<div class="btn-row">' +
        '<a class="btn" href="' + links.kakao + '" target="_blank" rel="noopener">' + esc(T.maps.kakao) + "</a>" +
        '<a class="btn" href="' + links.naver + '" target="_blank" rel="noopener">' + esc(T.maps.naver) + "</a>" +
        '<a class="btn" href="' + links.google + '" target="_blank" rel="noopener">' + esc(T.maps.google) + "</a>" +
        "</div>" +
        (p.transport ? '<div class="transport">' + p.transport.map(function (t) {
          return '<div class="transport__item"><span class="transport__label">' + esc(t.label) +
            '</span><span class="transport__desc">' + esc(t.desc) + "</span></div>";
        }).join("") + "</div>" : ""));
    },

    contact: function () {
      if (!C.contact) return "";
      return section("contact", C.contact.label, C.contact.title,
        '<div class="card">' +
        C.contact.people.map(function (p) {
          var tel = String(p.phone).replace(/[^0-9+]/g, "");
          return '<div class="contact__row"><div>' +
            '<div class="contact__role">' + esc(p.role) + "</div>" +
            '<div class="contact__name">' + esc(p.name) + "</div></div>" +
            '<div class="contact__acts">' +
            '<a class="icon-btn" href="tel:' + tel + '" aria-label="' + esc(T.call) + '">📞</a>' +
            '<a class="icon-btn" href="sms:' + tel + '" aria-label="' + esc(T.sms) + '">✉️</a>' +
            "</div></div>";
        }).join("") +
        "</div>");
    },

    accounts: function () {
      if (!C.accounts) return "";
      return section("accounts", C.accounts.label, C.accounts.title,
        lead(C.accounts.desc) +
        C.accounts.groups.map(function (g) {
          return '<div class="accordion"><button class="accordion__head" data-act="accordion" aria-expanded="false">' +
            esc(g.label) + "</button>" +
            '<div class="accordion__body"><div class="card" style="margin-top:8px;padding:4px 14px">' +
            g.items.map(function (a) {
              var full = a.bank + " " + a.number;
              return '<div class="account"><div>' +
                '<div class="account__name">' + esc(a.name) + "</div>" +
                '<div class="account__number">' + esc(full) + "</div></div>" +
                '<button class="copy-btn" data-act="copy" data-copy="' + esc(full) + '">' + esc(T.copy) + "</button>" +
                "</div>";
            }).join("") +
            "</div></div></div>";
        }).join(""));
    },

    rsvp: function () {
      if (!C.rsvp) return "";
      var r = C.rsvp;
      var questions = (r.questions || []).map(function (q) {
        if (q.type === "buttons") {
          return '<div class="rsvp__q">' +
            (q.label ? '<p class="rsvp__q-label">' + esc(q.label) + "</p>" : "") +
            '<div class="rsvp__choices">' +
            q.options.map(function (o) {
              return '<button type="button" class="rsvp__choice" data-q="' + esc(q.name) +
                '" data-value="' + esc(o) + '">' + esc(o) + "</button>";
            }).join("") +
            "</div></div>";
        }
        return '<div class="rsvp__q">' +
          (q.label ? '<p class="rsvp__q-label">' + esc(q.label) + "</p>" : "") +
          '<select class="field" name="q_' + esc(q.name) + '">' +
          q.options.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("") +
          "</select></div>";
      }).join("");

      return section("rsvp", r.label, r.title,
        lead(r.desc) +
        '<form class="stack" id="rsvp-form">' +
        '<div class="rsvp__choices">' +
        r.options.map(function (o, i) {
          return '<button type="button" class="rsvp__choice" data-attend="' + esc(o) + '"' +
            (i === 0 ? ' data-default="1"' : "") + ">" + esc(o) + "</button>";
        }).join("") +
        "</div>" +
        '<input class="field" name="name" placeholder="' + esc(r.nameLabel || T.name) + '" required maxlength="20">' +
        (r.countLabel ? '<input class="field" name="count" type="number" min="1" max="' + (r.maxCount || 99) + '" value="1" placeholder="' +
          esc(r.countLabel) + '">' : "") +
        questions +
        (r.memoLabel ? '<textarea class="field" name="memo" rows="2" placeholder="' +
          esc(r.memoLabel) + '"></textarea>' : "") +
        '<button class="btn btn--point btn--full" type="submit">' + esc(T.submit) + "</button>" +
        "</form>");
    },

    guestbook: function () {
      if (!C.guestbook) return "";
      return section("guestbook", C.guestbook.label, C.guestbook.title,
        '<form class="stack" id="gb-form">' +
        '<input class="field" name="name" placeholder="' + esc(T.gbName) + '" required maxlength="12">' +
        '<textarea class="field" name="message" rows="3" required maxlength="300" placeholder="' +
        esc(C.guestbook.placeholder) + '"></textarea>' +
        '<button class="btn btn--full" type="submit">' + esc(T.gbSubmit) + "</button>" +
        "</form>" +
        '<div class="guestbook__list" data-gb-list></div>');
    },

    footer: function () {
      var f = C.footer || {};
      return '<footer class="footer reveal">' +
        '<p class="footer__mark">' + esc(f.mark || "") + "</p>" +
        '<p class="small muted">' + esc(f.note || "") + "</p>" +
        "</footer>";
    }
  };

  function floatbar() {
    var hasRsvp = C.sections.indexOf("rsvp") !== -1;
    return '<div class="floatbar">' +
      (hasRsvp ? '<button class="btn btn--point" data-act="goto" data-target="sec-rsvp">' +
        esc(C.rsvp.buttonLabel || T.rsvpButton) + "</button>" : "") +
      '<button class="btn" data-act="share">' + esc(T.shareShort) + "</button>" +
      "</div>";
  }

  /* 렌더 */
  function render() {
    // 언어가 하나뿐이어도 { ko: "..." } 형식을 쓸 수 있게 항상 변환한다.
    C = CODES.length ? E.localize(RAW, lang, CODES) : RAW;
    T = E.locale(lang);
    C._start = E.parseDate(C.event.startAt);

    // 날짜가 잘못되면 화면 전체가 NaN 으로 채워지므로 여기서 멈춘다
    if (isNaN(C._start)) {
      app.innerHTML =
        '<section class="section"><h2 class="section__title">설정을 확인해 주세요</h2>' +
        '<p class="center muted small">event.startAt 의 날짜 형식이 올바르지 않습니다.<br>' +
        '"2026-11-14T13:00" 처럼 적어주세요.<br><br>지금 값: ' +
        esc(C.event.startAt) + "</p></section>";
      return;
    }

    if (timer) { clearInterval(timer); timer = null; }
    if (box) { box.destroy(); box = null; }

    document.documentElement.lang = lang;
    document.title = C.documentTitle;
    document.body.className = "theme-" + (C.theme || "ivory");

    app.innerHTML = C.sections.map(function (name) {
      return build[name] ? build[name]() : "";
    }).join("") + floatbar();

    E.reveal();
    countdown();
    rsvp();
    guestbook();
  }

  /* 클릭 처리 */
  function delegate() {
    app.addEventListener("click", function (e) {
      var el = e.target.closest("[data-act], [data-photo], [data-attend], [data-q]");
      if (!el) return;

      if (el.hasAttribute("data-photo")) {
        if (!box) box = E.lightbox(C.gallery.images);
        box.open(+el.getAttribute("data-photo"));
        return;
      }

      // 같은 그룹 안에서 하나만 선택
      if (el.hasAttribute("data-attend")) {
        pick("[data-attend]", el);
        return;
      }
      if (el.hasAttribute("data-q")) {
        pick('[data-q="' + el.getAttribute("data-q") + '"]', el);
        return;
      }

      switch (el.getAttribute("data-act")) {
        case "copy":
          E.copy(el.getAttribute("data-copy"), T.copied, T.copyFailed);
          break;
        case "gallery-more":
          E.$$(".gallery__item.is-hidden", app).forEach(function (b) {
            b.classList.remove("is-hidden");
          });
          el.parentNode.removeChild(el);
          break;
        case "accordion":
          var open = el.parentElement.classList.toggle("is-open");
          el.setAttribute("aria-expanded", open ? "true" : "false");
          break;
        case "share":
          E.share({
            title: C.documentTitle,
            text: String(C.cover.sub || "").replace(/\n/g, " "),
            url: location.href
          }, T.linkCopied);
          break;
        case "goto":
          var target = document.getElementById(el.getAttribute("data-target"));
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          break;
      }
    });
  }

  function pick(selector, el) {
    E.$$(selector, app).forEach(function (b) { b.classList.remove("is-on"); });
    el.classList.add("is-on");
  }

  /* D-day */
  function countdown() {
    var text = E.$("[data-dday-text]", app);
    if (!text) return;
    var nums = {};
    ["days", "hours", "minutes", "seconds"].forEach(function (k) {
      nums[k] = E.$('[data-dday="' + k + '"]', app);
    });

    var cfg = C.calendar || {};
    var name = C.cover.headline.replace(/\n/g, " ");
    var tpl = cfg.ddayText || T.ddayDefault;
    var doneText = cfg.doneText || T.doneDefault;

    timer = E.countdown(C._start, function (t) {
      nums.days.textContent = t.days;
      nums.hours.textContent = E.pad(t.hours);
      nums.minutes.textContent = E.pad(t.minutes);
      nums.seconds.textContent = E.pad(t.seconds);
      text.innerHTML = t.done
        ? esc(doneText)
        : esc(tpl).replace("{name}", esc(name)).replace("{days}", "<b>" + t.days + esc(T.dayUnit) + "</b>");
    });
  }

  /* 참석 여부 */
  function rsvp() {
    var form = E.$("#rsvp-form", app);
    if (!form) return;
    var key = "evite:rsvp:" + C.id;
    var def = E.$("[data-default]", form);
    if (def) def.classList.add("is-on");

    function reset() {
      form.reset();
      E.$$("[data-attend]", form).forEach(function (b) { b.classList.remove("is-on"); });
      if (def) def.classList.add("is-on");
      E.$$("[data-q]", form).forEach(function (b) { b.classList.remove("is-on"); });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var attendEl = E.$("[data-attend].is-on", form);

      var answers = {};
      (C.rsvp.questions || []).forEach(function (q) {
        if (q.type === "buttons") {
          var on = E.$('[data-q="' + q.name + '"].is-on', form);
          answers[q.name] = on ? on.getAttribute("data-value") : null;
        } else {
          answers[q.name] = data.get("q_" + q.name) || null;
        }
      });

      var entry = {
        name: String(data.get("name") || "").trim(),
        attend: attendEl ? attendEl.getAttribute("data-attend") : C.rsvp.options[0],
        count: data.get("count") || 1,
        answers: answers,
        memo: String(data.get("memo") || "").trim(),
        at: Date.now()
      };
      if (!entry.name) { E.toast(T.needName); return; }

      E.store.push(key, entry);
      reset();
      E.toast(T.rsvpThanks);
    });
  }

  /* 방명록 */
  function guestbook() {
    var form = E.$("#gb-form", app);
    if (!form) return;
    var key = "evite:guestbook:" + C.id;
    var listEl = E.$("[data-gb-list]", app);

    function paint() {
      var list = E.store.get(key, []);
      if (!list.length) {
        listEl.innerHTML = '<p class="guestbook__empty">' + esc(T.gbEmpty) + "</p>";
        return;
      }
      listEl.innerHTML = list.slice().reverse().map(function (g) {
        var d = new Date(g.at);
        return '<div class="guestbook__item"><div class="guestbook__meta">' +
          "<span>" + esc(g.name) + "</span><span>" +
          (d.getMonth() + 1) + "." + d.getDate() + "</span></div>" +
          '<p class="guestbook__msg">' + esc(g.message) + "</p></div>";
      }).join("");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var entry = {
        name: String(data.get("name") || "").trim(),
        message: String(data.get("message") || "").trim(),
        at: Date.now()
      };
      if (!entry.name || !entry.message) { E.toast(T.gbNeed); return; }
      E.store.push(key, entry);
      form.reset();
      paint();
      E.toast(T.gbAdded);
    });

    paint();
  }

  /* 언어 */
  function initLang() {
    if (!LANGS) { lang = CODES[0] || "ko"; return; }
    var saved = E.store.get("evite:lang:" + RAW.id, null);
    if (saved && CODES.indexOf(saved) !== -1) { lang = saved; return; }
    // 처음 열면 보는 사람 브라우저 언어에 맞춘다
    var nav = String(navigator.language || "").slice(0, 2).toLowerCase();
    lang = CODES.indexOf(nav) !== -1 ? nav : CODES[0];
  }

  function langSwitch() {
    if (!LANGS) return;
    var wrap = document.createElement("div");
    wrap.className = "langswitch";
    wrap.innerHTML = LANGS.map(function (l) {
      return '<button type="button" lang="' + esc(l.code) + '" data-lang="' + esc(l.code) +
        '" aria-pressed="false">' + esc(l.label) + "</button>";
    }).join("");
    document.body.appendChild(wrap);

    function paint() {
      E.$$("button", wrap).forEach(function (b) {
        var on = b.getAttribute("data-lang") === lang;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang]");
      if (!btn || btn.getAttribute("data-lang") === lang) return;
      lang = btn.getAttribute("data-lang");
      E.store.set("evite:lang:" + RAW.id, lang);
      render();
      paint();
    });

    paint();
  }

  /* 배경음악 */
  function bgm() {
    var audio = document.getElementById("bgm-audio");
    var btn = document.getElementById("bgm-btn");
    if (!audio || !btn || !C.bgm) return;   // 설정이 없으면 음원을 불러오지 않는다
    audio.addEventListener("loadedmetadata", function () { btn.hidden = false; });
    audio.src = C.bgm;
    btn.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(function () { btn.textContent = "🔊"; },
          function () { E.toast(T.bgmBlocked); });
      } else {
        audio.pause();
        btn.textContent = "🔈";
      }
    });
  }

  /* 시작 */
  // 새로고침하면 표지부터 보이게 한다
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  initLang();
  delegate();
  render();
  langSwitch();
  bgm();
})();
