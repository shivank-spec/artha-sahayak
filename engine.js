/* Artha Sahayak: the engine. Photographs, shutters, page changes, scroll and Listen.
   Plain JavaScript, no libraries. Words are in copy.js, facts in schemes.js,
   pages in pages.js, the things people touch in parts.js. */
(function (root) {
  "use strict";
  var A = root.AS = { pages: {}, parts: [] }, D = document, H = D.documentElement;
  A.LANGS = ["bn", "hi", "en"]; A.NAMES = { bn: "বাংলা", hi: "हिंदी", en: "English" };
  A.AGES = ["teen", "young", "adult", "senior"];

  /* ---------- small helpers ---------- */
  var qs = A.qs = function (s, r) { return (r || D).querySelector(s); };
  var qsa = A.qsa = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  A.esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var clamp = A.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var ramp = A.ramp = function (v, a, b) { return clamp((v - a) / (b - a), 0, 1); };
  var mix = A.mix = function (a, b, t) { return a + (b - a) * t; };
  A.S = { lang: "bn", age: "", route: "home" };
  A.t = function (k) { var w = root.WORDS[k]; return w ? w[A.LANGS.indexOf(A.S.lang)].replace("1930-এ", "1930-\u2060এ") : k; };   /* keep 1930-এ on one line */
  A.p = function (o) { return o ? o[A.S.lang] : ""; };              /* pick from {bn, hi, en} */

  /* the one curve everything moves on: cubic-bezier(.22, 1, .36, 1) */
  function bez(x) { var a = 0, b = 1, t = x, i, cx; for (i = 0; i < 14; i++) { cx = 3 * (1 - t) * (1 - t) * t * 0.22 + 3 * (1 - t) * t * t * 0.36 + t * t * t; if (cx < x) a = t; else b = t; t = (a + b) / 2; } return 3 * (1 - t) * (1 - t) * t * 1 + 3 * (1 - t) * t * t * 1 + t * t * t; }
  var EASE = A.ease = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : bez(x); };
  A.soft = function (x) { return x * x * (3 - 2 * x); };
  A.CSS_EASE = "cubic-bezier(.22,1,.36,1)";

  var q = new URLSearchParams(location.search), nav = root.navigator;
  var calm = root.matchMedia ? root.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  A.isLite = function () { return calm.matches || q.has("lite") || (nav.deviceMemory && nav.deviceMemory <= 4 && root.innerWidth < 900); };
  A.tall = function () { return root.innerWidth / root.innerHeight < 0.82; };

  /* ---------- one clock for everything that moves ---------- */
  var ticks = [], running = false;
  function frame(now) {
    var list = ticks; ticks = [];
    for (var i = 0; i < list.length; i++) if (list[i](now) !== false) ticks.push(list[i]);
    if (ticks.length) requestAnimationFrame(frame); else running = false;
  }
  var tick = A.tick = function (fn) { ticks.push(fn); if (!running) { running = true; requestAnimationFrame(frame); } };
  A.fast = false;                                                    /* true while somebody taps to skip */
  A.tween = function (ms, fn, ease, delay) {
    return new Promise(function (ok) {
      var t0 = 0;
      tick(function (now) {
        if (!t0) t0 = now + (delay || 0);
        var x = A.fast ? 1 : clamp((now - t0) / (ms || 1), 0, 1);
        if (now >= t0 || A.fast) fn((ease || EASE)(x), x);
        if (x >= 1) { ok(); return false; }
      });
    });
  };
  A.wait = function (ms) { return A.tween(ms, function () {}); };

  /* ---------- photographs ----------
     Every photo has a wide cut (laptops), a tall cut (phones) and a half-size wide cut.
     The numbers say where the face or main thing is, so it is never cut off. */
  var P = A.PHOTOS = {
    "01-city-night": { w: [.52, .45], m: [.5, .5] }, "02-street-taxi": { w: [.44, .45], m: [.5, .4] }, "03-market-light": { w: [.58, .55], m: [.55, .5] },
    "06-neon-street": { w: [.5, .45], m: [.5, .4] }, "07-shop-limes": { w: [.5, .25], m: [.5, .22] },
    "09-bridge-sunrise": { w: [.62, .5], m: [.55, .55] }, "10-woman-smiling-phone": { w: [.634, .3], m: [.5, .28] }, "11-heritage-door": { w: [.5, .5], m: [.5, .6] },
    "12-hands-red": { w: [.5, .4], m: [.5, .3] }, "13-flower-field": { w: [.67, .3], m: [.45, .22] }, "15-coin-macro": { w: [.53, .45], m: [.5, .42] },
    "16-rain-taxi": { w: [.72, .5], m: [.5, .42] }, "17-crowd-blur": { w: [.5, .5], m: [.5, .45] }, "18-lane-bw": { w: [.17, .7], m: [.42, .72] }, "19-sunrise": { w: [.62, .5], m: [.5, .4] },
    "20-women-laughing": { w: [.66, .36], m: [.5, .28] }, "23-older-couple": { w: [.652, .3], m: [.5, .26] }, "24-girl-mustard-field": { w: [.69, .36], m: [.52, .22] },
    "25-women-in-field": { w: [.5, .4], m: [.5, .42] }, "26-woman-blue-doorway": { w: [.36, .36], m: [.5, .26] }, "27-woman-glasses-smile": { w: [.31, .36], m: [.5, .28] }, "28-village-classroom": { w: [.6, .4], m: [.4, .3] },
    "30-boy-laughing": { w: [.756, .5], m: [.54, .24] }, "31-young-man-laughing": { w: [.704, .3], m: [.5, .26] }, "32-man-blue-shirt": { w: [.416, .355], m: [.46, .3] }, "33-three-men-door": { w: [.52, .5], m: [.5, .47] },
    "34-mechanic-smiling": { w: [.647, .25], m: [.495, .23] }, "35-young-man-yellow-kurta": { w: [.693, .27], m: [.55, .21] }, "36-shopkeeper": { w: [.62, .52], m: [.5, .27] }, "37-schoolboy-bag": { w: [.733, .335], m: [.53, .24] },
    "real-workshop": { w: [.5, .47], m: [.5, .36] }
  };
  A.file = function (path) { return (root.FILES && root.FILES[path]) || path; };
  A.kind = function (k) { return k === "half" ? "half" : A.tall() ? "tall" : "wide"; };
  A.src = function (name, k) {
    k = A.kind(k);
    if (name === "real-workshop") return A.file("assets/photos/real-workshop" + (k === "tall" ? "-t" : k === "half" ? "-m" : "") + ".webp");
    return A.file("assets/photos/" + name + (k === "half" ? "-h" : k === "tall" ? "-m" : "") + ".webp");
  };
  A.ar = function (name, k) { return A.kind(k) === "tall" ? .5 : name === "real-workshop" ? .75 : 1.6; };
  /* where a photo sits so that it covers a frame of w by h with its main thing in view */
  A.cover = function (name, k, w, h, zoom) {
    var ar = A.ar(name, k), f = P[name][A.kind(k) === "tall" ? "m" : "w"], iw = Math.max(w, h * ar) * (zoom || 1), ih = iw / ar;
    return { iw: iw, ih: ih, x: clamp(w / 2 - f[0] * iw, w - iw, 0), y: clamp(h * (A.kind(k) === "tall" ? .34 : .44) - f[1] * ih, h - ih, 0) };
  };
  A.ph = function (name, k, eager) { return '<div class="ph" data-ph="' + name + '" data-k="' + (k || "full") + '"' + (eager ? " data-now" : "") + '><img alt="" decoding="async"></div>'; };
  A.fit = function (ph) {
    var w = ph.clientWidth, h = ph.clientHeight, i = ph.firstElementChild; if (!w || !h || !i) return;
    var c = A.cover(ph.getAttribute("data-ph"), ph.getAttribute("data-k"), w, h);
    i.style.cssText = "width:" + c.iw + "px;height:" + c.ih + "px;left:" + c.x + "px;top:" + c.y + "px";
  };
  A.load = function (ph) { var i = ph.firstElementChild, s = A.src(ph.getAttribute("data-ph"), ph.getAttribute("data-k")); if (i.getAttribute("src") !== s) i.src = s; };
  A.preload = function (name, k) { var i = new Image(); i.src = A.src(name, k); return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); };

  /* ---------- panels: photographs side by side that open like shutters ---------- */
  A.Panes = function (host, items, o) {
    var me = this; o = o || {}; me.host = host; me.items = items; me.o = o;
    host.innerHTML = items.map(function (it, i) {
      return '<' + (it.href ? 'a href="' + it.href + '"' : 'button type="button"') + ' class="pane" data-i="' + i + '"' + (it.lang ? ' lang="' + it.lang + '"' : "") + (it.attr || "") + '><img class="pane-i" alt="" ' + (o.later ? "data-" : "") + 'src="' + A.src(it.photo, "half") + '"><span class="pane-d"></span><span class="pane-g"></span><span class="pane-t">' + it.html + "</span></" + (it.href ? "a" : "button") + ">";
    }).join("");
    me.p = qsa(".pane", host).map(function (el, i) { return { el: el, img: el.children[0], dim: el.children[1], glow: el.children[2], txt: el.children[3], it: items[i], a: i / items.length, b: (i + 1) / items.length, z: 1, d: 0, g: 0, t: 1 }; });
    me.mx = me.my = me.tx = me.ty = 0; me.hot = -1; me.pad = o.pad || [0, 0]; var r0 = host.getBoundingClientRect(); me.x = r0.width > r0.height * .95;
    me.p.forEach(function (p, i) { p.a = me.rest(i); p.b = me.rest(i + 1); });
    me.size();
    if (o.later) { var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); me.p.forEach(function (p) { p.img.src = p.img.getAttribute("data-src"); }); }, { rootMargin: "50% 0px" }); io.observe(host); }
    if (!o.still) {
      me.p.forEach(function (p, i) {
        p.el.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") me.point(i); });
        p.el.addEventListener("focus", function () { if (me.keys()) me.point(i); });
      });
      host.addEventListener("pointerleave", function () { me.point(-1); });
      host.addEventListener("focusout", function (e) { if (!host.contains(e.relatedTarget)) me.point(-1); });
      host.addEventListener("pointermove", function (e) { if (e.pointerType === "touch" || A.isLite()) return; me.tx = (e.clientX / root.innerWidth - .5) * -26; me.ty = (e.clientY / root.innerHeight - .5) * -18; me.go(); });
    }
  };
  A.Panes.prototype = {
    share: function (i) { return this.x && this.o.share ? this.o.share[i] : 1; },
    rest: function (i) { var a = 0, n = 0, k; for (k = 0; k < this.items.length; k++) { n += this.share(k); if (k < i) a += this.share(k); } return this.pad[0] + (1 - this.pad[0] - this.pad[1]) * a / n; },
    keys: function () { try { return !!qs(":focus-visible", this.host); } catch (e) { return true; } },
    size: function () { var r = this.host.getBoundingClientRect(); this.w = r.width; this.h = r.height; this.x = this.o.axis ? this.o.axis === "x" : this.w > this.h * .95; this.host.classList.toggle("is-x", this.x); this.base = Math.max(this.w, this.h * 1.6); this.draw(); },
    rect: function (p) { return this.x ? { x: p.a * this.w, y: 0, w: (p.b - p.a) * this.w, h: this.h } : { x: 0, y: p.a * this.h, w: this.w, h: (p.b - p.a) * this.h }; },
    draw: function () {
      for (var i = 0; i < this.p.length; i++) {
        var p = this.p[i], r = this.rect(p), c = A.cover(p.it.photo, "half", Math.max(r.w, 1), Math.max(r.h, 1), p.z * (this.o.still ? 1 : 1.03));
        var mx = clamp(this.mx, r.w - c.iw - c.x, -c.x), my = clamp(this.my, r.h - c.ih - c.y, -c.y);
        p.el.style.clipPath = "inset(" + r.y.toFixed(1) + "px " + (this.w - r.x - r.w).toFixed(1) + "px " + (this.h - r.y - r.h).toFixed(1) + "px " + r.x.toFixed(1) + "px)";
        p.el.style.visibility = r.w < .5 || r.h < .5 ? "hidden" : "";
        p.img.style.width = this.base + "px"; p.img.style.height = this.base / 1.6 + "px";
        p.img.style.transform = "translate3d(" + (r.x + c.x + mx).toFixed(2) + "px," + (r.y + c.y + my).toFixed(2) + "px,0) scale(" + (c.iw / this.base).toFixed(5) + ")";
        p.dim.style.opacity = p.d; p.glow.style.opacity = p.g;
        var tw = this.x ? (this.p.length > 3 && !this.o.pad ? this.w / (this.p.length + 1.1) : this.w / this.p.length) : this.w;
        p.txt.style.transform = "translate3d(" + (this.o.mid ? r.x + r.w / 2 - tw / 2 : r.x).toFixed(1) + "px," + (this.o.mid ? (r.y + r.h / 2 - this.h / 2) : r.y + r.h - this.h).toFixed(1) + "px,0)"; p.txt.style.opacity = p.t;
        if (p.tw !== tw) { p.tw = tw; p.txt.style.width = tw + "px"; }
      }
    },
    point: function (i) { if (this.busy || this.locked) return; this.hot = i; this.p.forEach(function (p, k) { p.el.classList.toggle("hot", k === i); }); this.go(); },
    go: function () {
      var me = this; if (me.live || me.locked) return; me.live = true;
      tick(function () {
        if (me.busy || me.dead || me.locked) { me.live = false; return false; }
        var n = me.p.length, big = me.x ? me.o.big || (n > 3 ? 2.1 : 1.6) : 1.25, sum = 0, k0; for (k0 = 0; k0 < n; k0++) sum += me.share(k0) * (k0 === me.hot ? big : 1); var at = me.pad[0], room = 1 - me.pad[0] - me.pad[1], moving = 0;
        me.p.forEach(function (p, i) {
          var s = me.share(i) * (i === me.hot ? big : 1) / sum * room, k = A.isLite() ? 1 : .11;
          var da = at - p.a, db = at + s - p.b, dd = (me.hot > -1 && i !== me.hot ? .5 : 0) - p.d; at += s;
          p.a += da * k; p.b += db * k; p.d += dd * k; moving += Math.abs(da) + Math.abs(db) + Math.abs(dd) * .1;
        });
        me.mx += (me.tx - me.mx) * .07; me.my += (me.ty - me.my) * .07; moving += (Math.abs(me.tx - me.mx) + Math.abs(me.ty - me.my)) * .01;
        me.draw();
        if (moving < .0012) { me.live = false; return false; }
      });
    },
    /* move panels to new places together: to = function (panel, i) returning {a, b, z, d, g, t} */
    to: function (to, ms, stagger, ease) {
      var me = this, run = me.run = (me.run || 0) + 1; me.busy = true;
      return Promise.all(me.p.map(function (p, i) {
        var from = { a: p.a, b: p.b, z: p.z, d: p.d, g: p.g, t: p.t }, end = to(p, i) || {};
        return A.tween(ms, function (e) { if (run !== me.run) return; for (var k in end) p[k] = mix(from[k], end[k], e); me.draw(); }, ease, (stagger || 0) * i);
      })).then(function () { if (run === me.run) me.busy = false; });
    },
    /* from thin lines of light to full panels */
    arrive: function (ms, stagger) {
      var me = this, n = me.p.length;
      if (A.isLite()) { me.host.style.opacity = 0; me.draw(); return A.tween(260, function (e) { me.host.style.opacity = e; }, A.soft); }
      me.p.forEach(function (p, i) { var m = (me.rest(i) + me.rest(i + 1)) / 2, l = 1.4 / (me.x ? me.w : me.h); p.a = m - l; p.b = m + l; p.z = 1.2; p.g = 1; }); me.draw();
      return me.to(function (p, i) { return { a: me.rest(i), b: me.rest(i + 1), z: 1, g: 0 }; }, ms || 900, stagger == null ? 120 : stagger);
    },
    /* one panel takes the whole screen, the others close to lines */
    choose: function (i, ms) { var me = this; me.locked = true; return me.to(function (p, k) { return k === i ? { a: 0, b: 1, d: 0, z: 1 } : { a: k < i ? 0 : 1, b: k < i ? 0 : 1, d: 1, t: 0 }; }, ms || 700, 0); },
    kill: function () { this.dead = true; }
  };

  /* ---------- lines of type rise out of a mask, once ---------- */
  A.rise = function (el, delay) {
    if (el._up) return; el._up = 1; el.classList.add("up");
    if (A.isLite() || !el.animate) return;
    var html = el.innerHTML, words = [], out = "", top = null, lines = [];
    var tmp = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = tmp.map(function (l) { return l.split(/(\s+)/).map(function (w) { return /^\s*$/.test(w) ? " " : '<span class="w">' + w + "</span>"; }).join(""); }).join("<br>");
    qsa(".w", el).forEach(function (w) { var y = w.offsetTop; if (top === null || Math.abs(y - top) > 8) { lines.push([]); top = y; } lines[lines.length - 1].push(w.innerHTML); });
    el.innerHTML = lines.map(function (l) { return '<span class="ln"><span class="li">' + l.join(" ") + "</span></span>"; }).join("");
    var li = qsa(".li", el), last;
    li.forEach(function (s, i) { last = s.animate([{ transform: "translateY(135%)" }, { transform: "none" }], { duration: 900, delay: (delay || 0) + i * 90, easing: A.CSS_EASE, fill: "backwards" }); });
    if (last) last.onfinish = function () { if (el.isConnected) el.innerHTML = html; };
  };

  /* ---------- scroll: one smoothed value for each scene ---------- */
  var tracks = [], loop = false;
  A.track = function (el, fn, o) { var t = { el: el, fn: fn, o: o || {}, cur: null }; tracks.push(t); measure(t); wake(); return t; };
  function measure(t) { var r = t.el.getBoundingClientRect(), y = root.pageYOffset, h = root.innerHeight; t.top = r.top + y; t.h = r.height; if (t.o.pass) { t.a = t.top - h; t.z = t.top + t.h; } else { t.a = t.top; t.z = t.top + t.h - h; } if (t.z <= t.a) t.z = t.a + 1; }
  A.measure = function () { tracks.forEach(measure); wake(); };
  function wake() {
    if (loop) return; loop = true;
    tick(function () {
      var y = root.pageYOffset, h = root.innerHeight, busy = false;
      for (var i = 0; i < tracks.length; i++) {
        var t = tracks[i], near = y > t.top - h * 1.4 && y < t.top + t.h + h * .4, goal = clamp((y - t.a) / (t.z - t.a), 0, 1);
        if (t.cur === null || (!near && t.cur !== goal) || (near && !t.on)) { t.on = near; t.cur = goal; t.fn(goal, near); continue; }
        if (!near) { t.on = false; continue; }
        var d = goal - t.cur, px = Math.abs(d) * (t.z - t.a);
        if (px > .4) { t.cur += d * (A.isLite() ? 1 : .17); busy = true; t.fn(t.cur, true); } else if (d) { t.cur = goal; t.fn(goal, true); }
      }
      if (!busy) { loop = false; return false; }
    });
  }
  A.scrollTo = function (y, ms) {
    var from = root.pageYOffset; y = clamp(y, 0, Math.max(0, H.scrollHeight - root.innerHeight)); if (A.isLite()) { root.scrollTo(0, y); return Promise.resolve(); }
    var stop = false, end = function () { stop = true; };
    ["wheel", "touchstart", "keydown"].forEach(function (n) { root.addEventListener(n, end, { once: true, passive: true }); });
    return A.tween(ms || clamp(Math.abs(y - from) * .5, 500, 1300), function (e) { if (!stop) root.scrollTo(0, mix(from, y, e)); });
  };
  /* bring something into view, also when it lives inside a pinned scene */
  A.show = function (el, ms) {
    var at = el.closest("[data-hold]"); if (at && at._goto) return A.scrollTo(at._goto(), ms);
    var r = el.getBoundingClientRect(), h = root.innerHeight; if (r.top > h * .16 && r.bottom < h * .8) return Promise.resolve();
    return A.scrollTo(root.pageYOffset + r.top - h * (r.height > h * .5 ? .16 : .36), ms);
  };

  /* ---------- pages ---------- */
  A.ROUTES = {
    home: { file: "index.html", photo: "19-sunrise" },
    safe: { file: "stay-safe.html", photo: "06-neon-street", title: "navSafe" }, schemes: { file: "schemes.html", photo: "13-flower-field", title: "navSchemes" },
    money: { file: "my-money.html", photo: "18-lane-bw", title: "navMoney" }, learn: { file: "learn.html", photo: "15-coin-macro", title: "navLearn" },
    check: { file: "check-yourself.html", photo: "25-women-in-field", title: "navCheck" }, workshops: { file: "workshops.html", photo: "real-workshop", title: "navWorkshops" },
    about: { file: "about-us.html", photo: "12-hands-red", title: "navAbout" },
    "s-woman": { file: "annapurna-yojana.html", in: "schemes" }, "s-over60": { file: "old-age-pension.html", in: "schemes" }, "s-girl": { file: "kanyashree.html", in: "schemes" },
    "s-widow": { file: "widow-pension.html", in: "schemes" }, "s-disability": { file: "disability-pension.html", in: "schemes" }, "s-health": { file: "health-card.html", in: "schemes" }, "s-bank": { file: "jan-dhan-account.html", in: "schemes" },
    "l-saving": { file: "learn-saving.html", in: "learn", photo: "15-coin-macro", title: "lSaving" }, "l-paying": { file: "learn-paying-by-phone.html", in: "learn", photo: "07-shop-limes", title: "lPaying" },
    "l-scams": { file: "learn-spotting-scams.html", in: "learn", photo: "17-crowd-blur", title: "lScams" }, "l-protect": { file: "learn-protecting-money.html", in: "learn", photo: "37-schoolboy-bag", title: "lProtect" }, "l-schemes": { file: "learn-schemes.html", in: "learn", photo: "13-flower-field", title: "lSchemes" }
  };
  A.scheme = function (r) { var k = r.slice(2); return root.SCHEMES.list[k] || root.SCHEMES.extra[k]; };
  A.AGE_PHOTO = { teen: "24-girl-mustard-field", young: "31-young-man-laughing", adult: "20-women-laughing", senior: "23-older-couple" };
  A.heroPhoto = function (r) {
    if (r === "home") return A.AGE_PHOTO[A.S.age] || "19-sunrise";
    return A.ROUTES[r].photo || A.scheme(r).photo;
  };
  A.href = function (r) { return A.ROUTES[r].file; };
  A.link = function (r, at) { return 'href="' + A.ROUTES[r].file + (at ? "#" + at : "") + '" data-go="' + r + '"' + (at ? ' data-at="' + at + '"' : ""); };
  A.title = function (r) { return r === "home" ? A.t("brand") : (A.ROUTES[r].title ? A.t(A.ROUTES[r].title) : A.p(A.scheme(r).name)) + " | " + A.t("brand"); };

  var host, world, main, flight, trail = [], at = 0, busy = false, embedded = false;
  A.flyers = {};                                                    /* where each pressed photo sits, so Back can return to it */

  function url(r) { return embedded ? null : location.protocol === "file:" ? "#/" + r : A.ROUTES[r].file + location.search; }
  function push(r) { at += 1; trail.length = at; trail[at] = { r: r }; try { if (!embedded) history.pushState({ r: r, i: at }, "", url(r)); } catch (e) { /* a page inside another page */ } }

  A.render = function () {
    A.hush && A.hush(); tracks.length = 0; A.flyers = {}; if (A.off) A.off.forEach(function (f) { f(); }); A.off = [];
    var S = A.S, page = A.pages[S.route] || (/^s-/.test(S.route) ? A.pages.scheme : /^l-/.test(S.route) ? A.pages.lesson : A.pages.plain);
    host.className = "as lang-" + S.lang + " age-" + (S.age || "all") + " at-" + S.route + (A.isLite() ? " lite" : "");
    host.lang = S.lang; if (!embedded) { H.lang = S.lang; D.title = A.title(S.route); }
    main.innerHTML = page(S.route); A.chrome(world);
    qsa(".ph", main).forEach(function (p) { A.fit(p); if (p.hasAttribute("data-now")) A.load(p); else { if ((A.isLite() || !p.closest("[data-pin],[data-story]")) && !p.closest(".gph:not(.up)")) near.observe(p); seen.observe(p); } sizes.observe(p); });
    qsa("[data-rise],[data-in]", main).forEach(function (e) { seen.observe(e); });
    qsa("[data-fly]", main).forEach(function (e) { A.flyers[e.getAttribute("data-fly")] = function () { var p = qs(".ph", e) || e, r = p.getBoundingClientRect(); return { el: e, name: p.getAttribute("data-ph"), k: p.getAttribute("data-k"), rect: { x: r.left, y: r.top, w: r.width, h: r.height } }; }; });
    A.parts.forEach(function (f) { f(main); });
    A.measure();
  };
  var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { A.load(e.target); near.unobserve(e.target); } }); }, { rootMargin: "70% 40% 70% 40%" });
  var sizes = root.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { A.fit(e.target); }); }) : { observe: function () {} };
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; seen.unobserve(e.target); if (e.target.hasAttribute("data-rise")) A.rise(e.target); else e.target.classList.add("up"); }); }, { rootMargin: "0px 0px -12% 0px", threshold: .05 });
  A.heroUp = function (d) { qsa("[data-hero] [data-hold-rise]", main).forEach(function (e, i) { setTimeout(function () { if (e.hasAttribute("data-big")) A.rise(e); else e.classList.add("up"); }, A.isLite() ? 0 : (d || 0) + i * 130); }); };

  /* the photograph that travels between two pages */
  function fly(a, b, ms) {
    flight.innerHTML = '<img alt="" src="' + A.src(a.name, a.k) + '">' + (a.name !== b.name || A.kind(a.k) !== A.kind(b.k) ? '<img alt="" src="' + A.src(b.name, b.k) + '">' : ""); flight.style.display = "block"; flight.style.opacity = 1;
    var i1 = flight.children[0], i2 = flight.children[1], W = root.innerWidth, Hh = root.innerHeight, base = Math.max(W, Hh * 1.6);
    function put(img, name, k, r) { var c = A.cover(name, k, Math.max(1, r.w), Math.max(1, r.h)), w0 = A.kind(k) === "tall" ? Math.max(W, Hh * .5) : base; img.style.width = w0 + "px"; img.style.height = w0 / A.ar(name, k) + "px"; img.style.transform = "translate3d(" + (r.x + c.x) + "px," + (r.y + c.y) + "px,0) scale(" + c.iw / w0 + ")"; }
    function draw(e, x) {
      if (b.live) b.rect = b.live().rect;
      var r = { x: mix(a.rect.x, b.rect.x, e), y: mix(a.rect.y, b.rect.y, e), w: mix(a.rect.w, b.rect.w, e), h: mix(a.rect.h, b.rect.h, e) };
      flight.style.clipPath = "inset(" + r.y + "px " + (W - r.x - r.w) + "px " + (Hh - r.y - r.h) + "px " + r.x + "px)";
      put(i1, a.name, a.k, r); if (i2) { put(i2, b.name, b.k, r); i2.style.opacity = A.soft(ramp(x, .06, .5)); }
    }
    draw(0, 0); return A.tween(ms, draw);
  }
  function land() { flight.style.display = "none"; flight.innerHTML = ""; }
  function full() { var e = qs("[data-hero] .ph", main), r = e && e.getBoundingClientRect(); return { x: 0, y: 0, w: root.innerWidth, h: r && r.height ? Math.max(r.height, 1) : root.innerHeight }; }
  function leave() { world.classList.add("leaving"); }

  A.go = function (r, o) {
    o = o || {}; if (busy) { A.fast = true; return; }
    A.closeMenu && A.closeMenu();
    if (r === A.S.route) { if (o.at) return A.jump(o.at); return A.scrollTo(0); }
    busy = true; trail[at] = trail[at] || { r: A.S.route }; trail[at].y = root.pageYOffset; trail[at].key = o.key || null;
    var to = { name: A.heroPhoto(r), k: "full", rect: { x: 0, y: 0, w: root.innerWidth, h: root.innerHeight } }, from = o.from;
    A.hush && A.hush();
    function arrive() { push(r); A.S.route = r; world.classList.remove("leaving"); A.render(); root.scrollTo(0, 0); land(); busy = false; A.fast = false; A.heroUp(30); focusTop(); if (o.at) setTimeout(function () { A.jump(o.at); }, 260); }
    if (A.isLite()) { world.classList.add("fading"); return A.preload(to.name, "full").then(function () { return A.wait(200); }).then(function () { arrive(); world.classList.remove("fading"); }); }
    leave();
    if (!from) { from = { name: to.name, k: "full", rect: { x: 0, y: root.innerHeight, w: root.innerWidth, h: 0 } }; }
    return Promise.race([A.preload(to.name, "full"), new Promise(function (ok) { setTimeout(ok, 260); })]).then(function () { return fly(from, to, 700); }).then(arrive);
  };
  function focusTop() { var h = qs("h1", main); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
  A.jump = function (id) { var e = qs("#" + id, main); if (e) A.scrollTo(e.getBoundingClientRect().top + root.pageYOffset - 0); };

  /* Back: the same move, the other way */
  function goTo(i, r) {
    var back = i < at, rec = trail[i] || { r: r }, was = { name: A.heroPhoto(A.S.route), k: "full", rect: full() }, lite = A.isLite();
    if (busy) { A.fast = true; }
    busy = true; at = i; A.hush && A.hush(); A.closeMenu && A.closeMenu(true);
    function show() { A.S.route = r; world.classList.remove("leaving"); A.settled = back; A.render(); A.settled = false; if (back) settle(); root.scrollTo(0, back ? rec.y || 0 : 0); A.measure(); }
    if (lite || root.pageYOffset > root.innerHeight * 1.2 || !back) { show(); A.heroUp(0); busy = false; if (lite) return; main.animate && main.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); return; }
    fly(was, was, 1).then(function () {
      show();
      var f = rec.key && A.flyers[rec.key], src = f && f(), end = src && src.rect.w ? (src.live = f, src) : { name: was.name, k: "full", rect: { x: 0, y: root.innerHeight, w: root.innerWidth, h: 0 } };
      return ready().then(function () { return fly(was, end, 700); });
    }).then(function () { land(); busy = false; A.fast = false; });
  }
  /* everything already in its place: used when somebody comes back, or changes language */
  function settle() { qsa("[data-hold-rise],[data-rise],[data-in],.ph", main).forEach(function (e) { e.classList.add("up"); if (e.hasAttribute("data-rise") || e.hasAttribute("data-big")) e._up = 1; }); }
  function ready() { var h = root.innerHeight, list = qsa(".ph", main).filter(function (p) { var b = p.getBoundingClientRect(); return b.bottom > 0 && b.top < h && b.width; }); return Promise.race([Promise.all(list.map(function (p) { A.load(p); var i = p.firstElementChild; return i.decode ? i.decode().catch(function () {}) : null; })), new Promise(function (ok) { setTimeout(ok, 300); })]); }
  A.back = function (up) { if (at > 0) { if (embedded) goTo(at - 1, trail[at - 1].r); else history.back(); } else A.go(up || "home"); };

  /* ---------- the opening, and changing language or age group ---------- */
  var shut;
  function S0() { return A.S.age; }
  function panel(kind) {
    if (kind === "lang") return A.LANGS.map(function (l, i) { return { photo: ["01-city-night", "02-street-taxi", "13-flower-field"][i], lang: l, id: l, html: '<span class="ln"><span class="li pane-w">' + A.NAMES[l] + '</span></span><span class="pane-hi" aria-hidden="true">' + root.WORDS.hello[i] + "</span>" }; });
    var ph = A.AGE_PHOTO;
    return A.AGES.map(function (a) { var k = "age" + a[0].toUpperCase() + a.slice(1), n = A.t(k + "N"), w = a === "senior" ? n : A.t(k); return { photo: ph[a], id: a, attr: a === S0() ? ' aria-current="true"' : "", html: '<span class="ln"><span class="li pane-w">' + w + '</span></span><span class="ln"><span class="li pane-n">' + (a === "senior" ? "&nbsp;" : n) + "</span></span>" }; });
  }
  function words(p, ms, delay, step) { qsa(".li", p.host).forEach(function (e, i) { function set() { e.parentNode.classList.add("set"); } if (A.isLite() || !e.animate) return set(); e.animate([{ transform: "translateY(135%)" }, { transform: "none" }], { duration: A.fast ? 1 : ms, delay: A.fast ? 0 : delay + i * (step || 90), easing: A.CSS_EASE, fill: "backwards" }).onfinish = set; }); }
  function sheet(kind, title, extra, quick) {
    if (shut) shut.remove();
    shut = D.createElement("div"); shut.className = "shut " + kind + (quick ? " quick" : ""); shut.setAttribute("role", "dialog"); shut.setAttribute("aria-modal", "true"); shut.setAttribute("aria-label", title);
    shut.innerHTML = '<div class="shut-bg"></div><div class="panes"></div><div class="shut-top"><img src="' + A.file("assets/logo.webp") + '" width="176" height="159" alt="' + A.esc(A.t("brand")) + '">' + (extra || "") + "</div>";
    host.appendChild(shut); shut._p = new A.Panes(qs(".panes", shut), panel(kind), kind === "age" ? { pad: A.tall() ? [.17, .1] : [0, 0], share: [1, 1, 1, 1.5], big: 1.5 } : { mid: true }); return shut._p;
  }
  function pick(panes) { return new Promise(function (ok) { panes.p.forEach(function (p, i) { p.el.addEventListener("click", function () { ok(i); }, { once: true }); }); var all = qs(".shut-all", shut), x = qs(".shut-x", shut); if (all) all.addEventListener("click", function () { ok(-1); }, { once: true }); if (x) x.addEventListener("click", function () { ok(null); }, { once: true }); shut._no = function () { ok(null); }; }); }
  function skipper() { A.fast = false; var f = function () { A.fast = true; }; setTimeout(function () { shut && shut.addEventListener("pointerdown", f); }, 60); }
  function gone() { if (shut) { shut.remove(); shut = null; } A.fast = false; world.classList.remove("above"); world.style.clipPath = ""; H.classList.remove("held"); }
  function save(k, v) { try { localStorage.setItem("as4." + k, v); } catch (e) { /* private window */ } }
  function read(k) { try { return localStorage.getItem("as4." + k); } catch (e) { return null; } }

  /* language, then a greeting, then into the photograph, night to morning, then the age group, then home */
  A.opening = function () {
    var S = A.S, lite, panes, i, morning; H.classList.add("held"); world.inert = true; root.scrollTo(0, 0);
    panes = sheet("lang", "বাংলা, हिंदी, English"); lite = A.isLite();
    panes.arrive(900, 120).then(function () { return A.wait(1400); }).then(function () { A.preload("09-bridge-sunrise", "half"); }); words(panes, 1000, 520, 120);
    return pick(panes).then(function (n) {
      i = n; S.lang = A.LANGS[i]; save("lang", S.lang); host.lang = S.lang; host.className = "as lang-" + S.lang; panel("age").forEach(function (x) { A.preload(x.photo, "half"); });
      skipper(); panes.busy = true; shut.classList.add("chosen"); var p = panes.p[i], w = qs(".pane-w", p.el), hi = qs(".pane-hi", p.el);
      p.el.classList.add("on"); 
      if (!lite) { A.tween(520, function (e) { w.style.opacity = 1 - e; w.style.transform = "scale(" + (1 + e * .08) + ")"; }, A.soft, 80); A.tween(620, function (e) { hi.style.opacity = e; hi.style.transform = "translate(-50%,-50%) scale(" + (.94 + e * .06) + ")"; }, A.soft, 240); }
      return lite ? null : panes.choose(i, 760);
    }).then(function () { return lite ? null : A.wait(300); }).then(function () {
      var bg = qs(".shut-bg", shut), p = panes.p[i], hi = qs(".pane-hi", p.el), c = A.cover("09-bridge-sunrise", "half", panes.w, panes.h);
      bg.innerHTML = '<img alt="" src="' + A.src("09-bridge-sunrise", "half") + '" style="width:' + c.iw + "px;height:" + c.ih + "px;left:" + c.x + "px;top:" + c.y + 'px"><span class="pane-d" style="opacity:.34"></span>'; morning = bg.firstChild;
      if (lite) { panes.kill(); return; }
      return A.tween(1150, function (e, x) {                          /* the camera goes in; night turns to morning */
        var z = A.soft(x); p.z = 1 + z * 1.1; panes.busy = true; panes.draw(); hi.style.transform = "translate(-50%,-50%) scale(" + (1 + z * .5) + ")"; hi.style.opacity = 1 - ramp(x, .3, .72);
        p.el.style.opacity = 1 - A.soft(ramp(x, .42, .96)); morning.style.transform = "scale(" + (1.26 - .26 * EASE(x)) + ")";
      }, function (x) { return x; });
    }).then(function () { panes.kill(); A.fast = false; return age(true); });
  };

  function age(first) {
    var S = A.S, panes, bg = first && qs(".shut-bg", shut).innerHTML, opt = '<p class="shut-q"><span class="ln"><span class="li">' + A.t("whoFor") + '</span></span></p><button type="button" class="shut-all">' + A.t("ageAll") + "</button>" + (first ? "" : '<button type="button" class="shut-x">' + A.t("close") + "</button>");
    panes = sheet("age", A.t("whoFor"), opt, !first); if (first) qs(".shut-bg", shut).innerHTML = bg;
    panes.arrive(first ? 850 : 450, first ? 90 : 50); words(panes, 900, first ? 420 : 200, 70); 
    var qe = qs(".shut-q .li", shut); if (qe.animate && !A.isLite()) qe.animate([{ transform: "translateY(135%)" }, { transform: "none" }], { duration: 900, delay: first ? 300 : 120, easing: A.CSS_EASE, fill: "backwards" });
    return pick(panes).then(function (n) {
      if (n === null) return close(panes);
      S.age = n < 0 ? "" : A.AGES[n]; save("age", S.age || "all"); skipper(); shut.classList.add("chosen");
      if (!first) return through(panes, n < 0 ? 3 : n);
      A.render(); root.scrollTo(0, 0);
      var lite = A.isLite(), done;
      if (n < 0) done = panes.to(function (p, k) { var m = k < 2 ? 0 : 1; return { a: m, b: m, t: 0, d: 1 }; }, 700); else done = lite ? Promise.resolve() : panes.choose(n, 820);
      if (!lite && n > -1) A.tween(380, function (e) { panes.p[n].t = 1 - e; }, A.soft, 160);
      setTimeout(function () { A.heroUp(0); }, A.fast ? 0 : lite ? 60 : 640);
      return done.then(function () { world.inert = false; if (lite || !shut) { gone(); return; } var s = shut; s.style.pointerEvents = "none"; H.classList.remove("held"); return A.tween(260, function (e) { s.style.opacity = 1 - e; }, A.soft).then(gone); }).then(focusTop);
    });
  }
  function close(panes) { var n = panes.p.length; return (A.isLite() ? Promise.resolve() : panes.to(function (p, i) { var m = (panes.rest(i) + panes.rest(i + 1)) / 2; return { a: m, b: m, t: 0 }; }, 380, 30)).then(function () { world.inert = false; gone(); }); }

  /* the chosen panel opens, and the same page is behind it at the same place */
  function through(panes, n) {
    var y = root.pageYOffset, secs = qsa("main > *", world), i, r, k = 0, f = 0;
    for (i = 0; i < secs.length; i++) { r = secs[i].getBoundingClientRect(); if (r.top <= 1 && r.bottom > 1) { k = i; f = -r.top / r.height; break; } }
    function again() { A.settled = true; A.render(); A.settled = false; settle(); var s = qsa("main > *", world)[k]; root.scrollTo(0, s ? s.getBoundingClientRect().top + root.pageYOffset + f * s.getBoundingClientRect().height : y); A.measure(); world.inert = false; }
    if (A.isLite()) { again(); gone(); return Promise.resolve(); }
    A.tween(240, function (e) { panes.p.forEach(function (p) { p.t = Math.min(p.t, 1 - e); }); }, A.soft);
    return panes.choose(n, 420).then(function () {
      again(); return ready();
    }).then(function () {
      world.classList.add("above"); var W = root.innerWidth, Hh = root.innerHeight, x = panes.x;
      return A.tween(520, function (e) { var top = root.pageYOffset, h = world.offsetHeight, m = (1 - e) / 2; world.style.clipPath = x ? "inset(" + top + "px " + m * 100 + "% " + (h - top - Hh) + "px " + m * 100 + "%)" : "inset(" + (top + Hh * m) + "px 0 " + (h - top - Hh + Hh * m) + "px 0)"; });
    }).then(gone);
  }
  A.askLang = function () {
    if (shut) return; H.classList.add("held"); world.inert = true;
    var panes = sheet("lang", A.t("changeLang"), '<button type="button" class="shut-x">' + A.t("close") + "</button>", true); panes.arrive(450, 50); words(panes, 600, 180, 50); var now = panes.p[A.LANGS.indexOf(A.S.lang)]; now.el.setAttribute("aria-current", "true");
    return pick(panes).then(function (n) { if (n === null) return close(panes); A.S.lang = A.LANGS[n]; save("lang", A.S.lang); skipper(); return through(panes, n); });
  };
  A.askAge = function () { if (shut) return; H.classList.add("held"); world.inert = true; return age(false); };
  A.replay = function () { A.closeMenu && A.closeMenu(true); if (A.S.route !== "home") { trail[at] = trail[at] || { r: A.S.route }; trail[at].y = root.pageYOffset; push("home"); A.S.route = "home"; } return A.opening(); };

  /* ---------- Listen ---------- */
  var VOICE = { bn: "bn-IN", hi: "hi-IN", en: "en-IN" }, synth = root.speechSynthesis, job = 0;
  A.voice = function (l) { var all = synth && synth.getVoices ? synth.getVoices() : [], best = null; for (var i = 0; i < all.length; i++) { var v = String(all[i].lang).replace("_", "-").toLowerCase(); if (v === VOICE[l].toLowerCase()) return all[i]; if (!best && v.slice(0, 2) === l) best = all[i]; } return best; };
  A.spoken = function (s) {
    var l = A.S.lang;
    return s.replace(/1930/g, { bn: "এক, নয়, তিন, শূন্য", hi: "एक, नौ, तीन, शून्य", en: "1, 9, 3, 0" }[l]).replace(/₹([\d,]+)/g, function (_, n) { return n.replace(/,/g, "") + { bn: " টাকা", hi: " रुपये", en: " rupees" }[l]; }).replace(/bit\.ly\/bill/g, { bn: "একটা লিংক", hi: "एक लिंक", en: "a link" }[l]).replace(/[“”]/g, "");
  };
  /* every word gets its own place, so it can light up while it is spoken */
  function split(el) {
    var list = [], rich = qs("img,button,input", el), last = null; el._html = rich ? null : el.innerHTML;
    var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.nodeValue.trim() && !n.parentElement.closest("[aria-hidden],[hidden],svg") ? 1 : 2; } }), nodes = [], n; while ((n = walk.nextNode())) nodes.push(n);
    nodes.forEach(function (n) {
      var block = n.parentElement; if (last && block !== last && list.length && !/[.?!।:,]$/.test(list[list.length - 1].w)) list[list.length - 1].stop = true; last = block;
      var frag = document.createDocumentFragment(); n.nodeValue.split(/(\s+)/).forEach(function (w) { if (!w.trim()) { if (w) frag.appendChild(document.createTextNode(w)); return; } var sp = null; if (!rich) { sp = document.createElement("span"); sp.className = "wd"; sp.textContent = w; frag.appendChild(sp); } list.push({ w: w, el: sp }); }); if (!rich) n.parentNode.replaceChild(frag, n);
    });
    return list;
  }
  function whole(el) { if (el && el._html != null) { if (el.isConnected && qs(".wd", el)) el.innerHTML = el._html; el._html = null; } }
  A.say = function (el, done) {
    var list = split(el), text = "", at = [], now = null, heard = false, t = 0, id = {}; A._now = id;
    list.forEach(function (x) { at.push(text.length); text += A.spoken(x.w) + (x.stop ? "." : "") + " "; });
    function mark(i) { if (A._now !== id || !list[i] || !list[i].el) return; if (now) now.classList.remove("now"); now = list[i].el; now.classList.add("now"); }
    var u = new SpeechSynthesisUtterance(text); u.lang = VOICE[A.S.lang]; u.rate = .85; u.voice = A.voice(A.S.lang);
    u.onboundary = function (e) { if (e.name && e.name !== "word") return; heard = true; for (var i = at.length - 1; i >= 0; i--) if (at[i] <= e.charIndex + 1) return mark(i); };
    u.onstart = function () { var i = 0; mark(0); (function go() { if (heard || A._now !== id) return; mark(i); if (i >= list.length - 1) return; var len = (at[i + 1] - at[i]); i++; clearTimeout(t); t = setTimeout(go, 190 + len * 62); })(); };       /* some phones do not say which word they are on: keep a gentle pace */
    u.onend = u.onerror = function () { clearTimeout(t); if (A._now === id) A._now = null; whole(el); if (done) done(true); }; A._u = u; A._el = el; synth.speak(u);
  };
  var R = null;
  A.listen = function () {
    if (R) return R.on ? A.pause() : A.resume();
    var box = qs(".player", world);
    if (!A.voice(A.S.lang)) {
      if (synth && !synth.getVoices().length && !A._asked) { A._asked = true; setTimeout(A.listen, 700); return; }       /* voices can take a moment to appear */
      box.className = "player none"; qs(".player-no", box).textContent = A.t("noVoice"); clearTimeout(A._no); A._no = setTimeout(function () { if (box.classList.contains("none")) box.className = "player"; }, 6000); return;
    }
    var h = root.innerHeight, list = [];
    qsa("[data-say]", main).forEach(function (e) { if (e.closest("[hidden]")) return; list.push(e); });
    var first = 0; for (var i = 0; i < list.length; i++) { var hold = list[i].closest("[data-hold]"), y = hold && hold._goto ? hold._goto() - root.pageYOffset : list[i].getBoundingClientRect().top; if (y > -h * .2) { first = i; break; } }
    R = { list: list, i: first, on: true }; box.className = "player on"; label(); step(++job);
  };
  function label() { var b = qs(".player-go", world); if (b && R) { b.setAttribute("aria-label", A.t(R.on ? "pause" : "play")); qs(".player", world).classList.toggle("paused", !R.on); } }
  function lit(e) { qsa(".lit", main).forEach(function (x) { x.classList.remove("lit"); }); if (e) e.classList.add("lit"); }
  function step(id) {
    if (!R || id !== job || !R.on) return; var e = R.list[R.i]; if (!e) return A.hush();
    if (!e.isConnected) { R.i++; return step(id); }
    lit(null); A.show(e, 700).then(function () { if (!R || id !== job) return; if (e.hasAttribute("data-rise") && !e._up) { e._new = true; A.rise(e); } e.classList.add("up"); lit(e); A.wait(e._new ? 950 : 1).then(function () { e._new = false; if (!R || id !== job || !R.on) return; A.say(e, function () { if (R && id === job) { R.i++; step(id); } }); }); });
  }
  function quiet() { job++; A._now = null; if (synth) synth.cancel(); whole(A._el); A._el = null; }
  A.pause = function () { if (R) { R.on = false; quiet(); label(); } };
  A.resume = function () { if (R) { R.on = true; label(); step(++job); } };
  A.hush = function () { quiet(); R = null; lit(null); var b = qs(".player", world || D); if (b) b.className = "player"; };

  /* ---------- start ---------- */
  A.start = function (el, o) {
    o = o || {}; host = el; embedded = !!o.embedded; A.embedded = embedded;
    host.innerHTML = '<div class="world"><header class="nav"></header><main id="page"></main><div class="flight" aria-hidden="true"></div><div class="chrome"></div></div>'; world = host.firstChild; main = qs("main", world); flight = qs(".flight", world); A.world = world; A.main = main; A.host = host;
    var S = A.S, l = o.lang || (embedded ? null : read("lang")), a = o.age || (embedded ? null : read("age")), m = /^#\/([\w-]+)/.exec(location.hash);
    if (A.LANGS.indexOf(l) > -1) S.lang = l; S.age = A.AGES.indexOf(a) > -1 ? a : "";
    S.route = o.route || (m && A.ROUTES[m[1]] ? m[1] : D.body.getAttribute("data-route")) || "home"; if (!A.ROUTES[S.route]) S.route = "home";
    var first = !A.LANGS.some(function (x) { return x === l; }) && !o.lang, anchor = !m && location.hash.slice(1);
    if (!embedded) { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; var st = history.state; if (st && typeof st.i === "number") at = st.i; try { history.replaceState({ r: S.route, i: at }, ""); } catch (e) { /* no history here */ } }
    trail[at] = { r: S.route };
    host.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-go],[data-do]") : null; if (!t || !host.contains(t) || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (t.hasAttribute("data-do")) { e.preventDefault(); A.act(t.getAttribute("data-do"), t, e); return; }
      e.preventDefault(); var fl = t.closest("[data-fly]"), key = t.getAttribute("data-from") || (fl && fl.getAttribute("data-fly")), f = key && A.flyers[key]; A.go(t.getAttribute("data-go"), { at: t.getAttribute("data-at"), key: key, from: f ? f() : null });
    });
    root.addEventListener("popstate", function (e) { var s = e.state; if (embedded) return; var r = s && s.r, mm = /^#\/([\w-]+)/.exec(location.hash); if (!r) r = mm ? mm[1] : null; if (r && A.ROUTES[r] && r !== A.S.route) goTo(s && typeof s.i === "number" ? s.i : 0, r); });
    root.addEventListener("scroll", wake, { passive: true });
    var tall = A.tall(), rt; root.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (tall !== A.tall()) { tall = A.tall(); if (!shut) { var y = root.pageYOffset; A.settled = true; A.render(); A.settled = false; settle(); root.scrollTo(0, y); } } A.measure(); (A.panesOn || []).forEach(function (p) { p.size(); }); if (shut && shut._p) shut._p.size(); }, 120); });
    D.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (shut && shut._no && (shut.classList.contains("quick") || qs(".shut-x", shut))) shut._no(); else if (A.closeMenu) A.closeMenu(); } });
    root.addEventListener("pagehide", function () { if (synth) synth.cancel(); });
    if (synth && synth.getVoices) synth.getVoices();
    if (root.ResizeObserver) new ResizeObserver(function () { A.measure(); }).observe(main);
    A.ready = true; H.classList.add("live"); if (first && !o.noOpening) return A.opening();
    A.settled = !!o.y; A.render(); A.settled = false; if (o.y) { settle(); setTimeout(function () { root.scrollTo(0, typeof o.y === "function" ? o.y() : o.y); }, 60); }
    A.heroUp(120); if (anchor && qs("#" + anchor.replace(/[^\w-]/g, ""), main)) setTimeout(function () { A.jump(anchor.replace(/[^\w-]/g, "")); }, 300);
  };
})(window);
