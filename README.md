# SafeFlow – Banker's Algorithm Interactive Studio

**Group:** G6 – Bro X Code  
**Subject:** Operating Systems  
**Problem Statement:** Banker's Algorithm – Deadlock Avoidance Simulator  
**Live Demo:** https://khushichouhan22.github.io/safeflow/  
**GitHub Repository:** https://github.com/khushichouhan22/safeflow  

---

## 1. Overview

**SafeFlow** is an interactive educational platform designed in an editorial studio workspace style to teach and demonstrate **Banker's Algorithm** from zero prior knowledge. Instead of endless scrolling or acting as a plain calculator, it guides learners across focused workspace views: **Overview**, **Learn (10 Lessons)**, **Matrices & Flow**, **Simulator Lab**, and **Practice Quiz**.

---

## 2. Technology Stack

- **HTML5** – Workspace app-view architecture and accessible semantic markup
- **CSS3** – Minimalist warm-light studio design (`Space Grotesk`, `Inter`, `JetBrains Mono`) with green safe-state and red unsafe/error indicators, sticky table column on mobile, and animated SVG resource flows
- **Vanilla JavaScript** – Modular client-side engine with zero external frameworks or build steps (works over `file://`, local HTTP servers, and GitHub Pages)

---

## 3. Project Structure

```text
safeflow/
├── index.html                # Workspace shell & 5 interactive views
├── README.md                 # Assignment documentation
├── PRESENTATION_NOTES.md     # 3-minute live demo flow & viva Q&A
├── css/
│   └── styles.css            # Warm editorial studio design system
└── js/
    ├── storage.js            # Browser localStorage (scenarios, history, progress, best quiz score)
    ├── concepts.js           # 10 OS concepts with diagrams, Matrices Explorer & 7-step Flowchart
    ├── banker.js             # Safety trace, pseudocode line map, all-sequences & Request[i] engine
    ├── simulator.js          # Unified Matrix Workbench, animated SVG flow, debugger & report export
    ├── quiz.js               # 6-question Practice Quiz with instant explanations
    └── app.js                # Workspace view switcher, Hero Vault Auto-Demo & tooltips
```

---

## 4. Key Features

### A. Overview & Interactive Banker's Vault
- Beginner-friendly **Banker's Vault** live playground right on the landing view with **Safe Path** vs **Deadlock** toggle, step controls, and **Auto Demo**.
- 5-step **Learning Journey** cards that jump straight to each workspace.

### B. Learn Banker's Algorithm (From Zero)
10 foundational lessons with formal definitions, plain-English explanations, real-world examples, vector diagrams, and persistent progress tracking:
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

### C. Matrices & 7-Step Algorithm Flowchart
- Explains **Allocation**, **Maximum**, **Available**, and **Need** (`Need = Maximum - Allocation`) with an interactive click-to-inspect **Need Calculator**.
- Synchronized 7-step walkthrough and light vector **Flowchart**.

### D. Simulator Lab & Live Algorithm Studio
- **Unified Matrix Workbench**: Edit `Allocation`, `Maximum`, and `Available` in a single aligned table (`Process | Allocation | Maximum | Need`) with auto-calculated `Need` and strict validation (rejects negative values, non-integers, and `Allocation > Maximum`).
- **Curated Presets**: **Safe Sample (5×3)**, **Unsafe Sample (4×3)**, **Contention (3×4)**, plus **Resize** (`1–10` processes, `1–6` resources) and **Reset**.
- **What-If Resource Request Mode**: Test whether an immediate `Request[i]` from any process `Pi` should be **GRANTED** or **DENIED (Wait)**, and apply granted requests directly to the matrices.
- **Live Resource & Process Flow SVG + Pseudocode Tracer**: Watch animated flow lines between the `Work Pool` and `P0..Pn-1`, highlighted executing pseudocode lines (`1–8`), and live `Work` capacity bars.
- **Playback & Shortcuts**: `Prev`, `Next`, `Auto Play`, `Final Result`, plus keyboard shortcuts (`←`, `→`, `Space`).
- **All Safe Sequences Explorer & Lab Report Export**: Discovers multiple valid Safe Sequences (up to 12+) and includes a **Copy Report** button for lab submissions.
- **Browser Persistence (`localStorage`)**: Save, load, and delete custom scenarios and restore past simulation runs from **Simulation History**.

### E. Practice Quiz
- 6 multiple-choice questions with instant explanations and persistent best score.

---

## 5. How to Run

1. **Online:** Visit https://khushichouhan22.github.io/safeflow/
2. **Offline:** Double-click `safeflow/index.html` in any modern browser, or run `python -m http.server 8000` inside `safeflow/`.
