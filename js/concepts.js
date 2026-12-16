/* =========================================================
   SafeFlow – Educational Content, Matrices Explorer & Flowchart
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
        "Think of the OS as the traffic manager of your computer. Whenever apps want to use the CPU, memory, or printer, the OS decides who gets what and when so programs do not crash into each other.",
      example:
        "When you play music on Spotify while browsing Chrome and downloading a PDF, Windows or macOS makes sure all three programs share the processor and memory smoothly.",
      caption: "The Operating System sits between running apps and physical hardware.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="16" width="95" height="40" rx="8" fill="#1E3A8A" stroke="#60A5FA"/>
          <text x="67" y="40" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Browser</text>
          <rect x="132" y="16" width="95" height="40" rx="8" fill="#1E3A8A" stroke="#60A5FA"/>
          <text x="179" y="40" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Music App</text>
          <rect x="245" y="16" width="95" height="40" rx="8" fill="#1E3A8A" stroke="#60A5FA"/>
          <text x="292" y="40" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Code Editor</text>
          <path d="M67 56V80 M180 56V80 M292 56V80" stroke="#93C5FD" stroke-width="2"/>
          <rect x="30" y="82" width="300" height="48" rx="10" fill="#059669"/>
          <text x="180" y="111" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">Operating System (Resource Manager)</text>
          <path d="M85 130V152 M180 130V152 M275 130V152" stroke="#34D399" stroke-width="2"/>
          <rect x="40" y="154" width="85" height="36" rx="8" fill="#1E293B" stroke="#475569"/>
          <text x="82" y="176" fill="#E2E8F0" font-size="11" text-anchor="middle">CPU</text>
          <rect x="137" y="154" width="85" height="36" rx="8" fill="#1E293B" stroke="#475569"/>
          <text x="179" y="176" fill="#E2E8F0" font-size="11" text-anchor="middle">RAM</text>
          <rect x="235" y="154" width="85" height="36" rx="8" fill="#1E293B" stroke="#475569"/>
          <text x="277" y="176" fill="#E2E8F0" font-size="11" text-anchor="middle">Printers / Disk</text>
        </svg>`
    },
    {
      id: "process",
      title: "What is a Process?",
      definition:
        "A process is a program in execution, along with its current state, memory space, and assigned resources.",
      simpleEnglish:
        "A program sitting on your hard drive is just a recipe book. Once you double-click it and start running it, that active task is called a process. In Banker's Algorithm, processes are labeled P0, P1, P2, and so on.",
      example:
        "Opening two separate documents in Word creates active tasks that each need RAM and CPU time to keep running until they finish and close.",
      caption: "An idle program file becomes an active process (P0, P1) when loaded into memory.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="22" y="65" width="94" height="75" rx="10" fill="#1E293B" stroke="#64748B"/>
          <text x="69" y="98" fill="#CBD5E1" font-size="12" font-weight="700" text-anchor="middle">Program File</text>
          <text x="69" y="116" fill="#94A3B8" font-size="10" text-anchor="middle">(Passive on Disk)</text>
          <path d="M122 102H172" stroke="#60A5FA" stroke-width="3" stroke-linecap="round"/>
          <polygon points="170,96 182,102 170,108" fill="#60A5FA"/>
          <text x="150" y="90" fill="#93C5FD" font-size="10" text-anchor="middle">Run</text>
          <rect x="190" y="34" width="146" height="140" rx="12" fill="#1D4ED8" stroke="#93C5FD"/>
          <text x="263" y="64" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">Process P0</text>
          <rect x="210" y="80" width="106" height="24" rx="5" fill="#0F172A"/>
          <text x="263" y="96" fill="#E2E8F0" font-size="10" text-anchor="middle">Code + Current Step</text>
          <rect x="210" y="110" width="106" height="24" rx="5" fill="#0F172A"/>
          <text x="263" y="126" fill="#34D399" font-size="10" text-anchor="middle">Held Resources</text>
          <rect x="210" y="140" width="106" height="22" rx="5" fill="#0F172A"/>
          <text x="263" y="155" fill="#FBBF24" font-size="10" text-anchor="middle">Future Need</text>
        </svg>`
    },
    {
      id: "resources",
      title: "What are Resources?",
      definition:
        "Resources are finite hardware or software entities—such as CPU cores, memory blocks, tape drives, printers, or file locks—that processes require to complete execution.",
      simpleEnglish:
        "Resources are the tools or supplies a process needs to do its job. Because a computer only has a limited number of each tool, processes must borrow and return them.",
      example:
        "Suppose a lab computer has 10 memory blocks (Resource A), 5 CPU slots (Resource B), and 7 network ports (Resource C). Those counts are the system's resource supply.",
      caption: "Resources are grouped by type (A, B, C), each with a fixed number of available units.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="26" width="100" height="156" rx="10" fill="#1E293B" stroke="#60A5FA"/>
          <text x="70" y="54" fill="#93C5FD" font-size="13" font-weight="800" text-anchor="middle">Resource A</text>
          <text x="70" y="72" fill="#CBD5E1" font-size="10" text-anchor="middle">Memory Blocks</text>
          <circle cx="48" cy="108" r="10" fill="#3B82F6"/><circle cx="72" cy="108" r="10" fill="#3B82F6"/><circle cx="96" cy="108" r="10" fill="#3B82F6"/>
          <text x="70" y="152" fill="#E2E8F0" font-size="11" text-anchor="middle">Multiple Units</text>
          <rect x="130" y="26" width="100" height="156" rx="10" fill="#1E293B" stroke="#34D399"/>
          <text x="180" y="54" fill="#6EE7B7" font-size="13" font-weight="800" text-anchor="middle">Resource B</text>
          <text x="180" y="72" fill="#CBD5E1" font-size="10" text-anchor="middle">CPU Slots</text>
          <rect x="150" y="96" width="24" height="24" rx="4" fill="#10B981"/><rect x="184" y="96" width="24" height="24" rx="4" fill="#10B981"/>
          <text x="180" y="152" fill="#E2E8F0" font-size="11" text-anchor="middle">2 Units Shown</text>
          <rect x="240" y="26" width="100" height="156" rx="10" fill="#1E293B" stroke="#F59E0B"/>
          <text x="290" y="54" fill="#FCD34D" font-size="13" font-weight="800" text-anchor="middle">Resource C</text>
          <text x="290" y="72" fill="#CBD5E1" font-size="10" text-anchor="middle">Printers</text>
          <polygon points="290,94 306,122 274,122" fill="#F59E0B"/>
          <text x="290" y="152" fill="#E2E8F0" font-size="11" text-anchor="middle">Limited Supply</text>
        </svg>`
    },
    {
      id: "allocation",
      title: "What is Resource Allocation?",
      definition:
        "Resource allocation is the process by which the Operating System assigns available resource units to requesting processes and reclaims them when processes terminate.",
      simpleEnglish:
        "It works just like a library lending books: a process asks for 2 units, the OS hands them over if available, and once the process finishes, it gives all its units back to the pool.",
      example:
        "If the OS has 5 free printers and grants 2 to Process P1, then P1 now holds 2 printers (Allocation = 2) and only 3 remain free (Available = 3).",
      caption: "Resources move from the Available pool to a Process and return when the Process finishes.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="65" width="105" height="80" rx="10" fill="#065F46" stroke="#34D399"/>
          <text x="77" y="97" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Available Pool</text>
          <text x="77" y="118" fill="#A7F3D0" font-size="12" text-anchor="middle">5 Units Free</text>
          <path d="M135 88H220" stroke="#60A5FA" stroke-width="3"/>
          <polygon points="218,82 230,88 218,94" fill="#60A5FA"/>
          <text x="180" y="78" fill="#93C5FD" font-size="10" font-weight="700" text-anchor="middle">Allocate 2</text>
          <path d="M225 124H142" stroke="#34D399" stroke-width="3" stroke-dasharray="5 4"/>
          <polygon points="144,118 132,124 144,130" fill="#34D399"/>
          <text x="180" y="144" fill="#6EE7B7" font-size="10" font-weight="700" text-anchor="middle">Release on Finish</text>
          <rect x="232" y="65" width="105" height="80" rx="10" fill="#1E3A8A" stroke="#60A5FA"/>
          <text x="284" y="97" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Process P1</text>
          <text x="284" y="118" fill="#BFDBFE" font-size="12" text-anchor="middle">Holds 2 Units</text>
        </svg>`
    },
    {
      id: "deadlock",
      title: "What is Deadlock?",
      definition:
        "A deadlock is a permanent blocking situation where a group of processes each hold at least one resource and wait endlessly for a resource held by another process in the same group.",
      simpleEnglish:
        "Imagine two people meeting in a narrow hallway who both refuse to step aside, or two chefs where Chef A holds the pan and waits for the spoon, while Chef B holds the spoon and waits for the pan. Neither can ever finish!",
      example:
        "Process P0 holds the Printer and needs the Scanner to finish. Meanwhile, Process P1 holds the Scanner and needs the Printer. Both freeze forever.",
      caption: "Circular Wait: P0 waits for R2 held by P1, while P1 waits for R1 held by P0.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <circle cx="95" cy="105" r="36" fill="#7F1D1D" stroke="#F87171" stroke-width="2"/>
          <text x="95" y="102" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">P0</text>
          <text x="95" y="118" fill="#FECACA" font-size="9" text-anchor="middle">Holds R1</text>
          <circle cx="265" cy="105" r="36" fill="#7F1D1D" stroke="#F87171" stroke-width="2"/>
          <text x="265" y="102" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">P1</text>
          <text x="265" y="118" fill="#FECACA" font-size="9" text-anchor="middle">Holds R2</text>
          <path d="M126 82 Q180 35 234 82" fill="none" stroke="#EF4444" stroke-width="2.8"/>
          <polygon points="228,84 239,86 235,75" fill="#EF4444"/>
          <text x="180" y="45" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">Waits for R2</text>
          <path d="M234 128 Q180 175 126 128" fill="none" stroke="#EF4444" stroke-width="2.8"/>
          <polygon points="132,126 121,124 125,135" fill="#EF4444"/>
          <text x="180" y="176" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">Waits for R1</text>
        </svg>`
    },
    {
      id: "avoidance",
      title: "What is Deadlock Avoidance?",
      definition:
        "Deadlock avoidance is a proactive strategy where the OS inspects every resource request in advance and grants it only if the system remains able to finish all processes.",
      simpleEnglish:
        "Instead of waiting for a traffic jam and towing cars later, deadlock avoidance checks the road ahead before letting another car onto the bridge. If granting a resource could trap the system, the OS makes the process wait.",
      example:
        "If lending the last 1 GB of RAM to Process P0 would leave nobody with enough memory to finish, the OS delays P0's request until another process finishes and frees its RAM.",
      caption: "Every resource request passes through a Safety Check before being granted.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="80" width="84" height="50" rx="8" fill="#1E3A8A" stroke="#60A5FA"/>
          <text x="62" y="109" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Request</text>
          <path d="M104 105H138" stroke="#93C5FD" stroke-width="2.5"/>
          <polygon points="136,100 146,105 136,110" fill="#93C5FD"/>
          <polygon points="205,48 265,105 205,162 145,105" fill="#1E293B" stroke="#FBBF24" stroke-width="2"/>
          <text x="205" y="101" fill="#FDE68A" font-size="11" font-weight="700" text-anchor="middle">Safety</text>
          <text x="205" y="116" fill="#FDE68A" font-size="11" font-weight="700" text-anchor="middle">Check?</text>
          <path d="M265 105H300" stroke="#34D399" stroke-width="2.5"/>
          <rect x="275" y="42" width="72" height="36" rx="8" fill="#065F46" stroke="#34D399"/>
          <text x="311" y="64" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Grant</text>
          <path d="M235 76L275 60" stroke="#34D399" stroke-width="2.2"/>
          <text x="246" y="58" fill="#6EE7B7" font-size="10">Safe</text>
          <rect x="275" y="132" width="72" height="36" rx="8" fill="#7F1D1D" stroke="#F87171"/>
          <text x="311" y="154" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Wait</text>
          <path d="M235 134L275 150" stroke="#F87171" stroke-width="2.2"/>
          <text x="242" y="162" fill="#FCA5A5" font-size="10">Unsafe</text>
        </svg>`
    },
    {
      id: "banker",
      title: "What is Banker's Algorithm?",
      definition:
        "Banker's Algorithm, designed by Edsger Dijkstra, is a deadlock avoidance algorithm that tests resource allocation safety by simulating whether all processes can still complete in some order.",
      simpleEnglish:
        "Named after how a cautious banker manages loans: before giving money out, the banker pretends to let clients finish one by one, collecting their repayments back into the vault. If everyone can be satisfied in turn, the loan is safe.",
      example:
        "An OS tracks how much each process holds, the maximum it may ever ask for, and what is currently free. It runs a quick mental simulation before saying 'yes' to new requests.",
      caption: "Dijkstra's Banker's Algorithm simulates finishing each process and reclaiming its resources.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="25" width="312" height="44" rx="8" fill="#1E293B" stroke="#60A5FA"/>
          <text x="180" y="52" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Inputs: Allocation + Maximum + Available</text>
          <path d="M180 69V90" stroke="#93C5FD" stroke-width="2.5"/>
          <rect x="55" y="92" width="250" height="44" rx="8" fill="#1D4ED8"/>
          <text x="180" y="119" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">Simulate: Can every process finish?</text>
          <path d="M130 136L95 156 M230 136L265 156" stroke="#94A3B8" stroke-width="2"/>
          <rect x="30" y="158" width="130" height="34" rx="8" fill="#059669"/>
          <text x="95" y="179" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Yes &rarr; Safe State</text>
          <rect x="200" y="158" width="130" height="34" rx="8" fill="#DC2626"/>
          <text x="265" y="179" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">No &rarr; Unsafe State</text>
        </svg>`
    },
    {
      id: "safe-state",
      title: "What is Safe State?",
      definition:
        "A system is in a Safe State if there exists at least one execution sequence of all processes such that every process can obtain its needed resources, complete, and release its held resources.",
      simpleEnglish:
        "A Safe State is a guaranteed 'no-deadlock' zone. Even if every process suddenly asks for its maximum declared resources, the OS already knows at least one order to finish everyone smoothly.",
      example:
        "With 3 units available, P1 needs only 2 units. P1 runs, finishes, and returns its 2 held units—now 5 units are free, which is enough to run P0 and P2.",
      caption: "Inside the Safe Zone, at least one valid completion path exists for all processes.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="25" width="310" height="160" rx="14" fill="#064E3B" stroke="#10B981" stroke-width="2"/>
          <text x="180" y="54" fill="#6EE7B7" font-size="13" font-weight="800" text-anchor="middle">SAFE STATE (Deadlock Impossible)</text>
          <circle cx="80" cy="115" r="24" fill="#10B981"/><text x="80" y="120" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P1</text>
          <path d="M108 115H148" stroke="#A7F3D0" stroke-width="3"/><polygon points="146,109 156,115 146,121" fill="#A7F3D0"/>
          <circle cx="180" cy="115" r="24" fill="#10B981"/><text x="180" y="120" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P3</text>
          <path d="M208 115H248" stroke="#A7F3D0" stroke-width="3"/><polygon points="246,109 256,115 246,121" fill="#A7F3D0"/>
          <circle cx="280" cy="115" r="24" fill="#10B981"/><text x="280" y="120" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P0</text>
          <text x="180" y="164" fill="#D1FAE5" font-size="11" text-anchor="middle">Every step releases resources for the next process</text>
        </svg>`
    },
    {
      id: "unsafe-state",
      title: "What is Unsafe State?",
      definition:
        "An Unsafe State is a state in which the Operating System cannot find any sequence that guarantees all processes can satisfy their maximum resource needs and finish.",
      simpleEnglish:
        "Unsafe does not always mean a crash has happened this exact second—it means the safety net is gone. If processes request their remaining maximum needs, the system can get stuck in a deadlock.",
      example:
        "Available = 1 unit, while P0 still needs 3 units and P1 still needs 2 units. Neither process has enough to finish, so nobody can release resources.",
      caption: "Unsafe State means no process can meet its Need with the current Work pool.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="25" width="310" height="160" rx="14" fill="#450A0A" stroke="#EF4444" stroke-width="2"/>
          <text x="180" y="54" fill="#FCA5A5" font-size="13" font-weight="800" text-anchor="middle">UNSAFE STATE (Risk of Deadlock)</text>
          <rect x="52" y="78" width="110" height="58" rx="8" fill="#7F1D1D" stroke="#F87171"/>
          <text x="107" y="103" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P0 Needs 3</text>
          <text x="107" y="122" fill="#FECACA" font-size="10" text-anchor="middle">Work = 1 (Blocked)</text>
          <rect x="198" y="78" width="110" height="58" rx="8" fill="#7F1D1D" stroke="#F87171"/>
          <text x="253" y="103" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">P1 Needs 2</text>
          <text x="253" y="122" fill="#FECACA" font-size="10" text-anchor="middle">Work = 1 (Blocked)</text>
          <text x="180" y="164" fill="#FECACA" font-size="11" text-anchor="middle">No safe sequence can be constructed</text>
        </svg>`
    },
    {
      id: "safe-sequence",
      title: "What is Safe Sequence?",
      definition:
        "A Safe Sequence is an ordered list of all processes <P1, P2, ..., Pn> where each process Pi's remaining Need can be satisfied by the currently Available resources plus the resources held by all preceding processes.",
      simpleEnglish:
        "It is the step-by-step execution recipe that proves the system is safe. Note that a system can sometimes have more than one valid safe sequence—finding even one is enough!",
      example:
        "In the classic 5-process example, <P1, P3, P4, P0, P2> is a Safe Sequence: P1 finishes first, frees resources for P3, then P4, then P0, and finally P2.",
      caption: "Each finished process adds its Allocation to Work, unlocking the next process.",
      svg: `
        <svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg">
          <text x="180" y="38" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">Example Safe Sequence: &lt;P1, P3, P4, P0, P2&gt;</text>
          <rect x="20" y="72" width="54" height="44" rx="8" fill="#059669"/><text x="47" y="99" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P1</text>
          <rect x="86" y="72" width="54" height="44" rx="8" fill="#059669"/><text x="113" y="99" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P3</text>
          <rect x="152" y="72" width="54" height="44" rx="8" fill="#059669"/><text x="179" y="99" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P4</text>
          <rect x="218" y="72" width="54" height="44" rx="8" fill="#059669"/><text x="245" y="99" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P0</text>
          <rect x="284" y="72" width="54" height="44" rx="8" fill="#059669"/><text x="311" y="99" fill="#fff" font-size="12" font-weight="800" text-anchor="middle">P2</text>
          <text x="47" y="140" fill="#A7F3D0" font-size="10" text-anchor="middle">+Alloc</text>
          <text x="113" y="140" fill="#A7F3D0" font-size="10" text-anchor="middle">+Alloc</text>
          <text x="179" y="140" fill="#A7F3D0" font-size="10" text-anchor="middle">+Alloc</text>
          <text x="245" y="140" fill="#A7F3D0" font-size="10" text-anchor="middle">+Alloc</text>
          <text x="311" y="140" fill="#A7F3D0" font-size="10" text-anchor="middle">Done!</text>
          <rect x="40" y="158" width="280" height="28" rx="6" fill="#1E293B" stroke="#34D399"/>
          <text x="180" y="176" fill="#E2E8F0" font-size="11" text-anchor="middle">Total Available Work grows after every step</text>
        </svg>`
    }
  ];

  // Worked example data for Section C (Matrices Explorer)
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

  // 7 Algorithm steps for Section D
  const ALGO_STEPS = [
    {
      step: 1,
      nodeId: "node-init-work",
      title: "Initialize Work = Available",
      summary: "Copy the Available resources vector into a temporary Work vector.",
      example: "Suppose Available = [3, 3, 2]. We set Work = [3, 3, 2] so we can simulate lending and reclaiming resources without altering real data."
    },
    {
      step: 2,
      nodeId: "node-init-finish",
      title: "Initialize Finish = false for all processes",
      summary: "Track whether each process has completed its simulated run.",
      example: "For 5 processes (P0 to P4), set Finish = [false, false, false, false, false]."
    },
    {
      step: 3,
      nodeId: "node-find",
      title: "Find an unfinished process with Need <= Work",
      summary: "Look for a process i where Finish[i] == false AND every resource in Need[i] is <= Work.",
      example: "Check P0: Need[0] = [7, 4, 3]. Is [7, 4, 3] <= [3, 3, 2]? No (7 > 3). Next check P1: Need[1] = [1, 2, 2] <= [3, 3, 2]? Yes!"
    },
    {
      step: 4,
      nodeId: "node-mark",
      title: "Mark that process as completed",
      summary: "Set Finish[i] = true and append process Pi to our Safe Sequence.",
      example: "P1 can run to completion, so set Finish[1] = true and Safe Sequence becomes [P1]."
    },
    {
      step: 5,
      nodeId: "node-update",
      title: "Update Work = Work + Allocation[i]",
      summary: "When Pi finishes, it releases all resources it was holding back into Work.",
      example: "P1 held Allocation[1] = [2, 0, 0]. New Work = [3, 3, 2] + [2, 0, 0] = [5, 3, 2]."
    },
    {
      step: 6,
      nodeId: "node-repeat",
      title: "Repeat until all finish or none qualify",
      summary: "Continue scanning unfinished processes with the larger Work vector.",
      example: "With Work = [5, 3, 2], P3 (Need [0, 1, 1]) now qualifies, then P4, then P0, then P2."
    },
    {
      step: 7,
      nodeId: "node-decide",
      title: "Determine Safe or Unsafe State",
      summary: "If every Finish[i] is true, the system is Safe; otherwise it is Unsafe.",
      example: "All 5 flags become true! Safe Sequence = <P1, P3, P4, P0, P2>, proving the system is in a Safe State."
    }
  ];

  SF.initConceptsSection = function () {
    const listEl = document.getElementById("conceptList");
    const viewerEl = document.getElementById("conceptViewer");
    const progressText = document.getElementById("learnProgressText");
    const progressBar = document.getElementById("learnProgressBar");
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
      progressText.textContent = `${visited.size} / ${CONCEPTS.length}`;
      progressBar.style.width = `${pct}%`;
    }

    function renderViewer() {
      const c = CONCEPTS[activeIndex];
      viewerEl.innerHTML = `
        <div class="concept-header">
          <div>
            <span class="concept-badge">Concept ${activeIndex + 1} of ${CONCEPTS.length}</span>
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
          <button type="button" class="btn btn-outline" id="prevConceptBtn" ${activeIndex === 0 ? "disabled" : ""}>
            &larr; Previous Concept
          </button>
          <button type="button" class="btn btn-primary" id="nextConceptBtn">
            ${activeIndex === CONCEPTS.length - 1 ? "Go to Matrices &rarr;" : "Next Concept &rarr;"}
          </button>
        </div>`;

      document.getElementById("prevConceptBtn").addEventListener("click", () => {
        if (activeIndex > 0) selectConcept(activeIndex - 1);
      });
      document.getElementById("nextConceptBtn").addEventListener("click", () => {
        if (activeIndex < CONCEPTS.length - 1) {
          selectConcept(activeIndex + 1);
        } else {
          document.getElementById("matrices").scrollIntoView({ behavior: "smooth" });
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
      buildMiniTable("Allocation Matrix", allocation, "alloc") +
      buildMiniTable("Maximum Matrix", maximum, "max") +
      buildMiniTable("Available Vector", available, "available") +
      buildMiniTable("Need Matrix (Click Cell)", need, "need");

    function inspectCell(r, c) {
      grid.querySelectorAll("td").forEach((td) => td.classList.remove("hl-source", "hl-target"));
      const allocTd = grid.querySelector(`td[data-matrix="alloc"][data-r="${r}"][data-c="${c}"]`);
      const maxTd = grid.querySelector(`td[data-matrix="max"][data-r="${r}"][data-c="${c}"]`);
      const needTd = grid.querySelector(`td[data-matrix="need"][data-r="${r}"][data-c="${c}"]`);
      if (allocTd) allocTd.classList.add("hl-source");
      if (maxTd) maxTd.classList.add("hl-source");
      if (needTd) needTd.classList.add("hl-target");

      callout.innerHTML = `
        <strong>${processes[r]}, Resource ${resources[c]}:</strong>
        Maximum (<code>${maximum[r][c]}</code>) &minus; Allocation (<code>${allocation[r][c]}</code>) =
        Need (<code>${need[r][c]}</code>)
      `;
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
      const box = (id, x, y, w, h, line1, line2 = "", accent = "#1E3A8A") => {
        const isActive = id === activeNode;
        const fill = isActive ? "#2563EB" : accent;
        const stroke = isActive ? "#34D399" : "#64748B";
        const sw = isActive ? 3 : 1.4;
        return `
          <g>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
            <text x="${x + w / 2}" y="${y + (line2 ? h / 2 - 4 : h / 2 + 4)}" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">${line1}</text>
            ${line2 ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" fill="#E2E8F0" font-size="10.5" text-anchor="middle">${line2}</text>` : ""}
          </g>`;
      };

      flowEl.innerHTML = `
        <svg viewBox="0 0 360 440" xmlns="http://www.w3.org/2000/svg">
          ${box("node-init-work", 65, 14, 230, 44, "1. Work = Available", "Copy free resources")}
          <path d="M180 58V74" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-init-finish", 65, 74, 230, 44, "2. Finish[i] = false", "All processes start unfinished")}
          <path d="M180 118V136" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-find", 50, 136, 260, 50, "3. Find unfinished Pi", "such that Need[i] <= Work")}
          <path d="M180 186V206" stroke="#34D399" stroke-width="2"/>
          <text x="192" y="200" fill="#6EE7B7" font-size="10" font-weight="700">Found</text>
          ${box("node-mark", 65, 206, 230, 44, "4. Mark Finish[i] = true", "Add Pi to Safe Sequence")}
          <path d="M180 250V268" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-update", 65, 268, 230, 44, "5. Work = Work + Allocation[i]", "Reclaim Pi's held resources")}
          <path d="M180 312V330" stroke="#94A3B8" stroke-width="2"/>
          ${box("node-repeat", 65, 330, 230, 42, "6. Repeat for remaining", "More unfinished processes?")}
          <path d="M65 351H24V161H50" fill="none" stroke="#60A5FA" stroke-width="2" stroke-dasharray="4 3"/>
          <polygon points="44,156 52,161 44,166" fill="#60A5FA"/>
          <path d="M180 372V388" stroke="#94A3B8" stroke-width="2"/>
          <path d="M310 161H338V410H295" fill="none" stroke="#F87171" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="320" y="152" fill="#FCA5A5" font-size="9.5" font-weight="700">None</text>
          ${box("node-decide", 65, 388, 230, 42, "7. Check all Finish[i]", "All true = SAFE | Else UNSAFE", "#065F46")}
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
        <h4>Step ${active.step} Example Calculation</h4>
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
