/* =========================================================
   SafeFlow – Interactive Simulator, Step Tracer & Results UI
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

  SF.initSimulator = function () {
    const Banker = SF.Banker;
    if (!Banker) return;

    const numProcInput = document.getElementById("numProcesses");
    const numResInput = document.getElementById("numResources");
    const applyDimBtn = document.getElementById("applyDimensionsBtn");
    const loadSafeBtn = document.getElementById("loadSafeSampleBtn");
    const loadUnsafeBtn = document.getElementById("loadUnsafeSampleBtn");
    const resetBtn = document.getElementById("resetSimBtn");
    const checkBtn = document.getElementById("checkSafeStateBtn");
    const errorBanner = document.getElementById("simErrorBanner");

    const allocWrap = document.getElementById("allocMatrixWrap");
    const maxWrap = document.getElementById("maxMatrixWrap");
    const availWrap = document.getElementById("availVectorWrap");
    const needWrap = document.getElementById("needMatrixWrap");

    const allocDimBadge = document.getElementById("allocDimBadge");
    const maxDimBadge = document.getElementById("maxDimBadge");
    const availDimBadge = document.getElementById("availDimBadge");
    const needDimBadge = document.getElementById("needDimBadge");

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
      traceResult: null,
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
      state.stepIndex = 0;
      visualizerPanel.classList.add("hidden");
      resultsPanel.classList.add("hidden");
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
    }

    function renderEditableTable(container, matrixName, data, isVector = false) {
      const resNames = Banker.getResourceNames(state.m);
      const thead = `
        <thead>
          <tr>
            <th class="proc-label">${isVector ? "Pool" : "Proc"}</th>
            ${resNames.map((name) => `<th>${name}</th>`).join("")}
          </tr>
        </thead>`;

      let tbody = "";
      if (isVector) {
        tbody = `
          <tbody>
            <tr>
              <th class="proc-label">Avail</th>
              ${data.map((val, j) => `
                <td>
                  <input type="number" min="0" step="1" class="cell-input" data-matrix="available" data-row="0" data-col="${j}" value="${Number.isNaN(val) ? "" : val}" aria-label="Available Resource ${resNames[j]}">
                </td>`).join("")}
            </tr>
          </tbody>`;
      } else {
        tbody = `
          <tbody>
            ${data.map((row, i) => `
              <tr data-proc-row="${i}">
                <th class="proc-label">P${i}</th>
                ${row.map((val, j) => `
                  <td>
                    <input type="number" min="0" step="1" class="cell-input" data-matrix="${matrixName}" data-row="${i}" data-col="${j}" value="${Number.isNaN(val) ? "" : val}" aria-label="${matrixName} P${i} Resource ${resNames[j]}">
                  </td>`).join("")}
              </tr>`).join("")}
          </tbody>`;
      }

      container.innerHTML = `<table class="sim-table">${thead}${tbody}</table>`;
    }

    function renderNeedMatrix() {
      const resNames = Banker.getResourceNames(state.m);
      const thead = `
        <thead>
          <tr>
            <th class="proc-label">Proc</th>
            ${resNames.map((name) => `<th>${name}</th>`).join("")}
          </tr>
        </thead>`;

      const tbody = `
        <tbody>
          ${Array.from({ length: state.n }, (_, i) => `
            <tr data-proc-row="${i}">
              <th class="proc-label">P${i}</th>
              ${Array.from({ length: state.m }, (_, j) => {
                const alloc = state.allocation[i][j];
                const maxVal = state.maximum[i][j];
                const validNums = Number.isInteger(alloc) && Number.isInteger(maxVal) && alloc >= 0 && maxVal >= 0;
                const diff = validNums ? maxVal - alloc : "!";
                const invalid = !validNums || diff < 0;
                return `<td class="need-cell ${invalid ? "invalid-cell" : ""}" title="Max (${maxVal}) - Alloc (${alloc})">${invalid && Number.isInteger(diff) ? `${diff} (!)` : diff}</td>`;
              }).join("")}
            </tr>`).join("")}
        </tbody>`;

      needWrap.innerHTML = `<table class="sim-table">${thead}${tbody}</table>`;
    }

    function updateBadges() {
      allocDimBadge.textContent = `${state.n} × ${state.m}`;
      maxDimBadge.textContent = `${state.n} × ${state.m}`;
      availDimBadge.textContent = `1 × ${state.m}`;
      needDimBadge.textContent = `${state.n} × ${state.m}`;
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
      updateBadges();
      renderEditableTable(allocWrap, "allocation", state.allocation, false);
      renderEditableTable(maxWrap, "maximum", state.maximum, false);
      renderEditableTable(availWrap, "available", state.available, true);
      renderNeedMatrix();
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
      renderNeedMatrix();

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
        const rows = document.querySelectorAll(`#simulator tr[data-proc-row="${i}"]`);
        rows.forEach((tr) => {
          if (step.processIndex === i) {
            tr.classList.add("row-inspecting");
          } else if (step.finish[i]) {
            tr.classList.add("row-finished");
          } else if (step.type === "result" && !state.traceResult.isSafe) {
            tr.classList.add("row-blocked");
          }
        });
      }
    }

    function renderStep() {
      const res = state.traceResult;
      if (!res) return;

      const steps = res.steps;
      const step = steps[state.stepIndex];
      const total = steps.length;
      const resNames = Banker.getResourceNames(state.m);

      // Progress bar & header
      stepCounterText.textContent = `Step ${state.stepIndex + 1} of ${total}`;
      const pct = total > 1 ? Math.round((state.stepIndex / (total - 1)) * 100) : 100;
      traceProgressBar.style.width = `${pct}%`;

      stepPhaseTag.textContent = step.phaseLabel;
      stepPhaseTag.className = "phase-tag";
      if (step.tone === "safe") stepPhaseTag.classList.add("phase-safe");
      if (step.tone === "skip") stepPhaseTag.classList.add("phase-skip");
      if (step.tone === "unsafe") stepPhaseTag.classList.add("phase-unsafe");

      // Plain-English Narrative
      stepNarrativeBox.className = "step-narrative-box";
      if (step.tone === "safe") stepNarrativeBox.classList.add("narrative-safe");
      if (step.tone === "skip") stepNarrativeBox.classList.add("narrative-skip");
      if (step.tone === "unsafe") stepNarrativeBox.classList.add("narrative-unsafe");
      stepNarrativeBox.innerHTML = `<p>${step.explanation}</p>`;

      // Widget 1: Current Process Check
      if (step.processIndex !== null) {
        const chips = step.comparisons.map((c) => `
          <div class="check-chip ${c.ok ? "pass" : "fail"}">
            ${c.resource}: Need ${c.need} ${c.ok ? "&le;" : "&gt;"} Work ${c.work} ${c.ok ? "&#10003;" : "&#10007;"}
          </div>`).join("");

        const releaseInfo = step.releasedAllocation
          ? `<div class="release-note">Released Allocation: [${step.releasedAllocation.join(", ")}] added to Work</div>`
          : "";

        currentCheckWidget.innerHTML = `
          <div style="margin-bottom:0.55rem; font-weight:700;">Evaluating Process P${step.processIndex}</div>
          <div class="check-comparison-grid">${chips}</div>
          ${releaseInfo}`;
      } else {
        currentCheckWidget.innerHTML = `<p style="font-size:0.9rem; color:var(--text-muted);">${
          step.type === "init"
            ? "Ready to inspect processes from P0 onward."
            : "Simulation scan complete. See Final Result below."
        }</p>`;
      }

      // Widget 2: Work Vector
      workVectorWidget.innerHTML = `
        <div class="vector-pills">
          ${step.workAfter.map((val, j) => `
            <div class="vector-pill">
              <span>${resNames[j]}:</span> ${val}
            </div>`).join("")}
        </div>
        ${step.releasedAllocation
          ? `<div style="margin-top:0.55rem; font-size:0.82rem; color:var(--text-muted);">Updated from [${step.workBefore.join(", ")}] + [${step.releasedAllocation.join(", ")}]</div>`
          : ""}`;

      // Widget 3: Finish Array
      finishArrayWidget.innerHTML = `
        <div class="finish-grid">
          ${step.finish.map((done, idx) => {
            const cls = [
              "finish-pill",
              done ? "done" : "",
              step.processIndex === idx ? "active-check" : ""
            ].filter(Boolean).join(" ");
            return `<span class="${cls}">P${idx}: ${done ? "True" : "False"}</span>`;
          }).join("")}
        </div>`;

      // Widget 4: Safe Sequence Generated
      if (step.safeSequence.length === 0) {
        safeSequenceWidget.innerHTML = `<span style="font-size:0.9rem; color:var(--text-muted);">No process completed yet.</span>`;
      } else {
        safeSequenceWidget.innerHTML = `
          <div class="sequence-chain">
            ${step.safeSequence.map((p, idx) =>
              `${idx > 0 ? '<span class="seq-arrow">&rarr;</span>' : ""}<span class="seq-node">P${p}</span>`
            ).join("")}
          </div>`;
      }

      // Execution Log History
      traceLogList.innerHTML = steps.slice(0, state.stepIndex + 1).map((s, idx) => `
        <li class="${idx === state.stepIndex ? "current-log" : ""}">${s.logText}</li>`
      ).join("");
      traceLogList.scrollTop = traceLogList.scrollHeight;

      // Buttons & Matrix Highlights
      stepPrevBtn.disabled = state.stepIndex === 0;
      stepNextBtn.disabled = state.stepIndex === total - 1;
      highlightMatrixRows(step);

      // Show Final Result Card when reaching final step
      if (state.stepIndex === total - 1) {
        renderFinalResult();
      } else {
        resultsPanel.classList.add("hidden");
      }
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
        ? `<div class="sequence-chain">
            ${res.safeSequence.map((p, idx) =>
              `${idx > 0 ? '<span class="seq-arrow">&rarr;</span>' : ""}<span class="seq-node">P${p}</span>`
            ).join("")}
          </div>`
        : `<span style="color:var(--unsafe-600); font-weight:700;">None &mdash; Blocked: ${res.blockedProcesses.map((p) => `P${p}`).join(", ")}</span>`;

      const executionOrderText = res.isSafe
        ? res.safeSequence.map((p, idx) => `${idx + 1}. P${p}`).join(" &nbsp;|&nbsp; ")
        : `Completed: ${res.safeSequence.length > 0 ? res.safeSequence.map((p) => `P${p}`).join(", ") : "None"} &bull; Stuck: ${res.blockedProcesses.map((p) => `P${p}`).join(", ")}`;

      const explanationText = res.isSafe
        ? `The system is in a <strong>Safe State</strong>. Following the execution order <strong>&lt;${res.safeSequence.map((p) => `P${p}`).join(", ")}&gt;</strong> ensures every process receives its needed resources, completes, and returns its allocation to the pool. Deadlock cannot occur along this path.`
        : `The system is in an <strong>Unsafe State</strong>. After checking all remaining processes (${res.blockedProcesses.map((p) => `P${p}`).join(", ")}), none has a Need vector less than or equal to the current Work [${res.finalWork.join(", ")}]. If these processes request their maximum declared resources, a deadlock can occur.`;

      resultsPanel.innerHTML = `
        <div class="result-banner">
          <div>
            <span class="eyebrow">Final Verification Result</span>
            <h3>${res.isSafe ? "System Can Avoid Deadlock" : "No Safe Execution Sequence Found"}</h3>
          </div>
          ${badgeHtml}
        </div>

        <div class="result-summary-grid">
          <div class="result-stat-box">
            <h4>Safe Sequence</h4>
            ${sequenceHtml}
          </div>
          <div class="result-stat-box">
            <h4>Final Work Vector</h4>
            <div class="vector-pills">
              ${res.finalWork.map((v, j) => `<div class="vector-pill"><span>${resNames[j]}:</span> ${v}</div>`).join("")}
            </div>
          </div>
          <div class="result-stat-box">
            <h4>Process Execution Order</h4>
            <p style="font-family:var(--font-mono); font-size:0.88rem; font-weight:700; color:var(--text-dark);">${executionOrderText}</p>
          </div>
        </div>

        <div class="step-narrative-box ${res.isSafe ? "narrative-safe" : "narrative-unsafe"}" style="margin-bottom:0;">
          <p>${explanationText}</p>
        </div>`;
    }

    function runSimulation() {
      stopAutoPlay();
      const result = Banker.runSafetyAlgorithm(state.allocation, state.maximum, state.available);
      if (!result.valid) {
        markInvalidInputs(result.errors);
        showError(result.errors.map((e) => e.message));
        clearTrace();
        return;
      }

      markInvalidInputs([]);
      showError([]);
      state.traceResult = result;
      state.stepIndex = 0;

      visualizerPanel.classList.remove("hidden");
      renderStep();
      visualizerPanel.scrollIntoView({ behavior: "smooth", block: "start" });

      if (SF.Storage) {
        SF.Storage.addHistory({
          n: state.n,
          m: state.m,
          isSafe: result.isSafe,
          safeSequence: result.safeSequence,
          blockedProcesses: result.blockedProcesses,
          finalWork: result.finalWork,
          allocation: state.allocation.map((r) => r.slice()),
          maximum: state.maximum.map((r) => r.slice()),
          available: state.available.slice()
        });
        renderStoragePanels();
      }
    }

    function renderStoragePanels() {
      if (!SF.Storage || !savedScenariosList || !simHistoryList) return;

      const scenarios = SF.Storage.getScenarios();
      if (savedCountBadge) savedCountBadge.textContent = `${scenarios.length} saved`;

      if (scenarios.length === 0) {
        savedScenariosList.innerHTML = `<div class="storage-empty">No saved scenarios yet. Enter a name above and click Save Current.</div>`;
      } else {
        savedScenariosList.innerHTML = scenarios.map((sc) => `
          <div class="storage-item">
            <div class="storage-item-meta">
              <strong>${escapeHtml(sc.name)}</strong>
              <span>${sc.n} × ${sc.m} &bull; Saved ${escapeHtml(sc.savedAt)}</span>
            </div>
            <div class="storage-item-actions">
              <button type="button" class="btn btn-sm btn-outline" data-load-scenario="${sc.id}">Load</button>
              <button type="button" class="btn btn-sm btn-danger-outline" data-del-scenario="${sc.id}">Delete</button>
            </div>
          </div>`).join("");
      }

      const history = SF.Storage.getHistory();
      if (history.length === 0) {
        simHistoryList.innerHTML = `<div class="storage-empty">No simulation runs recorded yet. Click Check Safe State to log a run.</div>`;
      } else {
        simHistoryList.innerHTML = history.map((run) => {
          const seqText = run.isSafe
            ? `Safe: &lt;${run.safeSequence.map((p) => `P${p}`).join(", ")}&gt;`
            : `Unsafe (Blocked: ${run.blockedProcesses.map((p) => `P${p}`).join(", ")})`;
          return `
            <div class="storage-item">
              <div class="storage-item-meta">
                <strong>
                  <span class="history-badge ${run.isSafe ? "safe" : "unsafe"}">${run.isSafe ? "SAFE" : "UNSAFE"}</span>
                  ${run.n} × ${run.m}
                </strong>
                <span>${seqText} &bull; ${escapeHtml(run.ranAt)}</span>
              </div>
              <div class="storage-item-actions">
                <button type="button" class="btn btn-sm btn-outline" data-load-history="${run.id}">Restore</button>
              </div>
            </div>`;
        }).join("");
      }
    }

    function loadPreset(preset) {
      clearTrace();
      state.n = preset.n;
      state.m = preset.m;
      state.allocation = preset.allocation.map((r) => r.slice());
      state.maximum = preset.maximum.map((r) => r.slice());
      state.available = preset.available.slice();
      renderAllMatrices();
    }

    // Event bindings
    [allocWrap, maxWrap, availWrap].forEach((wrap) => {
      wrap.addEventListener("input", handleCellEdit);
    });

    applyDimBtn.addEventListener("click", () => {
      const nextN = Number(numProcInput.value);
      const nextM = Number(numResInput.value);

      if (!Number.isInteger(nextN) || nextN < 1 || nextN > 10) {
        showError(["Number of processes (n) must be a whole number between 1 and 10."]);
        return;
      }
      if (!Number.isInteger(nextM) || nextM < 1 || nextM > 6) {
        showError(["Number of resource types (m) must be a whole number between 1 and 6."]);
        return;
      }

      clearTrace();
      resizeMatrices(nextN, nextM, false);
      renderAllMatrices();
    });

    loadSafeBtn.addEventListener("click", () => loadPreset(SAFE_SAMPLE));
    loadUnsafeBtn.addEventListener("click", () => loadPreset(UNSAFE_SAMPLE));

    resetBtn.addEventListener("click", () => {
      clearTrace();
      resizeMatrices(state.n, state.m, true);
      renderAllMatrices();
    });

    checkBtn.addEventListener("click", runSimulation);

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

    // Initial render with classic safe sample
    renderAllMatrices();
    renderStoragePanels();
  };
})(window.SafeFlow);
