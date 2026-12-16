/* =========================================================
   SafeFlow – Banker's Algorithm Engine
   Includes: Safety Trace, Pseudocode Line Mapping,
             All Safe Sequences Finder, and Resource Request Simulator
   ========================================================= */

(function (root) {
  "use strict";

  const RESOURCE_LABELS = ["A", "B", "C", "D", "E", "F", "G", "H"];

  const PSEUDOCODE_LINES = [
    "1. Work = Available",
    "2. Finish[0..n-1] = false",
    "3. Find Pi where Finish[i] == false and Need[i] <= Work",
    "4. If found -> mark Finish[i] = true",
    "5. Update Work = Work + Allocation[i] and repeat",
    "6. If no such Pi exists -> stop scanning",
    "7. If all Finish[i] == true -> SAFE STATE",
    "8. Otherwise -> UNSAFE STATE (deadlock possible)"
  ];

  function getResourceNames(m) {
    return Array.from({ length: m }, (_, i) => RESOURCE_LABELS[i] || `R${i}`);
  }

  function formatVector(vec) {
    return `[${vec.join(", ")}]`;
  }

  function isValidNonNegativeInt(value) {
    return typeof value === "number" && Number.isInteger(value) && value >= 0;
  }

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

  function computeTotalResources(allocation, available) {
    const m = available.length;
    const totals = available.slice();
    for (let i = 0; i < allocation.length; i++) {
      for (let j = 0; j < m; j++) {
        totals[j] += allocation[i][j];
      }
    }
    return totals;
  }

  function runSafetyAlgorithm(allocation, maximum, available) {
    const validation = validateInputs(allocation, maximum, available);
    if (!validation.valid) {
      return { valid: false, errors: validation.errors };
    }

    const n = allocation.length;
    const m = available.length;
    const resNames = getResourceNames(m);
    const need = validation.need;
    const totalResources = computeTotalResources(allocation, available);

    let work = available.slice();
    const finish = Array(n).fill(false);
    const safeSequence = [];
    const steps = [];

    steps.push({
      type: "init",
      phaseLabel: "Initialization",
      tone: "info",
      pseudocodeIndices: [0, 1],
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
            pseudocodeIndices: [2, 3, 4],
            processIndex: i,
            workBefore,
            workAfter: workAfter.slice(),
            needVector: need[i].slice(),
            releasedAllocation: released,
            comparisons,
            finish: finish.slice(),
            safeSequence: safeSequence.slice(),
            logText: `P${i} executed (Need ${formatVector(need[i])} <= Work ${formatVector(workBefore)}). Released ${formatVector(released)} -> Work = ${formatVector(workAfter)}.`,
            explanation: `Process P${i} can execute because its remaining resource requirement Need ${formatVector(need[i])} is less than or equal to Work ${formatVector(workBefore)}. Once P${i} finishes, it returns Allocation ${formatVector(released)}, raising Work to ${formatVector(workAfter)}.`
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
            pseudocodeIndices: [2],
            processIndex: i,
            workBefore,
            workAfter: workBefore.slice(),
            needVector: need[i].slice(),
            releasedAllocation: null,
            comparisons,
            finish: finish.slice(),
            safeSequence: safeSequence.slice(),
            logText: `P${i} skipped (${blockers}).`,
            explanation: `Process P${i} must wait because its remaining Need ${formatVector(need[i])} exceeds current Work ${formatVector(workBefore)} (${blockers}). We check the next unfinished process.`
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
        pseudocodeIndices: [6],
        processIndex: null,
        workBefore: work.slice(),
        workAfter: work.slice(),
        needVector: null,
        releasedAllocation: null,
        comparisons: [],
        finish: finish.slice(),
        safeSequence: safeSequence.slice(),
        logText: `All processes completed! Safe Sequence: ${seqLabel}.`,
        explanation: `Every process finished smoothly without deadlock. Safe Sequence ${seqLabel} proves the system is in a SAFE STATE, ending with Work = ${formatVector(work)}.`
      });
    } else {
      const blockedNames = blockedProcesses.map((p) => `P${p}`).join(", ");
      steps.push({
        type: "result",
        phaseLabel: "Unsafe State Detected",
        tone: "unsafe",
        pseudocodeIndices: [5, 7],
        processIndex: null,
        workBefore: work.slice(),
        workAfter: work.slice(),
        needVector: null,
        releasedAllocation: null,
        comparisons: [],
        finish: finish.slice(),
        safeSequence: safeSequence.slice(),
        logText: `Execution halted: no remaining process (${blockedNames}) satisfies Need <= Work ${formatVector(work)}.`,
        explanation: `No unfinished process (${blockedNames}) satisfies Need <= Work ${formatVector(work)}. Because none of them can finish and free resources, no Safe Sequence exists and the system is in an UNSAFE STATE.`
      });
    }

    return {
      valid: true,
      isSafe,
      safeSequence,
      blockedProcesses,
      finalWork: work.slice(),
      totalResources,
      need,
      steps
    };
  }

  /**
   * Discovers multiple valid Safe Sequences using bounded backtracking.
   */
  function findAllSafeSequences(allocation, maximum, available, limit = 12) {
    const validation = validateInputs(allocation, maximum, available);
    if (!validation.valid) return { sequences: [], truncated: false };

    const n = allocation.length;
    const m = available.length;
    const need = validation.need;
    const sequences = [];
    let truncated = false;

    const finish = Array(n).fill(false);
    const work = available.slice();
    const path = [];

    function dfs() {
      if (sequences.length >= limit) {
        truncated = true;
        return;
      }
      if (path.length === n) {
        sequences.push(path.slice());
        return;
      }

      for (let i = 0; i < n; i++) {
        if (finish[i]) continue;
        let ok = true;
        for (let j = 0; j < m; j++) {
          if (need[i][j] > work[j]) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;

        finish[i] = true;
        path.push(i);
        for (let j = 0; j < m; j++) work[j] += allocation[i][j];

        dfs();

        for (let j = 0; j < m; j++) work[j] -= allocation[i][j];
        path.pop();
        finish[i] = false;

        if (truncated) return;
      }
    }

    dfs();
    return { sequences, truncated };
  }

  /**
   * Simulates Dijkstra's Resource-Request Algorithm for process Pi requesting `request`.
   */
  function simulateResourceRequest(allocation, maximum, available, processIndex, request) {
    const validation = validateInputs(allocation, maximum, available);
    if (!validation.valid) {
      return { valid: false, errors: validation.errors };
    }

    const n = allocation.length;
    const m = available.length;
    const resNames = getResourceNames(m);
    const need = validation.need;

    if (!Number.isInteger(processIndex) || processIndex < 0 || processIndex >= n) {
      return {
        valid: false,
        errors: [{ matrix: "request", row: -1, col: -1, message: "Select a valid requesting process." }]
      };
    }

    for (let j = 0; j < m; j++) {
      if (!isValidNonNegativeInt(request[j])) {
        return {
          valid: false,
          errors: [{
            matrix: "request",
            row: processIndex,
            col: j,
            message: `Requested amount for Resource ${resNames[j]} must be a non-negative whole number.`
          }]
        };
      }
    }

    // Step 1: Request[i] <= Need[i]
    for (let j = 0; j < m; j++) {
      if (request[j] > need[processIndex][j]) {
        return {
          valid: true,
          granted: false,
          phase: "exceeds-need",
          title: `Request Denied: Exceeds Declared Maximum Need`,
          reason: `Process P${processIndex} requested ${request[j]} unit(s) of ${resNames[j]}, which exceeds its remaining Need (${need[processIndex][j]}). A process cannot claim more than its declared Maximum.`,
          safetyResult: null
        };
      }
    }

    // Step 2: Request[i] <= Available
    for (let j = 0; j < m; j++) {
      if (request[j] > available[j]) {
        return {
          valid: true,
          granted: false,
          phase: "insufficient-available",
          title: `Request Must Wait: Insufficient Available Resources`,
          reason: `Process P${processIndex} requested ${request[j]} unit(s) of ${resNames[j]}, but only ${available[j]} unit(s) are currently free in Available. P${processIndex} must wait until resources are released.`,
          safetyResult: null
        };
      }
    }

    // Step 3: Pretend to allocate
    const nextAlloc = allocation.map((r) => r.slice());
    const nextAvail = available.slice();
    for (let j = 0; j < m; j++) {
      nextAvail[j] -= request[j];
      nextAlloc[processIndex][j] += request[j];
    }

    // Step 4: Run safety check on the tentative state
    const safetyResult = runSafetyAlgorithm(nextAlloc, maximum, nextAvail);
    if (safetyResult.isSafe) {
      const seqLabel = `<${safetyResult.safeSequence.map((p) => `P${p}`).join(", ")}>`;
      return {
        valid: true,
        granted: true,
        phase: "safe-granted",
        title: `Request GRANTED: Resulting State Remains Safe`,
        reason: `Allocating ${formatVector(request)} to P${processIndex} leaves Available = ${formatVector(nextAvail)} and still yields a Safe Sequence ${seqLabel}. Thus, the OS can safely grant this request immediately.`,
        newAllocation: nextAlloc,
        newAvailable: nextAvail,
        newNeed: safetyResult.need,
        safetyResult
      };
    }

    return {
      valid: true,
      granted: false,
      phase: "unsafe-denied",
      title: `Request DENIED (Wait): Would Put System in Unsafe State`,
      reason: `Although enough resources exist right now, granting ${formatVector(request)} to P${processIndex} reduces Available to ${formatVector(nextAvail)}, leaving NO Safe Sequence. To avoid deadlock, the OS denies the request and makes P${processIndex} wait.`,
      newAllocation: nextAlloc,
      newAvailable: nextAvail,
      newNeed: safetyResult.need,
      safetyResult
    };
  }

  const api = {
    PSEUDOCODE_LINES,
    getResourceNames,
    validateInputs,
    computeTotalResources,
    runSafetyAlgorithm,
    findAllSafeSequences,
    simulateResourceRequest
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.SafeFlow = root.SafeFlow || {};
    root.SafeFlow.Banker = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
