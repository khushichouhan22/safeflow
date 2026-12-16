/* =========================================================
   SafeFlow – Interactive Practice Quiz
   ========================================================= */

window.SafeFlow = window.SafeFlow || {};

(function (SF) {
  "use strict";

  const QUESTIONS = [
    {
      prompt: "1. What is the main purpose of Banker's Algorithm in an Operating System?",
      options: [
        "To schedule CPU threads using round-robin time slices",
        "To avoid deadlocks by checking whether resource allocations leave the system in a safe state",
        "To compress unused files on the hard disk",
        "To detect hardware failures in memory modules"
      ],
      answer: 1,
      explanation: "Banker's Algorithm is a deadlock avoidance algorithm: before granting resources, it checks whether all processes can still complete safely."
    },
    {
      prompt: "2. How is the Need Matrix calculated?",
      options: [
        "Need = Allocation + Maximum",
        "Need = Available - Allocation",
        "Need = Maximum - Allocation",
        "Need = Maximum - Available"
      ],
      answer: 2,
      explanation: "Need[i][j] = Maximum[i][j] - Allocation[i][j]. It tells us how many more units process i still requires to finish."
    },
    {
      prompt: "3. If Process P2 has Maximum = [6, 4, 3] and Allocation = [2, 1, 3], what is Need[2]?",
      options: [
        "[4, 3, 0]",
        "[8, 5, 6]",
        "[4, 5, 0]",
        "[2, 1, 0]"
      ],
      answer: 0,
      explanation: "Subtract each resource column: [6 - 2, 4 - 1, 3 - 3] = [4, 3, 0]."
    },
    {
      prompt: "4. When can an unfinished process Pi be selected during the safety check?",
      options: [
        "Whenever Allocation[i] is greater than Work",
        "Whenever every value in Need[i] is less than or equal to Work",
        "Whenever at least one value in Need[i] equals zero",
        "Only when Finish[i] is already true"
      ],
      answer: 1,
      explanation: "Process Pi can execute only when Need[i][j] <= Work[j] for every resource type j."
    },
    {
      prompt: "5. What happens to the Work vector after a selected process Pi finishes?",
      options: [
        "Work = Work - Need[i]",
        "Work stays unchanged",
        "Work = Work + Allocation[i]",
        "Work = Maximum[i]"
      ],
      answer: 2,
      explanation: "Once Pi completes, it releases all resources it was holding (Allocation[i]), so Work increases by Allocation[i]."
    },
    {
      prompt: "6. If no unfinished process satisfies Need <= Work, what does the algorithm conclude?",
      options: [
        "The system is in a Safe State",
        "The system is in an Unsafe State (no safe sequence exists)",
        "The Allocation matrix must be multiplied by two",
        "All processes have completed"
      ],
      answer: 1,
      explanation: "If remaining processes still have Finish = false and none can satisfy Need <= Work, no safe sequence exists and the system is in an Unsafe State."
    }
  ];

  SF.initQuiz = function () {
    const container = document.getElementById("quizContainer");
    if (!container) return;

    let current = 0;
    let score = 0;
    let selectedOption = null;
    let finished = false;

    function render() {
      if (finished) {
        const savedBest = SF.Storage ? SF.Storage.saveQuizBest(score, QUESTIONS.length) : null;
        const pct = Math.round((score / QUESTIONS.length) * 100);
        const passed = score >= 4;
        container.innerHTML = `
          <div class="quiz-header">
            <div>
              <span class="mini-kicker">Quiz Complete</span>
              <h3>Your Score: ${score} / ${QUESTIONS.length} (${pct}%)</h3>
              ${savedBest ? `<span style="font-size:0.84rem; color:var(--ink-500);">Best Saved Score: <strong>${savedBest.score} / ${savedBest.total}</strong></span>` : ""}
            </div>
            <span class="result-badge ${passed ? "safe" : "unsafe"}">
              ${passed ? "Great Understanding!" : "Review & Try Again"}
            </span>
          </div>
          <p style="margin-bottom:1.25rem;">
            ${passed
              ? "You have a solid grasp of Banker's Algorithm, the four matrices, and how safe sequences prevent deadlocks. Experiment with custom cases in the Simulator Lab!"
              : "Revisit the Learn and Matrices sections to review Need = Maximum - Allocation and the Need <= Work rule, then retake the quiz."}
          </p>
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-ink" id="retakeQuizBtn">Retake Quiz</button>
            <button type="button" class="btn btn-soft" data-view-target="simulator">Open Simulator Lab</button>
          </div>`;

        document.getElementById("retakeQuizBtn").addEventListener("click", () => {
          current = 0;
          score = 0;
          selectedOption = null;
          finished = false;
          render();
        });
        return;
      }

      const q = QUESTIONS[current];
      const answered = selectedOption !== null;
      const isCorrect = selectedOption === q.answer;

      const bestInfo = SF.Storage ? SF.Storage.getQuizBest() : null;
      container.innerHTML = `
        <div class="quiz-header">
          <span>Question <strong>${current + 1}</strong> of ${QUESTIONS.length}</span>
          <span>Current Score: <strong>${score}</strong>${bestInfo ? ` &bull; Best: <strong>${bestInfo.score}/${bestInfo.total}</strong>` : ""}</span>
        </div>
        <div class="quiz-question">${q.prompt}</div>
        <div class="quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = "quiz-option";
            if (answered) {
              if (idx === q.answer) cls += " correct";
              else if (idx === selectedOption) cls += " wrong";
            }
            return `
              <button type="button" class="${cls}" data-opt="${idx}" ${answered ? "disabled" : ""}>
                <strong>${String.fromCharCode(65 + idx)}.</strong>
                <span>${opt}</span>
              </button>`;
          }).join("")}
        </div>
        ${answered ? `
          <div class="quiz-feedback ${isCorrect ? "correct" : "wrong"}">
            <strong>${isCorrect ? "Correct!" : "Not quite."}</strong> ${q.explanation}
          </div>` : ""}
        <div class="quiz-footer">
          <span style="font-size:0.86rem; color:var(--ink-500);">
            ${answered ? "Read the explanation above, then continue." : "Select an answer to check immediately."}
          </span>
          <button type="button" class="btn btn-ink" id="quizNextBtn" ${answered ? "" : "disabled"}>
            ${current === QUESTIONS.length - 1 ? "See Final Score" : "Next Question &rarr;"}
          </button>
        </div>`;

      container.querySelectorAll(".quiz-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (selectedOption !== null) return;
          selectedOption = Number(btn.dataset.opt);
          if (selectedOption === q.answer) score++;
          render();
        });
      });

      const nextBtn = document.getElementById("quizNextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (current < QUESTIONS.length - 1) {
            current++;
            selectedOption = null;
          } else {
            finished = true;
          }
          render();
        });
      }
    }

    render();
  };
})(window.SafeFlow);
