/* 三维旋转卡牌环（金框视差卡牌版）
 * - 读取 modules.js 生成卡牌
 * - 拖拽 / 箭头 / 键盘旋转卡牌环
 * - 正面卡牌：随鼠标（或自动摇摆）倾斜，金框扫光、魔法阵、星尘产生视差
 * - 点击正面卡牌：360° 翻转，并出现金色与青色双螺旋光带
 */
(function () {
  "use strict";

  var MODULES = window.MODULES || [];
  var N = MODULES.length;
  var STEP = 360 / N;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ring = document.getElementById("ring");
  var scene = document.getElementById("scene");
  var viewport = document.getElementById("viewport");
  var stage = document.getElementById("stage");
  var titleEl = document.getElementById("panel-title");
  var descEl = document.getElementById("panel-desc");
  var ctaEl = document.getElementById("panel-cta");
  var panelBody = document.querySelector(".panel-body");
  var cBack = document.getElementById("ribbon-back");
  var cFront = document.getElementById("ribbon-front");

  /* ---------- 星尘贴图：用随机圆点生成 SVG 作为背景图 ---------- */
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function dustURI(seed, count, rMin, rMax, hue, w, h) {
    var r = rng(seed), s = "";
    for (var i = 0; i < count; i++) {
      var warm = r() > 0.45;
      var fill = warm ? "hsl(45,90%,78%)" : "hsl(" + hue + ",90%,82%)";
      s += "<circle cx='" + (r() * w).toFixed(1) + "' cy='" + (r() * h).toFixed(1) + "' r='" +
           (rMin + r() * (rMax - rMin)).toFixed(2) + "' fill='" + fill + "' opacity='" + (0.35 + r() * 0.65).toFixed(2) + "'/>";
    }
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + h + "'>" + s + "</svg>";
    return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\")";
  }

  var MAGIC =
    '<svg class="magic" viewBox="0 0 200 200" fill="none" stroke="#f3d27a" stroke-width=".7" aria-hidden="true">' +
    '<circle cx="100" cy="100" r="92"/><circle cx="100" cy="100" r="78" stroke-dasharray="2 4"/>' +
    '<circle cx="100" cy="100" r="56"/><circle cx="100" cy="100" r="22"/>' +
    '<path d="M100 14L174.6 143H25.4Z"/><path d="M100 186L25.4 57H174.6Z"/></svg>';

  var ENGRAVE =
    '<svg class="engrave" viewBox="0 0 300 495" preserveAspectRatio="none" aria-hidden="true" fill="none">' +
    '<path d="M34 330V120C34 70 80 36 150 36S266 70 266 120V330Z" stroke="#3a2406" stroke-width="2.2"/>' +
    '<path d="M32 330V120C32 68 79 34 150 34S268 68 268 120V330Z" stroke="#fff0b8" stroke-width=".8" opacity=".8"/>' +
    '<rect x="52" y="356" width="196" height="76" rx="3" stroke="#3a2406" stroke-width="2"/>' +
    '<rect x="49" y="353" width="202" height="82" rx="5" stroke="#fff0b8" stroke-width=".8" opacity=".8"/>' +
    '<path d="M18 40Q40 24 60 18M282 40Q260 24 240 18M18 455Q40 471 60 477M282 455Q260 471 240 477" stroke="#4a3008" stroke-width="1.4"/>' +
    '<g fill="#7a1a30" stroke="#3a2406" stroke-width="1.2"><circle cx="22" cy="22" r="6"/><circle cx="278" cy="22" r="6"/><circle cx="22" cy="473" r="6"/><circle cx="278" cy="473" r="6"/></g>' +
    '<path d="M110 344h80M120 441h60" stroke="#3a2406" stroke-width="1.4"/></svg>';

  var BACK_EMBLEM =
    '<svg viewBox="0 0 200 200" fill="none" stroke="#e9c46a" stroke-width="1.2" aria-hidden="true">' +
    '<circle cx="100" cy="100" r="86"/><circle cx="100" cy="100" r="72" stroke-dasharray="3 5"/>' +
    '<circle cx="100" cy="100" r="46"/>' +
    '<rect x="52" y="52" width="96" height="96"/><rect x="52" y="52" width="96" height="96" transform="rotate(45 100 100)"/>' +
    '<circle cx="100" cy="100" r="10" fill="#e9c46a"/></svg>';

  /* ---------- 生成卡牌 ---------- */
  var cards = MODULES.map(function (m, i) {
    var isOpen = m.status === "open" && m.href;
    var el = document.createElement("div");
    el.className = "card";
    el.dataset.status = m.status;
    el.style.setProperty("--h", m.hue);
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", m.title + "，" + (isOpen ? "已开放" : "筹备中") + "。点击翻转卡牌");

    el.innerHTML =
      '<div class="tilt"><div class="flip">' +
        '<div class="face front">' +
          '<div class="art"></div>' +
          '<div class="window">' +
            '<div class="dust d1"></div><div class="dust d2"></div>' + MAGIC +
            '<div class="vig"></div><div class="dust d3"></div>' +
          '</div>' +
          '<div class="frame"></div>' + ENGRAVE +
          '<div class="orbit"></div>' +
          '<div class="hero-sym"></div>' +
          '<div class="plate"><b></b><span></span></div>' +
          '<div class="state"></div>' +
          '<div class="sheen"></div>' +
        '</div>' +
        '<div class="face back"><span class="t1">AI · GRIMOIRE</span>' + BACK_EMBLEM + '<span class="t2">MODULE SEAL</span></div>' +
      '</div></div>';

    el.querySelector(".d1").style.backgroundImage = dustURI(i * 7 + 1, 26, 0.6, 1.2, m.hue, 200, 300);
    el.querySelector(".d2").style.backgroundImage = dustURI(i * 7 + 2, 18, 0.9, 1.8, m.hue, 240, 360);
    el.querySelector(".d3").style.backgroundImage = dustURI(i * 7 + 3, 10, 1.6, 3.2, m.hue, 280, 420);
    el.querySelector(".hero-sym").textContent = m.glyph;
    el.querySelector(".plate b").textContent = m.en;
    el.querySelector(".plate span").textContent = m.title;
    el.querySelector(".state").textContent = isOpen ? "已开放" : "筹备中";

    ring.appendChild(el);

    el.addEventListener("click", function () {
      if (moved > 6) return;                     // 拖拽之后不触发点击
      if (i !== active) goTo(i); else flip();    // 侧边卡牌转到正面；正面卡牌翻转
    });
    el.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && i === active) { e.preventDefault(); flip(); }
    });
    el.addEventListener("focus", function () { if (i !== active) goTo(i); });
    return el;
  });

  /* ---------- 状态 ---------- */
  var angle = 0, target = 0, active = 0, radius = 0;
  var dragging = false, moved = 0, lastX = 0, lastT = 0, velocity = 0;
  var pointer = { x: 0, y: 0, t: -1e9 };               // 鼠标位置（-0.5 到 0.5）与最近移动时间
  var fronts = cards.map(function (c) { return c.querySelector(".front"); });
  var tiltState = cards.map(function () { return { rx: 0, ry: 0 }; });
  var flipStart = 0;                                     // 翻转开始时间，0 表示没有在翻转
  var hudAnimal = -1, beamX = 62;
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  function setHud(i) {
    var a = Cosmos.animals[i];
    document.getElementById("hud-zh").textContent = a[0];
    document.getElementById("hud-en").textContent = a[1].toUpperCase() + ".";
    document.getElementById("hud-plate").textContent = a[2] + " · PLATE " + ROMAN[i];
  }
  var FLIP_MS = 1400;

  function mod(n, m) { return ((n % m) + m) % m; }
  function ease(p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }

  function layout() {
    var w = cards[0].offsetWidth;
    radius = Math.round((w / 2) / Math.tan(Math.PI / N)) + 30;   // 30 是卡牌之间的间距
    cards.forEach(function (c, i) {
      c.style.transform = "rotateY(" + (i * STEP) + "deg) translateZ(" + radius + "px)";
    });
    sizeCanvas(cBack); sizeCanvas(cFront);
  }

  function setPanel(i) {
    var m = MODULES[i], isOpen = m.status === "open" && m.href;
    titleEl.textContent = m.title;
    descEl.textContent = m.desc;
    ctaEl.textContent = isOpen ? "进入「" + m.title + "」" : "筹备中，敬请期待";
    ctaEl.href = isOpen ? m.href : "#";
    ctaEl.classList.toggle("disabled", !isOpen);
    Array.prototype.forEach.call(panelBody.children, function (c) {
      c.style.animation = "none"; void c.offsetWidth; c.style.animation = "";
    });
  }

  function goTo(i) {
    var base = -i * STEP, k = Math.round((angle - base) / 360);
    target = base + k * 360; kick();
  }
  function snap(extra) { target = Math.round((angle + (extra || 0)) / STEP) * STEP; kick(); }
  function step(dir) { target = Math.round(target / STEP) * STEP - dir * STEP; kick(); }
  function flip() { if (flipStart) return; flipStart = performance.now(); kick(); }

  /* ---------- 双螺旋光带 ---------- */
  function sizeCanvas(c) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), r = viewport.getBoundingClientRect();
    c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
    c._dpr = dpr; c._w = r.width; c._h = r.height;
  }
  function drawRibbons(p) {
    var strands = [{ phase: 0, color: "255,211,106" }, { phase: Math.PI, color: "127,243,224" }];
    [cBack, cFront].forEach(function (c, layer) {         // layer 0 画在卡牌后方，1 画在前方
      var g = c.getContext("2d");
      g.setTransform(c._dpr, 0, 0, c._dpr, 0, 0);
      g.clearRect(0, 0, c._w, c._h);
      if (p <= 0 || p >= 1) return;
      var cw = cards[0].offsetWidth, H = cw * 1.65;
      var cx = c._w / 2, cy = c._h / 2, R = cw * 0.72;
      var env = Math.sin(Math.PI * p), spin = p * Math.PI * 5, loops = 3.2;
      g.lineCap = "round";
      strands.forEach(function (s) {
        var prev = null;
        for (var k = 0; k <= 160; k++) {
          var u = k / 160 * 2 - 1;                         // -1 到 1，自下而上
          var phi = u * loops * Math.PI + s.phase + spin;
          var z = Math.cos(phi);                            // 1 靠近观众，-1 在卡牌后方
          var x = cx + R * Math.sin(phi) * (0.55 + 0.45 * env);
          var y = cy - u * H * 0.6 + z * R * 0.1;
          if (prev && ((z >= 0) === (layer === 1))) {
            var depth = (z + 1) / 2;
            g.strokeStyle = "rgba(" + s.color + "," + ((0.25 + 0.75 * depth) * env).toFixed(3) + ")";
            g.lineWidth = 1.5 + 3 * depth;
            g.shadowColor = "rgba(" + s.color + ",0.9)"; g.shadowBlur = 14;
            g.beginPath(); g.moveTo(prev.x, prev.y); g.lineTo(x, y); g.stroke();
          }
          prev = { x: x, y: y };
        }
      });
    });
  }

  /* ---------- 渲染循环 ---------- */
  var raf = 0;
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  function frame(ts) {
    raf = 0;
    ts = ts || performance.now();

    if (!dragging) {
      if (reduceMotion) angle = target; else angle += (target - angle) * 0.12;
    }
    ring.style.transform = "translateZ(" + (-radius) + "px) rotateY(" + angle + "deg)";

    /* 背景星盘：随卡牌环同步转动，每转一张卡牌转一个生肖（30°） */
    if (window.Cosmos) {
      Cosmos.update(angle * (30 / STEP) - 60);
      var animal = mod(Math.round(-angle / STEP), 12);
      if (animal !== hudAnimal) { hudAnimal = animal; Cosmos.setActive(animal); setHud(animal); }
    }

    var front = mod(Math.round(-angle / STEP), N);
    if (front !== active) { active = front; setPanel(active); flipStart = 0; }

    /* 正面卡牌的目标倾斜：鼠标最近移动过就跟随鼠标，否则自动轻微摇摆 */
    var w = Math.max(0, Math.min(1, 1 - (ts - pointer.t - 1500) / 800));
    var swayY = Math.sin(ts * 0.0011) * 18, swayX = Math.sin(ts * 0.0008 + 1) * 10;
    var tY = reduceMotion ? 0 : swayY * (1 - w) + pointer.x * 2 * 24 * w;
    var tX = reduceMotion ? 0 : swayX * (1 - w) + -pointer.y * 2 * 16 * w;

    /* 追光：鼠标附近跟随鼠标，否则缓慢漂移 */
    if (window.Cosmos && !reduceMotion) {
      var bt = (0.62 + Math.sin(ts * 0.0002) * 0.12) * 100 * (1 - w) + (pointer.x + 0.5) * 100 * w;
      beamX += (bt - beamX) * 0.06;
      Cosmos.setBeam(beamX);
    }

    var flipAngle = 0, p = 0;
    if (flipStart) {
      p = (ts - flipStart) / FLIP_MS;
      if (p >= 1) { flipStart = 0; p = 0; } else flipAngle = 360 * ease(p);
    }

    for (var i = 0; i < N; i++) {
      var d = mod(i * STEP + angle + 180, 360) - 180;
      var f = (Math.cos(d * Math.PI / 180) + 1) / 2;
      var isFront = i === front, st = tiltState[i], c = cards[i];
      st.ry += ((isFront ? tY : 0) - st.ry) * 0.1;
      st.rx += ((isFront ? tX : 0) - st.rx) * 0.1;
      var obl = Math.min(1, (Math.abs(st.ry) + Math.abs(st.rx)) / 22);
      c.style.setProperty("--ry", st.ry.toFixed(2));
      c.style.setProperty("--rx", st.rx.toFixed(2));
      c.style.setProperty("--px", (st.ry / 24).toFixed(3));
      c.style.setProperty("--py", (-st.rx / 16).toFixed(3));
      c.style.setProperty("--obl", obl.toFixed(3));
      c.style.setProperty("--sweep", (50 + st.ry * 2.6 - st.rx * 1.2).toFixed(1) + "%");
      var bri = 0.3 + 0.7 * f;                          // 侧边卡牌变暗；正面卡牌不加滤镜，保留立体视差
      fronts[i].style.filter = bri > 0.97 ? "none" : "brightness(" + bri.toFixed(3) + ")";
      c.style.setProperty("--flip", isFront ? flipAngle.toFixed(2) : 0);
    }
    drawRibbons(flipStart ? p : 0);

    if (!reduceMotion || dragging || flipStart || Math.abs(target - angle) > 0.02) raf = requestAnimationFrame(frame);
    else angle = target;
  }

  /* ---------- 拖拽与指针 ---------- */
  viewport.addEventListener("pointerdown", function (e) {
    dragging = true; moved = 0; velocity = 0;
    lastX = e.clientX; lastT = performance.now();
    viewport.classList.add("dragging"); kick();
  });
  window.addEventListener("pointermove", function (e) {
    var r = stage.getBoundingClientRect();
    pointer.x = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
    pointer.y = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
    pointer.t = performance.now();
    if (!reduceMotion) {
      scene.style.setProperty("--tilt-y", (pointer.x * 6).toFixed(2) + "deg");
      scene.style.setProperty("--tilt-x", (-4 - pointer.y * 4).toFixed(2) + "deg");
    }
    if (!dragging) { kick(); return; }
    var dx = e.clientX - lastX, now = performance.now();
    moved += Math.abs(dx);
    angle += dx * 0.32;
    velocity = dx / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
  });
  function release() {
    if (!dragging) return;
    dragging = false; viewport.classList.remove("dragging");
    snap(velocity * 120);
    setTimeout(function () { moved = 0; }, 0);
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  /* ---------- 滚轮、键盘、按钮 ---------- */
  var wheelLock = 0;
  viewport.addEventListener("wheel", function (e) {
    var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (!d || Date.now() - wheelLock < 260) return;
    wheelLock = Date.now(); step(d > 0 ? 1 : -1);
  }, { passive: true });
  window.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
  });
  document.getElementById("prev").addEventListener("click", function () { step(-1); });
  document.getElementById("next").addEventListener("click", function () { step(1); });


  /* ---------- 初始化 ---------- */
  window.addEventListener("resize", function () { layout(); kick(); });
  layout();
  setPanel(0);
  if (reduceMotion) { angle = target = 0; } else { angle = -200; target = 0; }   // 开场自转到第一张
  kick();
})();
