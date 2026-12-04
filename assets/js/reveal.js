/* ============================================================
   reveal.js — subtle scroll-reveal animation
   Exposes window.JCReveal.init(), called by main.js.
   Design reference: docs/design-system.md §8 (motion principles).

   - Elements fade + translateY(12px) once when entering view.
   - Fully disabled under prefers-reduced-motion.
   - Fails safe: without IntersectionObserver or JS, all content
     is simply visible (the .reveal-hide class is only added by JS).
   ============================================================ */
(function () {
  "use strict";

  var SELECTORS =
    ".section .section-index, .section h2, .section .section-intro, " +
    ".section .row, .section .timeline, .section .edu-list, " +
    ".section form, .section .contact-list, .section .social-list, " +
    ".hero__name, .hero__role, .hero__intro, .hero__actions, .hero__portrait";

  function init() {
    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var targets = Array.prototype.slice.call(
      document.querySelectorAll(SELECTORS)
    );
    if (targets.length === 0) return;

    // Reduced motion or no IO support: keep everything visible.
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    targets.forEach(function (el, index) {
      el.classList.add("reveal-hide");
      // Small stagger within each section, capped so long pages stay snappy
      var stagger = (index % 6) * 70; // 0, 70, 140 … 350ms
      el.style.transitionDelay = stagger + "ms";
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  window.JCReveal = { init: init };
})();
