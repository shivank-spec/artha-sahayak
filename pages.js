/* What is on each page. Words come from copy.js, facts from schemes.js. */
(function (A) {
  "use strict";
  var t = A.t, e = A.esc, S = A.S;
  var br = function (s) { return e(s).replace(/\n/g, "<br>"); };
  A.br = br;
  /* pieces used everywhere */
  var big = A.big = function (tag, text, cls, hero) { return "<" + tag + ' class="' + (cls || "h1") + '" ' + (hero ? "data-hold-rise data-big" : "data-rise") + " data-say>" + br(text) + "</" + tag + ">"; };
  var p = A.para = function (text, cls, hero) { return '<p class="' + (cls || "lead") + '" ' + (hero ? "data-hold-rise" : "data-in") + " data-say>" + br(text) + "</p>"; };
  var ICON = A.ICON = {
    arrow: "M13.500 4.500 21 12l-7.500 7.500-1.900-1.900 4.300-4.300H3v-2.600h12.900l-4.300-4.300z",
    sound: "M3 9v6h4l5 5V4L7 9H3zm13.500 3c0-1.800-1-3.300-2.500-4v8c1.500-.7 2.500-2.200 2.500-4zM14 3.200v2.100c2.900.9 5 3.500 5 6.700s-2.100 5.800-5 6.700v2.100c4-.9 7-4.500 7-8.800s-3-7.900-7-8.800z",
    call: "M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.600 21 3 13.400 3 4c0-.6.400-1 1-1h3.500c.600 0 1 .4 1 1 0 1.200.2 2.500.6 3.600.1.300 0 .7-.3 1z"
  };
  var icon = A.icon = function (n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[n] + '"/></svg>'; };
  A.btn = function (text, attr, cls) { return '<a class="btn ' + (cls || "") + '" ' + attr + "><span>" + e(text) + "</span></a>"; };
  A.wa = function (text) { return "https://wa.me/?text=" + encodeURIComponent(text); };
  A.address = function (r) { var u = window.SITE_URL || (/^https?:/.test(location.protocol) && !A.embedded ? location.href.split("#")[0].replace(/[^\/]*$/, "") : ""); return u ? u.replace(/\/?$/, "/") + A.ROUTES[r].file : ""; };

  /* on every page: what is on it, one press away, and a sign that there is more below */
  A.partsList = function (list) { return list && list.length ? '<ul class="plist n' + list.length + '" data-hold-rise>' + list.map(function (x) { return "<li>" + (x[2] ? "<a class=\"part\" " + A.link(x[2], x[1]) + "><span>" + e(x[0]) + "</span>" + icon("arrow") + "</a>" : '<a class="part down" href="#' + x[1] + '" data-do="part" data-n="' + x[1] + '"><span>' + e(x[0]) + "</span>" + icon("arrow") + "</a>") + "</li>"; }).join("") + "</ul>" : ""; };
  A.cue = function () { return '<button type="button" class="cue" data-do="down"><span>' + e(t("moreB")) + "</span>" + icon("arrow") + "</button>"; };
  var one = function (x) { return x.replace(/\n/g, " "); };

  /* a full-screen photograph that opens a page */
  A.hero = function (o) {
    return '<section class="sec hero ' + (o.cls || "") + " side-" + (o.side || "left") + '" data-hero>' + A.ph(o.photo, "full", true) + (o.video ? '<div class="film" data-film></div>' : "") + '<div class="shade"></div><div class="in">' +
      (o.up ? '<p class="up-link" data-hold-rise><a ' + A.link(o.up) + ' data-do="back" data-up="' + o.up + '">' + e(t("back")) + "</a></p>" : "") +
      big("h1", o.h, "h1 " + (o.size || ""), true) + (o.sub ? p(o.sub, "lead sub", true) : "") + (o.does ? p(o.does, "lead", true) : "") + (o.more ? '<div class="acts" data-hold-rise>' + o.more + "</div>" : "") + A.partsList(o.parts) + "</div>" + A.cue() + "</section>";
  };
  /* any other full-screen photograph with words */
  A.sec = function (o) {
    return '<section class="sec ' + (o.cls || "") + " side-" + (o.side || "left") + '"' + (o.id ? ' id="' + o.id + '"' : "") + (o.attr || "") + ">" + A.ph(o.photo) + '<div class="shade"></div><div class="in">' + (o.html || (o.h ? big("h2", o.h, "h2") : "") + (o.p ? p(o.p) : "") + (o.more ? '<div class="acts" data-in>' + o.more + "</div>" : "")) + "</div></section>";
  };
  A.foot = function () {
    var links = ["safe", "schemes", "money", "learn", "check", "workshops", "about"].map(function (r) { return "<li><a " + A.link(r) + ">" + e(t(A.ROUTES[r].title)) + "</a></li>"; }).join("");
    return '<footer class="sec foot side-left">' + A.ph("01-city-night") + '<div class="shade"></div><div class="in"><a class="foot-call" href="tel:1930">' + big("h2", t("footH"), "h1") + '</a><ul class="foot-links">' + links + '<li><a href="https://www.instagram.com/artha.sahayak/" target="_blank" rel="noopener">Instagram</a></li></ul><p class="small">' + e(t("footNot")) + '</p><p class="small">' + e(t("footPhotos")) + '</p><p class="small"><button type="button" class="quiet" data-do="replay">' + e(t("replay")) + "</button></p></div></footer>";
  };

  /* ---------- home ---------- */
  var WAYS = A.WAYS = {
    called: { photo: "32-man-blue-shirt", h: "wCalled", p: "wCalled2", go: "safe" }, schemes: { photo: "10-woman-smiling-phone", h: "wSchemes", p: "wSchemes2", go: "schemes" },
    stuck: { photo: "26-woman-blue-doorway", h: "wStuck", p: "wStuck2", go: "money" }, save: { photo: "15-coin-macro", h: "wSave", p: "wSave2", go: "learn" }
  };
  A.waysOrder = function () { return { teen: ["save", "called", "schemes", "stuck"], young: ["save", "called", "schemes", "stuck"], adult: ["schemes", "stuck", "called", "save"], senior: ["called", "schemes", "stuck", "save"] }[S.age] || ["called", "schemes", "stuck", "save"]; };
  var FIRST = {
    teen: { photo: "37-schoolboy-bag", a: "firstTeen", b: "firstTeen2", go: ["s-girl", "l-protect"] }, young: { photo: "35-young-man-yellow-kurta", a: "firstYoung", b: "firstYoung2", go: ["l-saving", "l-paying"] },
    adult: { photo: "25-women-in-field", a: "firstAdult", b: "firstAdult2", go: ["s-woman", "check"] }, senior: { photo: "34-mechanic-smiling", a: "firstSenior", b: "firstSenior2", go: ["s-over60", "safe"] },
    "": { photo: "20-women-laughing", a: "waysH", b: "homeSub", go: ["schemes", "safe"] }
  };
  A.name = function (r) { return A.ROUTES[r].title ? t(A.ROUTES[r].title) : A.p(A.scheme(r).name); };

  A.story = function () {
    var N = CARD_NAMES[S.lang], W = window.innerWidth;
    function sc(i, photo, h, act, obj, extra) { return '<article class="sc sc' + i + '" data-hold data-i="' + i + '">' + A.ph(photo) + (extra || "") + '<div class="shade"></div><div class="sc-in"><div class="sc-t"><h3 class="h2" data-say>' + br(t(h)) + "</h3>" + act + '</div><div class="sc-o">' + obj + "</div></div></article>"; }
    function letters(a, live) { return a.map(function (x, i) { return live ? '<button type="button" class="let" data-do="letter" data-n="' + i + '">' + x + "</button>" : "<span>" + x + "</span>"; }).join(""); }
    var card = function (cls, title, name, live) { return '<div class="paper card ' + cls + '"><p class="card-h">' + e(title) + '</p><div class="card-b"><span class="card-ph">' + (cls === "id" ? '<img src="' + A.file("assets/photos/id-face.webp") + '" width="224" height="288" alt="' + e(t("s2Photo")) + '">' : "") + '</span><div class="card-n"><span class="card-l">' + e(t("s2Name")) + '</span><span class="card-name">' + letters(name, live) + '<span class="last">' + N.last + '</span></span><i class="rule"></i><i class="rule short"></i></div></div></div>'; };
    var book = function (cls, title, money) { return '<div class="paper book ' + cls + '"><p class="card-h">' + e(t("s2Book")) + '</p><p class="book-n">' + e(title) + '</p><i class="rule"></i><i class="rule"></i><p class="book-m">' + money + "</p></div>"; };
    var step = function (k, done, done2) { return '<p class="lead do" data-say>' + e(t(k)) + '</p><p class="lead done" data-say hidden>' + br(t(done)) + (done2 ? " " + e(t(done2)) : "") + "</p>"; };
    return '<section class="story" data-story aria-label="' + e(t("storyH")) + '"><div class="stage">' +
      sc(1, "03-market-light", "s1H", step("s1Do", "s1Fact"),
        '<button type="button" class="paper notice" data-wipe aria-label="' + e(t("s1Do")) + '"><span class="notice-h">' + e(t("s1Notice")) + '</span><span class="notice-s">' + e(t("s1Women")) + '</span><span class="notice-n"><span class="old">' + e(t("s1Old")) + '</span><span class="new">' + e(t("s1New")) + '</span><span class="wipe"></span></span><span class="notice-m">' + "₹3,000" + "</span></button>") +
      sc(2, "28-village-classroom", "s2H", step("s2Do", "s2Done"), '<div class="cards">' + card("id", t("s2Card"), N.a) + card("bank", t("s2Book"), N.b, true) + "</div>") +
      sc(3, "16-rain-taxi", "s3H", step("s3Do", "s3Done", "s3Done2"),
        '<div class="bagbox"><img class="bag" src="' + A.file("assets/photos/bag-back.webp") + '" alt=""><div class="papers">' + [["s2Card", "id"], ["s2Book", "bank"], ["s3Paper", "cert"]].map(function (x) { return '<button type="button" class="paper sheet ' + x[1] + '" data-do="pack"><b>' + e(t(x[0])) + '</b><i class="rule"></i><i class="rule"></i><i class="rule short"></i></button>'; }).join("") + '</div><img class="bag front" src="' + A.file("assets/photos/bag-front.webp") + '" alt=""></div>') +
      sc(4, "18-lane-bw", "s4H", '<p class="lead do"><button type="button" class="btn" data-do="follow"><span>' + e(t("s4Do")) + '</span></button></p><p class="lead done" data-say hidden>' + e(t("s4Done")) + "<br><b>" + e(t("s4Ask")) + "</b></p>",
        '<div class="books"><svg class="path" viewBox="0 0 600 420" preserveAspectRatio="none" aria-hidden="true"><path d="M60 0C60 100 100 128 190 128S452 96 452 166" pathLength="1"/></svg><span class="coin" aria-hidden="true">₹3,000</span>' + book("mine", t("s4A"), "—") + book("lost", t("s4B"), '<span class="got">₹3,000</span>') + "</div>", '<div class="dawn">' + A.ph("09-bridge-sunrise") + "</div>") +
      sc(5, "06-neon-street", "s5H", '<div class="prac-t" aria-live="polite"></div>', A.phone(), '<div class="morning">' + A.ph("09-bridge-sunrise") + "</div>") +
      '<div class="story-intro"><h2 class="h1" data-say>' + br(t("storyH")) + "</h2></div>" +
      '<nav class="line" aria-label="' + e(t("storyH")) + '"><i class="line-dot"></i>' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" data-do="scene" data-n="' + i + '">' + e(t("st" + i)) + "</button>"; }).join("") + '</nav></div></section>';
  };
  A.phone = function () { return '<div class="device" data-device><div class="screen"></div><i class="cam"></i><i class="glass"></i></div>'; };
  A.pages.home = function () {
    var f = FIRST[S.age];
    return A.hero({ photo: A.heroPhoto("home"), h: t("homeH"), sub: t("homeSub"), more: '<button type="button" class="btn" data-do="toWays"><span>' + e(t("homeGo")) + "</span></button>", video: !S.age, cls: "home-hero" }) +
      '<section class="ways" id="ways"><h2 class="ways-h">' + e(t("waysH")) + '</h2><div class="panes" data-ways></div></section>' +
      (S.age ? A.sec({ photo: f.photo, cls: "first-you", html: '<p class="kick" data-in data-say>' + e(t("firstH")) + "</p>" + big("h2", t(f.a), "h2") + p(t(f.b)) + '<div class="acts" data-in>' + f.go.map(function (r) { return '<a class="go" ' + A.link(r, r === "check" ? "where" : "") + "><span>" + e(r === "check" ? t("whereH").replace("\n", " ") : A.name(r)) + "</span>" + icon("arrow") + "</a>"; }).join("") + "</div>" }) : "") +
      A.story() +
      '<section class="sec one men side-left" id="one" data-fly="one">' + A.ph("33-three-men-door") + '<div class="shade"></div><div class="in">' + big("h2", t("oneQ"), "h2") + '<div class="yesno" data-in><button type="button" data-do="one" data-n="yes">' + e(t("yes")) + '</button><button type="button" data-do="one" data-n="no">' + e(t("no")) + '</button></div><div class="reply" aria-live="polite"></div></div></section>' +
      '<section class="room" data-room>' + A.ph("12-hands-red") + '<div class="shade"></div><div class="in">' + big("h2", t("roomH"), "h1") + '<div class="acts" data-in>' + A.btn(t("roomGo"), A.link("workshops") + ' data-from="room"') + '</div></div><div class="room-w" data-fly="room"><img src="' + A.file("assets/photos/real-workshop" + (window.innerWidth < 900 ? "-m" : "") + ".webp") + '" width="1440" height="1920" loading="lazy" decoding="async" alt="' + e(t("workshopAlt")) + '"></div></section>' + A.foot();
  };

  /* ---------- pieces for the inner pages ---------- */
  /* a run of full-screen photographs, each opening into the next as you scroll */
  A.chapters = function (list, o) {
    o = o || {};
    return '<section class="story chapters ' + (o.cls || "") + '" data-pin="' + (o.stay || .75) + '"' + (o.id ? ' id="' + o.id + '"' : "") + (o.label ? ' aria-label="' + e(o.label) + '"' : "") + '><div class="stage">' + list.map(function (c, i) {
      var tag = o.level || "h2";
      return '<article class="sc chap ' + (A.side(c.photo) === "right" ? "right" : "") + (c.go ? " door" : "") + '" data-hold data-i="' + (i + 1) + '"' + (c.go ? ' data-fly="door-' + c.go + '" ' + A.link(c.go).replace(/href="[^"]*"/, "") : "") + ">" + A.ph(c.photo) + '<div class="shade"></div><div class="sc-in"><div class="sc-t">' + (c.kick ? '<p class="kick" data-say>' + e(c.kick) + "</p>" : "") + "<" + tag + ' class="hb" data-say>' + br(c.h) + "</" + tag + ">" + (c.p ? '<p class="lead" data-say>' + br(c.p) + "</p>" : "") + (c.more || "") + "</div></div></article>";
    }).join("") + (o.intro ? '<div class="story-intro"><h2 class="h1" data-say>' + br(o.intro) + "</h2></div>" : "") + (o.names ? '<nav class="line" aria-label="' + e(o.label || "") + '"><i class="line-dot"></i>' + o.names.map(function (n, i) { return '<button type="button" data-do="scene" data-n="' + (i + 1) + '">' + e(n) + "</button>"; }).join("") + "</nav>" : "") + (o.over || "") + "</div></section>";
  };
  /* a whole photograph that is a link and opens into the next page */
  A.next = function (label, r, photo) {
    var ph = photo || A.heroPhoto(r); return '<a class="sec next side-' + A.side(ph) + '" ' + A.link(r) + ' data-fly="next">' + A.ph(ph) + '<div class="shade"></div><div class="in"><p class="kick" data-in data-say>' + e(label) + "</p>" + big("h2", A.name(r), "h1") + '<span class="next-a" data-in>' + icon("arrow") + "</span></div></a>";
  };
  /* the paper slip */
  A.slip = function (v) {
    return '<article class="paper slip"><h3 data-say>' + e(v.h) + "</h3>" + (v.line ? '<p class="slip-l" data-say>' + e(v.line) + "</p>" : "") + "<dl>" + v.rows.map(function (r) { return "<div data-say=\"" + e(r.label + ": " + r.text) + '"><dt>' + e(r.label) + "</dt><dd>" + e(r.text) + (r.small ? '<span class="slip-s">' + e(r.small) + "</span>" : "") + "</dd></div>"; }).join("") + "</dl>" + (v.after ? '<p class="slip-a" data-say>' + e(v.after) + "</p>" : "") + '<p class="slip-f">' + e(t("free")) + '</p><p class="slip-f">' + e(t("bar")) + "</p></article>";
  };
  A.slipActs = function (v) { return '<a class="btn" target="_blank" rel="noopener" href="' + e(A.wa(A.slipText(v))) + '"><span>' + e(t("whatsapp")) + '</span></a><button type="button" class="btn ghost" data-do="picture" data-v="' + e(JSON.stringify(v)) + '"><span>' + e(t("picture")) + "</span></button>"; };
  A.slipText = function (v) {
    var x = "*" + v.h + "*\n" + (v.line ? v.line + "\n" : ""); v.rows.forEach(function (r) { x += "\n*" + r.label + "*\n" + r.text + "\n" + (r.small ? r.small + "\n" : ""); });
    if (v.after) x += "\n" + v.after + "\n"; x += "\n" + t("free") + "\n" + t("waLost") + "\n\n" + t("brand") + (S.lang === "en" ? "" : " | Artha Sahayak"); var u = A.address(v.route); return u ? x + "\n" + u : x;
  };
  /* turns one entry of schemes.js into a slip */
  A.toSlip = function (id, x, h, line, route) {
    var SC = window.SCHEMES, p = A.p, rows = [], go = x.goText || SC.offices[x.go] || x.go, carry = x.carryText || x.carry || (x.fact && SC.carry), ask = x.askText || x.ask || SC.ask;
    if (x.check) rows.push({ label: t("first"), text: p(x.check) }); if (x.think) rows.push({ label: t("first"), text: p(x.think) });
    rows.push({ label: t("goTo"), text: p(go) }); if (carry) rows.push({ label: t("carry"), text: p(carry) }); rows.push({ label: t("ask"), text: p(ask), small: x.small ? p(x.small) : "" });
    return { id: id, photo: x.photo, h: h, line: line || "", rows: rows, after: x.after ? p(x.after) : "", route: route };
  };
  A.slipSec = function (v, photo, h) {
    return '<section class="sec slip-sec side-left" id="slip">' + A.ph(photo) + '<div class="shade"></div><div class="in"><div class="slip-t">' + big("h2", h || t("slipH"), "h2") + p(t("rules")) + '<div class="acts" data-in>' + A.slipActs(v) + '</div></div><div class="slot-w"><i class="slit"></i><div class="feed" data-print>' + A.slip(v) + "</div></div></div></section>";
  };

  /* ---------- stay safe ---------- */
  A.pages.safe = function () {
    return '<section class="sec hero side-left" data-hero id="lost">' + A.ph("06-neon-street", "full", true) + '<div class="shade"></div><div class="in"><div class="lostq" aria-live="polite">' + A.lostAsk(true) + "</div></div>" + A.cue() + "</section>" +
      '<section class="sec pr" id="practice"><article class="sc sc5 solo on" data-solo>' + A.ph("06-neon-street") + '<div class="morning">' + A.ph("09-bridge-sunrise") + '</div><div class="shade"></div><div class="sc-in"><div class="sc-t"><div class="prac-t" aria-live="polite"></div></div><div class="sc-o">' + A.phone() + "</div></div></article></section>" +
      A.chapters([{ photo: "07-shop-limes", h: t("tr1H"), p: t("tr1") }, { photo: "17-crowd-blur", h: t("tr2H"), p: t("tr2") }, { photo: "02-street-taxi", h: t("tr3H"), p: t("tr3") }], { intro: t("tricksH"), label: t("tricksH"), id: "tricks" }) +
      '<section class="sec rules side-left" id="rules">' + A.ph("09-bridge-sunrise") + '<div class="shade"></div><div class="in">' + big("h2", t("rulesH"), "h2") + "<ul>" + [1, 2, 3, 4, 5].map(function (i) { return "<li data-in data-say>" + e(t("rule" + i)) + "</li>"; }).join("") + '</ul><div class="acts" data-in><a class="btn" target="_blank" rel="noopener" href="' + e(A.wa("*" + t("rulesH") + "*\n\n" + [1, 2, 3, 4, 5].map(function (i) { return i + ". " + t("rule" + i); }).join("\n") + "\n\n" + t("brand") + (A.address("safe") ? "\n" + A.address("safe") : ""))) + '"><span>' + e(t("whatsapp")) + "</span></a></div></div></section>" + A.foot();
  };
  A.lostAsk = function (hero) {
    return big("h1", t("safeH"), "h1", hero) + p(t("doSafe"), "lead", hero) + '<p class="hq" ' + (hero ? "data-hold-rise" : "") + " data-say>" + e(t("lostH")) + '</p><div class="acts" ' + (hero ? "data-hold-rise" : "") + '><button type="button" class="btn wide" data-do="lost" data-n="yes"><span>' + e(t("yes")) + '</span></button><button type="button" class="btn wide ghost" data-do="lost" data-n="no"><span>' + e(t("no")) + "</span></button></div>" + A.partsList([[t("practise"), "practice"], [t("tricksH"), "tricks"], [t("rulesH"), "rules"]]);
  };

  /* ---------- schemes ---------- */
  var GROUPS = { woman: "rWoman", over60: "rOver60", girl: "rGirl", widow: "rWidow", disability: "rDisability" };
  A.groupsOrder = function () { var o = ["woman", "over60", "girl", "widow", "disability"], f = { teen: "girl", young: "girl", adult: "woman", senior: "over60" }[S.age]; return f ? [f].concat(o.filter(function (k) { return k !== f; })) : o; };
  A.pages.schemes = function () {
    var SC = window.SCHEMES, ord = A.groupsOrder();
    var row = function (k, text, photo, q) { var c = text.search(/[\s]/), a = c < 0 ? text : text.slice(0, c), b = c < 0 ? "" : text.slice(c + 1); return '<li><a class="row ' + (q ? "quieter" : "") + '" ' + A.link("s-" + k) + ' data-fly="g-' + k + '" data-photo="' + photo + '" data-say="' + e(text) + '" aria-label="' + e(text) + '"><span class="rt"><span class="r1"><span class="r1t">' + e(a) + '</span><span class="slot">' + A.ph(photo, "half") + '</span></span> <span class="r2">' + e(b) + "</span></span></a></li>"; };
    return A.hero({ photo: "13-flower-field", h: t("schemesH"), does: t("doSchemes"), cls: "low", parts: [[one(t("schemesSub")), "groups"], [t("moreH"), "more"], [t("navMoney"), "", "money"]] }) +
      '<section class="groups" id="groups" data-groups><div class="gbg">' + ord.map(function (k, i) { return '<div class="gph' + (i ? "" : " up") + '" data-g="' + SC.list[k].photo + '">' + A.ph(SC.list[k].photo) + "</div>"; }).join("") + '<div class="veil"></div></div><div class="glist"><ul>' + ord.map(function (k) { return row(k, t(GROUPS[k]), SC.list[k].photo); }).join("") + '</ul><p class="kick" data-say>' + e(t("everyoneH")) + "</p><ul>" + row("health", A.p(SC.extra.health.name), SC.extra.health.photo, 1) + row("bank", A.p(SC.extra.bank.name), SC.extra.bank.photo, 1) + "</ul></div></section>" +
      A.chapters([{ photo: "17-crowd-blur", h: t("m1H"), p: t("m1") }, { photo: "01-city-night", h: t("m2H"), p: t("m2") }, { photo: "02-street-taxi", h: t("m3H"), p: t("m3") }, { photo: "12-hands-red", h: t("m4H"), p: t("m4") }], { intro: t("moreH"), label: t("moreH"), id: "more" }) +
      A.next(t("kNomoney"), "money") + A.foot();
  };
  A.pages.scheme = function (r) {
    var x = A.scheme(r), k = r.slice(2), v = A.toSlip(k, x, A.p(x.name), A.p(x.fact), r), all = A.groupsOrder().concat(["health", "bank"]), nx = "s-" + all[(all.indexOf(k) + 1) % all.length], ph = ["18-lane-bw", "12-hands-red", "11-heritage-door"];
    return A.hero({ photo: x.photo, h: A.p(x.name), sub: A.p(x.fact), does: t("doScheme"), up: "schemes", cls: "fact slim", side: A.side(x.photo), parts: [[t("stepH"), "step"], [t("slipH"), "slip"]] }) +
      A.chapters(v.rows.map(function (q, i) { return { photo: ph[i], kick: q.label, h: q.text, p: q.small }; }), { intro: t("stepH"), label: t("stepH"), cls: "steps", id: "step" }) +
      A.slipSec(v, "16-rain-taxi") + A.next(t("nextScheme"), nx) + A.foot();
  };

  /* ---------- my money did not come ---------- */
  A.pages.money = function () {
    var q = [["no", "kNo"], ["nomoney", "kNomoney"], ["waiting", "kWaiting"], ["paper", "kPaper"]];
    return A.hero({ photo: "18-lane-bw", h: t("stuckH"), does: t("doMoney"), side: "right", cls: "low", parts: [[t("stuckQ"), "what"], [t("toFinder"), "where", "check"]] }) +
      '<section class="sec asks" data-asks id="what">' + A.ph("16-rain-taxi") + '<div class="veil"></div><div class="in">' + big("h2", t("stuckQ"), "h2") + '<div class="asks-g"><ul>' + q.map(function (x) { return '<li><button type="button" class="askb" data-do="stuck" data-n="' + x[0] + '" aria-expanded="false"><span data-say>' + e(t(x[1])) + "</span>" + icon("arrow") + "</button></li>"; }).join("") + '</ul><div class="tray" aria-live="polite" hidden></div></div><p data-in><a class="go" ' + A.link("check", "where") + "><span>" + e(t("toFinder")) + "</span>" + icon("arrow") + "</a></p></div></section>" + A.next(t("navSafe"), "safe", "06-neon-street") + A.foot();
  };

  /* ---------- learn ---------- */
  var LESSONS = A.LESSONS = {
    "l-saving": { door: "31-young-man-laughing", line: "wSave2", steps: ["sv1", "sv2", "sv3", "sv4"], ph: ["12-hands-red", "11-heritage-door", "07-shop-limes", "09-bridge-sunrise"], face: "35-young-man-yellow-kurta" },
    "l-paying": { door: "07-shop-limes", line: "pa1", steps: ["pa1", "pa2", "pa3", "pa4"], ph: ["02-street-taxi", "15-coin-macro", "03-market-light", "06-neon-street"], q: 1, face: "36-shopkeeper" },
    "l-scams": { door: "17-crowd-blur", line: "sc1", steps: ["sc1", "sc2", "sc3", "sc4"], ph: ["06-neon-street", "11-heritage-door", "02-street-taxi", "01-city-night"], q: 6, face: "34-mechanic-smiling" },
    "l-protect": { door: "37-schoolboy-bag", line: "pr1", steps: ["pr1", "pr2", "pr3", "pr4"], ph: ["01-city-night", "28-village-classroom", "18-lane-bw", "15-coin-macro"], q: 4, face: "30-boy-laughing" },
    "l-schemes": { door: "13-flower-field", line: "un1", steps: ["un1", "un2", "un3", "un4"], ph: ["17-crowd-blur", "18-lane-bw", "12-hands-red", "16-rain-taxi"], q: 3, face: "31-young-man-laughing" }
  };
  A.lessonOrder = function () { return { teen: ["l-protect", "l-scams", "l-saving", "l-paying", "l-schemes"], young: ["l-saving", "l-paying", "l-scams", "l-protect", "l-schemes"], senior: ["l-scams", "l-paying", "l-protect", "l-schemes", "l-saving"], adult: ["l-schemes", "l-saving", "l-paying", "l-scams", "l-protect"] }[S.age] || ["l-saving", "l-paying", "l-scams", "l-protect", "l-schemes"]; };
  A.pages.learn = function () {
    var o = A.lessonOrder();
    return A.hero({ photo: "15-coin-macro", h: t("learnH"), does: t("doLearn"), parts: o.map(function (r) { return [A.name(r), "", r]; }) }) + A.chapters(o.map(function (r) { return { photo: LESSONS[r].door, h: A.name(r), p: t(LESSONS[r].line), go: r, more: '<a class="btn" ' + A.link(r) + "><span>" + e(t("open")) + "</span></a>" }; }), { names: o.map(A.name), label: t("navLearn"), cls: "doors", stay: .7 }) + A.foot();
  };
  A.pages.lesson = function (r) {
    var L = LESSONS[r], o = A.lessonOrder(), nx = o[(o.indexOf(r) + 1) % o.length], top, q;
    if (r === "l-saving") top = '<section class="sec hero save side-left" data-hero data-save>' + A.ph("15-coin-macro", "full", true) + '<div class="mistw">' + A.ph("15-coin-macro", "half", true) + '</div><div class="shade"></div><div class="in"><p class="up-link" data-hold-rise><a ' + A.link("learn") + ' data-do="back" data-up="learn">' + e(t("back")) + "</a></p>" + big("h1", t("saveH"), "h2", true) + p(t("doSave"), "lead", true) + '<p class="huge" data-hold-rise><output for="day"><span class="amt">₹10</span></output> <span class="huge-s">' + e(t("perDay")) + '</span></p><div class="dial" data-hold-rise><button type="button" data-do="less" aria-label="' + e(t("less")) + '"><i></i></button><input id="day" type="range" min="10" max="100" step="10" value="10" aria-label="' + e(t("slide")) + '"><button type="button" data-do="more" aria-label="' + e(t("more")) + '"><i></i><i></i></button></div><p class="year" data-hold-rise><b class="sum">₹3,650</b> <span>' + e(t("perYear")) + "</span></p></div>" + A.cue() + "</section>";
    else top = A.hero({ photo: A.ROUTES[r].photo, h: A.name(r), does: t("doLesson"), up: "learn", cls: "slim", side: A.side(A.ROUTES[r].photo), more: '<button type="button" class="btn" data-do="part" data-n="steps"><span>' + e(t("checkGo")) + "</span></button>", parts: [[t("lessonQ"), "ask"]] });
    q = L.q ? { q: t("t" + L.q), a: [["trap", t("trap")], ["real", t("real")]], ok: "trap", good: t("right") + " " + t("t" + L.q + "y"), bad: t("notQuite") + " " + t("t" + L.q + "y") } : { q: t("lq1"), a: [["a", t("lq1a")], ["b", t("lq1b")]], ok: "a", good: t("lq1good"), bad: t("lq1bad") };
    return top + A.chapters(L.steps.map(function (k, i) { return { photo: L.ph[i], kick: (i + 1) + " / 4", h: t(k) }; }), { label: A.name(r), id: "steps" }) +
      '<section class="sec one side-left lesson-q" id="ask" data-ok="' + q.ok + '">' + A.ph(L.face) + '<div class="shade"></div><div class="in"><p class="kick" data-in data-say>' + e(t("lessonQ")) + "</p>" + big("h2", (L.q ? "“" + q.q + "”" : q.q), "h2") + '<div class="yesno ' + (L.q ? "" : "long") + '" data-in>' + q.a.map(function (x) { return '<button type="button" data-do="lq" data-n="' + x[0] + '" data-good="' + e(q.good) + '" data-bad="' + e(q.bad) + '">' + e(x[1]) + "</button>"; }).join("") + '</div><div class="reply" aria-live="polite"></div></div></section>' + A.next(t("nextLesson"), nx) + A.foot();
  };

  /* ---------- check yourself ---------- */
  A.pages.check = function () {
    return '<section class="sec hero quiz side-left" data-hero data-quiz="trap">' + A.ph("25-women-in-field", "full", true) + '<div class="ph qb" data-ph="06-neon-street" data-k="full" data-now><img alt="" decoding="async"></div><div class="shade"></div><div class="in"><div class="qz" aria-live="polite">' + A.trapStart(true) + "</div></div>" + A.cue() + "</section>" +
      '<section class="sec quiz side-left" data-quiz="where" id="where">' + A.ph("36-shopkeeper") + '<div class="ph qb" data-ph="18-lane-bw" data-k="full"><img alt="" decoding="async"></div><div class="shade"></div><div class="in"><div class="qz" aria-live="polite">' + A.whereStart() + "</div></div></section>" + A.foot();
  };
  A.trapStart = function (hero) { return big("h1", t("checkH"), "h1", hero) + p(t("checkSub"), "lead", hero) + '<div class="acts" ' + (hero ? "data-hold-rise" : "") + '><button type="button" class="btn" data-do="qz" data-n="start"><span>' + e(t("checkGo")) + "</span></button></div>" + A.partsList([[one(t("whereH")), "where"]]); };
  A.whereStart = function () { return big("h2", t("whereH"), "h1") + p(t("whereSub")) + '<div class="acts" data-in><button type="button" class="btn" data-do="qz" data-n="start"><span>' + e(t("checkGo")) + "</span></button></div>"; };

  /* ---------- workshops ---------- */
  A.pages.workshops = function () {
    var T = [["lSaving", "15-coin-macro"], ["lPaying", "36-shopkeeper"], ["lScams", "06-neon-street"], ["lProtect", "37-schoolboy-bag"], ["navSchemes", "13-flower-field"]];
    var f = function (id, k, ac) { return '<div class="field"><label for="' + id + '">' + e(t(k)) + '</label><input id="' + id + '" name="' + id + '" type="text" autocomplete="' + ac + '" maxlength="80"><p class="need" id="' + id + '-n" hidden>' + e(t("fNeed")) + "</p></div>"; };
    return A.hero({ photo: "real-workshop", h: t("wsH"), sub: t("wsSub"), does: t("doWork"), parts: [[t("wsTopics"), "teach"]], more: '<a class="btn" ' + A.link("workshops", "invite") + "><span>" + e(t("invite")) + "</span></a>", cls: "ws" }) +
      A.chapters(T.map(function (x, i) { return { photo: x[1], h: t(x[0]), p: t("wt" + (i + 1)) }; }), { label: t("wsTopics"), id: "teach", cls: "topics", stay: .55, over: '<div class="topic-l"><h2 class="kick" data-say>' + e(t("wsTopics")) + "</h2><ul>" + T.map(function (x, i) { return '<li><button type="button" class="hb" data-do="topic" data-n="' + (i + 1) + '">' + e(t(x[0])) + "</button><p>" + e(t("wt" + (i + 1))) + "</p></li>"; }).join("") + "</ul></div>" }) +
      '<section class="sec invite side-left" id="invite">' + A.ph("12-hands-red") + '<div class="shade"></div><div class="in"><div class="inv-t">' + big("h2", t("invH"), "h2") + p(t("wsDates")) + '</div><form class="form" data-form novalidate>' + f("name", "fName", "name") + f("area", "fArea", "address-level2") + f("who", "fWho", "off") + '<button type="submit" class="btn"><span>' + e(t("fWrite")) + '</span></button></form><div class="note-w" aria-live="polite"></div></div></section>' + A.next(t("navAbout"), "about") + A.foot();
  };

  /* ---------- about us ---------- */
  A.pages.about = function () {
    var R = window.ROLES[S.lang], D = ["tech", "social", "marketing", "partners", "events", "workshops", "research", "hr"], LEAD = { headSocial: "social", strategy: "partners", cmo: "marketing", chro: "hr", cto: "tech", headWorkshops: "workshops", headEvents: "events", headResearch: "research", coo: "" };
    var who = '<span class="who-w"><span class="fp"><img src="' + A.file("assets/photos/real-founder-krishay.webp") + '" width="314" height="526" alt="' + e(t("founderAlt")) + '"></span><span><b>' + "Krishay Kajaria" + "</b><br>" + e(t("founder")) + "</span></span>";
    var tile = function (m, i) {
      var lead = m[1] !== "member", deps = lead ? (LEAD[m[1]] ? [LEAD[m[1]]] : []) : m[2].split(" "), role = lead ? R[m[1]] : deps.map(function (d) { return R[d]; }).join(", ");
      return { g: lead ? "leaders" : deps[0], html: '<button type="button" class="mate" data-do="mate" data-i="' + i + '" data-d="' + deps.join(" ") + (lead ? " leaders" : "") + '"><span class="pic" style="background-image:url(' + A.file("assets/photos/real-team-sprite.jpg") + ");background-position:" + (i % 8) / 7 * 100 + "% " + Math.floor(i / 8) / 5 * 100 + '%"></span><b>' + e(m[0]) + "</b><span>" + e(role) + "</span></button>" };
    }, all = window.TEAM.map(tile);
    var group = function (g) { var L = all.filter(function (x) { return x.g === g; }); return '<h3 class="dep">' + e(g === "leaders" ? t("leaders") : R[g]) + "</h3>" + L.map(function (x) { return x.html; }).join(""); };
    return A.hero({ photo: "12-hands-red", h: t("aboutH"), does: t("doAbout"), parts: [[t("founderW"), "words"], [t("teamH"), "team"], [t("invite"), "invite", "workshops"]] }) +
      A.chapters([{ photo: "09-bridge-sunrise", h: t("quote1"), more: who }, { photo: "16-rain-taxi", h: t("quote2"), more: who }, { photo: "15-coin-macro", h: t("quote3"), more: who }], { cls: "quotes", label: t("founderW"), id: "words", stay: .9 }) +
      '<section class="team" data-team id="team"><div class="gbg">' + A.ph("01-city-night") + '<div class="veil"></div></div><div class="team-in">' + big("h2", t("teamH"), "h1") + '<div class="filter" role="group" aria-label="' + e(t("teamH")) + '">' + ["all", "leaders"].concat(D).map(function (d, i) { return '<button type="button" data-do="dep" data-n="' + d + '" aria-pressed="' + !i + '">' + e(d === "all" ? t("everyoneT") : d === "leaders" ? t("leaders") : R[d]) + "</button>"; }).join("") + '</div><div class="mates">' + ["leaders"].concat(D).map(group).join("") + "</div></div></section>" + A.next(t("invite"), "workshops") + A.foot();
  };
  /* which side of each photo is free for words */
  A.side = function (n) { return { "26-woman-blue-doorway": "right", "32-man-blue-shirt": "right", "27-woman-glasses-smile": "right", "18-lane-bw": "right" }[n] || "left"; };
})(window.AS);
