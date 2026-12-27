/* The things people touch: menu, four ways in, the money story, practice phone, one question, the room. */
(function (A) {
  "use strict";
  var t = A.t, e = A.esc, S = A.S, qs = A.qs, qsa = A.qsa, clamp = A.clamp, ramp = A.ramp, mix = A.mix;
  A.on = {};
  A.act = function (name, el, ev) { if (A.on[name]) A.on[name](el, ev); };
  /* swap a few words: the old go up, the new come up */
  var swap = A.swap = function (box, html, done) {
    if (A.isLite() || !box.animate || !box.innerHTML) { box.innerHTML = html; if (done) done(); return; }
    var a = box.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-18px)" }], { duration: 150, easing: "ease-in", fill: "forwards" });
    a.onfinish = function () { box.innerHTML = html; a.cancel(); box.animate([{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "none" }], { duration: 520, easing: A.CSS_EASE }); if (done) done(); };
  };
  function reveal(el) { el.hidden = false; if (!A.isLite() && el.animate) el.animate([{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "none" }], { duration: 620, easing: A.CSS_EASE }); }

  /* ---------- always there ---------- */
  A.chrome = function (w) {
    var r = S.route, up = A.ROUTES[r].in || r, links = ["safe", "schemes", "learn", "check", "workshops", "about"];
    var a = S.age, face = A.AGE_PHOTO[a] || "19-sunrise", disc = '<span class="disc" aria-hidden="true"><i></i></span>';
    var li = function (x) { return "<a " + A.link(x) + (x === up ? ' aria-current="page"' : "") + ">" + e(t(A.ROUTES[x].title)) + "</a>"; };
    var ageB = '<button type="button" class="age-b" data-do="age" aria-label="' + e(t("changeAge")) + '" title="' + e(t("changeAge")) + '">' + '<img src="' + A.file("assets/photos/" + face + "-s.webp") + '" width="140" height="140" alt="">' + "</button>";
    var langB = '<button type="button" class="lang-b" data-do="lang" aria-label="' + A.NAMES[S.lang] + ". " + e(t("changeLang")) + '">' + A.NAMES[S.lang] + "</button>";
    qs(".nav", w).innerHTML = '<a class="brand" ' + A.link("home") + '><img src="' + A.file("assets/logo.webp") + '" width="176" height="159" alt=""><span>' + e(t("brand")) + '</span></a><nav class="links">' + links.map(li).join("") + "</nav>" + ageB +
      '<button type="button" class="say-b" data-do="listen" aria-label="' + e(t("listen")) + '">' + disc + "<span>" + e(t("listenS")) + "</span></button>" + langB + '<button type="button" class="menu-b" data-do="menu" aria-expanded="false">' + e(t("menu")) + "</button>";
    qs(".chrome", w).innerHTML =
      '<div class="menu" role="dialog" aria-modal="true" aria-label="' + e(t("menu")) + '" hidden>' + A.ph("13-flower-field") + '<div class="veil"></div><div class="menu-top"><button type="button" class="menu-x" data-do="menuClose">' + e(t("close")) + '</button></div><nav class="menu-l">' +
      ["home", "safe", "schemes", "money", "learn", "check", "workshops", "about"].map(function (x) { return '<span class="ln"><a class="li" ' + A.link(x) + (x === up ? ' aria-current="page"' : "") + ">" + e(x === "home" ? t("navHome") : t(A.ROUTES[x].title)) + "</a></span>"; }).join("") + '</nav><div class="menu-f">' + ageB + '<button type="button" class="quiet" data-do="age">' + e(t("changeAge")) + '</button></div></div>' +
      '<div class="player"><button type="button" class="player-open" data-do="listen">' + disc + "<span>" + e(t("listen")) + '</span></button><div class="player-box"><button type="button" class="player-go" data-do="listen"><span class="disc" aria-hidden="true"><i></i></span></button><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><button type="button" class="player-stop" data-do="hush">' + e(t("stop")) + '</button></div><p class="player-no" role="status"></p></div>' +
      '<div class="sos"><div class="sos-note paper" hidden><p class="sos-n">1930</p><p>' + e(t("call1")) + "</p><p>" + e(t("callBank")) + "</p><p>" + e(t("callBank2")) + '</p><a class="btn" href="tel:1930"><span>' + e(t("callH")) + '</span></a></div><a class="sos-b" href="tel:1930" data-do="sos">' + A.icon("call") + "<span>" + e(t("bar")) + "</span></a></div>";
    qsa(".nav .ph, .menu .ph", w).forEach(function (p) { A.fit(p); if (!p.closest(".menu")) A.load(p); });
  };
  A.on.lang = function () { A.closeMenu(true); A.hush(); A.askLang(); };
  A.on.age = function () { A.closeMenu(true); A.hush(); A.askAge(); };
  A.on.replay = function () { A.hush(); A.replay(); };
  A.on.listen = function () { A.listen(); };
  A.on.hush = function () { A.hush(); };
  A.on.back = function (el) { A.back(el.getAttribute("data-up")); };
  /* a phone calls at once; a laptop cannot, so it shows the number and what to say */
  A.on.sos = function (el) {
    if (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 760) { location.href = "tel:1930"; return; }
    var n = qs(".sos-note", A.world); if (n.hidden) reveal(n); else n.hidden = true;
  };
  document.addEventListener("click", function (ev) { var n = A.world && qs(".sos-note", A.world); if (n && !n.hidden && !(ev.target.closest && ev.target.closest(".sos, .foot-call"))) n.hidden = true; });
  A.on.menu = function (b) {
    var m = qs(".menu", A.world); m.hidden = false; qsa(".ph", m).forEach(function (p) { A.fit(p); A.load(p); }); document.documentElement.classList.add("held"); b.setAttribute("aria-expanded", "true"); m._by = b;
    if (!A.isLite() && m.animate) { m.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], { duration: 620, easing: A.CSS_EASE }); qsa(".li", m).forEach(function (x, i) { x.animate([{ transform: "translateY(135%)" }, { transform: "none" }], { duration: 800, delay: 160 + i * 55, easing: A.CSS_EASE, fill: "backwards" }); }); }
    qs(".menu-x", m).focus();
  };
  A.closeMenu = function (now) {
    var m = A.world && qs(".menu", A.world); if (!m || m.hidden) return; document.documentElement.classList.remove("held");
    var end = function () { m.hidden = true; }; if (m._by) { m._by.setAttribute("aria-expanded", "false"); if (!now) m._by.focus({ preventScroll: true }); }
    if (now === true || A.isLite() || !m.animate) return end(); m.animate([{ clipPath: "inset(0 0 0% 0)" }, { clipPath: "inset(0 0 100% 0)" }], { duration: 360, easing: A.CSS_EASE }).onfinish = end;
  };
  A.on.menuClose = function () { A.closeMenu(); };

  /* on to what comes next on this page */
  A.on.down = function (b) { var s = b.closest(".sec"), n = s && s.nextElementSibling; if (n) A.scrollTo(n.getBoundingClientRect().top + window.pageYOffset); };
  A.on.part = function (b) { A.jump(b.getAttribute("data-n")); };

  /* ---------- home: film, four ways ---------- */
  A.on.toWays = function () { A.scrollTo(qs("#ways", A.main).getBoundingClientRect().top + window.pageYOffset); };
  A.parts.push(function (m) {
    var f = qs("[data-film]", m); if (!f || window.innerWidth < 1000 || A.isLite() || (navigator.connection && navigator.connection.saveData)) return;
    var go = function () { setTimeout(function () { if (!f.isConnected) return; var v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("aria-hidden", "true"); v.preload = "auto"; v.src = A.file("assets/19-sunrise-loop.mp4"); v.addEventListener("playing", function () { f.classList.add("up"); }); f.appendChild(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }, 1400); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true });
  });
  A.parts.push(function (m) {
    var h = qs("[data-ways]", m); A.panesOn = []; if (!h) return;
    var order = A.waysOrder(), items = order.map(function (k) { var w = A.WAYS[k]; return { photo: w.photo, href: A.href(w.go), attr: ' data-go="' + w.go + '" data-fly="way-' + k + '" data-say="' + e(t(w.h)) + '"', html: '<b class="way-h">' + e(t(w.h)) + '</b><span class="way-p">' + e(t(w.p)) + "</span>" + A.icon("arrow") }; });
    var ps = new A.Panes(h, items, { later: true }); A.panesOn.push(ps); A.off.push(function () { ps.kill(); });
    order.forEach(function (k, i) { A.flyers["way-" + k] = function () { var b = h.getBoundingClientRect(), r = ps.rect(ps.p[i]); return { name: A.WAYS[k].photo, k: "half", rect: { x: b.left + r.x, y: b.top + r.y, w: r.w, h: r.h } }; }; });
    if (!A.isLite() && !A.settled) {                                 /* the first time it is seen, the shutters open */
      ps.p.forEach(function (p, i) { var c = (ps.rest(i) + ps.rest(i + 1)) / 2; p.a = p.b = c; p.z = 1.2; p.t = 0; }); if (ps.x) ps.draw(); else ps.p.forEach(function (p, i) { p.a = ps.rest(i); p.b = ps.rest(i + 1); p.z = 1; p.t = 1; });
      if (ps.x) { var o = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; o.disconnect(); ps.to(function (p, i) { return { a: ps.rest(i), b: ps.rest(i + 1), z: 1, t: 1 }; }, 900, 90); }, { threshold: .22 }); o.observe(h); A.off.push(function () { o.disconnect(); }); }
    }
  });

  /* ---------- pinned scenes: each photograph opens inside the one before ----------
     data-pin holds, for each scene, how far to stay before the next one opens (in screens). */
  var OPEN = .72;
  A.pin = function (sec, stay, o) {
    o = o || {}; var sc = qsa(".sc", sec), n = sc.length, at = [], T = o.lead || 0, wide = !A.tall(), started = false, last = -1, dot = qs(".line-dot", sec), names = qsa(".line button", sec), i;
    for (i = 0; i < n; i++) { at.push(T); T += stay[i] + (i < n - 1 ? OPEN : 0); }                       /* at[i] = where scene i is fully open */
    if (A.isLite()) { sec.classList.add("loose"); sc.forEach(function (s, k) { s._goto = function () { return s.getBoundingClientRect().top + window.pageYOffset; }; if (o.each) o.each(k, 1, 1); }); mark(0); if (names.length) sc.forEach(function (s, k) { A.track(s, function (v) { if (v > .5) mark(k); }, { pass: true }); }); return { goto: function (k) { return sc[k]._goto(); } }; }
    sec.style.height = "calc(" + (T * 100).toFixed(1) + "vh + 100vh)";
    function mark(k) { if (k === last) return; last = k; names.forEach(function (b, j) { if (j === k) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); }); sc.forEach(function (s, j) { s.classList.toggle("on", j === k); }); if (o.now) o.now(k); }
    function y(k) { return sec.getBoundingClientRect().top + window.pageYOffset + (at[k] + Math.min(stay[k], .5) * .5) / T * (sec.offsetHeight - window.innerHeight); }
    sc.forEach(function (s, k) { s._goto = function () { return y(k); }; s._ph = qs(".ph", s); s._in = qs(".sc-in", s); s._sh = qs(".shade", s); });
    A.track(sec, function (v, near) {
      if (!near && started) return; started = true; var P = v * T, cur = 0;
      for (var k = 0; k < n; k++) {
        if (near && !sc[k]._got && P > at[k] - OPEN - .95) { sc[k]._got = true; qsa(".ph", sc[k]).forEach(function (p) { if (!p.closest(".morning")) A.load(p); }); }
        var x = k === 0 ? 1 : ramp(P, at[k] - OPEN, at[k]), ex = A.soft(x), next = k < n - 1 ? ramp(P, at[k + 1] - OPEN, at[k + 1]) : 0, s = sc[k], show = x > 0 && next < 1;
        s.style.opacity = show ? 1 : 0; if (x > .5) cur = k; if (!show) continue;
        var half = (1 - ex) * 50; s.style.clipPath = k === 0 || x >= 1 ? "none" : wide ? "inset(0 " + half.toFixed(3) + "%)" : "inset(" + half.toFixed(3) + "% 0)";
        s._ph.style.transform = "scale(" + (1 + .16 * (1 - ex) + .05 * A.soft(next)).toFixed(4) + ")";
        var inn = k === 0 ? (o.lead ? ramp(P, o.lead * .62, o.lead) : 1) : ramp(x, .5, 1); s._in.style.opacity = Math.min(inn, 1 - ramp(next, 0, .45)); s._in.style.transform = "translate3d(0," + ((1 - A.ease(inn)) * 60 - ramp(next, 0, .6) * 50).toFixed(1) + "px,0)";
        if (o.each) o.each(k, x, next, P, at);
      }
      mark(cur); if (dot) dot.style.transform = "scale" + (wide ? "Y" : "X") + "(" + clamp((cur + (cur < n - 1 ? ramp(P, at[cur], at[cur + 1]) : ramp(P, at[cur], T))) / n + .0001, 0, 1).toFixed(4) + ")";
      if (o.frame) o.frame(P, at);
    });
    sec.addEventListener("focusin", function (ev) { var s = ev.target.closest(".sc"); if (!s) return; var k = sc.indexOf(s); if (k !== last && k > -1) A.scrollTo(y(k), 700); });
    return { goto: y };
  };
  A.on.scene = function (b) { var sec = b.closest("[data-story]"), k = +b.getAttribute("data-n") - 1; A.scrollTo(qsa(".sc", sec)[k]._goto()); };

  A.parts.push(function (m) {
    var sec = qs("[data-story]", m); if (!sec) return;
    var intro = qs(".story-intro", sec), sc = qsa(".sc", sec), device = qs("[data-device]", sec), dawn = qs(".dawn", sec), pr = practice(sc[4], "home");
    A.pin(sec, [.85, .85, .9, 1, 1.35], {
      lead: .6,
      frame: function (P) { var x = ramp(P, .12, .5); intro.style.opacity = 1 - x; intro.style.transform = "translate3d(0," + (-x * 90).toFixed(1) + "px,0)"; intro.style.visibility = x >= 1 ? "hidden" : ""; qs(".line", sec).style.opacity = ramp(P, .3, .6); },
      now: function (k) { pr.ring(k === 4); }
    });
    if (A.isLite()) pr.ring(true);

    /* 1. wipe the notice */
    var no = qs("[data-wipe]", sec), old = qs(".old", no), neu = qs(".new", no), x0 = null, got = 0, done = false, moved = false;
    function cut(v) { got = v; old.style.clipPath = "inset(-20% 0 -20% " + v * 100 + "%)"; neu.style.clipPath = "inset(-20% " + (100 - v * 100) + "% -20% 0)"; }
    function finish() { if (done) return; done = true; no.classList.add("done"); var from = got; A.tween(A.isLite() ? 1 : 700 * (1 - from) + 200, function (x) { cut(mix(from, 1, x)); }).then(function () { found(sc[0]); }); }
    cut(0);
    no.addEventListener("pointerdown", function (ev) { if (done) return; x0 = ev.clientX; moved = false; });
    no.addEventListener("pointermove", function (ev) { if (done || x0 === null) return; var r = old.getBoundingClientRect(); if (Math.abs(ev.clientX - x0) > 5) moved = true; if (moved) { cut(Math.max(got, clamp((ev.clientX - r.left) / r.width, 0, 1))); if (got > .72) finish(); } });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (n) { no.addEventListener(n, function () { x0 = null; }); });
    no.addEventListener("click", function () { finish(); });

    /* 4. where the coin goes */
    var path = qs(".path path", sec), coin = qs(".coin", sec), box = qs(".books", sec);
    A.on.follow = function (b) {
      if (box.classList.contains("gone")) return; box.classList.add("gone"); var L = path.getTotalLength ? path.getTotalLength() : 0, W = box.clientWidth, H = box.clientHeight, sv = qs(".path", sec);
      b.disabled = true;
      A.tween(A.isLite() ? 1 : 1700, function (x) { var q = path.getPointAtLength(L * x); coin.style.transform = "translate3d(" + (q.x / 600 * W) + "px," + (q.y / 420 * H) + "px,0) translate(-50%,-50%)"; sv.style.clipPath = "inset(-6% " + (100 - q.x / 6) + "% -6% -6%)"; }, A.soft).then(function () {
        box.classList.add("there"); found(sc[3]); dawn.classList.add("up");
      });
    };
  });
  function found(s) { s.classList.add("found"); var d = qs(".do", s), n = qs(".done", s); if (d) d.hidden = true; if (n) { reveal(n); n.setAttribute("tabindex", "-1"); } }
  A.on.letter = function (b) {
    var s = b.closest(".sc"), n = +b.getAttribute("data-n"), odd = window.CARD_NAMES[S.lang].odd, d = qs(".do", s); if (s.classList.contains("found")) return;
    if (n !== odd) { b.classList.add("same"); if (!A.isLite() && b.animate) b.animate([{ opacity: 1 }, { opacity: .35 }, { opacity: 1 }], { duration: 500 }); swap(d, e(t("s2Again"))); return; }
    b.classList.add("odd"); var o = qsa(".card.id .card-name > span", s)[odd]; if (o) o.classList.add("odd"); found(s);
  };
  A.on.pack = function (b) {
    if (b.classList.contains("in")) return; b.classList.add("in"); b.disabled = true;
    var s = b.closest(".sc"), bag = qs(".bag.front", s).getBoundingClientRect(), r = b.getBoundingClientRect(), dx = bag.left + bag.width / 2 - r.left - r.width / 2 + (qsa(".sheet.in", s).length - 2) * bag.width * .07, up = bag.top + bag.height * .02 - r.top - r.height * .35, down = bag.top + bag.height * .42 - r.top;
    if (A.isLite() || !b.animate) b.style.transform = "translate(" + dx + "px," + down + "px)";
    else b.animate([{ transform: "none", easing: "cubic-bezier(.3,0,.2,1)" }, { transform: "translate(" + dx + "px," + up + "px)", offset: .5, easing: "cubic-bezier(.5,0,.3,1)" }, { transform: "translate(" + dx + "px," + down + "px)" }], { duration: 900, fill: "forwards" });
    if (qsa(".sheet.in", s).length === 3) setTimeout(function () { found(s); }, A.isLite() ? 0 : 900);
  };

  /* ---------- the practice phone ---------- */
  var KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, ""];
  function clock() { var d = new Date(); return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }
  function face(st) {
    var top = '<div class="stat" aria-hidden="true"><span>' + clock() + '</span><span class="bars"><i></i><i></i><i></i><i></i></span><span class="bat"><i></i></span></div>';
    var two = function (i) { return '<div class="two">' + (i === 2 ? ["bad", "good"] : ["good", "bad"]).map(function (n) { return '<button type="button" class="ans" data-do="pr" data-n="' + n + '">' + e(t("r" + i + n)) + "</button>"; }).join("") + "</div>"; };
    var man = '<span class="av" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zm0 2c-4.500 0-9 2.200-9 5.500V22h18v-2.500c0-3.300-4.500-5.500-9-5.500z"/></svg></span>';
    if (st === 0) return '<div class="scr dark">' + top + '<div class="who">' + man + "<b data-say>" + e(t("unknown")) + "</b><span>" + e(t("incoming")) + '</span></div><div class="keys"><button type="button" data-do="pr" data-n="cut" class="k red">' + A.icon("call") + "<span>" + e(t("r1good")) + '</span></button><button type="button" data-do="pr" data-n="answer" class="k green">' + A.icon("call") + "<span>" + e(t("answer")) + "</span></button></div></div>";
    if (st === 1) return '<div class="scr dark">' + top + '<div class="who small">' + man + "<b>" + e(t("unknown")) + '</b><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></div><p class="talk" data-say>' + e(t("r1")) + "</p>" + two(1) + "</div>";
    if (st === 2) return '<div class="scr light">' + top + '<div class="sms-h">' + man + "<b>" + e(t("unknown")) + "</b><span>" + e(t("r2h")) + '</span></div><p class="bub" data-say>' + e(t("r2")).replace("bit.ly/bill", "<u>bit.ly/bill</u>") + "</p>" + two(2) + "</div>";
    return '<div class="scr pay">' + top + '<p class="pay-h">' + e(t("r3h")) + '</p><p class="pay-t" data-say>' + e(t("r3")) + '</p><div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="pad" aria-hidden="true">' + KEYS.map(function (k) { return "<i>" + k + "</i>"; }).join("") + "</div>" + two(3) + "</div>";
  }
  /* on phones the words and their button sit above the practice phone: it steps down so they never touch */
  function drop(box) { var d = qs("[data-device]", box), last = qs(".prac-t .acts", box) || qs(".prac-t > :last-child", box); if (!d) return; var y = 0; if (A.tall() && last && d.classList.contains("rest")) y = Math.max(0, Math.ceil(last.getBoundingClientRect().bottom + 20 - d.parentElement.getBoundingClientRect().bottom + d.offsetHeight)); d.style.setProperty("--drop", y + "px"); }
  function practice(box, where) {
    var dev = qs("[data-device]", box), scr = qs(".screen", dev), say = qs(".prac-t", box), st = 0, wins = 0, me = { ring: function (on) { dev.classList.toggle("ringing", !!on && st === 0 && !dev.classList.contains("rest")); } }, first = qs(".h2", box);
    function put(s) { st = s; var o = scr.innerHTML; dev.classList.remove("rest"); dev.style.setProperty("--drop", "0px"); if (!o || A.isLite() || !scr.animate) scr.innerHTML = face(s); else { scr.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }).onfinish = function () { this.cancel(); scr.innerHTML = face(s); scr.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 480, easing: A.CSS_EASE }); }; } }
    function words(h, p, acts) { return '<h3 class="h2" data-say>' + e(h) + '</h3><p class="lead" data-say>' + p + "</p>" + (acts ? '<div class="acts">' + acts + "</div>" : ""); }
    var b = function (name, text, cls) { return '<button type="button" class="btn ' + (cls || "") + '" data-do="pr" data-n="' + name + '"><span>' + e(text) + "</span></button>"; };
    function light() { box.style.setProperty("--win", wins / 3); box.setAttribute("data-wins", wins); if (wins === 3) { var d = qs(".morning .ph", box); if (d) { A.fit(d); A.load(d); } } }
    function start() { return words(t("pracH"), e(t("onlyPractice"))); }
    me.go = function (n) {
      if (first) { first.hidden = true; }
      if (n === "answer") { me.ring(false); put(1); st = 1; dev.classList.remove("ringing"); return swap(say, start()); }
      if (n === "cut" || n === "good") { if (st === 0) { dev.classList.remove("ringing"); st = 1; } wins = Math.max(wins, st); light(); dev.classList.add("rest"); return swap(say, words(t("good"), e(t("good" + st)), b("next", t("next"))), function () { drop(box); }); }
      if (n === "bad") { dev.classList.add("rest"); return swap(say, words(t("bad" + st), e(t("notFault")), b("again", t("again"))), function () { drop(box); }); }
      if (n === "again") { put(st); return swap(say, start()); }
      if (n === "next") {
        if (st < 3) { put(st + 1); st += 0; return swap(say, start()); }
        var link = A.address("safe"); dev.classList.add("away"); box.classList.add("ready");
        return swap(say, words(t("ready"), e(t("ready2")), '<a class="btn" target="_blank" rel="noopener" href="' + e(A.wa(t("waPractice") + (link ? "\n" + link : ""))) + '"><span>' + e(t("sharePractice")) + "</span></a>" + b("restart", t("restart"), "ghost")));
      }
      if (n === "restart") { wins = 0; light(); box.classList.remove("ready"); dev.classList.remove("away"); put(0); swap(say, start()); setTimeout(function () { me.ring(true); }, 400); }
    };
    scr.innerHTML = face(0); say.innerHTML = first ? '<p class="lead" data-say>' + e(t("pracH")) + " " + e(t("onlyPractice")) + "</p>" : start(); light(); box._pr = me; return me;
  }
  A.practice = practice;
  A.on.pr = function (b) { var x = b; while (x && !x._pr) x = x.parentElement; if (x) x._pr.go(b.getAttribute("data-n")); };

  /* ---------- one question ---------- */
  A.on.one = function (b) {
    var s = b.closest(".sec"), yes = b.getAttribute("data-n") === "yes"; qsa(".yesno button", s).forEach(function (x) { x.classList.toggle("off", x !== b); x.setAttribute("aria-pressed", x === b); });
    swap(qs(".reply", s), '<p class="lead" data-say>' + e(t(yes ? "oneYes" : "oneNo")) + (yes ? " " + e(t("notFault")) : "") + '</p><div class="acts">' + A.btn(t("oneNext"), A.link("check")) + "</div>");
  };

  /* ---------- the room grows from a window to the full width ---------- */
  A.parts.push(function (m) {
    var s = qs("[data-room]", m); if (!s) return; var w = qs(".room-w", s), im = qs("img", w);
    A.flyers.room = function () { var r = w.getBoundingClientRect(); return { name: "real-workshop", k: "half", rect: { x: r.left, y: r.top, w: r.width, h: r.height } }; };
    if (A.isLite()) return;
    A.track(w, function (v, near) { if (!near) return; var h = w.offsetHeight, vh = window.innerHeight, x = A.soft(ramp(v * (h + vh), vh * .1, vh * .95)), i = 1 - x; w.style.clipPath = "inset(" + (i * 7).toFixed(2) + "% " + (i * 24).toFixed(2) + "% " + (i * 30).toFixed(2) + "%)"; im.style.transform = "scale(" + (1 + i * .1).toFixed(4) + ")"; }, { pass: true });
  });

  /* ---------- inner pages: runs of photographs ---------- */
  A.parts.push(function (m) {
    qsa("[data-pin]", m).forEach(function (sec) {
      var n = qsa(".sc", sec).length, st = +sec.getAttribute("data-pin"), stay = [], i, intro = qs(".story-intro", sec), li = qsa(".topic-l li", sec), line = qs(".line", sec); for (i = 0; i < n; i++) stay.push(st);
      A.pin(sec, stay, {
        lead: intro ? .6 : 0,
        frame: intro ? function (P) { var x = ramp(P, .1, .5); intro.style.opacity = 1 - x; intro.style.transform = "translate3d(0," + (-x * 90).toFixed(1) + "px,0)"; intro.style.visibility = x >= 1 ? "hidden" : ""; if (line) line.style.opacity = ramp(P, .3, .6); } : null,
        now: function (k) { li.forEach(function (x, j) { x.classList.toggle("on", j === k); }); }
      });
    });
    var solo = qs("[data-solo]", m); if (solo) { var pr = practice(solo, "safe"), o = new IntersectionObserver(function (es) { pr.ring(es[0].isIntersecting); }, { threshold: .35 }); o.observe(solo); A.off.push(function () { o.disconnect(); }); }
    qsa("[data-print]", m).forEach(function (f) { if (A.settled || A.isLite()) return f.classList.add("out"); var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); f.classList.add("out"); }, { threshold: .25 }); io.observe(f.parentElement); A.off.push(function () { io.disconnect(); }); });
  });
  A.on.topic = function (b) { A.on.scene({ closest: function () { return b.closest(".story"); }, getAttribute: function () { return b.getAttribute("data-n"); } }); };
  A.on.scene = function (b) { var sec = b.closest(".story"), k = +b.getAttribute("data-n") - 1; A.scrollTo(qsa(".sc", sec)[k]._goto()); };

  /* two layers of photograph: the new one opens over the old like a shutter */
  A.opener = function (sec) {
    var L = [qs(":scope > .ph", sec), qs(":scope > .qb", sec)], run = 0;
    if (!L[1]) { L[1] = document.createElement("div"); L[1].className = "ph qb"; L[1].setAttribute("data-k", "full"); L[1].innerHTML = '<img alt="">'; sec.insertBefore(L[1], L[0].nextSibling); }
    L[1].style.visibility = "hidden";
    return function (name, mid) {
      var a = L[0], b = L[1], id = ++run, wide = !A.tall(), half = false; if (a.getAttribute("data-ph") === name) { if (mid) mid(); return Promise.resolve(); }
      b.setAttribute("data-ph", name); A.fit(b); A.load(b); var im = b.firstElementChild; b.classList.add("up"); b.style.zIndex = 1; a.style.zIndex = 0; b.style.clipPath = wide ? "inset(0 50%)" : "inset(50% 0)";
      var ready = im.decode ? Promise.race([im.decode().catch(function () {}), new Promise(function (ok) { setTimeout(ok, 500); })]) : Promise.resolve();
      return ready.then(function () { if (id !== run) return; b.style.visibility = ""; return A.tween(A.isLite() ? 1 : 760, function (x, r) { if (id !== run) return; var h = (1 - x) * 50; b.style.clipPath = wide ? "inset(0 " + h + "%)" : "inset(" + h + "% 0)"; b.style.transform = "scale(" + (1.14 - .14 * x) + ")"; if (!half && r > .3) { half = true; if (mid) mid(); } }); }).then(function () { if (id !== run) return; b.style.clipPath = "none"; a.style.visibility = "hidden"; L = [b, a]; });
    };
  };

  /* ---------- stay safe ---------- */
  A.on.lost = function (b) {
    var box = qs(".lostq", A.main), n = b.getAttribute("data-n"),  back = '<button type="button" class="btn ghost" data-do="lost" data-n="ask"><span>' + e(t("back")) + "</span></button>";
    box.closest(".sec").classList.toggle("told", n !== "ask");
    if (n === "ask") return swap(box, A.lostAsk(false).replace(/data-rise/g, ""), null);
    if (n === "yes") return swap(box, '<h1 class="h1" data-say>' + e(t("callH")) + '</h1><p class="lead" data-say>' + e(t("call1")) + '</p><div class="acts"><a class="btn big" href="tel:1930" data-do="sos">' + A.icon("call") + "<span>1930</span></a></div><p class=\"hq\" data-say>" + e(t("callBank")) + '</p><p class="lead" data-say>' + e(t("callBank2")) + '</p><div class="acts">' + back + "</div>");
    swap(box, '<h1 class="h1" data-say>' + e(t("tellH")) + '</h1><p class="lead" data-say>' + e(t("tell1")) + '</p><div class="acts"><button type="button" class="btn" data-do="toPractice"><span>' + e(t("practise")) + "</span></button>" + back + "</div>");
  };
  A.on.toPractice = function () { A.jump("practice"); };

  /* ---------- schemes: the photograph behind follows the row ---------- */
  A.parts.push(function (m) {
    var g = qs("[data-groups]", m); if (!g) return; var bg = qsa(".gph", g);
    function show(r) { var p = r.getAttribute("data-photo"), b = bg.filter(function (x) { return x.getAttribute("data-g") === p; })[0]; if (b) bg.forEach(function (x) { x.classList.toggle("up", x === b); if (x === b) { var ph = qs(".ph", x); A.fit(ph); A.load(ph); } }); }
    qsa(".row", g).forEach(function (r) { r.addEventListener("pointerenter", function () { show(r); }); r.addEventListener("focus", function () { show(r); }); });
  });

  /* ---------- my money did not come: the slip opens here ---------- */
  A.parts.push(function (m) { var s = qs("[data-asks]", m); if (s) s._open = A.opener(s); });
  A.on.stuck = function (b) {
    var s = b.closest(".asks"), k = b.getAttribute("data-n"), x = window.SCHEMES.stuck[k], tray = qs(".tray", s), v = A.toSlip("money-" + k, x, b.textContent.trim(), "", "money"), was = b.getAttribute("aria-expanded") === "true";
    qsa(".askb", s).forEach(function (o) { o.setAttribute("aria-expanded", "false"); }); if (was) { tray.hidden = true; return; } b.setAttribute("aria-expanded", "true");
    if (A.tall()) b.parentElement.appendChild(tray); tray.hidden = false; tray.innerHTML = '<div class="slot-w"><i class="slit"></i><div class="feed">' + A.slip(v) + '</div></div><div class="acts">' + A.slipActs(v) + "</div>"; s._open(x.photo);
    var f = qs(".feed", tray); void f.offsetHeight; requestAnimationFrame(function () { requestAnimationFrame(function () { f.classList.add("out"); }); }); if (A.tall()) setTimeout(function () { A.scrollTo(b.getBoundingClientRect().top + window.pageYOffset - 78, 600); }, 60);
  };

  /* ---------- learn ---------- */
  var IN = function (n) { return "₹" + n.toLocaleString("en-IN"); };
  A.parts.push(function (m) {
    var s = qs("[data-save]", m); if (!s) return; var r = qs("input", s), amt = qs(".amt", s), sum = qs(".sum", s), mist = qs(".mistw", s), shown = 3650, run = 0;
    function set(jump) { var v = +r.value, to = v * 365, from = shown, id = ++run; amt.textContent = IN(v); r.setAttribute("aria-valuetext", IN(v) + " " + t("perDay") + ", " + IN(to) + " " + t("perYear")); mist.style.opacity = 1 - (v - 10) / 90; r.style.setProperty("--v", (v - 10) / 90); if (jump) return; A.tween(A.isLite() ? 1 : 520, function (x) { if (id !== run) return; shown = Math.round(mix(from, to, x)); sum.textContent = IN(shown); }); }
    r.addEventListener("input", function () { set(); }); s._set = function (d) { r.value = clamp(+r.value + d, 10, 100); set(); }; set(true);
  });
  A.on.less = function (b) { b.closest("[data-save]")._set(-10); }; A.on.more = function (b) { b.closest("[data-save]")._set(10); };
  A.on.lq = function (b) { var s = b.closest(".lesson-q"), ok = b.getAttribute("data-n") === s.getAttribute("data-ok"); qsa(".yesno button", s).forEach(function (x) { x.classList.toggle("off", x !== b); x.setAttribute("aria-pressed", x === b); }); swap(qs(".reply", s), '<p class="lead" data-say>' + e(b.getAttribute(ok ? "data-good" : "data-bad")) + "</p>"); };

  /* ---------- check yourself ---------- */
  var TRAPS = [["pay", 1, "06-neon-street"], ["call", 1, "17-crowd-blur"], ["poster", 1, "18-lane-bw"], ["sms", 1, "02-street-taxi"], ["call", 1, "01-city-night"], ["sms", 1, "03-market-light"], ["sign", 0, "11-heritage-door"], ["receipt", 0, "16-rain-taxi"]], WHERE = ["34-mechanic-smiling", "18-lane-bw", "11-heritage-door", "15-coin-macro", "01-city-night", "16-rain-taxi"];
  function thing(i) {
    var k = TRAPS[i][0], tx = e(t("t" + (i + 1))).replace("bit.ly/bill", "<u>bit.ly/bill</u>"), top = '<div class="stat" aria-hidden="true"><span>' + clock() + '</span><span class="bars"><i></i><i></i><i></i><i></i></span><span class="bat"><i></i></span></div>', man = '<span class="av" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zm0 2c-4.500 0-9 2.200-9 5.500V22h18v-2.500c0-3.300-4.500-5.500-9-5.500z"/></svg></span>', dev = function (x) { return '<div class="device mini"><div class="screen">' + x + '</div><i class="cam"></i><i class="glass"></i></div>'; };
    if (k === "call") return dev('<div class="scr dark">' + top + '<div class="who small">' + man + "<b>" + e(t("unknown")) + '</b><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></div><p class="talk" data-say>' + tx + "</p></div>");
    if (k === "sms") return dev('<div class="scr light">' + top + '<div class="sms-h">' + man + "<b>" + e(t("unknown")) + "</b><span>" + e(t("r2h")) + '</span></div><p class="bub" data-say>' + tx + "</p></div>");
    if (k === "pay") return dev('<div class="scr pay">' + top + '<p class="pay-h">' + e(t("r3h")) + '</p><p class="pay-t" data-say>' + tx + '</p><div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="pad" aria-hidden="true">' + KEYS.map(function (q) { return "<i>" + q + "</i>"; }).join("") + "</div></div>");
    return '<div class="paper board ' + k + '">' + (k === "poster" ? "" : '<p class="card-h">' + e(t("t" + (i + 1) + "a")) + "</p>") + '<p class="board-t" data-say>' + tx + "</p>" + (k === "receipt" ? '<i class="rule"></i><i class="rule"></i><i class="rule short"></i>' : "") + "</div>";
  }
  function huge(a) { return '<div class="yesno">' + a.map(function (x) { return '<button type="button" data-do="qz" data-n="' + x[0] + '">' + e(x[1]) + "</button>"; }).join("") + "</div>"; }
  A.parts.push(function (m) {
    qsa("[data-quiz]", m).forEach(function (s) {
      var kind = s.getAttribute("data-quiz"), box = qs(".qz", s), open = A.opener(s), i = -1, ans = {}, count = function (n) { return '<p class="count" aria-label="' + (i + 1) + " / " + n + '"><span>' + (i + 1) + " / " + n + '</span><i><i style="transform:scaleX(' + (i + 1) / n + ')"></i></i></p>'; };
      var link = A.address("check"), put = function (h, ph, c) { var off = s.getBoundingClientRect().top; if (Math.abs(off) > 30) A.scrollTo(off + window.pageYOffset, 500); open(ph, function () { swap(box, h, function () { box.className = "qz " + (c || ""); s.classList.toggle("going", !!c); var f = qs("button,a", box); if (f && document.activeElement === document.body) f.focus({ preventScroll: true }); }); }); };
      function ask() {
        if (kind === "trap") put('<div class="qz-t">' + count(8) + '<div class="qz-a">' + huge([["trap", t("trap")], ["real", t("real")]]) + '</div></div><div class="qz-o">' + thing(i) + "</div>", TRAPS[i][2], "two-up");
        else put(count(6) + '<h2 class="h2" data-say>' + e(t("q" + (i + 1))) + "</h2>" + huge([["yes", t("yes")], ["no", t("no")]]), WHERE[i], "plain-q");
      }
      s._go = function (n, b) {
        if (n === "start") { i = 0; ans = {}; A.scrollTo(s.getBoundingClientRect().top + window.pageYOffset, 400); return ask(); }
        if (n === "again") { i = -1; return put((kind === "trap" ? A.trapStart() : A.whereStart()).replace(/data-rise|data-in/g, ""), kind === "trap" ? "25-women-in-field" : "36-shopkeeper"); }
        if (n === "next") { i++; if (i < (kind === "trap" ? 8 : 6)) return ask(); return end(); }
        if (kind === "trap") { var ok = (n === "trap") === !!TRAPS[i][1]; qs(".qz-o", box).classList.add("dim"); return swap(qs(".qz-a", box), '<h2 class="h2" data-say>' + e(t(ok ? "right" : "notQuite")) + '</h2><p class="lead verdict" data-say><b>' + e(t(TRAPS[i][1] ? "trap" : "real")) + ".</b> " + e(t("t" + (i + 1) + "y")) + '</p><div class="acts"><button type="button" class="btn" data-do="qz" data-n="next"><span>' + e(t("next")) + "</span></button></div>", function () { var f = qs(".qz-a button", box); if (f) f.focus({ preventScroll: true }); }); }
        ans["q" + (i + 1)] = n; qsa(".yesno button", box).forEach(function (x) { x.classList.toggle("off", x !== b); }); setTimeout(function () { s._go("next"); }, A.isLite() ? 0 : 260);
      };
      function end() {
        if (kind === "trap") return put('<h2 class="h1" data-say>' + br(t("spotH")) + '</h2><div class="acts"><a class="btn" target="_blank" rel="noopener" href="' + e(A.wa(t("waCheck") + (link ? "\n" + link : ""))) + '"><span>' + e(t("sharePractice")) + '</span></a><button type="button" class="btn ghost" data-do="toWhere"><span>' + e(t("whereH").replace("\n", " ")) + '</span></button><button type="button" class="btn ghost" data-do="qz" data-n="again"><span>' + e(t("restart")) + "</span></button></div>", "09-bridge-sunrise", "won");
        var F = window.SCHEMES.finder, k = F.order.filter(function (q) { return ans[q] === F.stuckWhen[q]; })[0] || "none", x = F[k], v = A.toSlip("next-step", x, A.p(x.title), "", "check");
        put('<div class="slip-t"><h2 class="h2" data-say>' + e(t("oneStep")) + '</h2><p class="lead" data-say>' + e(t("rules")) + '</p><div class="acts">' + A.slipActs(v) + '<button type="button" class="btn ghost" data-do="qz" data-n="again"><span>' + e(t("restart")) + '</span></button></div></div><div class="slot-w"><i class="slit"></i><div class="feed">' + A.slip(v) + "</div></div>", x.photo === WHERE[5] ? "12-hands-red" : x.photo, "slip-q");
        setTimeout(function () { var f = qs(".feed", box); if (f) f.classList.add("out"); }, A.isLite() ? 30 : 760);
      }
    });
  });
  var br = function (s) { return e(s).replace(/\n/g, "<br>"); };
  A.on.qz = function (b) { b.closest("[data-quiz]")._go(b.getAttribute("data-n"), b); };
  A.on.toWhere = function () { A.jump("where"); };

  /* ---------- workshops: the invitation ---------- */
  A.parts.push(function (m) {
    var f = qs("[data-form]", m); if (!f) return;
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); var bad = null, val = {}; ["name", "area", "who"].forEach(function (k) { var i = qs("#" + k, f), v = i.value.trim(), n = qs("#" + k + "-n", f); val[k] = v; n.hidden = !!v; if (v) { i.removeAttribute("aria-invalid"); i.removeAttribute("aria-describedby"); } else { i.setAttribute("aria-invalid", "true"); i.setAttribute("aria-describedby", k + "-n"); if (!bad) bad = i; } });
      if (bad) return bad.focus();
      var to = "krishay@chemicolour.net", sub = t("mailSubject"), body = t("mailBody").replace("{name}", function () { return val.name; }).replace("{area}", function () { return val.area; }).replace("{who}", function () { return val.who; }), w = qs(".note-w", m), E = encodeURIComponent; f._text = to + "\n" + sub + "\n\n" + body;
      w.innerHTML = '<div class="slot-w"><i class="slit"></i><div class="feed"><div class="paper slip letter"><p class="slip-s">' + e(t("sendTo")) + '</p><p class="to">' + to + "</p><h3>" + e(sub) + '</h3><p class="body">' + e(body) + '</p></div></div></div><div class="acts"><a class="btn" target="_blank" rel="noopener" href="' + e("https://mail.google.com/mail/?view=cm&fs=1&to=" + E(to) + "&su=" + E(sub) + "&body=" + E(body)) + '"><span>' + e(t("openGmail")) + '</span></a><a class="btn ghost" href="' + e("mailto:" + to + "?subject=" + E(sub) + "&body=" + E(body.replace(/\n/g, "\r\n"))) + '"><span>' + e(t("openMail")) + '</span></a><button type="button" class="btn ghost" data-do="copy"><span>' + e(t("copyMsg")) + "</span></button></div>";
      var fd = qs(".feed", w); void fd.offsetHeight; setTimeout(function () { fd.classList.add("out"); }, 40); A.measure(); setTimeout(function () { A.show(w, 700); }, 80);
    });
  });
  A.on.copy = function (b) {
    var tx = qs("[data-form]", A.main)._text, ok = function () { b.classList.add("ok"); qs("span", b).textContent = t("copied"); setTimeout(function () { if (b.isConnected) { b.classList.remove("ok"); qs("span", b).textContent = t("copyMsg"); } }, 4000); };
    var old = function () { var a = document.createElement("textarea"); a.value = tx; a.style.cssText = "position:fixed;top:0;opacity:0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (x) { /* nothing else to try */ } a.remove(); ok(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tx).then(ok, old); else old();
  };

  /* ---------- the team ---------- */
  A.on.dep = function (b) {
    var s = b.closest("[data-team]"), d = b.getAttribute("data-n"), T = qsa(".mate", s), was = T.map(function (x) { return x.hidden ? null : x.getBoundingClientRect(); }), h = window.innerHeight;
    qsa(".filter button", s).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    T.forEach(function (x) { x.hidden = d !== "all" && (" " + x.getAttribute("data-d") + " ").indexOf(" " + d + " ") < 0; }); qsa(".dep", s).forEach(function (x) { x.hidden = d !== "all"; }); A.measure();
    if (A.isLite()) return; T.forEach(function (x, i) { if (x.hidden || !x.animate) return; var r = x.getBoundingClientRect(), o = was[i]; if (r.top > h * 1.5 || r.bottom < -h) return; if (o) x.animate([{ transform: "translate(" + (o.left - r.left) + "px," + clamp(o.top - r.top, -h, h) + "px)" }, { transform: "none" }], { duration: 760, easing: A.CSS_EASE }); else x.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 140, easing: A.CSS_EASE, fill: "backwards" }); });
  };
  A.on.mate = function (b) {
    var d = document.createElement("div"), pic = qs(".pic", b), r = pic.getBoundingClientRect(); d.className = "zoom"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", qs("b", b).textContent);
    d.innerHTML = '<div class="veil"></div><div class="zoom-in"><span class="pic" style="' + e(pic.getAttribute("style")) + '"></span><p class="h2">' + e(qs("b", b).textContent) + '</p><p class="lead">' + e(qsa("span", b)[1].textContent) + '</p><button type="button" class="btn ghost"><span>' + e(t("close")) + "</span></button></div>"; A.host.appendChild(d); document.documentElement.classList.add("held");
    var p = qs(".pic", d), z = p.getBoundingClientRect(), from = { transform: "translate(" + (r.left + r.width / 2 - z.left - z.width / 2) + "px," + (r.top + r.height / 2 - z.top - z.height / 2) + "px) scale(" + r.width / z.width + ")" }; if (!A.isLite() && p.animate) p.animate([from, { transform: "none" }], { duration: 620, easing: A.CSS_EASE });
    var shut = function () { document.removeEventListener("keydown", key, true); document.documentElement.classList.remove("held"); b.focus({ preventScroll: true }); if (A.isLite() || !p.animate) return d.remove(); d.classList.add("bye"); p.animate([{ transform: "none" }, from], { duration: 420, easing: A.CSS_EASE, fill: "forwards" }).onfinish = function () { d.remove(); }; }, key = function (ev) { if (ev.key === "Escape") { ev.stopPropagation(); shut(); } if (ev.key === "Tab") { ev.preventDefault(); qs("button", d).focus(); } };
    d.addEventListener("click", shut); document.addEventListener("keydown", key, true); qs("button", d).focus({ preventScroll: true });
  };

  /* ---------- save the slip as a picture, drawn on this phone only ---------- */
  A.on.picture = function (b) { var v = JSON.parse(b.getAttribute("data-v")); A.savePicture(v, function (ok) { if (ok) { b.classList.add("ok"); qs("span", b).textContent = t("saved"); } }); };
  A.savePicture = function (v, done) {
    var W = 1080, H = 1350, M = 72, body = S.lang === "bn" ? '"Hind Siliguri", sans-serif' : '"Hind", "Hind Siliguri", sans-serif', head = '"Anek L", "Anek", "Anek D", sans-serif', img = new Image(), logo = new Image(), left = 2, all = v.h + v.rows.map(function (r) { return r.label + r.text; }).join("");
    function got() { if (--left) return; var F = document.fonts; if (!F || !F.load) return draw(1, true); Promise.all([F.load("600 40px " + body, all), F.load("500 40px " + body, all), F.load("600 60px " + head, all)]).then(function () { draw(1, true); }, function () { draw(1, true); }); }
    img.onload = logo.onload = got; img.onerror = function () { img = null; got(); }; logo.onerror = function () { logo = null; got(); }; img.src = A.file("assets/photos/" + v.photo + "-h.webp"); logo.src = A.file("assets/logo.png");
    function draw(k, pics) {
      var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var x = cv.getContext("2d"), y, ph = Math.round(400 * k), foot = H - 176;
      function text(str, size, weight, color, l, lead, fam) { size = Math.round(size * k); x.font = weight + " " + size + "px " + (fam || body); x.fillStyle = color; x.textBaseline = "alphabetic"; var w = str.split(" "), line = "", i, n; for (i = 0; i <= w.length; i++) { n = line ? line + " " + w[i] : w[i]; if (i === w.length || (line && x.measureText(n).width > W - l - M)) { y += size * lead; x.fillText(line, l, y); line = w[i]; } else line = n; } y += size * .35; }
      x.fillStyle = "#fffaf3"; x.fillRect(0, 0, W, H);
      if (pics && img) { var f = A.PHOTOS[v.photo].w, s = Math.max(W / img.width, ph / img.height), dw = img.width * s, dh = img.height * s; x.drawImage(img, clamp(W / 2 - f[0] * dw, W - dw, 0), clamp(ph * .46 - f[1] * dh, ph - dh, 0), dw, dh); x.fillStyle = "#fffaf3"; x.fillRect(0, ph, W, H - ph); } else { x.fillStyle = "#6b1a28"; x.fillRect(0, 0, W, ph / 4); ph = ph / 4; }
      y = ph + 22 * k; text(v.h, 70, 600, "#1d1210", M, 1.2, head); if (v.line) text(v.line, 38, 500, "#1d1210", M, 1.32);
      v.rows.forEach(function (r) { y += 14 * k; x.fillStyle = "#d8cbbc"; x.fillRect(M, y, W - 2 * M, 2); y += 4 * k; text(r.label, 32, 600, "#93371f", M, 1.3); text(r.text, 45, 600, "#1d1210", M, 1.26); if (r.small) text(r.small, 32, 500, "#1d1210", M, 1.25); });
      if (v.after) { y += 12 * k; text(v.after, 38, 600, "#1d1210", M, 1.28); } if (y > foot - 10 && k > .6) return draw(k - .05, pics);
      x.fillStyle = "#6b1a28"; x.fillRect(0, foot, W, H - foot); x.fillStyle = "#fffaf3"; x.fillRect(M, foot + 26, 124, 124); if (pics && logo) x.drawImage(logo, M + 8, foot + 34, 108, 108 * logo.height / logo.width); var keep = k; k = 1; y = foot + 14; text(t("free"), 36, 600, "#fffaf3", M + 152, 1.3); text(t("bar"), 34, 500, "#fffaf3", M + 152, 1.2); k = keep;
      try { if (A.onPicture) A.onPicture(cv); cv.toBlob(function (b) { var u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = "artha-sahayak-" + v.id + ".png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 20000); if (done) done(true); }, "image/png"); }
      catch (err) { if (pics) draw(1, false); else if (done) done(false); }         /* opened as a loose file, photos may not go into the picture */
    }
  };
})(window.AS);
