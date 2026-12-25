(function () {
  "use strict";

  var root = document.documentElement;
  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Reveal on scroll. The hidden state only applies when JS adds .js,
     so content stays visible if scripts fail or motion is reduced. */
  if (!reduce) {
    root.classList.add("js");

    var pending = [].slice.call(document.querySelectorAll(".reveal"));
    var observer = null;

    function show(el) {
      el.classList.add("in");
      if (observer) observer.unobserve(el);
    }

    function showInView() {
      if (!pending.length) return;
      var vh = window.innerHeight || root.clientHeight;
      pending = pending.filter(function (el) {
        if (el.classList.contains("in")) return false;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) {
          show(el);
          return false;
        }
        return true;
      });
    }

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) show(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      pending.forEach(function (el) {
        observer.observe(el);
      });
    }

    window.addEventListener("scroll", showInView, { passive: true });
    window.addEventListener("resize", showInView, { passive: true });
    showInView();
  }

  /* Highlight the current section in the header nav. */
  var links = [].slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var sections = [].slice.call(document.querySelectorAll("main section[id]"));

  function updateNav() {
    if (!links.length || !sections.length) return;
    var line = (window.scrollY || 0) + window.innerHeight * 0.45;
    var currentId = null;
    sections.forEach(function (section) {
      var top = section.getBoundingClientRect().top + (window.scrollY || 0);
      if (top <= line) currentId = section.id;
    });
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + currentId) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateNav, { passive: true });
  window.addEventListener("resize", updateNav, { passive: true });
  updateNav();

  /* Card sheen follows the pointer on fine pointers only. */
  if (!reduce && fine) {
    [].slice.call(document.querySelectorAll(".card")).forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  /* 3D lattice field in the hero.
     Drawn with plain Canvas 2D: no libraries, no WebGL, no network.
     - Pointer (fine pointers only) tilts the field and moves a soft light.
     - Dragging anywhere on the field rotates it (mouse and touch).
     - Reduced motion: one still frame, no loop, no pointer effects.
     - The loop pauses when the hero is off screen or the tab is hidden. */
  var canvas = document.getElementById("field");
  var hero = document.getElementById("home");

  if (canvas && hero && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = 0;
    var H = 0;
    var cols = 30;
    var rows = 16;
    var running = false;
    var inView = true;
    var raf = 0;
    var t0 = performance.now();
    var lastFrame = 0;

    var yaw = 0.5;
    var pitch = 0.46;
    var targetYaw = 0.5;
    var targetPitch = 0.46;

    var ptr = { active: false, nx: 0, ny: 0, x: 0, y: 0 };
    var drag = { active: false, id: null, x: 0, y: 0 };

    function resize() {
      var r = hero.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      var dpr = Math.min(window.devicePixelRatio || 1, W < 720 ? 1.25 : 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var narrow = W < 760;
      cols = narrow ? 22 : 34;
      rows = narrow ? 15 : 18;

      if (!running) draw(performance.now());
    }

    function draw(now) {
      var t = reduce ? 0 : (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);

      var narrow = W < 760;
      var cx = narrow ? W * 0.5 : W * 0.72;
      var cy = narrow ? H * 0.64 : H * 0.5;
      var unit = narrow ? W * 0.42 : Math.min(W * 0.42, H * 0.74);

      var pointerYaw = ptr.active && fine ? ptr.nx * 0.22 : 0;
      var pointerPitch = ptr.active && fine ? -ptr.ny * 0.12 : 0;
      var drift = reduce ? 0 : Math.sin(t * 0.14) * 0.1;

      var y = yaw + pointerYaw + drift;
      var p = Math.max(0.1, Math.min(1.05, pitch + pointerPitch));
      var cosY = Math.cos(y);
      var sinY = Math.sin(y);
      var cosP = Math.cos(p);
      var sinP = Math.sin(p);

      var span = 1.55;
      var focal = 3.3;
      var zOffset = 2.15;
      var i;
      var j;

      for (j = 0; j < rows; j++) {
        var v = (j / (rows - 1)) * 2 - 1;
        for (i = 0; i < cols; i++) {
          var u = (i / (cols - 1)) * 2 - 1;
          var wx = u * span;
          var wz = v * span;

          var wave =
            Math.sin(u * 2.5 + t * 0.5) * 0.16 +
            Math.cos(v * 2.1 - t * 0.36) * 0.13;

          if (ptr.active && fine) {
            var dx = u - ptr.nx * 1.15;
            var dz = v - ptr.ny * 1.15;
            wave += 0.34 * Math.exp(-(dx * dx + dz * dz) * 2.4);
          }

          var wy = wave;

          var x1 = wx * cosY - wz * sinY;
          var z1 = wx * sinY + wz * cosY;
          var y2 = wy * cosP - z1 * sinP;
          var z2 = wy * sinP + z1 * cosP;

          var depth = focal + z2 + zOffset;
          if (depth < 0.6) continue;
          var s = focal / depth;

          var px = cx + x1 * s * unit;
          var py = cy - y2 * s * unit * 1.15 + 0.22 * unit * s;

          if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;

          var near = Math.max(0, Math.min(1, (s - 0.55) / 0.75));
          var lift = Math.max(0, Math.min(1, (wave + 0.25) * 1.8));
          var size = 1.1 + near * 2.1 + lift * 0.6;
          var alpha = Math.min(1, 0.3 + near * 0.62 + lift * 0.25);

          var r1 = Math.round(122 + (159 - 122) * lift);
          var g1 = Math.round(167 + (245 - 167) * lift);
          var b1 = Math.round(255 + (207 - 255) * lift);
          ctx.fillStyle = "rgba(" + r1 + "," + g1 + "," + b1 + "," + alpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(px, py, size, 0, 6.2832);
          ctx.fill();
        }
      }

      if (ptr.active && fine) {
        var g = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 300);
        g.addColorStop(0, "rgba(159,245,207,0.16)");
        g.addColorStop(1, "rgba(159,245,207,0)");
        ctx.fillStyle = g;
        ctx.fillRect(ptr.x - 300, ptr.y - 300, 600, 600);
      }
    }

    function frame(now) {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      if (now - lastFrame < 33) return;
      lastFrame = now;

      yaw += (targetYaw - yaw) * 0.07;
      pitch += (targetPitch - pitch) * 0.07;
      draw(now);
    }

    function setRunning(on) {
      on = on && !reduce && inView && !document.hidden;
      if (on === running) return;
      running = on;
      if (running) {
        lastFrame = 0;
        raf = window.requestAnimationFrame(frame);
      } else {
        window.cancelAnimationFrame(raf);
      }
    }

    if (!reduce) {
      canvas.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        drag.active = true;
        drag.id = e.pointerId;
        drag.x = e.clientX;
        drag.y = e.clientY;
        canvas.classList.add("dragging");
        try {
          if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
        } catch (err) {
          /* ignore pointers that cannot be captured */
        }
      });

      canvas.addEventListener("pointermove", function (e) {
        var r = canvas.getBoundingClientRect();
        if (e.pointerType !== "touch") {
          ptr.active = true;
          ptr.x = e.clientX - r.left;
          ptr.y = e.clientY - r.top;
          ptr.nx = (ptr.x / Math.max(1, r.width)) * 2 - 1;
          ptr.ny = (ptr.y / Math.max(1, r.height)) * 2 - 1;
        }
        if (drag.active && e.pointerId === drag.id) {
          var dx = e.clientX - drag.x;
          var dy = e.clientY - drag.y;
          drag.x = e.clientX;
          drag.y = e.clientY;
          targetYaw += dx * 0.007;
          targetPitch = Math.max(0.12, Math.min(1, targetPitch + dy * 0.004));
        }
      });

      function endDrag(e) {
        if (!drag.active || (e && e.pointerId !== drag.id)) return;
        drag.active = false;
        drag.id = null;
        canvas.classList.remove("dragging");
      }

      canvas.addEventListener("pointerup", endDrag);
      canvas.addEventListener("pointercancel", endDrag);
      canvas.addEventListener("pointerleave", function (e) {
        if (e.pointerType !== "touch") ptr.active = false;
      });

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(
          function (entries) {
            inView = entries[0].isIntersecting;
            setRunning(true);
          },
          { threshold: 0.02 }
        ).observe(hero);
      }

      document.addEventListener("visibilitychange", function () {
        setRunning(true);
      });
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("load", resize);
    resize();
    setRunning(true);
  }
})();
