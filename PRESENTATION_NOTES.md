# SafeFlow – Presentation & Viva Notes

**Group:** G6 – Bro X Code  
**Topic:** Banker's Algorithm – Deadlock Avoidance Simulator  

---

## 1. 3-Minute Live Demo Flow

1. **Introduction (Home Section)**
   - Introduce **SafeFlow** as an educational + simulation platform built strictly with **HTML5, CSS3, and Vanilla JavaScript**.
   - Highlight the **Banker's Analogy** card to explain why Dijkstra named it the Banker's Algorithm (a banker never lends in a way that leaves them unable to satisfy all customers eventually).

2. **Teaching from Zero (Learn & Matrices Sections)**
   - Click through 2–3 topics in **Learn** (e.g., *Deadlock*, *Safe State*, *Unsafe State*) to show the simple-English explanations and custom SVG diagrams.
   - Scroll to **Understand the Matrices** and click a cell in the **Need Matrix** to demonstrate the interactive formula highlight: `Need = Maximum - Allocation`.

3. **Algorithm Logic (How It Works Section)**
   - Click **Next Step** on the **Visual Flowchart** to show how `Work = Available`, `Finish = false`, `Need <= Work`, and `Work = Work + Allocation` connect.

4. **Interactive Simulator Demo (Core Feature)**
   - Show the default **Safe Sample** (`5 × 3`), point out the auto-calculated **Need Matrix**, and click **Check Safe State**.
   - Use **Next Step** and **Auto Play** to show:
     - `P0` being skipped because `Need [7, 4, 3] > Work [3, 3, 2]`.
     - `P1` being selected because `Need [1, 2, 2] <= Work [3, 3, 2]`, releasing `[2, 0, 0]` so `Work` grows to `[5, 3, 2]`.
     - Jump to **Final Result** showing **SAFE STATE** and sequence `<P1, P3, P4, P0, P2>`.
   - Click **Load Unsafe Example** and run **Check Safe State** to show the red **UNSAFE STATE** alert and why no process can proceed.
   - Briefly type an invalid value (`Allocation > Maximum`) to demonstrate real-time validation.

5. **Knowledge Check (Practice Quiz)**
   - Answer 1 question in the **Practice Quiz** to show instant feedback and explanations.

---

## 2. Common Viva Questions & Short Answers

- **Q: What is the difference between Deadlock Prevention and Deadlock Avoidance?**  
  *A:* Prevention structurally breaks one of the four Coffman conditions (e.g., disallowing hold-and-wait). Avoidance (like Banker's Algorithm) allows requests dynamically as long as the resulting state stays **Safe**.

- **Q: Does an Unsafe State automatically mean a Deadlock has occurred?**  
  *A:* No. An Unsafe State means the OS can no longer *guarantee* deadlock avoidance—deadlock only happens if processes actually request their remaining maximum needs in an unresolvable order.

- **Q: What is the time complexity of Banker's Safety Algorithm?**  
  *A:* For `n` processes and `m` resource types, checking `Need[i] <= Work` takes `O(m)` per process, and up to `O(n²)` checks can occur across passes, giving **`O(m × n²)`**.

- **Q: Why does `banker.js` separate algorithm logic from `simulator.js`?**  
  *A:* Separating pure algorithm logic from DOM manipulation makes the code modular, easier to maintain, and independently testable (verified with Node.js unit assertions).
