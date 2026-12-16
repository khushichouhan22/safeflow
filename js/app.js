/* =========================================================
   SafeFlow – App Bootstrap, Hero Vault Playground, Nav & Tooltips
   ========================================================= */

window.SafeFlow = window.SafeFlow || {};

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const SF = window.SafeFlow;

  if (typeof SF.initConceptsSection === "function") SF.initConceptsSection();
  if (typeof SF.initMatricesExplorer === "function") SF.initMatricesExplorer();
  if (typeof SF.initAlgorithmWalkthrough === "function") SF.initAlgorithmWalkthrough();
  if (typeof SF.initSimulator === "function") SF.initSimulator();
  if (typeof SF.initQuiz === "function") SF.initQuiz();

  /* -------------------------------------------------------
     Interactive Hero Banker's Vault Playground
     ------------------------------------------------------- */
  const vaultAmountEl = document.getElementById("heroVaultAmount");
  const vaultBarEl = document.getElementById("heroVaultBar");
  const vaultBorrowersEl = document.getElementById("heroVaultBorrowers");
  const vaultNarrativeEl = document.getElementById("heroVaultNarrative");
  const vaultNextBtn = document.getElementById("heroVaultNextBtn");
  const vaultResetBtn = document.getElementById("heroVaultResetBtn");
  const vaultStepLabel = document.getElementById("heroVaultStepLabel");
  const vaultTabs = Array.from(document.querySelectorAll(".vault-tab"));

  const VAULT_SCENARIOS = {
    safe: [
      {
        vault: 3000,
        tone: "info",
        text: "Bank starts with $3,000 free out of $10,000 total. Three borrowers hold partial loans and need more to finish.",
        borrowers: [
          { name: "P0", held: "$2k", need: "$4k", status: "Waiting", cls: "" },
          { name: "P1", held: "$3k", need: "$2k", status: "Ready", cls: "active" },
          { name: "P2", held: "$2k", need: "$5k", status: "Waiting", cls: "" }
        ]
      },
      {
        vault: 6000,
        tone: "safe",
        text: "Bank lends $2k to P1 (since $2k <= $3k). P1 completes its project and repays all $5k back! Vault grows to $6,000.",
        borrowers: [
          { name: "P0", held: "$2k", need: "$4k", status: "Ready", cls: "active" },
          { name: "P1", held: "$0", need: "$0", status: "Repaid", cls: "done" },
          { name: "P2", held: "$2k", need: "$5k", status: "Ready", cls: "" }
        ]
      },
      {
        vault: 8000,
        tone: "safe",
        text: "Now P0 borrows $4k from the $6k vault, finishes, and repays its $6k total. Vault reaches $8,000!",
        borrowers: [
          { name: "P0", held: "$0", need: "$0", status: "Repaid", cls: "done" },
          { name: "P1", held: "$0", need: "$0", status: "Repaid", cls: "done" },
          { name: "P2", held: "$2k", need: "$5k", status: "Ready", cls: "active" }
        ]
      },
      {
        vault: 10000,
        tone: "safe",
        text: "SAFE STATE! P2 receives $5k, finishes, and returns everything. Full $10,000 restored via Safe Sequence <P1, P0, P2>.",
        borrowers: [
          { name: "P0", held: "$0", need: "$0", status: "Repaid", cls: "done" },
          { name: "P1", held: "$0", need: "$0", status: "Repaid", cls: "done" },
          { name: "P2", held: "$0", need: "$0", status: "Repaid", cls: "done" }
        ]
      }
    ],
    unsafe: [
      {
        vault: 1000,
        tone: "unsafe",
        text: "Bank over-lent earlier and now only has $1,000 free in the vault. Let's check if any borrower can finish.",
        borrowers: [
          { name: "P0", held: "$3k", need: "$4k", status: "Checking", cls: "active" },
          { name: "P1", held: "$3k", need: "$2k", status: "Waiting", cls: "" },
          { name: "P2", held: "$3k", need: "$5k", status: "Waiting", cls: "" }
        ]
      },
      {
        vault: 1000,
        tone: "unsafe",
        text: "UNSAFE STATE! Every borrower needs at least $2,000, but only $1,000 is available. Nobody can finish or repay—deadlock risk!",
        borrowers: [
          { name: "P0", held: "$3k", need: "$4k", status: "Blocked", cls: "blocked" },
          { name: "P1", held: "$3k", need: "$2k", status: "Blocked", cls: "blocked" },
          { name: "P2", held: "$3k", need: "$5k", status: "Blocked", cls: "blocked" }
        ]
      }
    ]
  };

  if (vaultAmountEl && vaultBorrowersEl) {
    let vaultMode = "safe";
    let vaultStep = 0;

    function renderVault() {
      const frames = VAULT_SCENARIOS[vaultMode];
      const frame = frames[vaultStep];
      const pct = Math.round((frame.vault / 10000) * 100);

      vaultAmountEl.textContent = `$${frame.vault.toLocaleString()} / $10,000`;
      vaultBarEl.style.width = `${pct}%`;
      vaultBarEl.classList.toggle("danger", vaultMode === "unsafe");

      vaultBorrowersEl.innerHTML = frame.borrowers.map((b) => `
        <div class="borrower-card ${b.cls}">
          <div class="borrower-head">
            <span>${b.name}</span>
            <span class="borrower-status">${b.status}</span>
          </div>
          <div class="borrower-meta">
            Held: ${b.held}<br>
            Need: ${b.need}
          </div>
        </div>`).join("");

      vaultNarrativeEl.className = `vault-narrative ${frame.tone}`;
      vaultNarrativeEl.textContent = frame.text;
      vaultStepLabel.textContent = `Step ${vaultStep + 1} / ${frames.length}`;
      vaultNextBtn.disabled = vaultStep >= frames.length - 1;
    }

    vaultTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        vaultMode = tab.dataset.vaultMode;
        vaultStep = 0;
        vaultTabs.forEach((t) => t.classList.toggle("active", t === tab));
        renderVault();
      });
    });

    vaultNextBtn.addEventListener("click", () => {
      const frames = VAULT_SCENARIOS[vaultMode];
      if (vaultStep < frames.length - 1) {
        vaultStep++;
        renderVault();
      }
    });

    vaultResetBtn.addEventListener("click", () => {
      vaultStep = 0;
      renderVault();
    });

    renderVault();
  }

  /* -------------------------------------------------------
     Mobile Navigation & Scroll Spy
     ------------------------------------------------------- */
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

  /* -------------------------------------------------------
     Accessible Floating Tooltips
     ------------------------------------------------------- */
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
