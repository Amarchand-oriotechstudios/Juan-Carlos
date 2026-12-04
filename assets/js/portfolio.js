/* ============================================================
   portfolio.js — project gallery behaviors
   Exposes window.JCPortfolio.init(), called by main.js.
   Placeholder init: the filter UI and cards ship in a later
   phase; every lookup is defensive so this never throws when
   optional elements are absent.
   ============================================================ */
(function () {
  "use strict";

  /**
   * Optional project filtering (FR-4).
   * Expects (when built): filter buttons with [data-filter]
   * and cards with [data-category]. No-ops until they exist.
   */
  function initFiltering() {
    var buttons = Array.prototype.slice.call(
      document.querySelectorAll("[data-filter]")
    );
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("[data-category]")
    );
    if (buttons.length === 0 || cards.length === 0) return;

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");

        buttons.forEach(function (b) {
          var active = b === button;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });

        cards.forEach(function (card) {
          var categories = (card.getAttribute("data-category") || "").split(/\s+/);
          var show = filter === "all" || categories.indexOf(filter) !== -1;
          card.hidden = !show;
        });
      });
    });
  }

  window.JCPortfolio = {
    init: function () {
      initFiltering();
    },
  };
})();
