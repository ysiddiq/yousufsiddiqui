/* =====================================================
   Yousuf Siddiqui — site behavior
   Theme toggle, mobile nav, scroll progress,
   reveal-on-scroll, back-to-top, copy-to-clipboard.
   ===================================================== */

(function () {
  "use strict";

  /* ---------- Theme (applied early via inline script in <head>) ---------- */
  function initTheme() {
    var toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    // The markup ships with a light-mode label; correct it for the theme
    // the page actually loaded in (system preference or saved choice).
    var loaded = document.documentElement.getAttribute("data-theme");
    toggle.setAttribute("aria-label", loaded === "dark" ? "Switch to light mode" : "Switch to dark mode");

    toggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      toggle.setAttribute("aria-label", next === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    var btn = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav-links");
    if (!btn || !links) return;

    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Scroll progress bar ---------- */
  function initProgress() {
    var bar = document.querySelector(".progress");
    if (!bar) return;

    function update() {
      var h = document.documentElement;
      var scrollable = h.scrollHeight - h.clientHeight;
      var pct = scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0;
      bar.style.width = pct + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Reveal sections on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    var fold = window.innerHeight;
    items.forEach(function (el, i) {
      // Above the fold at load: show at once, so the page is never blank.
      if (el.getBoundingClientRect().top < fold) {
        el.style.transition = "none";
        el.classList.add("visible");
        requestAnimationFrame(function () { el.style.transition = ""; });
        return;
      }
      el.style.transitionDelay = Math.min(i * 60, 300) + "ms";
      io.observe(el);
    });
  }

  /* ---------- Back to top ---------- */
  function initToTop() {
    var btn = document.querySelector(".to-top");
    if (!btn) return;

    window.addEventListener("scroll", function () {
      btn.classList.toggle("show", window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Copy to clipboard ---------- */
  function initCopy() {
    document.querySelectorAll(".copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy") || "";
        var done = function () {
          var original = btn.textContent;
          btn.textContent = "Copied";
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove("copied");
          }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else {
          fallback();
        }

        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "absolute";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
    });
  }

  /* ---------- PDF embed fallback (mobile browsers often block it) ---------- */
  function initPdfFallback() {
    var frame = document.querySelector(".pdf-frame");
    var fallback = document.querySelector(".pdf-fallback");
    if (!frame || !fallback) return;

    var isSmall = window.matchMedia("(max-width: 680px)").matches;
    if (isSmall) {
      frame.style.display = "none";
      fallback.style.display = "block";
    }
  }

  /* ---------- Dynamic footer year ---------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  function init() {
    initTheme();
    initNav();
    initProgress();
    initReveal();
    initToTop();
    initCopy();
    initPdfFallback();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
