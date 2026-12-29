(function () {
  "use strict";
  var links = document.querySelectorAll(".nav a");
  var sections = document.querySelectorAll("main section[id]");

  // Highlight the section being read.
  function updateNav() {
    var current = "";
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = s.id;
    });
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + current) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  var copy = document.getElementById("copy");
  if (copy) {
    copy.addEventListener("click", function () {
      var email = copy.dataset.email;
      if (!navigator.clipboard) { copy.textContent = email; return; }
      navigator.clipboard.writeText(email).then(
        function () { copy.textContent = "Email address copied"; },
        function () { copy.textContent = email; }
      );
    });
  }
})();

(function () {
  "use strict";
  var all = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var root = document.documentElement;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Scroll: progress bar, and project screenshots turn to face the reader.
  var queued = false;
  function paint() {
    queued = false;
    var max = root.scrollHeight - window.innerHeight;
    root.style.setProperty("--s", max > 0 ? window.scrollY / max : 0);
    if (calm) return;
    all(".case").forEach(function (c) {
      var top = c.getBoundingClientRect().top;
      var p = Math.max(0, Math.min(1, (top - window.innerHeight * 0.2) / (window.innerHeight * 0.7)));
      c.querySelector(".shot").style.setProperty("--p", p.toFixed(3));
    });
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  paint();

  // Hero: the 3D stack follows the pointer.
  var hero = document.querySelector(".hero");
  var stage = document.getElementById("stage");
  if (!calm && mouse && stage) {
    hero.addEventListener("pointermove", function (e) {
      stage.style.setProperty("--ry", ((e.clientX / window.innerWidth - 0.5) * 18).toFixed(2) + "deg");
      stage.style.setProperty("--rx", ((0.5 - e.clientY / window.innerHeight) * 12).toFixed(2) + "deg");
    });
  }

  // Reveal blocks as they enter the screen.
  if (!calm && "IntersectionObserver" in window) {
    root.classList.add("js");
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (i) {
        if (i.isIntersecting) { i.target.classList.add("in"); io.unobserve(i.target); }
      });
    }, { threshold: 0.08 });
    all(".reveal").forEach(function (el) { io.observe(el); });
  }

  // Project filter.
  all(".filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.f;
      all(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      all(".case").forEach(function (c) { c.hidden = f !== "all" && c.dataset.k !== f; });
      queue();
    });
  });
  // A link to a hidden project brings all projects back.
  all(".stage a").forEach(function (a) {
    a.addEventListener("click", function () { document.querySelector('[data-f="all"]').click(); });
  });

  // Click a screenshot to see it larger.
  var zoom = document.getElementById("zoom");
  if (zoom && zoom.showModal) {
    all(".shot img").forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      function open() {
        var big = zoom.querySelector("img");
        big.src = img.src;
        big.alt = img.alt;
        zoom.showModal();
      }
      img.addEventListener("click", open);
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }
})();

// Small inheritance example: one spouse with sons and daughters.
(function () {
  "use strict";
  var sp = document.getElementById("d-sp"), s = document.getElementById("d-s"), d = document.getElementById("d-d");
  var bar = document.getElementById("d-bar"), out = document.getElementById("d-out");
  if (!sp) return;
  function frac(n, m) {
    var a = n, b = m;
    while (b) { var r = a % b; a = b; b = r; }
    return n / a + "/" + m / a;
  }
  function show() {
    var k = sp.value === "wife" ? 8 : 4, sons = +s.value, girls = +d.value, parts = 2 * sons + girls;
    var rows = [
      [sp.value === "wife" ? "Wife" : "Husband", parts, frac(1, k), "#7ee08a"],
      [sons > 1 ? "Each son" : "Son", 2 * sons * (k - 1), frac(2 * (k - 1), k * parts), "#6aa8ff"]
    ];
    if (girls) rows.push([girls > 1 ? "Each daughter" : "Daughter", girls * (k - 1), frac(k - 1, k * parts), "#ffb454"]);
    bar.innerHTML = rows.map(function (x) { return '<i style="flex:' + x[1] + ';background:' + x[3] + '"></i>'; }).join("");
    out.innerHTML = rows.map(function (x) { return '<li><b style="color:' + x[3] + '">' + x[0] + '</b>: ' + x[2] + '</li>'; }).join("");
  }
  [sp, s, d].forEach(function (el) { el.addEventListener("change", show); });
  show();
})();

