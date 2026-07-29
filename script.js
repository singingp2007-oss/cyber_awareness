(function () {
  "use strict";

  /* ---------- THEME TOGGLE (light / dark, persisted) ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", theme === "dark");
    themeLabel.textContent = theme === "dark" ? "LIGHT" : "DARK";
    try { localStorage.setItem("signal-theme", theme); } catch (e) { /* ignore */ }
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("signal-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch (e) { /* ignore */ }
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", function () {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  /* ---------- MOBILE NAV ---------- */
  const hamburger = document.getElementById("hamburger");
  const mainNav = document.getElementById("main-nav");

  hamburger.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- REDACTION REVEAL ON SCROLL (signature effect) ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-revealed"); });
  }

  /* ---------- FADE-UP REVEAL FOR CARDS / SECTIONS ---------- */
  const fadeTargets = [
    ".dossier",
    ".quiz-card",
    ".accordion-item",
    ".contact-form",
    ".contact-copy",
    ".section-title",
    ".section-sub"
  ];
  const fadeEls = document.querySelectorAll(fadeTargets.join(","));
  fadeEls.forEach(function (el, i) {
    el.classList.add("fade-up");
    // stagger only within small groups (cards, accordion items) so it doesn't
    // feel like a long, slow cascade down the whole page
    const delayIndex = (i % 5) + 1;
    el.setAttribute("data-delay", String(delayIndex));
  });

  if ("IntersectionObserver" in window) {
    const fadeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    fadeEls.forEach(function (el) { fadeObserver.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- ANIMATED COUNTERS FOR HERO STATS ---------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const statEls = document.querySelectorAll(".hero-stats dt");

  function animateCount(el) {
    const raw = el.textContent.trim();
    const match = raw.match(/^([<]?\s*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return; // e.g. "1 habit" with no clean leading number pattern issue -> skip safely
    const prefix = match[1];
    const target = parseFloat(match[2]);
    const suffix = match[3];
    const duration = 1100;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = prefix + current + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix + (Number.isInteger(target) ? target : target) + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  if (statEls.length && !prefersReducedMotion && "IntersectionObserver" in window) {
    const statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    statEls.forEach(function (el) { statObserver.observe(el); });
  }

  /* ---------- DOSSIER CARDS (expand on click / Enter) ---------- */
  document.querySelectorAll(".dossier").forEach(function (card) {
    function toggle() { card.classList.toggle("is-open"); }
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  /* ---------- FAQ ACCORDION ---------- */
  document.querySelectorAll(".accordion-item").forEach(function (item) {
    const trigger = item.querySelector(".accordion-trigger");
    trigger.addEventListener("click", function () {
      const isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".accordion-item").forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- SECURITY CHECKUP QUIZ ---------- */
  const quizCard = document.getElementById("quiz-card");
  const questions = Array.from(quizCard.querySelectorAll(".quiz-question"));
  const progressBar = document.getElementById("quiz-progress-bar");
  const resultBlock = document.getElementById("quiz-result");
  const resultTitle = document.getElementById("quiz-result-title");
  const resultText = document.getElementById("quiz-result-text");
  const restartBtn = document.getElementById("quiz-restart");

  let currentQ = 0;
  let score = 0;

  function showQuestion(index) {
    questions.forEach(function (q, i) { q.hidden = i !== index; });
    progressBar.style.width = (index / questions.length) * 100 + "%";
  }

  function finishQuiz() {
    progressBar.style.width = "100%";
    resultBlock.hidden = false;
    const maxScore = questions.length * 2;
    const pct = score / maxScore;

    let title, text;
    if (pct >= 0.8) {
      title = "Well defended.";
      text = "Your habits already cover most of what actually leads to a breach. Keep it up, and consider sharing these habits with a friend or coworker.";
    } else if (pct >= 0.5) {
      title = "Solid, with a few open doors.";
      text = "You've got the basics down. Look back at the case files above for the specific habit worth tightening up first.";
    } else {
      title = "A few easy wins available.";
      text = "Nothing here is unusual — most people start here. Start with turning on two-factor authentication for your email; it has the biggest impact for the least effort.";
    }
    resultTitle.textContent = title;
    resultText.textContent = text;
  }

  quizCard.addEventListener("click", function (e) {
    const opt = e.target.closest(".quiz-opt");
    if (!opt) return;
    score += Number(opt.dataset.score || 0);
    currentQ += 1;
    if (currentQ < questions.length) {
      showQuestion(currentQ);
    } else {
      questions.forEach(function (q) { q.hidden = true; });
      finishQuiz();
    }
  });

  restartBtn.addEventListener("click", function () {
    currentQ = 0;
    score = 0;
    resultBlock.hidden = true;
    showQuestion(0);
  });

  showQuestion(0);

  /* ---------- CONTACT FORM (front-end only demo) ---------- */
  const form = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    formNote.textContent = "Thanks" + (name ? ", " + name : "") + " — you're on the list for the next brief.";
    form.reset();
  });
})();
