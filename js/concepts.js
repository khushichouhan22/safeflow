/* =========================================================
   SafeFlow – Educational Content, Matrices Explorer & Light Flowchart
   ========================================================= */

window.SafeFlow = window.SafeFlow || {};

(function (SF) {
  "use strict";

  const CONCEPTS = [
    {
      id: "os",
      title: "What is an Operating System?",
      definition:
        "An Operating System (OS) is system software that manages computer hardware, software resources, and provides common services for programs.",
      simpleEnglish:
        "Think of the OS as the traffic manager of your computer. Whenever apps want to use the CPU, memory, or printer, the OS decides who gets what and when so programs never collide.",
      example:
        "When you stream music while browsing the web and compiling code, Windows or macOS ensures all three programs share CPU cores and RAM smoothly.",
      caption: "The OS sits cleanly between running applications and shared physical hardware.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="18" width="95" height="40" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>
          <text x="67" y="42" fill="#1E3A8A" font-size="12" font-weight="700" text-anchor="middle">Browser</text>
          <rect x="132" y="18" width="95" height="40" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>
          <text x="179" y="42" fill="#1E3A8A" font-size="12" font-weight="700" text-anchor="middle">Music App</text>
          <rect x="245" y="18" width="95" height="40" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>
          <text x="292" y="42" fill="#1E3A8A" font-size="12" font-weight="700" text-anchor="middle">Editor</text>
          <path d="M67 58V80 M180 58V80 M292 58V80" stroke="#94A3B8" stroke-width="2"/>
          <rect x="26" y="82" width="308" height="48" rx="12" fill="#0F172A"/>
          <text x="180" y="111" fill="#FFFFFF" font-size="13" font-weight="700" text-anchor="middle">Operating System (Resource Manager)</text>
          <path d="M82 130V152 M180 130V152 M278 130V152" stroke="#10B981" stroke-width="2"/>
          <rect x="38" y="154" width="88" height="36" rx="9" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
          <text x="82" y="176" fill="#065F46" font-size="11" font-weight="700" text-anchor="middle">CPU Cores</text>
          <rect x="136" y="154" width="88" height="36" rx="9" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
          <text x="180" y="176" fill="#065F46" font-size="11" font-weight="700" text-anchor="middle">RAM Memory</text>
          <rect x="234" y="154" width="88" height="36" rx="9" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
          <text x="278" y="176" fill="#065F46" font-size="11" font-weight="700" text-anchor="middle">I/O Devices</text>
        </svg>`
    },
    {
      id: "process",
      title: "What is a Process?",
      definition:
        "A process is a program in active execution, along with its current state, memory space, and assigned resources.",
      simpleEnglish:
        "A program saved on disk is just a static recipe. The moment you launch it, that live running task is a process. In Banker's Algorithm, processes are labeled P0, P1, P2, and so on.",
      example:
        "Opening two documents in a word processor launches active tasks that each hold memory and request CPU time until they finish and exit.",
      caption: "A passive program file turns into an active process (P0) with held and future resources.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="64" width="96" height="78" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.6"/>
          <text x="70" y="98" fill="#0F172A" font-size="12" font-weight="700" text-anchor="middle">Program File</text>
          <text x="70" y="116" fill="#64748B" font-size="10" text-anchor="middle">Idle on Disk</text>
          <path d="M124 103H172" stroke="#2563EB" stroke-width="2.6" stroke-linecap="round"/>
          <polygon points="170,97 182,103 170,109" fill="#2563EB"/>
          <text x="151" y="92" fill="#2563EB" font-size="10" font-weight="700" text-anchor="middle">Execute</text>
          <rect x="190" y="34" width="148" height="142" rx="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
          <text x="264" y="62" fill="#0F172A" font-size="14" font-weight="700" text-anchor="middle">Process P0</text>
          <rect x="208" y="76" width="112" height="24" rx="6" fill="#FFFFFF" stroke="#BFDBFE"/>
          <text x="264" y="92" fill="#334155" font-size="10" font-weight="600" text-anchor="middle">Execution State</text>
          <rect x="208" y="106" width="112" height="24" rx="6" fill="#ECFDF5" stroke="#6EE7B7"/>
          <text x="264" y="122" fill="#065F46" font-size="10" font-weight="700" text-anchor="middle">Held Allocation</text>
          <rect x="208" y="136" width="112" height="24" rx="6" fill="#FFFBEB" stroke="#FCD34D"/>
          <text x="264" y="152" fill="#92400E" font-size="10" font-weight="700" text-anchor="middle">Remaining Need</text>
        </svg>`
    },
    {
      id: "resources",
      title: "What are Resources?",
      definition:
        "Resources are finite hardware or software entities—such as CPU cores, memory blocks, printers, or file locks—that processes require to complete.",
      simpleEnglish:
        "Resources are the limited tools processes borrow to finish their work. Because supply is finite, the OS tracks exact unit counts for every resource type.",
      example:
        "Suppose a workstation has 10 memory blocks (Resource A), 5 CPU slots (Resource B), and 7 network ports (Resource C). Those counts are the system's supply.",
      caption: "Each resource type (A, B, C) holds a fixed number of reusable units.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="28" width="98" height="154" rx="12" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.6"/>
          <text x="69" y="54" fill="#1E40AF" font-size="13" font-weight="700" text-anchor="middle">Resource A</text>
          <text x="69" y="72" fill="#64748B" font-size="10" text-anchor="middle">Memory</text>
          <circle cx="47" cy="110" r="9" fill="#3B82F6"/><circle cx="69" cy="110" r="9" fill="#3B82F6"/><circle cx="91" cy="110" r="9" fill="#3B82F6"/>
          <text x="69" y="154" fill="#334155" font-size="10.5" text-anchor="middle">3 Units Shown</text>
          <rect x="131" y="28" width="98" height="154" rx="12" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="1.6"/>
          <text x="180" y="54" fill="#065F46" font-size="13" font-weight="700" text-anchor="middle">Resource B</text>
          <text x="180" y="72" fill="#64748B" font-size="10" text-anchor="middle">CPU Slots</text>
          <rect x="152" y="99" width="22" height="22" rx="5" fill="#10B981"/><rect x="186" y="99" width="22" height="22" rx="5" fill="#10B981"/>
          <text x="180" y="154" fill="#334155" font-size="10.5" text-anchor="middle">2 Units Shown</text>
          <rect x="242" y="28" width="98" height="154" rx="12" fill="#FFFFFF" stroke="#FDE68A" stroke-width="1.6"/>
          <text x="291" y="54" fill="#92400E" font-size="13" font-weight="700" text-anchor="middle">Resource C</text>
          <text x="291" y="72" fill="#64748B" font-size="10" text-anchor="middle">Printers</text>
          <polygon points="291,96 306,122 276,122" fill="#F59E0B"/>
          <text x="291" y="154" fill="#334155" font-size="10.5" text-anchor="middle">Limited Supply</text>
        </svg>`
    },
    {
      id: "allocation",
      title: "What is Resource Allocation?",
      definition:
        "Resource allocation is how the OS assigns available resource units to requesting processes and reclaims them once processes terminate.",
      simpleEnglish:
        "It works like lending library books: a process borrows 2 units if they are free, holds them while running, and returns them back to the pool when done.",
      example:
        "If 5 printers are free and the OS assigns 2 to Process P1, then P1's Allocation = 2 and Available drops to 3 until P1 finishes.",
      caption: "Units move from the Available pool to P1 and return on completion.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="64" width="106" height="82" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="1.8"/>
          <text x="77" y="98" fill="#065F46" font-size="12" font-weight="700" text-anchor="middle">Available Pool</text>
          <text x="77" y="118" fill="#059669" font-size="12" font-weight="700" text-anchor="middle">5 Units Free</text>
          <path d="M136 88H218" stroke="#2563EB" stroke-width="2.6"/>
          <polygon points="216,82 228,88 216,94" fill="#2563EB"/>
          <text x="180" y="76" fill="#1E40AF" font-size="10" font-weight="700" text-anchor="middle">Allocate 2</text>
          <path d="M222 124H142" stroke="#10B981" stroke-width="2.6" stroke-dasharray="5 4"/>
          <polygon points="144,118 132,124 144,130" fill="#10B981"/>
          <text x="180" y="144" fill="#065F46" font-size="10" font-weight="700" text-anchor="middle">Release on Finish</text>
          <rect x="230" y="64" width="106" height="82" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.8"/>
          <text x="283" y="98" fill="#1E3A8A" font-size="12" font-weight="700" text-anchor="middle">Process P1</text>
          <text x="283" y="118" fill="#2563EB" font-size="12" font-weight="700" text-anchor="middle">Holds 2 Units</text>
        </svg>`
    },
    {
      id: "deadlock",
      title: "What is Deadlock?",
      definition:
        "A deadlock is a permanent blocking state where processes hold resources while waiting endlessly for resources held by each other.",
      simpleEnglish:
        "Imagine Chef A holding the pan and waiting for the spoon, while Chef B holds the spoon and waits for the pan. Neither can cook or let go—both freeze forever!",
      example:
        "P0 holds the Printer and waits for the Scanner; P1 holds the Scanner and waits for the Printer. Neither process can proceed.",
      caption: "Circular Wait: P0 and P1 hold what the other urgently needs.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <circle cx="94" cy="105" r="36" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="94" y="102" fill="#991B1B" font-size="13" font-weight="700" text-anchor="middle">P0</text>
          <text x="94" y="118" fill="#DC2626" font-size="9.5" text-anchor="middle">Holds R1</text>
          <circle cx="266" cy="105" r="36" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
          <text x="266" y="102" fill="#991B1B" font-size="13" font-weight="700" text-anchor="middle">P1</text>
          <text x="266" y="118" fill="#DC2626" font-size="9.5" text-anchor="middle">Holds R2</text>
          <path d="M126 82 Q180 34 234 82" fill="none" stroke="#EF4444" stroke-width="2.5"/>
          <polygon points="228,84 239,86 235,75" fill="#EF4444"/>
          <text x="180" y="46" fill="#991B1B" font-size="10.5" font-weight="700" text-anchor="middle">Waits for R2</text>
          <path d="M234 128 Q180 176 126 128" fill="none" stroke="#EF4444" stroke-width="2.5"/>
          <polygon points="132,126 121,124 125,135" fill="#EF4444"/>
          <text x="180" y="176" fill="#991B1B" font-size="10.5" font-weight="700" text-anchor="middle">Waits for R1</text>
        </svg>`
    },
    {
      id: "avoidance",
      title: "What is Deadlock Avoidance?",
      definition:
        "Deadlock avoidance is a proactive strategy where the OS checks every request beforehand and grants it only if all processes can still complete safely.",
      simpleEnglish:
        "Instead of waiting for a crash and fixing it later, deadlock avoidance looks ahead before saying 'yes'. If lending could trap the system, the process waits.",
      example:
        "If granting the last 1 GB of RAM to P0 leaves nobody able to finish, the OS makes P0 wait until another process exits and frees memory.",
      caption: "Every resource request passes through a Safety Check before approval.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="80" width="84" height="50" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>
          <text x="60" y="109" fill="#1E40AF" font-size="11" font-weight="700" text-anchor="middle">Request</text>
          <path d="M102 105H136" stroke="#64748B" stroke-width="2.2"/>
          <polygon points="134,100 144,105 134,110" fill="#64748B"/>
          <polygon points="204,48 264,105 204,162 144,105" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
          <text x="204" y="101" fill="#92400E" font-size="11" font-weight="700" text-anchor="middle">Safety</text>
          <text x="204" y="116" fill="#92400E" font-size="11" font-weight="700" text-anchor="middle">Check?</text>
          <rect x="276" y="42" width="68" height="38" rx="9" fill="#ECFDF5" stroke="#10B981" stroke-width="1.8"/>
          <text x="310" y="65" fill="#065F46" font-size="11" font-weight="700" text-anchor="middle">Grant</text>
          <path d="M236 78L274 61" stroke="#10B981" stroke-width="2.2"/>
          <text x="246" y="58" fill="#059669" font-size="10" font-weight="700">Safe</text>
          <rect x="276" y="130" width="68" height="38" rx="9" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.8"/>
          <text x="310" y="153" fill="#991B1B" font-size="11" font-weight="700" text-anchor="middle">Wait</text>
          <path d="M236 132L274 149" stroke="#EF4444" stroke-width="2.2"/>
          <text x="242" y="162" fill="#DC2626" font-size="10" font-weight="700">Unsafe</text>
        </svg>`
    },
    {
      id: "banker",
      title: "What is Banker's Algorithm?",
      definition:
        "Designed by Edsger Dijkstra, Banker's Algorithm tests resource safety by simulating whether all processes can finish one by one and return their resources.",
      simpleEnglish:
        "Like a cautious banker lending money: before approving a loan, the banker mentally checks whether clients can finish one after another and pay back into the vault.",
      example:
        "The OS tracks Allocation, Maximum, and Available, then runs a fast simulation to verify a deadlock-free path exists.",
      caption: "Banker's Algorithm simulates completion before committing resources.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="26" y="24" width="308" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.6"/>
          <text x="180" y="51" fill="#0F172A" font-size="12" font-weight="700" text-anchor="middle">Inputs: Allocation + Maximum + Available</text>
          <path d="M180 68V90" stroke="#64748B" stroke-width="2.2"/>
          <rect x="52" y="92" width="256" height="44" rx="10" fill="#0F172A"/>
          <text x="180" y="119" fill="#FFFFFF" font-size="12" font-weight="700" text-anchor="middle">Simulate: Can all processes finish?</text>
          <path d="M130 136L95 156 M230 136L265 156" stroke="#94A3B8" stroke-width="2"/>
          <rect x="28" y="158" width="134" height="36" rx="9" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>
          <text x="95" y="180" fill="#065F46" font-size="11.5" font-weight="700" text-anchor="middle">Yes &rarr; Safe State</text>
          <rect x="198" y="158" width="134" height="36" rx="9" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.6"/>
          <text x="265" y="180" fill="#991B1B" font-size="11.5" font-weight="700" text-anchor="middle">No &rarr; Unsafe State</text>
        </svg>`
    },
    {
      id: "safe-state",
      title: "What is Safe State?",
      definition:
        "A system is in a Safe State if there exists at least one execution sequence of all processes where each can acquire its Need, finish, and release its Allocation.",
      simpleEnglish:
        "Safe State is a guaranteed deadlock-free zone. Even if every process demands its remaining maximum right now, the OS has a proven order to satisfy all of them.",
      example:
        "With 3 units free, P1 needs 2. P1 finishes and frees its 2 held units—raising the pool to 5, which unlocks P3 and P0.",
      caption: "Each completed process enlarges the pool for the remaining processes.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="24" width="312" height="162" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="1.8"/>
          <text x="180" y="54" fill="#065F46" font-size="13" font-weight="700" text-anchor="middle">SAFE STATE (Deadlock Guaranteed Avoided)</text>
          <circle cx="80" cy="112" r="24" fill="#059669"/><text x="80" y="117" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P1</text>
          <path d="M108 112H148" stroke="#059669" stroke-width="2.5"/><polygon points="146,106 156,112 146,118" fill="#059669"/>
          <circle cx="180" cy="112" r="24" fill="#059669"/><text x="180" y="117" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P3</text>
          <path d="M208 112H248" stroke="#059669" stroke-width="2.5"/><polygon points="246,106 256,112 246,118" fill="#059669"/>
          <circle cx="280" cy="112" r="24" fill="#059669"/><text x="280" y="117" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P0</text>
          <text x="180" y="164" fill="#065F46" font-size="11" text-anchor="middle">Every step releases resources for the next process</text>
        </svg>`
    },
    {
      id: "unsafe-state",
      title: "What is Unsafe State?",
      definition:
        "An Unsafe State is a state where no execution sequence exists that guarantees all processes can satisfy their maximum needs and terminate.",
      simpleEnglish:
        "Unsafe means the safety net is gone. Deadlock isn't guaranteed immediately, but if processes ask for their remaining Needs, the OS cannot prevent them from getting stuck.",
      example:
        "Available = 1 unit, while P0 needs 3 and P1 needs 2. Neither can finish, so neither releases resources.",
      caption: "No unfinished process can meet Need <= Work.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="24" width="312" height="162" rx="14" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.8"/>
          <text x="180" y="54" fill="#991B1B" font-size="13" font-weight="700" text-anchor="middle">UNSAFE STATE (Deadlock Risk)</text>
          <rect x="48" y="78" width="116" height="58" rx="10" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="1.6"/>
          <text x="106" y="103" fill="#991B1B" font-size="12" font-weight="700" text-anchor="middle">P0 Needs 3</text>
          <text x="106" y="122" fill="#DC2626" font-size="10" text-anchor="middle">Work = 1 (Blocked)</text>
          <rect x="196" y="78" width="116" height="58" rx="10" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="1.6"/>
          <text x="254" y="103" fill="#991B1B" font-size="12" font-weight="700" text-anchor="middle">P1 Needs 2</text>
          <text x="254" y="122" fill="#DC2626" font-size="10" text-anchor="middle">Work = 1 (Blocked)</text>
          <text x="180" y="164" fill="#991B1B" font-size="11" text-anchor="middle">No safe sequence can be constructed</text>
        </svg>`
    },
    {
      id: "safe-sequence",
      title: "What is Safe Sequence?",
      definition:
        "A Safe Sequence is an ordered list <P1, P2, ..., Pn> where each Pi's Need can be satisfied by Available plus all resources released by preceding processes.",
      simpleEnglish:
        "It is the step-by-step completion recipe proving safety. A system may have several valid safe sequences—finding even one proves the state is Safe!",
      example:
        "In the classic 5-process example, <P1, P3, P4, P0, P2> is a Safe Sequence: each process finishes and unlocks the next.",
      caption: "Each finished process adds its Allocation to Work.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <text x="180" y="38" fill="#0F172A" font-size="12" font-weight="700" text-anchor="middle">Safe Sequence: &lt;P1, P3, P4, P0, P2&gt;</text>
          <rect x="20" y="70" width="54" height="44" rx="10" fill="#059669"/><text x="47" y="97" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P1</text>
          <rect x="86" y="70" width="54" height="44" rx="10" fill="#059669"/><text x="113" y="97" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P3</text>
          <rect x="152" y="70" width="54" height="44" rx="10" fill="#059669"/><text x="179" y="97" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P4</text>
          <rect x="218" y="70" width="54" height="44" rx="10" fill="#059669"/><text x="245" y="97" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P0</text>
          <rect x="284" y="70" width="54" height="44" rx="10" fill="#059669"/><text x="311" y="97" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P2</text>
          <text x="47" y="136" fill="#059669" font-size="10" font-weight="700" text-anchor="middle">+Alloc</text>
          <text x="113" y="136" fill="#059669" font-size="10" font-weight="700" text-anchor="middle">+Alloc</text>
          <text x="179" y="136" fill="#059669" font-size="10" font-weight="700" text-anchor="middle">+Alloc</text>
          <text x="245" y="136" fill="#059669" font-size="10" font-weight="700" text-anchor="middle">+Alloc</text>
          <text x="311" y="136" fill="#059669" font-size="10" font-weight="700" text-anchor="middle">Done!</text>
          <rect x="40" y="156" width="280" height="30" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
          <text x="180" y="175" fill="#334155" font-size="11" font-weight="600" text-anchor="middle">Available Work grows after every step</text>
        </svg>`
    }
  ];

  const EXAMPLE_MATRICES = {
    resources: ["A", "B", "C"],
    processes: ["P0", "P1", "P2"],
    allocation: [
      [0, 1, 0],
      [2, 0, 0],
      [3, 0, 2]
    ],
    maximum: [
      [7, 5, 3],
      [3, 2, 2],
      [9, 0, 2]
    ],
    available: [3, 3, 2]
  };

  const ALGO_STEPS = [
    {
      step: 1,
      nodeId: "node-init-work",
      title: "Initialize Work = Available",
      summary: "Copy the Available vector into a working pool vector.",
      example: "Available = [3, 3, 2], so we set Work = [3, 3, 2] for our simulation."
    },
    {
      step: 2,
      nodeId: "node-init-finish",
      title: "Initialize Finish = false for all processes",
      summary: "Every process begins marked as unfinished.",
      example: "Set Finish = [false, false, false, false, false] for P0 through P4."
    },
    {
      step: 3,
      nodeId: "node-find",
      title: "Find an unfinished process with Need <= Work",
      summary: "Locate Pi where Finish[i] == false and Need[i] <= Work.",
      example: "P0 needs [7, 4, 3] > [3, 3, 2] (skip). Next, P1 needs [1, 2, 2] <= [3, 3, 2] (select!)."
    },
    {
      step: 4,
      nodeId: "node-mark",
      title: "Mark that process as completed",
      summary: "Set Finish[i] = true and add Pi to the Safe Sequence.",
      example: "Set Finish[1] = true and append P1 to Safe Sequence: [P1]."
    },
    {
      step: 5,
      nodeId: "node-update",
      title: "Update Work = Work + Allocation[i]",
      summary: "Reclaim all resources held by the completed process.",
      example: "P1 held [2, 0, 0]. New Work = [3, 3, 2] + [2, 0, 0] = [5, 3, 2]."
    },
    {
      step: 6,
      nodeId: "node-repeat",
      title: "Repeat until all finish or none qualify",
      summary: "Scan unfinished processes again with the updated Work.",
      example: "With Work = [5, 3, 2], P3 finishes next, then P4, P0, and P2."
    },
    {
      step: 7,
      nodeId: "node-decide",
      title: "Determine Safe or Unsafe State",
      summary: "All Finish[i] == true means SAFE; otherwise UNSAFE.",
      example: "All 5 flags are true! Safe Sequence <P1, P3, P4, P0, P2> confirms SAFE STATE."
    }
  ];

  SF.initConceptsSection = function () {
    const listEl = document.getElementById("conceptList");
    const viewerEl = document.getElementById("conceptViewer");
    const progressText = document.getElementById("learnProgressText");
    const progressBar = document.getElementById("learnProgressBar");
    const navLearnCount = document.getElementById("navLearnCount");
    if (!listEl || !viewerEl) return;

    let activeIndex = 0;
    const savedVisited = SF.Storage ? SF.Storage.getVisitedConcepts() : [0];
    const visited = new Set(savedVisited.filter((i) => Number.isInteger(i) && i >= 0 && i < CONCEPTS.length));
    if (visited.size === 0) visited.add(0);

    function renderList() {
      listEl.innerHTML = CONCEPTS.map((c, idx) => {
        const cls = [
          "concept-tab",
          idx === activeIndex ? "active" : "",
          visited.has(idx) ? "visited" : ""
        ].filter(Boolean).join(" ");
        return `
          <button type="button" class="${cls}" data-concept-idx="${idx}" role="tab" aria-selected="${idx === activeIndex}">
            <span class="concept-num">${idx + 1}</span>
            <span>${c.title.replace(/^What (is|are) (an? )?/i, "").replace(/\?$/, "")}</span>
          </button>`;
      }).join("");

      const pct = Math.round((visited.size / CONCEPTS.length) * 100);
      if (progressText) progressText.textContent = `${visited.size} / ${CONCEPTS.length}`;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (navLearnCount) navLearnCount.textContent = `${visited.size}/${CONCEPTS.length}`;
    }

    function renderViewer() {
      const c = CONCEPTS[activeIndex];
      viewerEl.innerHTML = `
        <div class="concept-header">
          <div>
            <span class="concept-badge">Lesson ${activeIndex + 1} of ${CONCEPTS.length}</span>
            <h3>${c.title}</h3>
          </div>
        </div>
        <div class="concept-body-grid">
          <div class="concept-blocks">
            <div class="concept-block">
              <h4>Formal Definition</h4>
              <p>${c.definition}</p>
            </div>
            <div class="concept-block">
              <h4>In Simple English</h4>
              <p>${c.simpleEnglish}</p>
            </div>
            <div class="concept-block example-block">
              <h4>Practical Example</h4>
              <p>${c.example}</p>
            </div>
          </div>
          <figure class="concept-diagram-card">
            ${c.svg}
            <figcaption>${c.caption}</figcaption>
          </figure>
        </div>
        <div class="concept-nav-footer">
          <button type="button" class="btn btn-soft" id="prevConceptBtn" ${activeIndex === 0 ? "disabled" : ""}>
            &larr; Previous
          </button>
          <button type="button" class="btn btn-ink" id="nextConceptBtn">
            ${activeIndex === CONCEPTS.length - 1 ? "Go to Matrices &amp; Flow &rarr;" : "Next Lesson &rarr;"}
          </button>
        </div>`;

      document.getElementById("prevConceptBtn").addEventListener("click", () => {
        if (activeIndex > 0) selectConcept(activeIndex - 1);
      });
      document.getElementById("nextConceptBtn").addEventListener("click", () => {
        if (activeIndex < CONCEPTS.length - 1) {
          selectConcept(activeIndex + 1);
        } else if (typeof SF.switchView === "function") {
          SF.switchView("matrices");
        }
      });
    }

    function selectConcept(idx) {
      activeIndex = idx;
      visited.add(idx);
      if (SF.Storage) SF.Storage.saveVisitedConcepts(Array.from(visited));
      renderList();
      renderViewer();
    }

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-concept-idx]");
      if (!btn) return;
      selectConcept(Number(btn.dataset.conceptIdx));
    });

    renderList();
    renderViewer();
  };

  SF.initMatricesExplorer = function () {
    const grid = document.getElementById("exampleMatricesGrid");
    const callout = document.getElementById("matrixFormulaCallout");
    if (!grid || !callout) return;

    const { resources, processes, allocation, maximum, available } = EXAMPLE_MATRICES;
    const need = maximum.map((row, r) => row.map((val, c) => val - allocation[r][c]));

    function buildMiniTable(title, data, type) {
      const head = `<tr><th>Proc</th>${resources.map((r) => `<th>${r}</th>`).join("")}</tr>`;
      let rows = "";
      if (type === "available") {
        rows = `<tr><th>Free</th>${data.map((v) => `<td>${v}</td>`).join("")}</tr>`;
      } else {
        rows = data.map((row, r) => `
          <tr>
            <th>${processes[r]}</th>
            ${row.map((val, c) => {
              const cls = type === "need" ? "clickable-need" : "";
              return `<td class="${cls}" data-matrix="${type}" data-r="${r}" data-c="${c}">${val}</td>`;
            }).join("")}
          </tr>`).join("");
      }
      return `
        <div class="mini-matrix-box">
          <h4>${title}</h4>
          <table class="mini-table">
            <thead>${head}</thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    grid.innerHTML =
      buildMiniTable("Allocation", allocation, "alloc") +
      buildMiniTable("Maximum", maximum, "max") +
      buildMiniTable("Available", available, "available") +
      buildMiniTable("Need (Click Cell)", need, "need");

    function inspectCell(r, c) {
      grid.querySelectorAll("td").forEach((td) => td.classList.remove("hl-source", "hl-target"));
      const allocTd = grid.querySelector(`td[data-matrix="alloc"][data-r="${r}"][data-c="${c}"]`);
      const maxTd = grid.querySelector(`td[data-matrix="max"][data-r="${r}"][data-c="${c}"]`);
      const needTd = grid.querySelector(`td[data-matrix="need"][data-r="${r}"][data-c="${c}"]`);
      if (allocTd) allocTd.classList.add("hl-source");
      if (maxTd) maxTd.classList.add("hl-source");
      if (needTd) needTd.classList.add("hl-target");

      callout.innerHTML = `
        <strong>${processes[r]} &bull; ${resources[c]}:</strong>
        Max (<code>${maximum[r][c]}</code>) &minus; Alloc (<code>${allocation[r][c]}</code>) =
        Need (<code>${need[r][c]}</code>)`;
    }

    grid.addEventListener("click", (e) => {
      const td = e.target.closest("td.clickable-need");
      if (!td) return;
      inspectCell(Number(td.dataset.r), Number(td.dataset.c));
    });

    inspectCell(0, 0);
  };

  SF.initAlgorithmWalkthrough = function () {
    const flowEl = document.getElementById("algoFlowchart");
    const listEl = document.getElementById("algoStepsList");
    const exampleEl = document.getElementById("algoExampleBox");
    const prevBtn = document.getElementById("algoPrevBtn");
    const nextBtn = document.getElementById("algoNextBtn");
    if (!flowEl || !listEl || !exampleEl) return;

    let currentStep = 0;

    function renderFlowchart() {
      const activeNode = ALGO_STEPS[currentStep].nodeId;
      const box = (id, x, y, w, h, line1, line2 = "", accentFill = "#FFFFFF") => {
        const isActive = id === activeNode;
        const fill = isActive ? "#0F172A" : accentFill;
        const stroke = isActive ? "#10B981" : "#CBD5E1";
        const text1 = isActive ? "#FFFFFF" : "#0F172A";
        const text2 = isActive ? "#CBD5E1" : "#64748B";
        const sw = isActive ? 2.6 : 1.4;
        return `
          <g>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
            <text x="${x + w / 2}" y="${y + (line2 ? h / 2 - 4 : h / 2 + 4)}" fill="${text1}" font-size="11.5" font-weight="700" text-anchor="middle">${line1}</text>
            ${line2 ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" fill="${text2}" font-size="10" text-anchor="middle">${line2}</text>` : ""}
          </g>`;
      };

      flowEl.innerHTML = `
        <svg viewBox="0 0 360 440" xmlns="http://www.w3.org/2000/svg">
          ${box("node-init-work", 65, 14, 230, 44, "1. Work = Available", "Copy free pool")}
          <path d="M180 58V74" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-init-finish", 65, 74, 230, 44, "2. Finish[i] = false", "All processes start unfinished")}
          <path d="M180 118V136" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-find", 50, 136, 260, 50, "3. Find unfinished Pi", "where Need[i] <= Work")}
          <path d="M180 186V206" stroke="#10B981" stroke-width="2"/>
          <text x="192" y="200" fill="#059669" font-size="10" font-weight="700">Found</text>
          ${box("node-mark", 65, 206, 230, 44, "4. Mark Finish[i] = true", "Add Pi to Safe Sequence")}
          <path d="M180 250V268" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-update", 65, 268, 230, 44, "5. Work = Work + Allocation[i]", "Release Pi's held resources")}
          <path d="M180 312V330" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-repeat", 65, 330, 230, 42, "6. Repeat for remaining", "More unfinished processes?")}
          <path d="M65 351H24V161H50" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="44,156 52,161 44,166" fill="#2563EB"/>
          <path d="M180 372V388" stroke="#94A3B8" stroke-width="2"/>
          <path d="M310 161H338V410H295" fill="none" stroke="#EF4444" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="319" y="152" fill="#DC2626" font-size="9.5" font-weight="700">None</text>
          ${box("node-decide", 65, 388, 230, 42, "7. Check all Finish[i]", "All true = SAFE | Else UNSAFE", "#ECFDF5")}
        </svg>`;
    }

    function renderSteps() {
      listEl.innerHTML = ALGO_STEPS.map((s, idx) => `
        <button type="button" class="algo-step-item ${idx === currentStep ? "active" : ""}" data-algo-step="${idx}">
          <span class="algo-step-num">${s.step}</span>
          <div>
            <strong>${s.title}</strong>
            <span>${s.summary}</span>
          </div>
        </button>`).join("");

      const active = ALGO_STEPS[currentStep];
      exampleEl.innerHTML = `
        <h4>Step ${active.step} Example</h4>
        <p>${active.example}</p>`;

      prevBtn.disabled = currentStep === 0;
      nextBtn.disabled = currentStep === ALGO_STEPS.length - 1;
    }

    function setStep(idx) {
      currentStep = Math.max(0, Math.min(ALGO_STEPS.length - 1, idx));
      renderFlowchart();
      renderSteps();
    }

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-algo-step]");
      if (!btn) return;
      setStep(Number(btn.dataset.algoStep));
    });

    prevBtn.addEventListener("click", () => setStep(currentStep - 1));
    nextBtn.addEventListener("click", () => setStep(currentStep + 1));

    setStep(0);
  };
})(window.SafeFlow);
