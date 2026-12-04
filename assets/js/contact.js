/* ============================================================
   contact.js — contact form behaviors (FR-5)
   Exposes window.JCContact.init(), called by main.js.

   FRONTEND-ONLY: this form does NOT deliver messages. On valid
   submit it shows a truthful notice that live delivery requires
   a separately approved form service/backend, and points to the
   email address on the page. It never claims success, never
   stores input, and must never contain credentials or keys.
   ============================================================ */
(function () {
  "use strict";

  // Sensible email check: local@domain.tld, no whitespace.
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function getField(form, id) {
    var el = document.getElementById(id);
    return el && form.contains(el) ? el : null;
  }

  function showError(field, message) {
    var error = document.getElementById(field.id + "-error");
    field.setAttribute("aria-invalid", "true");
    field.classList.add("is-invalid");
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
  }

  function clearError(field) {
    var error = document.getElementById(field.id + "-error");
    field.removeAttribute("aria-invalid");
    field.classList.remove("is-invalid");
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  }

  function validateField(field) {
    var value = field.value.trim();
    var label = field.name === "email" ? "email address" : field.name;

    if (field.required && value.length === 0) {
      showError(field, "Please enter your " + label + ".");
      return false;
    }
    if (value.length > 0 && field.minLength > 0 && value.length < field.minLength) {
      showError(field, "Please enter at least " + field.minLength + " characters.");
      return false;
    }
    if (field.type === "email" && value.length > 0 && !EMAIL_PATTERN.test(value)) {
      showError(field, "Please enter a valid email address (e.g. name@example.com).");
      return false;
    }
    clearError(field);
    return true;
  }

  function setStatus(statusEl, message, tone) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.hidden = false;
    statusEl.classList.toggle("form-status--error", tone === "error");
    statusEl.classList.toggle("form-status--info", tone !== "error");
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var status = document.getElementById("contact-form-status");
    var fields = ["contact-name", "contact-email", "contact-message"]
      .map(function (id) { return getField(form, id); })
      .filter(Boolean);
    if (fields.length === 0) return;

    // Clear a field's error as soon as the visitor starts fixing it.
    fields.forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.classList.contains("is-invalid")) validateField(field);
      });
      field.addEventListener("blur", function () {
        if (field.value.trim().length > 0) validateField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      // Always block real submission: there is no delivery endpoint.
      event.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        var valid = validateField(field);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        setStatus(
          status,
          "Please correct the highlighted fields and try again.",
          "error"
        );
        firstInvalid.focus();
        return;
      }

      // Truthful demo state — NOT a success message (FR-5).
      setStatus(
        status,
        "Your message is ready, but this form is not connected to a " +
        "delivery service yet. Nothing was sent. Please use the email " +
        "address shown on this page until an integration is approved.",
        "info"
      );
    });
  }

  window.JCContact = {
    init: function () {
      initContactForm();
    },
  };
})();
