/* =========================================================
   SafeFlow – Browser LocalStorage Persistence Module
   Stores Saved Scenarios, Simulation History, Learn Progress & Quiz Best Score
   ========================================================= */

window.SafeFlow = window.SafeFlow || {};

(function (SF) {
  "use strict";

  const KEYS = {
    SCENARIOS: "safeflow_saved_scenarios_v1",
    HISTORY: "safeflow_sim_history_v1",
    CONCEPTS: "safeflow_visited_concepts_v1",
    QUIZ_BEST: "safeflow_quiz_best_v1"
  };

  function readJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  SF.Storage = {
    getScenarios() {
      const list = readJSON(KEYS.SCENARIOS, []);
      return Array.isArray(list) ? list : [];
    },

    saveScenario(scenario) {
      const list = this.getScenarios();
      const entry = {
        id: `sc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: scenario.name,
        n: scenario.n,
        m: scenario.m,
        allocation: scenario.allocation,
        maximum: scenario.maximum,
        available: scenario.available,
        savedAt: new Date().toLocaleString()
      };
      list.unshift(entry);
      writeJSON(KEYS.SCENARIOS, list.slice(0, 20));
      return entry;
    },

    deleteScenario(id) {
      const next = this.getScenarios().filter((s) => s.id !== id);
      writeJSON(KEYS.SCENARIOS, next);
      return next;
    },

    getHistory() {
      const list = readJSON(KEYS.HISTORY, []);
      return Array.isArray(list) ? list : [];
    },

    addHistory(run) {
      const list = this.getHistory();
      const entry = {
        id: `run_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        n: run.n,
        m: run.m,
        isSafe: run.isSafe,
        safeSequence: run.safeSequence,
        blockedProcesses: run.blockedProcesses,
        finalWork: run.finalWork,
        allocation: run.allocation,
        maximum: run.maximum,
        available: run.available,
        ranAt: new Date().toLocaleString()
      };
      list.unshift(entry);
      writeJSON(KEYS.HISTORY, list.slice(0, 15));
      return entry;
    },

    clearHistory() {
      writeJSON(KEYS.HISTORY, []);
    },

    getVisitedConcepts() {
      const arr = readJSON(KEYS.CONCEPTS, [0]);
      return Array.isArray(arr) && arr.length > 0 ? arr : [0];
    },

    saveVisitedConcepts(indices) {
      writeJSON(KEYS.CONCEPTS, indices);
    },

    getQuizBest() {
      const data = readJSON(KEYS.QUIZ_BEST, null);
      return data && typeof data.score === "number" ? data : null;
    },

    saveQuizBest(score, total) {
      const current = this.getQuizBest();
      if (!current || score >= current.score) {
        const next = { score, total, updatedAt: new Date().toLocaleString() };
        writeJSON(KEYS.QUIZ_BEST, next);
        return next;
      }
      return current;
    }
  };
})(window.SafeFlow);
