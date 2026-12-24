// 여러 곳에서 함께 쓰는 함수들. window.Evite 로 꺼내 쓴다.

(function (global) {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* 토스트 */
  var toastTimer = null;
  function toast(message) {
    var el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    // 리플로우를 강제해야 연속 호출에도 트랜지션이 다시 걸린다
    void el.offsetWidth;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-on"); }, 1800);
  }

  /* 클립보드 */
  function copy(text, okMessage, failMessage) {
    var done = function () { toast(okMessage || "복사되었습니다"); };
    var fail = failMessage || "복사에 실패했습니다";
    if (navigator.clipboard && global.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done, fail); });
    } else {
      fallback(text, done, fail);
    }
  }

  function fallback(text, done, failMessage) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); }
    catch (e) { toast(failMessage); }
    document.body.removeChild(ta);
  }

  /* 공유 */
  function share(data, copiedMessage) {
    if (navigator.share) {
      navigator.share(data).catch(function () { /* 사용자가 취소한 경우 */ });
    } else {
      copy(location.href, copiedMessage || "링크가 복사되었습니다");
    }
  }

  /* 스크롤 등장 */
  function reveal() {
    var items = $$(".reveal");
    if (!("IntersectionObserver" in global)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 언어 */
  // 없는 언어는 ko 로 대체
  function locale(code) {
    var packs = global.EviteLocales || {};
    return packs[code] || packs.ko;
  }

  // { ko: "...", ja: "..." } 를 현재 언어의 값으로 바꾼다.
  // 키가 전부 언어 코드인 객체만 언어별 값으로 본다.
  function localize(node, code, codes) {
    if (node instanceof Date) return node;
    if (Array.isArray(node)) {
      return node.map(function (n) { return localize(n, code, codes); });
    }
    if (node && typeof node === "object") {
      var keys = Object.keys(node);
      // languages 에서 뺀 언어가 값에 남아 있어도 알아본다
      var isText = keys.length > 0 && keys.every(function (k) {
        return codes.indexOf(k) !== -1 || /^[a-z]{2}$/.test(k);
      });
      if (isText) {
        if (node[code] !== undefined) return node[code];
        return node[codes[0]] !== undefined ? node[codes[0]] : node[keys[0]];
      }
      var out = {};
      keys.forEach(function (k) { out[k] = localize(node[k], code, codes); });
      return out;
    }
    return node;
  }

  /* 날짜 */

  function parseDate(iso) {
    // "2026-11-14T13:00" 을 UTC 로 해석하지 않도록 직접 파싱한다.
    // 뒤에 "+09:00" 처럼 시간대를 붙이면 그 값을 그대로 쓴다.
    var s = String(iso || "").trim();
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?(Z|[+-]\d{2}:?\d{2})?$/.exec(s);
    if (!m) return new Date(s);
    if (m[6]) return new Date(s.replace(" ", "T"));
    return new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
  }

  function formatDate(date, pack) {
    var h = date.getHours();
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return {
      full: pack.date(date),
      weekday: pack.weekday(date.getDay()),
      time: pack.time(h12, date.getMinutes(), h >= 12),
      dot: date.getFullYear() + ". " + pad(date.getMonth() + 1) + ". " + pad(date.getDate())
    };
  }

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* D-day 카운트다운 */
  function countdown(target, onTick) {
    function tick() {
      var diff = target - new Date();
      if (diff < 0) diff = 0;
      var sec = Math.floor(diff / 1000);
      onTick({
        days: Math.floor(sec / 86400),
        hours: Math.floor(sec / 3600) % 24,
        minutes: Math.floor(sec / 60) % 60,
        seconds: sec % 60,
        done: diff === 0
      });
    }
    tick();
    return setInterval(tick, 1000);
  }

  /* 달력 */
  function calendar(date, pack) {
    var year = date.getFullYear();
    var month = date.getMonth();
    var first = new Date(year, month, 1).getDay();
    var last = new Date(year, month + 1, 0).getDate();
    var cells = [];
    var i;
    for (i = 0; i < first; i++) cells.push(null);
    for (i = 1; i <= last; i++) cells.push(i);
    while (cells.length % 7 !== 0) cells.push(null);

    var html = '<div class="cal"><div class="cal__head">' +
      pack.weekdaysShort.map(function (w, idx) {
        return '<span class="cal__wd' + (idx === 0 ? " is-sun" : "") + '">' + w + "</span>";
      }).join("") +
      '</div><div class="cal__grid">' +
      cells.map(function (day, idx) {
        if (day === null) return '<span class="cal__day is-empty"></span>';
        var cls = "cal__day";
        if (idx % 7 === 0) cls += " is-sun";
        if (day === date.getDate()) cls += " is-target";
        return '<span class="' + cls + '">' + day + "</span>";
      }).join("") +
      "</div></div>";
    return html;
  }

  /* 지도 링크 */
  function mapLinks(query) {
    var q = encodeURIComponent(query);
    return {
      kakao: "https://map.kakao.com/?q=" + q,
      naver: "https://map.naver.com/p/search/" + q,
      google: "https://www.google.com/maps/search/?api=1&query=" + q
    };
  }

  /* 캘린더(.ics) 파일 */
  function icsHref(opts) {
    var fmt = function (d) {
      return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" +
        pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + "00Z";
    };
    var end = new Date(opts.start.getTime() + (opts.durationMinutes || 120) * 60000);
    var lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//E-vite//KO",
      "BEGIN:VEVENT",
      "UID:" + Date.now() + "@e-vite",
      "DTSTAMP:" + fmt(new Date()),
      "DTSTART:" + fmt(opts.start),
      "DTEND:" + fmt(end),
      "SUMMARY:" + opts.title,
      "LOCATION:" + (opts.location || ""),
      "END:VEVENT", "END:VCALENDAR"
    ];
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
  }

  /* 로컬 저장소 */
  // 서버가 없어서 브라우저에 저장. 이 두 함수만 API 호출로 바꾸면 된다.
  var store = {
    get: function (key, fallbackValue) {
      try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallbackValue;
      } catch (e) { return fallbackValue; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    },
    push: function (key, entry) {
      var list = this.get(key, []);
      list.push(entry);
      this.set(key, list);
      return list;
    }
  };

  /* 갤러리 라이트박스 */
  function lightbox(sources) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML =
      '<button class="lightbox__close" aria-label="닫기">&times;</button>' +
      '<button class="lightbox__nav lightbox__nav--prev" aria-label="이전">&#8249;</button>' +
      '<img alt="">' +
      '<button class="lightbox__nav lightbox__nav--next" aria-label="다음">&#8250;</button>' +
      '<div class="lightbox__count"></div>';
    document.body.appendChild(box);

    var img = $("img", box);
    var count = $(".lightbox__count", box);
    var index = 0;

    function render() {
      img.src = sources[index];
      count.textContent = index + 1 + " / " + sources.length;
    }
    function open(i) { index = i; render(); box.classList.add("is-on"); }
    function close() { box.classList.remove("is-on"); }
    function move(step) {
      index = (index + step + sources.length) % sources.length;
      render();
    }

    $(".lightbox__close", box).addEventListener("click", close);
    $(".lightbox__nav--prev", box).addEventListener("click", function (e) { e.stopPropagation(); move(-1); });
    $(".lightbox__nav--next", box).addEventListener("click", function (e) { e.stopPropagation(); move(1); });
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    function onKey(e) {
      if (!box.classList.contains("is-on")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    }
    document.addEventListener("keydown", onKey);

    function destroy() {
      document.removeEventListener("keydown", onKey);
      if (box.parentNode) box.parentNode.removeChild(box);
    }

    // 모바일 스와이프
    var startX = null;
    box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
      startX = null;
    });

    return { open: open, close: close, destroy: destroy };
  }

  global.Evite = {
    $: $, $$: $$,
    toast: toast, copy: copy, share: share,
    reveal: reveal,
    locale: locale, localize: localize,
    parseDate: parseDate, formatDate: formatDate, pad: pad,
    countdown: countdown, calendar: calendar,
    mapLinks: mapLinks, icsHref: icsHref,
    store: store, lightbox: lightbox
  };
})(window);
