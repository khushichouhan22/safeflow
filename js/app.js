/* =========================================================
   SafeFlow – App Bootstrap, Navigation & Tooltips
   ========================================================= */

window.SafeFlow = window.SafeFlow || {};

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const SF = window.SafeFlow;

  // Initialize all feature modules
  if (typeof SF.initConceptsSection === "function") SF.initConceptsSection();
  if (typeof SF.initMatricesExplorer === "function") SF.initMatricesExplorer();
  if (typeof SF.initAlgorithmWalkthrough === "function") SF.initAlgorithmWalkthrough();
  if (typeof SF.initSimulator === "function") SF.initSimulator();
  if (typeof SF.initQuiz === "function") SF.initQuiz();

  // Mobile navigation drawer
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlighting on scroll
  const sections = navLinks
    .map((l) => document.getElementById(l.dataset.section))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let activeId = "home";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Accessible floating tooltips
  const tooltipEl = document.getElementById("floatingTooltip");
  if (tooltipEl) {
    function showTooltip(target) {
      const text = target.dataset.tooltip;
      if (!text) return;
      tooltipEl.textContent = text;
      tooltipEl.classList.remove("hidden");

      const rect = target.getBoundingClientRect();
      const tipRect = tooltipEl.getBoundingClientRect();
      const left = Math.min(
        window.innerWidth - tipRect.width - 12,
        Math.max(12, rect.left + rect.width / 2 - tipRect.width / 2)
      );
      const top = rect.top - tipRect.height - 8 > 8
        ? rect.top - tipRect.height - 8
        : rect.bottom + 8;

      tooltipEl.style.left = `${left}px`;
      tooltipEl.style.top = `${top}px`;
    }

    function hideTooltip() {
      tooltipEl.classList.add("hidden");
    }

    document.addEventListener("mouseover", (e) => {
      const trigger = e.target.closest(".tooltip-trigger");
      if (trigger) showTooltip(trigger);
    });

    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(".tooltip-trigger")) hideTooltip();
    });

    document.addEventListener("focusin", (e) => {
      const trigger = e.target.closest(".tooltip-trigger");
      if (trigger) showTooltip(trigger);
    });

    document.addEventListener("focusout", (e) => {
      if (e.target.closest(".tooltip-trigger")) hideTooltip();
    });
  }
});
