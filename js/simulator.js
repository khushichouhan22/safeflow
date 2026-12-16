/* =========================================================
   SafeFlow – Unified Matrix Workbench, Animated Flow SVG & Debugger
   ========================================================= */

window.SafeFlow = window.SafeFlow || {};

(function (SF) {
  "use strict";

  const SAFE_SAMPLE = {
    n: 5,
    m: 3,
    allocation: [
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 2],
      [2, 1, 1],
      [0, 0, 2]
    ],
    maximum: [
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2],
      [2, 2, 2],
      [4, 3, 3]
    ],
    available: [3, 3, 2]
  };

  const UNSAFE_SAMPLE = {
    n: 4,
    m: 3,
    allocation: [
      [1, 0, 1],
      [2, 1, 0],
      [1, 1, 1],
      [0, 0, 2]
    ],
    maximum: [
      [4, 2, 3],
      [3, 3, 2],
      [3, 2, 3],
      [2, 2, 4]
    ],
    available: [0, 1, 0]
  };

  const TIGHT_CONTENTION_SAMPLE = {
    n: 3,
    m: 4,
    allocation: [
      [0, 0, 1, 2],
      [1, 0, 0, 0],
      [1, 3, 5, 4]
    ],
    maximum: [
      [0, 0, 1, 2],
      [1, 7, 5, 0],
      [2, 3, 5, 6]
    ],
    available: [1, 5, 2, 0]
  };

  SF.initSimulator = function () {
    const Banker = SF.Banker;
    if (!Banker) return;

    const numProcInput = document.getElementById("numProcesses");
    const numResInput = document.getElementById("numResources");
    const applyDimBtn = document.getElementById("applyDimensionsBtn");
    const loadSafeBtn = document.getElementById("loadSafeSampleBtn");
    const loadUnsafeBtn = document.getElementById("loadUnsafeSampleBtn");
    const loadTightBtn = document.getElementById("loadTightSampleBtn");
    const resetBtn = document.getElementById("resetSimBtn");
    const checkBtn = document.getElementById("checkSafeStateBtn");
    const errorBanner = document.getElementById("simErrorBanner");

    const modeSafetyTab = document.getElementById("modeSafetyTab");
    const modeRequestTab = document.getElementById("modeRequestTab");
    const simModeCaption = document.getElementById("simModeCaption");
    const requestDrawer = document.getElementById("requestDrawer");
    const requestProcessSelect = document.getElementById("requestProcessSelect");
    const requestInputsWrap = document.getElementById("requestInputsWrap");
    const testRequestBtn = document.getElementById("testRequestBtn");
    const requestOutcomeBox = document.getElementById("requestOutcomeBox");

    const availWrap = document.getElementById("availVectorWrap");
    const availDimBadge = document.getElementById("availDimBadge");
    const unifiedMatrixWrap = document.getElementById("unifiedMatrixWrap");

    const visualizerPanel = document.getElementById("visualizerPanel");
    const resultsPanel = document.getElementById("resultsPanel");
    const stepPrevBtn = document.getElementById("stepPrevBtn");
    const stepNextBtn = document.getElementById("stepNextBtn");
    const autoPlayBtn = document.getElementById("autoPlayBtn");
    const jumpResultBtn = document.getElementById("jumpResultBtn");

    const stepCounterText = document.getElementById("stepCounterText");
    const stepPhaseTag = document.getElementById("stepPhaseTag");
    const traceProgressBar = document.getElementById("traceProgressBar");
    const stepNarrativeBox = document.getElementById("stepNarrativeBox");
    const systemFlowSvg = document.getElementById("systemFlowSvg");
    const pseudocodeList = document.getElementById("pseudocodeList");
    const liveVaultBars = document.getElementById("liveVaultBars");
    const currentCheckWidget = document.getElementById("currentCheckWidget");
    const workVectorWidget = document.getElementById("workVectorWidget");
    const finishArrayWidget = document.getElementById("finishArrayWidget");
    const safeSequenceWidget = document.getElementById("safeSequenceWidget");
    const traceLogList = document.getElementById("traceLogList");

    const scenarioNameInput = document.getElementById("scenarioNameInput");
    const saveScenarioBtn = document.getElementById("saveScenarioBtn");
    const savedScenariosList = document.getElementById("savedScenariosList");
    const savedCountBadge = document.getElementById("savedCountBadge");
    const simHistoryList = document.getElementById("simHistoryList");
    const clearHistoryBtn = document.getElementById("clearHistoryBtn");

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    let state = {
      n: SAFE_SAMPLE.n,
      m: SAFE_SAMPLE.m,
      allocation: SAFE_SAMPLE.allocation.map((r) => r.slice()),
      maximum: SAFE_SAMPLE.maximum.map((r) => r.slice()),
      available: SAFE_SAMPLE.available.slice(),
      requestProc: 1,
      requestVec: [1, 0, 2],
      traceResult: null,
      allSequencesInfo: null,
      stepIndex: 0,
      autoPlayTimer: null
    };

    function stopAutoPlay() {
      if (state.autoPlayTimer) {
        clearInterval(state.autoPlayTimer);
        state.autoPlayTimer = null;
      }
      autoPlayBtn.textContent = "Auto Play";
    }

    function clearTrace() {
      stopAutoPlay();
      state.traceResult = null;
      state.allSequencesInfo = null;
      state.stepIndex = 0;
      visualizerPanel.classList.add("hidden");
      resultsPanel.classList.add("hidden");
      if (requestOutcomeBox) requestOutcomeBox.classList.add("hidden");
      clearRowHighlights();
    }

    function showError(messages) {
      if (!messages || messages.length === 0) {
        errorBanner.classList.add("hidden");
        errorBanner.innerHTML = "";
        return;
      }
      const unique = [...new Set(messages)];
      errorBanner.innerHTML = unique.slice(0, 3).join("<br>") +
        (unique.length > 3 ? `<br>...and ${unique.length - 3} more validation issue(s).` : "");
      errorBanner.classList.remove("hidden");
    }

    function resizeMatrices(newN, newM, fillZero = false) {
      const nextAlloc = Array.from({ length: newN }, (_, i) =>
        Array.from({ length: newM }, (_, j) => (!fillZero && state.allocation[i] && state.allocation[i][j] !== undefined ? state.allocation[i][j] : 0))
      );
      const nextMax = Array.from({ length: newN }, (_, i) =>
        Array.from({ length: newM }, (_, j) => (!fillZero && state.maximum[i] && state.maximum[i][j] !== undefined ? state.maximum[i][j] : 0))
      );
      const nextAvail = Array.from({ length: newM }, (_, j) =>
        !fillZero && state.available[j] !== undefined ? state.available[j] : 0
      );

      state.n = newN;
      state.m = newM;
      state.allocation = nextAlloc;
      state.maximum = nextMax;
      state.available = nextAvail;
      state.requestProc = Math.min(state.requestProc, newN - 1);
      state.requestVec = Array.from({ length: newM }, (_, j) => (!fillZero && state.requestVec[j] !== undefined ? state.requestVec[j] : 0));
    }

    function renderRequestControls() {
      if (!requestProcessSelect || !requestInputsWrap) return;
      const resNames = Banker.getResourceNames(state.m);
      requestProcessSelect.innerHTML = Array.from({ length: state.n }, (_, i) =>
        `<option value="${i}" ${i === state.requestProc ? "selected" : ""}>P${i}</option>`
      ).join("");

      requestInputsWrap.innerHTML = resNames.map((name, j) => `
        <span class="req-input-chip">
          <span>${name}:</span>
          <input type="number" min="0" step="1" data-req-col="${j}" value="${state.requestVec[j] ?? 0}" aria-label="Request ${name}">
        </span>`).join("");
    }

    function renderAvailableChips() {
      const resNames = Banker.getResourceNames(state.m);
      if (availDimBadge) availDimBadge.textContent = `1 × ${state.m}`;
      availWrap.innerHTML = resNames.map((name, j) => {
        const val = state.available[j];
        return `
          <label class="avail-chip">
            <span>${name}</span>
            <input type="number" min="0" step="1" class="cell-input" data-matrix="available" data-row="0" data-col="${j}" value="${Number.isNaN(val) ? "" : val}" aria-label="Available Resource ${name}">
          </label>`;
      }).join("");
    }

    function renderUnifiedTable() {
      const resNames = Banker.getResourceNames(state.m);
      const subHeaders = resNames.map((name) => `<th class="sub-col">${name}</th>`).join("");

      const thead = `
        <thead>
          <tr>
            <th rowspan="2" class="proc-head">Proc</th>
            <th colspan="${state.m}" class="group-alloc">
              Allocation
              <button type="button" class="tooltip-trigger" data-tooltip="Units currently held by each process." aria-label="Allocation info">?</button>
            </th>
            <th colspan="${state.m}" class="group-max">
              Maximum
              <button type="button" class="tooltip-trigger" data-tooltip="Maximum units each process can ever request." aria-label="Maximum info">?</button>
            </th>
            <th colspan="${state.m}" class="group-need">
              Need (Max &minus; Alloc)
              <button type="button" class="tooltip-trigger" data-tooltip="Auto-calculated remaining requirement." aria-label="Need info">?</button>
            </th>
          </tr>
          <tr>${subHeaders}${subHeaders}${subHeaders}</tr>
        </thead>`;

      const tbody = `
        <tbody>
          ${Array.from({ length: state.n }, (_, i) => {
            const allocCells = Array.from({ length: state.m }, (_, j) => {
              const v = state.allocation[i][j];
              return `<td><input type="number" min="0" step="1" class="cell-input" data-matrix="allocation" data-row="${i}" data-col="${j}" value="${Number.isNaN(v) ? "" : v}" aria-label="Allocation P${i} ${resNames[j]}"></td>`;
            }).join("");

            const maxCells = Array.from({ length: state.m }, (_, j) => {
              const v = state.maximum[i][j];
              return `<td><input type="number" min="0" step="1" class="cell-input" data-matrix="maximum" data-row="${i}" data-col="${j}" value="${Number.isNaN(v) ? "" : v}" aria-label="Maximum P${i} ${resNames[j]}"></td>`;
            }).join("");

            const needCells = Array.from({ length: state.m }, (_, j) => {
              const alloc = state.allocation[i][j];
              const maxVal = state.maximum[i][j];
              const validNums = Number.isInteger(alloc) && Number.isInteger(maxVal) && alloc >= 0 && maxVal >= 0;
              const diff = validNums ? maxVal - alloc : "!";
              const invalid = !validNums || diff < 0;
              return `<td class="need-cell ${invalid ? "invalid-cell" : ""}" data-need-row="${i}" data-need-col="${j}">${invalid && Number.isInteger(diff) ? `${diff} (!)` : diff}</td>`;
            }).join("");

            return `<tr data-proc-row="${i}"><th class="proc-head">P${i}</th>${allocCells}${maxCells}${needCells}</tr>`;
          }).join("")}
        </tbody>`;

      unifiedMatrixWrap.innerHTML = `<table class="unified-table">${thead}${tbody}</table>`;
    }

    function updateNeedCellsOnly() {
      for (let i = 0; i < state.n; i++) {
        for (let j = 0; j < state.m; j++) {
          const td = unifiedMatrixWrap.querySelector(`td[data-need-row="${i}"][data-need-col="${j}"]`);
          if (!td) continue;
          const alloc = state.allocation[i][j];
          const maxVal = state.maximum[i][j];
          const validNums = Number.isInteger(alloc) && Number.isInteger(maxVal) && alloc >= 0 && maxVal >= 0;
          const diff = validNums ? maxVal - alloc : "!";
          const invalid = !validNums || diff < 0;
          td.className = `need-cell ${invalid ? "invalid-cell" : ""}`;
          td.textContent = invalid && Number.isInteger(diff) ? `${diff} (!)` : String(diff);
        }
      }
    }

    function markInvalidInputs(errors) {
      document.querySelectorAll("#simulator .cell-input").forEach((inp) => inp.classList.remove("invalid-cell"));
      errors.forEach((err) => {
        const selector = `#simulator .cell-input[data-matrix="${err.matrix}"][data-row="${err.row}"][data-col="${err.col}"]`;
        const el = document.querySelector(selector);
        if (el) el.classList.add("invalid-cell");
      });
    }

    function renderAllMatrices() {
      numProcInput.value = state.n;
      numResInput.value = state.m;
      renderAvailableChips();
      renderUnifiedTable();
      renderRequestControls();
      showError([]);
    }

    function handleCellEdit(e) {
      const input = e.target.closest("input.cell-input");
      if (!input) return;

      const matrix = input.dataset.matrix;
      const row = Number(input.dataset.row);
      const col = Number(input.dataset.col);
      const raw = input.value.trim();
      const parsed = raw === "" ? NaN : Number(raw);

      if (matrix === "available") {
        state.available[col] = parsed;
      } else {
        state[matrix][row][col] = parsed;
      }

      clearTrace();
      updateNeedCellsOnly();

      const check = Banker.validateInputs(state.allocation, state.maximum, state.available);
      markInvalidInputs(check.errors);
      showError(check.errors.map((err) => err.message));
    }

    function clearRowHighlights() {
      document.querySelectorAll("#simulator tr[data-proc-row]").forEach((tr) => {
        tr.classList.remove("row-inspecting", "row-finished", "row-blocked");
      });
    }

    function highlightMatrixRows(step) {
      clearRowHighlights();
      for (let i = 0; i < state.n; i++) {
        const tr = unifiedMatrixWrap.querySelector(`tr[data-proc-row="${i}"]`);
        if (!tr) continue;
        if (step.processIndex === i) tr.classList.add("row-inspecting");
        else if (step.finish[i]) tr.classList.add("row-finished");
        else if (step.type === "result" && !state.traceResult.isSafe) tr.classList.add("row-blocked");
      }
    }

    /**
     * Renders the Animated System Resource & Process Flow SVG
     */
    function renderSystemFlowSvg(step) {
      if (!systemFlowSvg) return;
      const res = state.traceResult;
      const n = state.n;
      const width = 520;
      const rowHeight = 46;
      const height = Math.max(250, n * rowHeight + 36);
      const poolX = 96;
      const poolY = height / 2;

      const poolColor = step.tone === "unsafe" ? "#FEE2E2" : "#ECFDF5";
      const poolStroke = step.tone === "unsafe" ? "#EF4444" : "#10B981";
      const poolText = step.tone === "unsafe" ? "#991B1B" : "#065F46";

      let linesSvg = "";
      let nodesSvg = "";

      for (let i = 0; i < n; i++) {
        const y = 26 + i * rowHeight + 18;
        const nodeX = 290;
        const isInspecting = step.processIndex === i;
        const isDone = step.finish[i];
        const isBlocked = step.type === "result" && !res.isSafe && !isDone;

        let stroke = "#CBD5E1";
        let fill = "#FFFFFF";
        let titleColor = "#0F172A";
        let subColor = "#64748B";
        let badge = "Waiting";
        let lineCls = "";

        if (isInspecting && step.type === "select") {
          stroke = "#10B981";
          fill = "#ECFDF5";
          titleColor = "#065F46";
          subColor = "#059669";
          badge = "+Released";
          lineCls = "flow-animated";
        } else if (isInspecting && step.type === "skip") {
          stroke = "#F59E0B";
          fill = "#FFFBEB";
          titleColor = "#92400E";
          subColor = "#D97706";
          badge = "Need > Work";
        } else if (isDone) {
          stroke = "#10B981";
          fill = "#F0FDF4";
          titleColor = "#065F46";
          subColor = "#059669";
          badge = "Done";
        } else if (isBlocked) {
          stroke = "#EF4444";
          fill = "#FEF2F2";
          titleColor = "#991B1B";
          subColor = "#DC2626";
          badge = "Blocked";
        }

        const curve = `M ${poolX + 58} ${poolY} C 215 ${poolY}, 215 ${y}, ${nodeX} ${y}`;
        linesSvg += `<path d="${curve}" fill="none" stroke="${stroke}" stroke-width="${isInspecting ? 2.8 : 1.5}" class="${lineCls}"/>`;

        nodesSvg += `
          <g>
            <rect x="${nodeX}" y="${y - 18}" width="212" height="36" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${isInspecting ? 2.2 : 1.3}"/>
            <text x="${nodeX + 14}" y="${y + 4}" fill="${titleColor}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">P${i}</text>
            <text x="${nodeX + 46}" y="${y + 4}" fill="${subColor}" font-size="10.5" font-family="JetBrains Mono, monospace">Need[${res.need[i].join(",")}]</text>
            <text x="${nodeX + 200}" y="${y + 4}" fill="${titleColor}" font-size="10" font-weight="700" text-anchor="end">${badge}</text>
          </g>`;
      }

      const poolSvg = `
        <g>
          <rect x="16" y="${poolY - 48}" width="138" height="96" rx="14" fill="${poolColor}" stroke="${poolStroke}" stroke-width="2"/>
          <text x="85" y="${poolY - 16}" fill="${poolText}" font-size="11" font-weight="700" text-anchor="middle">WORK POOL</text>
          <text x="85" y="${poolY + 8}" fill="${poolText}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" text-anchor="middle">[${step.workAfter.join(", ")}]</text>
          <text x="85" y="${poolY + 28}" fill="${poolText}" font-size="9.5" text-anchor="middle">${step.releasedAllocation ? `+[${step.releasedAllocation.join(",")}] reclaimed` : "Available Pool"}</text>
        </g>`;

      systemFlowSvg.innerHTML = `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${linesSvg}${poolSvg}${nodesSvg}</svg>`;
    }

    function renderDebuggerSide(step) {
      const res = state.traceResult;
      const resNames = Banker.getResourceNames(state.m);

      if (pseudocodeList) {
        const activeSet = new Set(step.pseudocodeIndices || []);
        pseudocodeList.innerHTML = Banker.PSEUDOCODE_LINES.map((line, idx) =>
          `<li class="${activeSet.has(idx) ? "active-line" : ""}">${line}</li>`
        ).join("");
      }

      if (liveVaultBars) {
        liveVaultBars.innerHTML = step.workAfter.map((wVal, j) => {
          const total = Math.max(1, res.totalResources[j]);
          const pct = Math.min(100, Math.round((wVal / total) * 100));
          return `
            <div class="vault-res-row">
              <div class="vault-res-head">
                <span>${resNames[j]}</span>
                <strong>${wVal} / ${res.totalResources[j]}</strong>
              </div>
              <div class="vault-res-track">
                <div class="vault-res-fill" style="width:${pct}%;"></div>
              </div>
            </div>`;
        }).join("");
      }
    }

    function renderStep() {
      const res = state.traceResult;
      if (!res) return;

      const steps = res.steps;
      const step = steps[state.stepIndex];
      const total = steps.length;
      const resNames = Banker.getResourceNames(state.m);

      stepCounterText.textContent = `Step ${state.stepIndex + 1} of ${total}`;
      const pct = total > 1 ? Math.round((state.stepIndex / (total - 1)) * 100) : 100;
      traceProgressBar.style.width = `${pct}%`;

      stepPhaseTag.textContent = step.phaseLabel;
      stepPhaseTag.className = "phase-tag";
      if (step.tone === "safe") stepPhaseTag.classList.add("phase-safe");
      if (step.tone === "skip") stepPhaseTag.classList.add("phase-skip");
      if (step.tone === "unsafe") stepPhaseTag.classList.add("phase-unsafe");

      stepNarrativeBox.className = "narrative-callout";
      if (step.tone === "safe") stepNarrativeBox.classList.add("narrative-safe");
      if (step.tone === "skip") stepNarrativeBox.classList.add("narrative-skip");
      if (step.tone === "unsafe") stepNarrativeBox.classList.add("narrative-unsafe");
      stepNarrativeBox.innerHTML = `<p>${step.explanation}</p>`;

      renderSystemFlowSvg(step);
      renderDebuggerSide(step);

      if (step.processIndex !== null) {
        const chips = step.comparisons.map((c) => `
          <div class="check-chip ${c.ok ? "pass" : "fail"}">
            ${c.resource}: ${c.need} ${c.ok ? "&le;" : "&gt;"} ${c.work} ${c.ok ? "&#10003;" : "&#10007;"}
          </div>`).join("");
        const releaseInfo = step.releasedAllocation
          ? `<div class="release-note">+[${step.releasedAllocation.join(", ")}] released to Work</div>`
          : "";
        currentCheckWidget.innerHTML = `
          <div style="margin-bottom:0.4rem; font-weight:700; font-size:0.86rem;">Inspecting P${step.processIndex}</div>
          <div class="check-comparison-grid">${chips}</div>${releaseInfo}`;
      } else {
        currentCheckWidget.innerHTML = `<span style="font-size:0.84rem; color:var(--ink-500);">${
          step.type === "init" ? "Ready to scan processes from P0." : "Scan complete."
        }</span>`;
      }

      workVectorWidget.innerHTML = `
        <div class="vector-pills">
          ${step.workAfter.map((val, j) => `<div class="vector-pill"><span>${resNames[j]}:</span> ${val}</div>`).join("")}
        </div>`;

      finishArrayWidget.innerHTML = `
        <div class="finish-grid">
          ${step.finish.map((done, idx) => {
            const cls = ["finish-pill", done ? "done" : "", step.processIndex === idx ? "active-check" : ""].filter(Boolean).join(" ");
            return `<span class="${cls}">P${idx}: ${done ? "True" : "False"}</span>`;
          }).join("")}
        </div>`;

      safeSequenceWidget.innerHTML = step.safeSequence.length === 0
        ? `<span style="font-size:0.84rem; color:var(--ink-500);">None yet</span>`
        : `<div class="sequence-chain">${step.safeSequence.map((p, idx) =>
            `${idx > 0 ? '<span class="seq-arrow">&rarr;</span>' : ""}<span class="seq-node">P${p}</span>`).join("")}</div>`;

      traceLogList.innerHTML = steps.slice(0, state.stepIndex + 1).map((s, idx) =>
        `<li class="${idx === state.stepIndex ? "current-log" : ""}">${s.logText}</li>`
      ).join("");
      traceLogList.scrollTop = traceLogList.scrollHeight;

      stepPrevBtn.disabled = state.stepIndex === 0;
      stepNextBtn.disabled = state.stepIndex === total - 1;
      highlightMatrixRows(step);

      if (state.stepIndex === total - 1) renderFinalResult();
      else resultsPanel.classList.add("hidden");
    }

    function renderFinalResult() {
      const res = state.traceResult;
      if (!res) return;
      const resNames = Banker.getResourceNames(state.m);

      resultsPanel.classList.remove("hidden", "result-safe", "result-unsafe");
      resultsPanel.classList.add(res.isSafe ? "result-safe" : "result-unsafe");

      const badgeHtml = res.isSafe
        ? `<span class="result-badge safe">&#10003; SAFE STATE</span>`
        : `<span class="result-badge unsafe">&#10007; UNSAFE STATE</span>`;

      const sequenceHtml = res.isSafe
        ? `<div class="sequence-chain">${res.safeSequence.map((p, idx) =>
            `${idx > 0 ? '<span class="seq-arrow">&rarr;</span>' : ""}<span class="seq-node">P${p}</span>`).join("")}</div>`
        : `<span style="color:var(--unsafe-600); font-weight:700;">Blocked: ${res.blockedProcesses.map((p) => `P${p}`).join(", ")}</span>`;

      const executionOrderText = res.isSafe
        ? res.safeSequence.map((p, idx) => `${idx + 1}. P${p}`).join(" | ")
        : `Completed: ${res.safeSequence.length > 0 ? res.safeSequence.map((p) => `P${p}`).join(", ") : "None"} • Stuck: ${res.blockedProcesses.map((p) => `P${p}`).join(", ")}`;

      let allSeqHtml = "";
      if (res.isSafe && state.allSequencesInfo && state.allSequencesInfo.sequences.length > 0) {
        const { sequences, truncated } = state.allSequencesInfo;
        allSeqHtml = `
          <div class="all-sequences-box">
            <h4>All Valid Safe Sequences Discovered (${sequences.length}${truncated ? "+" : ""})</h4>
            <div class="alt-seq-grid">
              ${sequences.map((seq) => `<span class="alt-seq-pill">&lt;${seq.map((p) => `P${p}`).join(", ")}&gt;</span>`).join("")}
            </div>
          </div>`;
      }

      const explanationText = res.isSafe
        ? `The system is in a <strong>Safe State</strong>. Executing <strong>&lt;${res.safeSequence.map((p) => `P${p}`).join(", ")}&gt;</strong> guarantees every process finishes and releases its resources.`
        : `The system is in an <strong>Unsafe State</strong>. None of the remaining processes (${res.blockedProcesses.map((p) => `P${p}`).join(", ")}) satisfies Need &le; Work [${res.finalWork.join(", ")}].`;

      resultsPanel.innerHTML = `
        <div class="result-banner">
          <div>
            <span class="mini-kicker">Final Result</span>
            <h3>${res.isSafe ? "System Avoids Deadlock Safely" : "No Safe Sequence Found"}</h3>
          </div>
          <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
            ${badgeHtml}
            <button type="button" class="btn btn-soft btn-sm" id="copyLabReportBtn">Copy Report</button>
          </div>
        </div>

        <div class="result-summary-grid">
          <div class="result-stat-box">
            <h4>Primary Safe Sequence</h4>
            ${sequenceHtml}
          </div>
          <div class="result-stat-box">
            <h4>Final Work Vector</h4>
            <div class="vector-pills">
              ${res.finalWork.map((v, j) => `<div class="vector-pill"><span>${resNames[j]}:</span> ${v}</div>`).join("")}
            </div>
          </div>
          <div class="result-stat-box">
            <h4>Execution Order</h4>
            <p style="font-family:var(--font-mono); font-size:0.82rem; font-weight:700; color:var(--ink-900);">${executionOrderText}</p>
          </div>
        </div>

        ${allSeqHtml}

        <div class="narrative-callout ${res.isSafe ? "narrative-safe" : "narrative-unsafe"}" style="margin-bottom:0;">
          <p>${explanationText}</p>
        </div>`;

      const copyBtn = document.getElementById("copyLabReportBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const lines = [
            "SafeFlow – Banker's Algorithm Simulation Report",
            `System Dimensions: ${state.n} Processes x ${state.m} Resources`,
            `Available: [${state.available.join(", ")}]`,
            "Allocation | Maximum | Need:",
            ...Array.from({ length: state.n }, (_, i) =>
              `  P${i}: Alloc [${state.allocation[i].join(", ")}] | Max [${state.maximum[i].join(", ")}] | Need [${res.need[i].join(", ")}]`
            ),
            `Result: ${res.isSafe ? "SAFE STATE" : "UNSAFE STATE"}`,
            res.isSafe
              ? `Safe Sequence: <${res.safeSequence.map((p) => `P${p}`).join(", ")}>`
              : `Blocked Processes: ${res.blockedProcesses.map((p) => `P${p}`).join(", ")}`,
            `Final Work: [${res.finalWork.join(", ")}]`
          ];
          const reportText = lines.join("\n");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(reportText).then(() => {
              copyBtn.textContent = "Copied!";
              setTimeout(() => { copyBtn.textContent = "Copy Report"; }, 1800);
            }).catch(() => {});
          }
        });
      }
    }

    function launchTrace(alloc, max, avail, saveToHistory = true) {
      stopAutoPlay();
      const result = Banker.runSafetyAlgorithm(alloc, max, avail);
      if (!result.valid) {
        markInvalidInputs(result.errors);
        showError(result.errors.map((e) => e.message));
        clearTrace();
        return;
      }

      markInvalidInputs([]);
      showError([]);
      state.traceResult = result;
      state.allSequencesInfo = result.isSafe ? Banker.findAllSafeSequences(alloc, max, avail, 12) : null;
      state.stepIndex = 0;

      visualizerPanel.classList.remove("hidden");
      renderStep();
      visualizerPanel.scrollIntoView({ behavior: "smooth", block: "start" });

      if (saveToHistory && SF.Storage) {
        SF.Storage.addHistory({
          n: alloc.length,
          m: avail.length,
          isSafe: result.isSafe,
          safeSequence: result.safeSequence,
          blockedProcesses: result.blockedProcesses,
          finalWork: result.finalWork,
          allocation: alloc.map((r) => r.slice()),
          maximum: max.map((r) => r.slice()),
          available: avail.slice()
        });
        renderStoragePanels();
      }
    }

    function renderStoragePanels() {
      if (!SF.Storage || !savedScenariosList || !simHistoryList) return;

      const scenarios = SF.Storage.getScenarios();
      if (savedCountBadge) savedCountBadge.textContent = `${scenarios.length} saved`;

      savedScenariosList.innerHTML = scenarios.length === 0
        ? `<div class="storage-empty">No saved scenarios yet.</div>`
        : scenarios.map((sc) => `
          <div class="storage-item">
            <div class="storage-item-meta">
              <strong>${escapeHtml(sc.name)}</strong>
              <span>${sc.n} × ${sc.m} &bull; ${escapeHtml(sc.savedAt)}</span>
            </div>
            <div class="storage-item-actions">
              <button type="button" class="btn btn-soft btn-sm" data-load-scenario="${sc.id}">Load</button>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-scenario="${sc.id}">Delete</button>
            </div>
          </div>`).join("");

      const history = SF.Storage.getHistory();
      simHistoryList.innerHTML = history.length === 0
        ? `<div class="storage-empty">Run a simulation to log history here.</div>`
        : history.map((run) => {
          const seqText = run.isSafe
            ? `&lt;${run.safeSequence.map((p) => `P${p}`).join(", ")}&gt;`
            : `Blocked: ${run.blockedProcesses.map((p) => `P${p}`).join(", ")}`;
          return `
            <div class="storage-item">
              <div class="storage-item-meta">
                <strong><span class="history-badge ${run.isSafe ? "safe" : "unsafe"}">${run.isSafe ? "SAFE" : "UNSAFE"}</span>${run.n} × ${run.m}</strong>
                <span>${seqText} &bull; ${escapeHtml(run.ranAt)}</span>
              </div>
              <div class="storage-item-actions">
                <button type="button" class="btn btn-soft btn-sm" data-load-history="${run.id}">Restore</button>
              </div>
            </div>`;
        }).join("");
    }

    function loadPreset(preset) {
      clearTrace();
      state.n = preset.n;
      state.m = preset.m;
      state.allocation = preset.allocation.map((r) => r.slice());
      state.maximum = preset.maximum.map((r) => r.slice());
      state.available = preset.available.slice();
      state.requestProc = Math.min(1, state.n - 1);
      state.requestVec = Array.from({ length: state.m }, (_, j) => (j === 0 ? 1 : 0));
      renderAllMatrices();
    }

    if (modeSafetyTab && modeRequestTab && requestDrawer) {
      modeSafetyTab.addEventListener("click", () => {
        modeSafetyTab.classList.add("active");
        modeRequestTab.classList.remove("active");
        requestDrawer.classList.add("hidden");
        simModeCaption.textContent = "Edit any cell in Allocation, Maximum, or Available—Need updates live automatically.";
      });

      modeRequestTab.addEventListener("click", () => {
        modeRequestTab.classList.add("active");
        modeSafetyTab.classList.remove("active");
        requestDrawer.classList.remove("hidden");
        simModeCaption.textContent = "Test whether a process's immediate resource request Request[i] can be safely granted.";
      });
    }

    if (requestProcessSelect) {
      requestProcessSelect.addEventListener("change", () => {
        state.requestProc = Number(requestProcessSelect.value);
      });
    }

    if (requestInputsWrap) {
      requestInputsWrap.addEventListener("input", (e) => {
        const inp = e.target.closest("input[data-req-col]");
        if (!inp) return;
        const col = Number(inp.dataset.reqCol);
        state.requestVec[col] = inp.value.trim() === "" ? NaN : Number(inp.value.trim());
      });
    }

    if (testRequestBtn && requestOutcomeBox) {
      testRequestBtn.addEventListener("click", () => {
        const res = Banker.simulateResourceRequest(
          state.allocation,
          state.maximum,
          state.available,
          state.requestProc,
          state.requestVec
        );

        if (!res.valid) {
          markInvalidInputs(res.errors);
          showError(res.errors.map((err) => err.message));
          requestOutcomeBox.classList.add("hidden");
          return;
        }

        showError([]);
        requestOutcomeBox.classList.remove("hidden", "granted", "denied");
        requestOutcomeBox.classList.add(res.granted ? "granted" : "denied");
        requestOutcomeBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
            <div>
              <strong>${res.title}</strong>
              <p style="margin-top:0.25rem;">${res.reason}</p>
            </div>
            ${res.granted ? `<button type="button" class="btn btn-safe btn-sm" id="applyGrantedStateBtn">Apply Request</button>` : ""}
          </div>`;

        if (res.safetyResult) {
          launchTrace(res.newAllocation, state.maximum, res.newAvailable, false);
        }

        const applyBtn = document.getElementById("applyGrantedStateBtn");
        if (applyBtn) {
          applyBtn.addEventListener("click", () => {
            state.allocation = res.newAllocation.map((r) => r.slice());
            state.available = res.newAvailable.slice();
            renderAllMatrices();
            launchTrace(state.allocation, state.maximum, state.available, true);
          });
        }
      });
    }

    [availWrap, unifiedMatrixWrap].forEach((wrap) => {
      wrap.addEventListener("input", handleCellEdit);
    });

    applyDimBtn.addEventListener("click", () => {
      const nextN = Number(numProcInput.value);
      const nextM = Number(numResInput.value);

      if (!Number.isInteger(nextN) || nextN < 1 || nextN > 10) {
        showError(["Processes must be a whole number between 1 and 10."]);
        return;
      }
      if (!Number.isInteger(nextM) || nextM < 1 || nextM > 6) {
        showError(["Resources must be a whole number between 1 and 6."]);
        return;
      }

      clearTrace();
      resizeMatrices(nextN, nextM, false);
      renderAllMatrices();
    });

    loadSafeBtn.addEventListener("click", () => loadPreset(SAFE_SAMPLE));
    loadUnsafeBtn.addEventListener("click", () => loadPreset(UNSAFE_SAMPLE));
    if (loadTightBtn) loadTightBtn.addEventListener("click", () => loadPreset(TIGHT_CONTENTION_SAMPLE));
    resetBtn.addEventListener("click", () => {
      clearTrace();
      resizeMatrices(state.n, state.m, true);
      renderAllMatrices();
    });

    checkBtn.addEventListener("click", () => launchTrace(state.allocation, state.maximum, state.available, true));

    stepPrevBtn.addEventListener("click", () => {
      stopAutoPlay();
      if (state.stepIndex > 0) {
        state.stepIndex--;
        renderStep();
      }
    });

    stepNextBtn.addEventListener("click", () => {
      stopAutoPlay();
      if (state.traceResult && state.stepIndex < state.traceResult.steps.length - 1) {
        state.stepIndex++;
        renderStep();
      }
    });

    autoPlayBtn.addEventListener("click", () => {
      if (!state.traceResult) return;
      if (state.autoPlayTimer) {
        stopAutoPlay();
        return;
      }
      if (state.stepIndex >= state.traceResult.steps.length - 1) {
        state.stepIndex = 0;
        renderStep();
      }
      autoPlayBtn.textContent = "Pause";
      state.autoPlayTimer = setInterval(() => {
        if (!state.traceResult || state.stepIndex >= state.traceResult.steps.length - 1) {
          stopAutoPlay();
          return;
        }
        state.stepIndex++;
        renderStep();
      }, 1250);
    });

    jumpResultBtn.addEventListener("click", () => {
      stopAutoPlay();
      if (!state.traceResult) return;
      state.stepIndex = state.traceResult.steps.length - 1;
      renderStep();
      resultsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Keyboard shortcuts inside active Simulator trace (ArrowLeft, ArrowRight, Space)
    document.addEventListener("keydown", (e) => {
      const simView = document.getElementById("simulator");
      if (!simView || !simView.classList.contains("active") || !state.traceResult) return;
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepNextBtn.click();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepPrevBtn.click();
      } else if (e.key === " ") {
        e.preventDefault();
        autoPlayBtn.click();
      }
    });

    if (saveScenarioBtn && scenarioNameInput) {
      saveScenarioBtn.addEventListener("click", () => {
        const check = Banker.validateInputs(state.allocation, state.maximum, state.available);
        if (!check.valid) {
          markInvalidInputs(check.errors);
          showError(check.errors.map((e) => e.message));
          return;
        }
        const name = scenarioNameInput.value.trim() || `Scenario (${state.n}×${state.m})`;
        if (SF.Storage) {
          SF.Storage.saveScenario({
            name,
            n: state.n,
            m: state.m,
            allocation: state.allocation.map((r) => r.slice()),
            maximum: state.maximum.map((r) => r.slice()),
            available: state.available.slice()
          });
          scenarioNameInput.value = "";
          renderStoragePanels();
        }
      });
    }

    if (savedScenariosList) {
      savedScenariosList.addEventListener("click", (e) => {
        const loadBtn = e.target.closest("[data-load-scenario]");
        const delBtn = e.target.closest("[data-del-scenario]");
        if (loadBtn && SF.Storage) {
          const item = SF.Storage.getScenarios().find((s) => s.id === loadBtn.dataset.loadScenario);
          if (item) loadPreset(item);
        } else if (delBtn && SF.Storage) {
          SF.Storage.deleteScenario(delBtn.dataset.delScenario);
          renderStoragePanels();
        }
      });
    }

    if (simHistoryList) {
      simHistoryList.addEventListener("click", (e) => {
        const restoreBtn = e.target.closest("[data-load-history]");
        if (restoreBtn && SF.Storage) {
          const run = SF.Storage.getHistory().find((r) => r.id === restoreBtn.dataset.loadHistory);
          if (run) loadPreset(run);
        }
      });
    }

    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener("click", () => {
        if (SF.Storage) {
          SF.Storage.clearHistory();
          renderStoragePanels();
        }
      });
    }

    renderAllMatrices();
    renderStoragePanels();
  };
})(window.SafeFlow);