// 3D background: a field of dots whose shape and colour follow the project on screen.
(function () {
  "use strict";
  var cv = document.createElement("canvas"), g = cv.getContext("2d");
  if (!g) return;
  cv.id = "field";
  cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shapes = {
    wave: function (x, z, t) { return Math.sin(x * 2.5 + t) * 0.5 + Math.sin(z * 7 + t * 0.7) * 0.5; },
    terraces: function (x, z, t) { return (x < -0.3 ? -0.4 : x < 0.4 ? 0.9 : 0.2) + Math.sin(z * 9 + t) * 0.15; },
    swell: function (x, z, t) { return Math.sin(x * 1.3 + z * 4 + t * 0.5); },
    ripple: function (x, z, t) { return Math.sin(Math.hypot(x, (z - 0.4) * 3) * 6 - t * 2.5) * 0.8; },
    shelves: function (x, z, t) { return (Math.sin(z * 26) > 0 ? 0.6 : -0.5) + Math.sin(x * 2 + t) * 0.12; }
  };
  var home = [[139, 132, 255], "wave"];
  var looks = {
    faraid: [[126, 224, 138], "terraces"],
    deeds: [[79, 209, 181], "swell"],
    wiremirror: [[106, 168, 255], "ripple"],
    "baith-al-hikma": [[255, 180, 84], "shelves"]
  };
  var names = Object.keys(shapes), mix = { wave: 1, terraces: 0, swell: 0, ripple: 0, shelves: 0 };
  var look = home, rgb = home[0].slice(), W, H, t = 0, mx = 0, aim = 0;

  function size() {
    var r = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * r; cv.height = H * r;
    g.setTransform(r, 0, 0, r, 0, 0);
  }
  function pick() {
    look = home;
    Object.keys(looks).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.hidden) return;
      var b = el.getBoundingClientRect();
      if (b.top < H * 0.55 && b.bottom > H * 0.45) look = looks[id];
    });
  }
  function draw(ease) {
    names.forEach(function (n) { mix[n] += ((look[1] === n ? 1 : 0) - mix[n]) * ease; });
    rgb = rgb.map(function (v, i) { return v + (look[0][i] - v) * ease; });
    mx += (aim - mx) * 0.05;
    var active = names.filter(function (n) { return mix[n] > 0.01; });
    var cols = W < 700 ? 44 : 90, rows = 26;
    g.clearRect(0, 0, W, H);
    for (var j = rows - 1; j >= 0; j--) {
      var z = j / (rows - 1), f = 1 / (0.6 + z * 2.4), dot = 1 + f * 1.8;
      g.fillStyle = "rgba(" + rgb.map(Math.round) + "," + (0.1 + f * 0.3).toFixed(2) + ")";
      for (var i = 0; i < cols; i++) {
        var x = i / (cols - 1) * 4 - 2, h = 0;
        for (var a = 0; a < active.length; a++) h += shapes[active[a]](x, z, t) * mix[active[a]];
        g.fillRect(W / 2 + (x + mx * 0.1) * W * 0.8 * f, H * 0.45 + H * (0.32 - h * 0.06) * f, dot, dot);
      }
    }
  }
  function loop() { t += 0.012; draw(0.04); requestAnimationFrame(loop); }
  window.addEventListener("resize", function () { size(); if (calm) draw(1); });
  window.addEventListener("scroll", function () { pick(); if (calm) draw(1); }, { passive: true });
  window.addEventListener("pointermove", function (e) { aim = e.clientX / W - 0.5; }, { passive: true });
  size(); pick();
  if (calm) draw(1); else loop();
})();
