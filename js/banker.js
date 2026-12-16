/* =========================================================
   SafeFlow – Pure Banker's Algorithm Engine & Step Tracer
   Compatible with both browser and Node.js testing
   ========================================================= */

(function (root) {
  "use strict";

  const RESOURCE_LABELS = ["A", "B", "C", "D", "E", "F", "G", "H"];

  function getResourceNames(m) {
    return Array.from({ length: m }, (_, i) => RESOURCE_LABELS[i] || `R${i}`);
  }

  function formatVector(vec) {
    return `[${vec.join(", ")}]`;
  }

  function isValidNonNegativeInt(value) {
    return typeof value === "number" && Number.isInteger(value) && value >= 0;
  }

  /**
   * Validates Allocation, Maximum, and Available inputs and computes Need.
   */
  function validateInputs(allocation, maximum, available) {
    const errors = [];
    const n = allocation.length;
    const m = available.length;
    const resNames = getResourceNames(m);

    if (n < 1 || m < 1) {
      errors.push({ matrix: "general", row: -1, col: -1, message: "System must have at least 1 process and 1 resource type." });
      return { valid: false, errors, need: [] };
    }

    for (let j = 0; j < m; j++) {
      if (!isValidNonNegativeInt(available[j])) {
        errors.push({
          matrix: "available",
          row: 0,
          col: j,
          message: `Available Resource ${resNames[j]} must be a non-negative whole number.`
        });
      }
    }

    const need = Array.from({ length: n }, () => Array(m).fill(0));

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        const alloc = allocation[i][j];
        const maxVal = maximum[i][j];

        if (!isValidNonNegativeInt(alloc)) {
          errors.push({
            matrix: "allocation",
            row: i,
            col: j,
            message: `Allocation at P${i}, Resource ${resNames[j]} must be a non-negative whole number.`
          });
        }

        if (!isValidNonNegativeInt(maxVal)) {
          errors.push({
            matrix: "maximum",
            row: i,
            col: j,
            message: `Maximum at P${i}, Resource ${resNames[j]} must be a non-negative whole number.`
          });
        }

        if (isValidNonNegativeInt(alloc) && isValidNonNegativeInt(maxVal)) {
          if (alloc > maxVal) {
            errors.push({
              matrix: "allocation",
              row: i,
              col: j,
              message: `Invalid value at P${i}, Resource ${resNames[j]}: Allocation (${alloc}) cannot exceed Maximum (${maxVal}).`
            });
          } else {
            need[i][j] = maxVal - alloc;
          }
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      need
    };
  }

  /**
   * Executes Banker's Safety Algorithm and produces a full step-by-step trace.
   */
  function runSafetyAlgorithm(allocation, maximum, available) {
    const validation = validateInputs(allocation, maximum, available);
    if (!validation.valid) {
      return { valid: false, errors: validation.errors };
    }

    const n = allocation.length;
    const m = available.length;
    const resNames = getResourceNames(m);
    const need = validation.need;

    let work = available.slice();
    const finish = Array(n).fill(false);
    const safeSequence = [];
    const steps = [];

    // Step 0: Initialization
    steps.push({
      type: "init",
      phaseLabel: "Initialization",
      tone: "info",
      processIndex: null,
      workBefore: work.slice(),
      workAfter: work.slice(),
      needVector: null,
      releasedAllocation: null,
      comparisons: [],
      finish: finish.slice(),
      safeSequence: [],
      logText: `Initialized Work = ${formatVector(work)} and Finish = [${finish.map(() => "false").join(", ")}].`,
      explanation: `We start by copying Available resources into Work = ${formatVector(work)}. All ${n} processes begin with Finish = false because none have been simulated yet.`
    });

    let progress = true;
    while (safeSequence.length < n && progress) {
      progress = false;

      for (let i = 0; i < n; i++) {
        if (finish[i]) continue;

        const workBefore = work.slice();
        const comparisons = resNames.map((name, j) => ({
          resource: name,
          need: need[i][j],
          work: workBefore[j],
          ok: need[i][j] <= workBefore[j]
        }));

        const canExecute = comparisons.every((c) => c.ok);

        if (canExecute) {
          finish[i] = true;
          safeSequence.push(i);
          const released = allocation[i].slice();
          const workAfter = workBefore.map((w, j) => w + released[j]);
          work = workAfter;
          progress = true;

          steps.push({
            type: "select",
            phaseLabel: `Process P${i} Selected`,
            tone: "safe",
            processIndex: i,
            workBefore,
            workAfter: workAfter.slice(),
            needVector: need[i].slice(),
            releasedAllocation: released,
            comparisons,
            finish: finish.slice(),
            safeSequence: safeSequence.slice(),
            logText: `P${i} executed (Need ${formatVector(need[i])} <= Work ${formatVector(workBefore)}). Released ${formatVector(released)} -> Work = ${formatVector(workAfter)}.`,
            explanation: `Process P${i} can execute because its remaining resource requirement Need ${formatVector(need[i])} is less than or equal to the currently available Work ${formatVector(workBefore)}. Once P${i} finishes, it releases Allocation ${formatVector(released)}, increasing Work to ${formatVector(workAfter)}.`
          });
        } else {
          const blockers = comparisons
            .filter((c) => !c.ok)
            .map((c) => `${c.resource}: needs ${c.need} > available ${c.work}`)
            .join("; ");

          steps.push({
            type: "skip",
            phaseLabel: `Process P${i} Skipped`,
            tone: "skip",
            processIndex: i,
            workBefore,
            workAfter: workBefore.slice(),
            needVector: need[i].slice(),
            releasedAllocation: null,
            comparisons,
            finish: finish.slice(),
            safeSequence: safeSequence.slice(),
            logText: `P${i} skipped (${blockers}).`,
            explanation: `Process P${i} must wait because its remaining Need ${formatVector(need[i])} exceeds current Work ${formatVector(workBefore)} (${blockers}). We move on to check the next unfinished process.`
          });
        }
      }
    }

    const isSafe = safeSequence.length === n;
    const blockedProcesses = [];
    for (let i = 0; i < n; i++) {
      if (!finish[i]) blockedProcesses.push(i);
    }

    if (isSafe) {
      const seqLabel = `<${safeSequence.map((p) => `P${p}`).join(", ")}>`;
      steps.push({
        type: "result",
        phaseLabel: "Safe State Confirmed",
        tone: "safe",
        processIndex: null,
        workBefore: work.slice(),
        workAfter: work.slice(),
        needVector: null,
        releasedAllocation: null,
        comparisons: [],
        finish: finish.slice(),
        safeSequence: safeSequence.slice(),
        logText: `All processes completed! Safe Sequence: ${seqLabel}.`,
        explanation: `Every process finished successfully without deadlock. The Safe Sequence ${seqLabel} guarantees that the system is in a SAFE STATE, ending with Work = ${formatVector(work)}.`
      });
    } else {
      const blockedNames = blockedProcesses.map((p) => `P${p}`).join(", ");
      steps.push({
        type: "result",
        phaseLabel: "Unsafe State Detected",
        tone: "unsafe",
        processIndex: null,
        workBefore: work.slice(),
        workAfter: work.slice(),
        needVector: null,
        releasedAllocation: null,
        comparisons: [],
        finish: finish.slice(),
        safeSequence: safeSequence.slice(),
        logText: `Execution halted: no remaining process (${blockedNames}) satisfies Need <= Work ${formatVector(work)}.`,
        explanation: `No unfinished process (${blockedNames}) has Need <= Work ${formatVector(work)}. Because none of these remaining processes can acquire enough resources to finish and release their allocations, no Safe Sequence exists and the system is in an UNSAFE STATE.`
      });
    }

    return {
      valid: true,
      isSafe,
      safeSequence,
      blockedProcesses,
      finalWork: work.slice(),
      need,
      steps
    };
  }

  const api = {
    getResourceNames,
    validateInputs,
    runSafetyAlgorithm
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.SafeFlow = root.SafeFlow || {};
    root.SafeFlow.Banker = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
