# SafeFlow – Project Handoff Document

**Project:** SafeFlow – Banker's Algorithm Learning & Simulation Platform  
**Group:** G6 – Bro X Code  
**Course:** Operating Systems Assignment  
**Repository:** https://github.com/khushichouhan22/safeflow  
**Live Deployment (GitHub Pages):** https://khushichouhan22.github.io/safeflow/  
**Local Workspace:** `C:\Users\KHUSHI CHOUHAN\safeflow`  
**Distributable Archive:** `C:\Users\KHUSHI CHOUHAN\safeflow.zip`  

---

## 1. Current State & Architecture

SafeFlow is complete, verified, and deployed on GitHub Pages from the `main` branch (`source.branch = "main"`, `source.path = "/"`).

### Technology Constraints & Key Decisions
- **Pure HTML5, CSS3, Vanilla JavaScript** — zero frameworks, zero build step, zero npm runtime dependencies.
- **Classic `<script defer>` loading over `window.SafeFlow` namespace** — chosen intentionally instead of `<script type="module">` so the app works identically when opened directly via `file:///.../index.html` (no CORS errors) as well as over HTTP/GitHub Pages.
- **Browser `localStorage` persistence (`js/storage.js`)** — stores custom scenarios, simulation history, visited concept progress, and quiz best scores client-side without requiring a backend database.
- **App-View Workspace Shell (`index.html` + `js/app.js`)** — segmented top bar switches cleanly between `Overview`, `Learn`, `Matrices & Flow`, `Simulator Lab`, and `Practice Quiz`.

---

## 2. File Inventory & Responsibilities

| File | Responsibility |
| :--- | :--- |
| `index.html` | Single-page workspace shell with 5 views (`home`, `learn`, `matrices`, `simulator`, `quiz`), tooltips container, and script tags. |
| `css/styles.css` | Warm-light Brilliant.org / Apple studio design system (`Space Grotesk`, `Inter`, `JetBrains Mono`), green/red semantic states, sticky `P0..Pn` table column on mobile, animated SVG flow dashes. |
| `js/storage.js` | `SafeFlow.Storage` wrapper around `localStorage` keys (`safeflow_saved_scenarios_v1`, `safeflow_sim_history_v1`, `safeflow_visited_concepts_v1`, `safeflow_quiz_best_v1`). |
| `js/concepts.js` | 10 OS/Banker's Algorithm lessons with light vector SVGs, interactive 3×3 Need Matrix Explorer, and 7-step Algorithm Flowchart (`SF.initConceptsSection`, `SF.initMatricesExplorer`, `SF.initAlgorithmWalkthrough`). |
| `js/banker.js` | Pure algorithm module (browser + Node.js compatible): `PSEUDOCODE_LINES`, `validateInputs`, `computeTotalResources`, `runSafetyAlgorithm`, `findAllSafeSequences` (bounded to `limit = 12`), and `simulateResourceRequest`. |
| `js/simulator.js` | Unified Matrix Workbench (`Process \| Allocation \| Maximum \| Need`), Available pool chips, What-If Request tester, animated `systemFlowSvg`, Pseudocode Line Tracer, Work capacity bars, playback (`Prev`, `Next`, `Auto Play`, `Final Result`, keyboard `←`/`→`/`Space`), All-Sequences Explorer, **Copy Report**, and Saved Scenarios / History UI. |
| `js/quiz.js` | 6-question Practice Quiz with instant feedback, explanations, and best-score persistence (`SF.initQuiz`). |
| `js/app.js` | Workspace view switcher (`SF.switchView`), Hero Banker's Vault playground (`Safe Path` / `Deadlock` + `Auto Demo`), mobile menu toggle, and floating tooltips. |
| `README.md` | Project documentation and run instructions. |
| `PRESENTATION_NOTES.md` | 3-minute live demo flow and OS viva Q&A reference. |

---

## 3. How to Run, Edit & Deploy

### Run Locally
- **Double-click:** Open `C:\Users\KHUSHI CHOUHAN\safeflow\index.html` directly in Chrome, Edge, or Firefox.
- **Local HTTP Server:**
  ```powershell
  cd "C:\Users\KHUSHI CHOUHAN\safeflow"
  python -m http.server 8000
  ```
  Then open `http://localhost:8000`.

### Verify Changes Before Pushing
1. **Syntax check all JS files:**
   ```powershell
   foreach ($f in Get-ChildItem "C:\Users\KHUSHI CHOUHAN\safeflow\js\*.js") { node --check $f.FullName }
   ```
2. **Algorithm unit tests:** `js/banker.js` exports its API via `module.exports` when required in Node.js (`validateInputs`, `runSafetyAlgorithm`, `findAllSafeSequences`, `simulateResourceRequest`).
3. **Browser DOM check:** Open `index.html` in Chrome/Edge and verify zero console errors across all 5 tabs (`Overview`, `Learn`, `Matrices & Flow`, `Simulator Lab`, `Practice Quiz`).

### Deploy Updates to GitHub Pages & ZIP
```powershell
cd "C:\Users\KHUSHI CHOUHAN\safeflow"
git add .
git commit -m "Describe your change"
git push origin main
Compress-Archive -Path "C:\Users\KHUSHI CHOUHAN\safeflow" -DestinationPath "C:\Users\KHUSHI CHOUHAN\safeflow.zip" -Force
```
GitHub Pages automatically rebuilds `https://khushichouhan22.github.io/safeflow/` within ~30–60 seconds after pushing to `main`.

---

## 4. Known Scope & Notes for Next Owner

- **Bounded All-Sequences Search:** `findAllSafeSequences` defaults to `limit = 12` to keep backtracking instant even on `10 × 6` matrices with many valid permutations.
- **Client-Side Persistence Only:** Saved Scenarios and Simulation History live in the current browser's `localStorage` (not synced across devices). Use **Copy Report** in the Results panel to export text summaries.
- **Presentation Readiness:** Review `PRESENTATION_NOTES.md` before college evaluation or viva.
