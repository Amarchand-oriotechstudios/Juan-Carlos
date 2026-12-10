/* Juan Carlos — site interactions (progressive enhancement, no dependencies) */
(function () {
  "use strict";

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileNav.addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (link) {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  /* Mobile services submenu */
  var mobileServicesBtn = document.querySelector("[data-mobile-services]");
  var mobileSub = document.querySelector(".mobile-sub");
  if (mobileServicesBtn && mobileSub) {
    mobileServicesBtn.addEventListener("click", function () {
      var open = mobileSub.classList.toggle("is-open");
      mobileServicesBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Desktop services dropdown ---------- */
  var dropdown = document.querySelector(".dropdown");
  var dropdownBtn = dropdown ? dropdown.querySelector(".nav-link") : null;
  if (dropdown && dropdownBtn) {
    dropdownBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dropdown.classList.toggle("is-open");
      dropdownBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("is-open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        dropdown.classList.remove("is-open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Hero typed-word effect (homepage only) ---------- */
  var typedEl = document.getElementById("typed-word");
  if (typedEl) {
    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      var words = ["Stand Out", "Grow", "Get Noticed", "Shine Online"];
      var wordIdx = 0, charIdx = words[0].length, deleting = false;
      var tick = function () {
        var word = words[wordIdx];
        if (!deleting) {
          charIdx++;
          if (charIdx >= word.length) {
            charIdx = word.length;
            deleting = true;
            setTimeout(tick, 2200); // hold full word
            typedEl.textContent = word;
            return;
          }
        } else {
          charIdx--;
          if (charIdx <= 0) {
            charIdx = 0;
            deleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            setTimeout(tick, 500); // pause before typing next
            typedEl.textContent = "";
            return;
          }
        }
        typedEl.textContent = words[wordIdx].slice(0, charIdx);
        setTimeout(tick, deleting ? 45 : 85);
      };
      setTimeout(tick, 2600); // start after entrance animation settles
    }
  }

  /* ---------- Hero particle network (homepage only) ---------- */
  var particlesCanvas = document.getElementById("hero-particles");
  if (particlesCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ctx = particlesCanvas.getContext("2d");
    var heroEl = particlesCanvas.closest(".hero");
    var particles = [];
    var LINK_DIST = 130;
    var running = true;

    function resizeParticles() {
      var w = heroEl.clientWidth;
      var h = heroEl.clientHeight;
      particlesCanvas.width = w;
      particlesCanvas.height = h;
      var count = Math.min(90, Math.max(35, Math.floor((w * h) / 16000)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          r: Math.random() * 1.8 + 0.8
        });
      }
    }

    function drawParticles() {
      if (!running) return;
      var w = particlesCanvas.width;
      var h = particlesCanvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(45, 212, 167, 0.28)";
      ctx.fillStyle = "rgba(45, 212, 167, 0.75)";
      ctx.lineWidth = 1;
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            ctx.globalAlpha = 1 - Math.sqrt(d2) / LINK_DIST;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawParticles);
    }

    resizeParticles();
    window.addEventListener("resize", resizeParticles, { passive: true });
    /* Pause when hero is off screen */
    if ("IntersectionObserver" in window && heroEl) {
      new IntersectionObserver(function (entries) {
        var vis = entries[0].isIntersecting;
        if (vis && !running) { running = true; requestAnimationFrame(drawParticles); }
        if (!vis) running = false;
      }).observe(heroEl);
    }
    requestAnimationFrame(drawParticles);
  }

  /* ---------- Featured carousel (portfolio page) ---------- */
  var carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    var track = carousel.querySelector(".carousel-track");
    var slides = Array.prototype.slice.call(carousel.querySelectorAll(".carousel-slide"));
    var dots = Array.prototype.slice.call(carousel.querySelectorAll(".carousel-dot"));
    var prevBtn = carousel.querySelector(".carousel-prev");
    var nextBtn = carousel.querySelector(".carousel-next");
    var index = 0;

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      slides.forEach(function (s, n) { s.classList.toggle("is-active", n === index); });
      dots.forEach(function (d, n) {
        d.classList.toggle("is-active", n === index);
        d.setAttribute("aria-selected", n === index ? "true" : "false");
      });
    }

    prevBtn.addEventListener("click", function () { goTo(index - 1); });
    nextBtn.addEventListener("click", function () { goTo(index + 1); });
    dots.forEach(function (d, n) { d.addEventListener("click", function () { goTo(n); }); });

    /* Keyboard support on the carousel itself */
    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
    });

    /* Touch / drag swipe */
    var startX = null;
    carousel.addEventListener("pointerdown", function (e) {
      startX = e.clientX;
    });
    carousel.addEventListener("pointerup", function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 45) goTo(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
    carousel.addEventListener("pointercancel", function () { startX = null; });

    /* Gentle auto-advance, paused on hover/focus and for reduced motion */
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var auto = setInterval(function () { goTo(index + 1); }, 6000);
      function stopAuto() { clearInterval(auto); }
      carousel.addEventListener("pointerenter", stopAuto);
      carousel.addEventListener("focusin", stopAuto);
      carousel.addEventListener("pointerdown", stopAuto, { once: true });
    }
  }

  /* ---------- Portfolio filtering ---------- */
  var filterBar = document.querySelector(".filter-bar");
  var projectGrid = document.querySelector(".portfolio-grid");
  if (filterBar && projectGrid) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      var cat = btn.getAttribute("data-filter");
      projectGrid.querySelectorAll(".project-card").forEach(function (card) {
        var show = cat === "all" || card.getAttribute("data-category") === cat;
        card.classList.toggle("is-hidden", !show);
      });
    });
  }

  /* ---------- Portfolio modal ---------- */
  var modalBackdrop = document.querySelector(".modal-backdrop");
  var lastFocused = null;

  function openModal(card) {
    if (!modalBackdrop) return;
    lastFocused = document.activeElement;
    var d = card.dataset;
    modalBackdrop.querySelector("[data-modal-img]").src = d.img;
    modalBackdrop.querySelector("[data-modal-img]").alt = d.name;
    modalBackdrop.querySelector("[data-modal-cat]").textContent = d.categoryLabel;
    modalBackdrop.querySelector("[data-modal-title]").textContent = d.name;
    modalBackdrop.querySelector("[data-modal-desc]").textContent = d.desc;
    var svc = modalBackdrop.querySelector("[data-modal-service]");
    svc.textContent = d.service;
    svc.href = d.serviceUrl;
    var highlights = modalBackdrop.querySelector("[data-modal-highlights]");
    highlights.innerHTML = "";
    (d.highlights || "").split("|").forEach(function (h) {
      if (!h.trim()) return;
      var li = document.createElement("li");
      li.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
      li.appendChild(document.createTextNode(h.trim()));
      highlights.appendChild(li);
    });
    modalBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    modalBackdrop.querySelector(".modal-close").focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  if (modalBackdrop) {
    document.querySelectorAll("[data-open-project]").forEach(function (el) {
      el.addEventListener("click", function () {
        openModal(el.closest(".project-card"));
      });
    });
    modalBackdrop.querySelector(".modal-close").addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) closeModal();
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = document.querySelector("#enquiry-form");
  if (form) {
    var successPanel = document.querySelector("#form-success");
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var submitted = false;

    function setError(input, message) {
      var field = input.closest(".field");
      if (!field) return;
      field.classList.toggle("has-error", !!message);
      var err = field.querySelector(".field-error");
      if (err) err.textContent = message || "";
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validate() {
      var ok = true;
      var name = form.elements.name;
      var email = form.elements.email;
      var details = form.elements.details;

      if (!name.value.trim()) {
        setError(name, "Please enter your full name.");
        ok = false;
      } else setError(name, "");

      if (!email.value.trim()) {
        setError(email, "Please enter your email address.");
        ok = false;
      } else if (!EMAIL_RE.test(email.value.trim())) {
        setError(email, "Please enter a valid email address.");
        ok = false;
      } else setError(email, "");

      if (!details.value.trim()) {
        setError(details, "Please tell me a little about your project.");
        ok = false;
      } else setError(details, "");

      return ok;
    }

    ["name", "email", "details"].forEach(function (n) {
      var input = form.elements[n];
      if (input)
        input.addEventListener("input", function () {
          setError(input, "");
        });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submitted) return; // prevent duplicate submissions
      if (!validate()) return;
      submitted = true;
      var btn = form.querySelector('button[type="submit"]');
      var errBox = document.getElementById("form-error");
      if (errBox) { errBox.hidden = true; errBox.textContent = ""; }
      btn.disabled = true;
      btn.textContent = "Sending…";

      var name = form.elements.name.value.trim();
      var phoneEl = form.elements.phone;
      var subjectEl = form.elements.subject;
      var now = new Date();
      var payload = {
        _subject: "New Website Contact Inquiry" + (subjectEl && subjectEl.value.trim() ? " — " + subjectEl.value.trim() : ""),
        _template: "table",
        _captcha: "false",
        "Full Name": name,
        "Email Address": form.elements.email.value.trim(),
        "Phone Number": phoneEl && phoneEl.value.trim() ? phoneEl.value.trim() : "Not provided",
        "Subject": subjectEl && subjectEl.value.trim() ? subjectEl.value.trim() : "Not provided",
        "Service of Interest": form.elements.service.value || "Not specified",
        "Message": form.elements.details.value.trim(),
        "Estimated Budget": form.elements.budget.value || "Prefer not to say",
        "Preferred Timeline": form.elements.timeline.value || "Flexible",
        "Submitted": now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) +
          " at " + now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
      };

      function showError(msg) {
        submitted = false;
        btn.disabled = false;
        btn.textContent = "Send Enquiry";
        if (errBox) {
          errBox.textContent = msg;
          errBox.hidden = false;
          errBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }

      fetch("https://formsubmit.co/ajax/iamjuancarlos.upwork@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function () {
          form.hidden = true;
          if (successPanel) {
            successPanel.hidden = false;
            successPanel.querySelector("[data-success-name]").textContent = name.split(" ")[0];
            successPanel.focus();
          }
        })
        .catch(function () {
          showError("Sorry, your message could not be sent right now. Please try again in a moment, or email iamjuancarlos.upwork@gmail.com directly.");
        });
    });

    var resetBtn = document.querySelector("[data-form-reset]");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        submitted = false;
        form.reset();
        form.hidden = false;
        var btn = form.querySelector('button[type="submit"]');
        btn.disabled = false;
        btn.innerHTML = 'Send Enquiry';
        if (successPanel) successPanel.hidden = true;
      });
    }
  }
})();
