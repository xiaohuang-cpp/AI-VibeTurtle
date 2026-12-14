/* 天文台背景：旋转的十二生肖星盘 + 地平线 + 墨色烟雾 + 追光
 * 灵感来自你提供的录屏（黑白蚀刻天文台风格），内容为原创实现，并改为十二生肖。
 * 对外接口：window.Cosmos.update(度数) / setActive(下标) / setBeam(百分比) / animals
 */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var stage = document.getElementById("stage");
  var viewport = document.getElementById("viewport");

  // [汉字, 英文, 地支]
  var ANIMALS = [
    ["鼠", "Rat", "子"], ["牛", "Ox", "丑"], ["虎", "Tiger", "寅"], ["兔", "Rabbit", "卯"],
    ["龙", "Dragon", "辰"], ["蛇", "Snake", "巳"], ["马", "Horse", "午"], ["羊", "Goat", "未"],
    ["猴", "Monkey", "申"], ["鸡", "Rooster", "酉"], ["狗", "Dog", "戌"], ["猪", "Pig", "亥"]
  ];
  var SERIF = "'Noto Serif SC','Songti SC','SimSun','STSong',serif";
  var CX = 500, CY = 500;

  function el(name, attrs, parent, text) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function pol(r, deg) {                       // 以正上方为 0°，顺时针
    var a = deg * Math.PI / 180;
    return [CX + r * Math.sin(a), CY - r * Math.cos(a)];
  }
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- 底层：星点与烟雾 ---------- */
  function starsURI() {
    var r = rng(11), s = "";
    for (var i = 0; i < 90; i++) {
      s += "<circle cx='" + (r() * 600).toFixed(1) + "' cy='" + (r() * 400).toFixed(1) + "' r='" +
           (0.4 + r() * 1.1).toFixed(2) + "' fill='%23dfe8ff' opacity='" + (0.2 + r() * 0.7).toFixed(2) + "'/>";
    }
    return "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'>" + s + "</svg>\")";
  }

  var smoke = document.createElement("div");
  smoke.className = "smoke";
  smoke.setAttribute("aria-hidden", "true");
  smoke.innerHTML =
    '<svg width="100%" height="100%" preserveAspectRatio="none">' +
    '<filter id="ink" x="0" y="0" width="100%" height="100%">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.0065 0.012" numOctaves="4" seed="9"/>' +
    '<feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.5  0 0 0 0 0.78  0 0 0 1.6 -0.62"/></filter>' +
    '<rect width="100%" height="100%" filter="url(#ink)"/></svg>';
  var stars = document.createElement("div");
  stars.className = "stars";
  stars.setAttribute("aria-hidden", "true");
  stars.style.backgroundImage = starsURI();
  var beam = document.createElement("div");
  beam.className = "beam";
  beam.setAttribute("aria-hidden", "true");
  stage.insertBefore(beam, stage.firstChild);
  stage.insertBefore(stars, stage.firstChild);
  stage.insertBefore(smoke, stage.firstChild);

  /* ---------- 星盘 SVG ---------- */
  var host = document.createElement("div");
  host.className = "cosmos";
  host.setAttribute("aria-hidden", "true");
  viewport.insertBefore(host, viewport.firstChild);

  var svg = el("svg", { viewBox: "0 0 1000 560" }, host);
  var defs = el("defs", {}, svg);

  var core = el("radialGradient", { id: "core" }, defs);
  el("stop", { offset: "0", "stop-color": "#ffffff", "stop-opacity": "0.95" }, core);
  el("stop", { offset: "0.18", "stop-color": "#bcd2ff", "stop-opacity": "0.55" }, core);
  el("stop", { offset: "1", "stop-color": "#4a6fe0", "stop-opacity": "0" }, core);

  var sph = el("radialGradient", { id: "sphere", cx: "35%", cy: "30%", r: "75%" }, defs);
  el("stop", { offset: "0", "stop-color": "#f4f7ff" }, sph);
  el("stop", { offset: "0.55", "stop-color": "#7b86a6" }, sph);
  el("stop", { offset: "1", "stop-color": "#0c0f1b" }, sph);

  var glow = el("filter", { id: "glow", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: "2.2", result: "b" }, glow);
  var mg = el("feMerge", {}, glow);
  el("feMergeNode", { in: "b" }, mg); el("feMergeNode", { in: "SourceGraphic" }, mg);

  var clip = el("clipPath", { id: "above" }, defs);
  el("rect", { x: "0", y: "0", width: "1000", height: "500" }, clip);

  var below = el("clipPath", { id: "below" }, defs);
  el("rect", { x: "-400", y: "500", width: "1800", height: "80" }, below);

  var LINE = "#dfe8ff";

  /* 背景薄雾弧光 */
  el("circle", { cx: CX, cy: CY, r: 470, fill: "url(#core)", opacity: "0.55", "clip-path": "url(#above)" }, svg);

  /* 旋转的生肖环 */
  var clipG = el("g", { "clip-path": "url(#above)" }, svg);
  var dial = el("g", {}, clipG);

  [452, 440, 398, 262].forEach(function (r, i) {
    el("circle", { cx: CX, cy: CY, r: r, fill: "none", stroke: LINE, "stroke-width": i === 1 ? 1.4 : 0.7, opacity: i === 3 ? 0.25 : 0.7 }, dial);
  });

  var d = "";                                    // 刻度：每 1° 一刻，5° 中刻，30° 长刻
  for (var deg = 0; deg < 360; deg++) {
    var len = deg % 30 === 0 ? 20 : deg % 5 === 0 ? 11 : 5;
    var p1 = pol(440, deg), p2 = pol(440 - len, deg);
    d += "M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + "L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
  }
  el("path", { d: d, stroke: LINE, "stroke-width": 0.8, fill: "none", opacity: 0.8 }, dial);

  var medals = [];
  ANIMALS.forEach(function (a, k) {
    var base = k * 30;
    var bp = pol(419, base);                      // 地支文字，沿径向排列
    el("text", {
      x: bp[0], y: bp[1], transform: "rotate(" + base + " " + bp[0] + " " + bp[1] + ")",
      "text-anchor": "middle", "dominant-baseline": "middle",
      "font-family": SERIF, "font-size": 22, "font-weight": 700, fill: "#ffffff", opacity: 0.92
    }, dial, a[2]);

    var sp = pol(398, base), ep = pol(372, base); // 由大环伸向勋章的细线
    el("line", { x1: sp[0], y1: sp[1], x2: ep[0], y2: ep[1], stroke: LINE, "stroke-width": 0.7, opacity: 0.6 }, dial);

    var mp = pol(336, base);
    var g = el("g", { transform: "translate(" + mp[0].toFixed(1) + " " + mp[1].toFixed(1) + ")" }, dial);
    var inner = el("g", { class: "med" }, g);
    var r = rng(k * 13 + 5), pts = [];
    for (var j = 0; j < 6; j++) {                 // 小星座连线
      var ang = r() * Math.PI * 2, rad = 46 + r() * 30;
      pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    el("polyline", { points: pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "), fill: "none", stroke: LINE, "stroke-width": 0.6, opacity: 0.45 }, inner);
    pts.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 1.7, fill: "#fff", opacity: 0.85 }, inner); });
    el("circle", { class: "ring-out", r: 41, fill: "none", stroke: LINE, "stroke-width": 0.7, "stroke-dasharray": "2 3", opacity: 0.7 }, inner);
    el("circle", { class: "ring-main", r: 33, fill: "rgba(6,10,22,0.78)", stroke: LINE, "stroke-width": 1.2 }, inner);
    el("text", {
      class: "ch", "text-anchor": "middle", "dominant-baseline": "central", y: 2,
      "font-family": SERIF, "font-size": 38, "font-weight": 700, fill: "#cfdaf3"
    }, inner, a[0]);
    el("text", { class: "en", "text-anchor": "middle", y: 62, "font-family": "Georgia,serif", "font-style": "italic", "font-size": 14, fill: "#aebbd8" }, inner, a[1]);
    medals.push(inner);
  });

  /* 静止的轨道、行星与光核 */
  var still = el("g", { "clip-path": "url(#above)" }, svg);
  [112, 164, 218].forEach(function (r) {
    el("circle", { cx: CX, cy: CY, r: r, fill: "none", stroke: LINE, "stroke-width": 0.6, opacity: 0.4 }, still);
  });
  [
    { r: 112, size: 9, dur: 90, dir: 1, a: 40 },
    { r: 164, size: 14, dur: 140, dir: -1, a: 120 },
    { r: 218, size: 7, dur: 200, dir: 1, a: 250 },
    { r: 164, size: 11, dur: 140, dir: -1, a: 300, eclipse: true }
  ].forEach(function (pl) {
    var orb = el("g", { class: "orbit", style: "animation-duration:" + pl.dur + "s;animation-direction:" + (pl.dir > 0 ? "normal" : "reverse") }, still);
    var pp = pol(pl.r, pl.a);
    if (pl.eclipse) {
      el("circle", { cx: pp[0], cy: pp[1], r: pl.size + 5, fill: "none", stroke: "#fff", "stroke-width": 1, opacity: 0.8, filter: "url(#glow)" }, orb);
      el("circle", { cx: pp[0], cy: pp[1], r: pl.size, fill: "#02030a" }, orb);
    } else {
      el("circle", { cx: pp[0], cy: pp[1], r: pl.size, fill: "url(#sphere)" }, orb);
    }
  });
  var rays = "";
  for (var q = 0; q < 28; q++) {
    var rd = 180 + (q + 0.5) * (180 / 28);
    var a1 = pol(14, rd - 180), a2 = pol(58 + (q % 3) * 14, rd - 180);
    rays += "M" + a1[0].toFixed(1) + " " + a1[1].toFixed(1) + "L" + a2[0].toFixed(1) + " " + a2[1].toFixed(1);
  }
  el("path", { d: rays, stroke: "#fff", "stroke-width": 0.8, opacity: 0.55, fill: "none" }, still);
  el("circle", { cx: CX, cy: CY, r: 96, fill: "url(#core)" }, still);
  el("circle", { cx: CX, cy: CY - 2, r: 6, fill: "#fff", filter: "url(#glow)" }, still);

  /* 地平线与水面涟漪 */
  el("line", { x1: 40, y1: CY, x2: 960, y2: CY, stroke: "#fff", "stroke-width": 1.2, opacity: 0.9, filter: "url(#glow)" }, svg);
  for (var w = 1; w <= 5; w++) {
    el("ellipse", { cx: CX, cy: CY + w * 9, rx: 120 + w * 70, ry: 2 + w * 1.6, fill: "none", stroke: LINE, "stroke-width": 0.6, opacity: 0.4 - w * 0.06 }, svg);
  }
  var fog = el("radialGradient", { id: "fog" }, defs);
  el("stop", { offset: "0", "stop-color": "#c9d6ff", "stop-opacity": "0.2" }, fog);
  el("stop", { offset: "1", "stop-color": "#c9d6ff", "stop-opacity": "0" }, fog);
  el("ellipse", { cx: CX, cy: CY, rx: 640, ry: 80, fill: "url(#fog)", "clip-path": "url(#below)" }, svg);

  /* ---------- 对外接口 ---------- */
  var activeIdx = -1;
  window.Cosmos = {
    animals: ANIMALS,
    update: function (rot) {
      dial.setAttribute("transform", "rotate(" + rot.toFixed(2) + " " + CX + " " + CY + ")");
      var c = "rotate(" + (-rot).toFixed(2) + ")";
      for (var i = 0; i < medals.length; i++) medals[i].setAttribute("transform", c);
    },
    setActive: function (idx) {
      if (idx === activeIdx) return;
      activeIdx = idx;
      medals.forEach(function (m, i) { m.classList.toggle("on", i === idx); });
    },
    setBeam: function (pct) { stage.style.setProperty("--bx", pct.toFixed(2) + "%"); }
  };
})();
