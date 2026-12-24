(function () {
  "use strict";

  var root = document.documentElement;
  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
})();
