# SafeFlow – Presentation & Viva Notes

**Group:** G6 – Bro X Code  
**Topic:** Banker's Algorithm – Deadlock Avoidance Simulator  
**Live Link:** https://khushichouhan22.github.io/safeflow/  

---

## 1. 3-Minute Live Demo Flow

1. **Overview & Interactive Banker's Vault**
   - Open https://khushichouhan22.github.io/safeflow/ and click **Auto Demo** inside **The Banker's Vault** card to show how `$10,000` moves safely when borrowers repay (`<P1, P0, P2>`), then switch to **Deadlock** to show an Unsafe State visually.

2. **Learn & Matrices Tabs**
   - Click **Learn** in the top navigation bar to show the 10 zero-prior-knowledge lessons and diagrams.
   - Switch to **Matrices & Flow**, click a cell in the **Need Matrix** to show `Max − Alloc = Need`, and step through the 7-node Flowchart.

3. **Simulator Lab (Core Demo)**
   - Switch to **Simulator Lab**, showing the **Unified Matrix Workbench** (`Process | Allocation | Maximum | Need`) and **Available Resources Pool**.
   - Click **Check Safe State** on **Safe Sample (5×3)** to open the **Live Algorithm Studio**:
     - Show the **Live Resource & Process Flow SVG**, **Executing Pseudocode** highlighter, and **Work Vector Capacity** bars.
     - Step using `Next` (or keyboard `→` / `Space`) and jump to **Final Result** to show **SAFE STATE**, all discovered Safe Sequences, and **Copy Report**.
   - Switch to **What-If Request**, test `P1` requesting `[1, 0, 2]` (Granted), and test **Unsafe Sample (4×3)** to demonstrate **UNSAFE STATE**.
   - Show **Saved Scenarios** and **Simulation History** persisted via `localStorage`.

4. **Practice Quiz**
   - Open **Practice Quiz** and answer 1 question to demonstrate instant feedback and saved Best Score.

---

## 2. Common Viva Questions & Short Answers

- **Q: What is the difference between Deadlock Prevention and Deadlock Avoidance?**  
  *A:* Prevention structurally breaks one of the four Coffman conditions (e.g., disallowing hold-and-wait). Avoidance (Banker's Algorithm) inspects requests dynamically and grants them only if the resulting state remains **Safe**.

- **Q: Does an Unsafe State automatically mean a Deadlock has occurred?**  
  *A:* No. An Unsafe State means the OS can no longer *guarantee* deadlock avoidance—deadlock occurs only if processes request their remaining maximum needs in an unresolvable order.

- **Q: What is the time complexity of Banker's Safety Algorithm?**  
  *A:* For `n` processes and `m` resource types, checking `Need[i] <= Work` takes `O(m)` per process and up to `O(n²)` checks across passes, giving **`O(m × n²)`**.

- **Q: Why can a system have more than one Safe Sequence?**  
  *A:* Whenever two or more unfinished processes satisfy `Need[i] <= Work` at the same time, choosing either one first can lead to a valid completion order. SafeFlow's All-Sequences Explorer demonstrates this using backtracking.
