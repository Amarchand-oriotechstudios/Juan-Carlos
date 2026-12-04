/* ============================================================
   main.js — application entry point
   Loads last (defer order is preserved). Calls each module's
   init() only if the module is present, so a missing optional
   script never breaks the page.
   ============================================================ */
(function () {
  "use strict";

  function init() {
    var modules = [window.JCNavigation, window.JCPortfolio, window.JCContact, window.JCReveal];

    modules.forEach(function (mod) {
      if (mod && typeof mod.init === "function") {
        mod.init();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
