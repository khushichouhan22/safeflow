# SafeFlow – Banker's Algorithm Learning & Simulation Platform

**Group:** G6 – Bro X Code  
**Subject:** Operating Systems  
**Problem Statement:** Banker's Algorithm – Deadlock Avoidance Simulator  

---

## 1. Overview

**SafeFlow** is an interactive educational web platform designed to teach and demonstrate **Banker's Algorithm** from zero prior knowledge. Rather than acting as a plain calculator, it guides learners step by step through core Operating Systems concepts, the four resource matrices, the 7-step safety algorithm flowchart, a live step-by-step simulator, and a self-check practice quiz.

---

## 2. Technology Stack

- **HTML5** – Semantic structure and accessible sections
- **CSS3** – Responsive dark navy/blue shell with light reading cards, semantic safe (green) and unsafe (red) indicators
- **Vanilla JavaScript** – Modular client-side architecture with zero external dependencies or build steps (works both over `file://` and local HTTP servers)

---

## 3. Project Structure

```text
safeflow/
├── index.html                # Main single-page educational & simulation interface
├── README.md                 # Project documentation for assignment submission
├── PRESENTATION_NOTES.md     # Demo script & viva Q&A preparation for Group G6
├── css/
│   └── styles.css            # Responsive design system and theme tokens
└── js/
    ├── storage.js            # Browser localStorage persistence (scenarios, history, progress, quiz score)
    ├── concepts.js           # 10 OS concepts, SVG diagrams, Matrices Explorer & Flowchart
    ├── banker.js             # Core validation & Banker's Safety Algorithm trace engine
    ├── simulator.js          # Dynamic matrix editor, step playback & results UI
    ├── quiz.js               # 6-question interactive Practice Quiz with explanations
    └── app.js                # Module initialization, scroll-spy nav & tooltips
```

---

## 4. Key Features

### A. Home / Landing Page
- Beginner-friendly **Banker's Loan Analogy** connecting banking concepts to OS resource management.
- Direct actions for **Start Learning**, **Try Simulator**, and **Practice Quiz**.
- 5-step visual **Learning Journey** overview.

### B. Learn Banker's Algorithm (From Zero)
Covers 10 foundational topics with formal definitions, plain-English explanations, practical examples, custom SVG illustrations, and a progress tracker:
1. Operating System
2. Process
3. Resources
4. Resource Allocation
5. Deadlock
6. Deadlock Avoidance
7. Banker's Algorithm
8. Safe State
9. Unsafe State
10. Safe Sequence

### C. Understand the Matrices
- Explains **Allocation Matrix**, **Maximum Matrix**, **Available Vector**, and **Need Matrix**.
- Interactive **Need Matrix Explorer** demonstrating `Need[i][j] = Maximum[i][j] - Allocation[i][j]` with live cell highlighting.

### D. How Banker's Algorithm Works
- 7-step visual breakdown paired with an interactive **SVG Flowchart** and concrete example calculations.

### E. Interactive Simulator, Step-by-Step Visualization & Results
- Configure custom dimensions (`1–10` processes, `1–6` resource types).
- Editable **Allocation**, **Maximum**, and **Available** tables with automatic **Need** calculation.
- Strict input validation rejecting negative values, non-integers, and `Allocation > Maximum`.
- One-click **Load Sample Data (Safe)**, **Load Unsafe Example**, and **Reset** controls.
- Full execution playback: **Previous Step**, **Next Step**, **Auto Play / Pause**, **Jump to Final Result**, progress bar, matrix row highlighting, plain-English step explanations, and execution log.
- Clear **Results Panel** displaying Safe/Unsafe State badge, Safe Sequence (or blocked processes), Final `Work` vector, and execution order.
- **Browser Persistence (`localStorage`)**: Save, load, and delete custom matrix scenarios, automatically record simulation history, and persist learning progress and best quiz score locally without a backend server.

### F. Practice Quiz
- 6 interactive multiple-choice questions with immediate feedback, explanations, and score summary.

---

## 5. How to Run

### Option 1: Open Directly in Browser
Double-click `safeflow/index.html` to open it in Chrome, Edge, or Firefox. No installation or internet connection is required.

### Option 2: Run via Local HTTP Server
From inside the `safeflow/` folder:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## 6. Included Sample Scenarios

### Classic Safe Scenario (`5` Processes × `3` Resources)
- **Available:** `[3, 3, 2]`
- **Result:** **SAFE STATE**
- **Safe Sequence:** `<P1, P3, P4, P0, P2>`
- **Final Work:** `[10, 5, 7]`

### Unsafe Scenario (`4` Processes × `3` Resources)
- **Available:** `[0, 1, 0]`
- **Result:** **UNSAFE STATE**
- **Blocked Processes:** `P0, P1, P2, P3` (none satisfy `Need <= Work`)
