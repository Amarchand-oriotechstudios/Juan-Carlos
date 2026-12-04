/* ============================================================
   navigation.js — navbar behaviors
   Exposes window.JCNavigation.init(), called by main.js.
   All lookups are defensive: missing elements never throw.
   ============================================================ */
(function () {
  "use strict";

  /** Add .is-scrolled to the navbar once the page leaves the top. */
  function initScrollShadow() {
    var nav = document.querySelector(".site-nav");
    if (!nav) return;

    var onScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /** Highlight the nav link matching the section currently in view. */
  function initActiveSection() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll(".site-nav .nav-link[href^='#']")
    );
    if (links.length === 0 || !("IntersectionObserver" in window)) return;

    var sections = links
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        var section = document.getElementById(id);
        return section ? { link: link, section: section } : null;
      })
      .filter(Boolean);
    if (sections.length === 0) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var match = sections.find(function (s) {
            return s.section === entry.target;
          });
          if (!match) return;
          links.forEach(function (l) {
            l.classList.toggle("is-active", l === match.link);
            if (l === match.link) {
              l.setAttribute("aria-current", "true");
            } else {
              l.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(function (s) {
      observer.observe(s.section);
    });
  }

  /** Close the mobile collapse panel after tapping a nav link,
      after pressing Escape, or after tapping outside the panel. */
  function initAutoClose() {
    var panel = document.getElementById("primaryNav");
    if (!panel || typeof bootstrap === "undefined" || !bootstrap.Collapse) return;

    var closeIfOpen = function () {
      if (panel.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(panel).hide();
      }
    };

    panel.addEventListener("click", function (event) {
      if (event.target.closest(".nav-link")) closeIfOpen();
    });

    // Keyboard support: Escape closes the open mobile menu and
    // returns focus to the toggle button.
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !panel.classList.contains("show")) return;
      closeIfOpen();
      var toggler = document.querySelector(".navbar-toggler");
      if (toggler) toggler.focus();
    });

    // Tap/click outside the open panel closes it (mobile usability).
    document.addEventListener("click", function (event) {
      if (!panel.classList.contains("show")) return;
      if (event.target.closest(".site-nav")) return;
      closeIfOpen();
    });
  }

  /** Keep the footer copyright year current. */
  function initFooterYear() {
    document.querySelectorAll("[data-current-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  window.JCNavigation = {
    init: function () {
      initScrollShadow();
      initActiveSection();
      initAutoClose();
      initFooterYear();
    },
  };
})();
