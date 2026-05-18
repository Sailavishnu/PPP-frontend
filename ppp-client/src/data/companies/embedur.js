export const EMBEDUR = {
  id: 'embedur',
  name: 'embedUR Systems',
  logo: 'eR',
  color: '#0057A8',
  tagline: 'Silicon Valley networking/IoT product company — Chennai campus anchor, unique Group Technical Discussion format, MP/MC domain focus',
  role: 'Software Engineer (Device Development — C/Networking) | QA Engineer (Automation — Python)',
  ctc: 'Internship: ₹15,000/month (6 months) → Probation: ₹6 LPA (6 months) → Full-time: ₹8 LPA | Service bond: 3 years',
  bond: '3-year service agreement — no upfront payment, no original document submission (confirmed Scribd 2024 guide)',
  difficulty: 'Medium',

  eligibility: {
    cgpa: '70% / 7.0 CGPA minimum throughout (10th, 12th, UG). CGPA also determines GD batch grouping — higher CGPA batches are more competitive.',
    branches: ['ECE (primary — SDE role)', 'EEE (primary — SDE role)', 'EIE', 'CSE (QA/SDE role)', 'IT'],
    gaps: 'No explicit policy; standard continuous academic record expected',
    attempts: 'No public reapplication policy; drives happen campus-wise annually',
  },

  // ── COMPANY PROFILE ──────────────────────────────────────────────────────────
  // embedUR Systems — Founded 2004, HQ Silicon Valley USA, India office Chennai
  // Domain: Embedded software, Wireless Networking (WiFi/IEEE 802.11), IoT,
  //         Smart Devices, Cloud, AI at the Edge, Connectivity products
  // Clients: Fortune 500 companies; millions of deployed devices worldwide
  // Work focus: C programming on Linux, networking protocol stacks (TCP/IP,
  //             IGMP, ICMP, CSMA/CA), wireless chipset development
  //
  // Role split for freshers:
  //   ECE/EEE → SDE (Device Development) — C, networking, microprocessor domain
  //   CSE/IT  → QA Engineer (Automation Testing) — Python, test frameworks
  //   Cloud/DevOps track available in select drives
  //
  // The interview is ENTIRELY theory-based — NO coding rounds (confirmed
  // multiple Glassdoor/GFG 2024 experiences). Questions are from core
  // subjects: MPMC (8085/8086/8051), CN, OS, C, Data Structures.
  // ────────────────────────────────────────────────────────────────────────────

  rounds: [
    {
      name: 'Round 1 — Online Assessment (MCQ)',
      type: 'online',
      duration: '45–60 min (45 questions / 45 min confirmed Glassdoor Mar 2026)',
      platform: 'Company proprietary platform / AMCAT (varies by drive)',
      sections: [
        {
          name: 'Section I — Technical MCQ',
          questions: 25,
          time: '25 min',
          topics: [
            // ── MPMC (highest weight for ECE/EEE) ──
            'Microprocessor 8085: pin count (40 pins), address/data pins (AD0–AD7 multiplexed), ALE pin function',
            'Microprocessor 8085: registers (Accumulator, B,C,D,E,H,L, SP, PC, Flags)',
            'Microprocessor 8085: interrupts (TRAP highest priority → RST7.5 → RST6.5 → RST5.5 → INTR → maskable vs non-maskable)',
            'Microprocessor 8085: flags (Sign, Zero, Auxiliary Carry, Parity, Carry)',
            'Microprocessor 8086: 20-bit physical address, segment registers, 16-bit logical address',
            'Microcontroller 8051: architecture (Harvard, 8-bit), on-chip resources (4KB ROM, 128B RAM, 4 I/O ports, 2 timers, UART)',
            'Microcontroller 8051: program status word (PSW), register banks (4 banks × 8 registers)',
            'Microcontroller 8051: Timer0/Timer1 modes (TMOD register), interrupt structure (5 sources)',
            'Subroutine in 8085 — what happens to PC and SP during CALL/RET',
            // ── Computer Networks ──
            'OSI model — all 7 layers with function of each',
            'TCP vs UDP — key differences, when to use each',
            'TCP three-way handshake (SYN → SYN-ACK → ACK)',
            'MAC address — what it is, which layer',
            'IPv4 (32-bit) vs IPv6 (128-bit) — no. of bits confirmed OA question',
            'IGMP, ICMP — what protocols, which layer, purpose',
            'CSMA/CA vs CSMA/CD — difference, used in WiFi vs Ethernet',
            'TLS/SSL — purpose, layer, HTTPS vs HTTP',
            // ── Operating Systems ──
            'Deadlock — 4 conditions (mutual exclusion, hold & wait, no preemption, circular wait)',
            'Semaphore — binary vs counting, purpose in synchronization',
            'Context switching — definition and overhead',
            // ── Data Structures ──
            'Linked list operations — find middle element, reverse',
            'Stack operations — LIFO, push/pop',
            'AVL tree — traversal, balance factor (confirmed Glassdoor)',
            'Time complexity — O(n), O(log n), O(n²) — GD had many TC questions',
          ],
        },
        {
          name: 'Section II — C Programming MCQ (Output Prediction)',
          questions: 15,
          time: '15 min',
          topics: [
            'Pointer arithmetic: *p++, (*p)++, *++p, ++*p — trace exact output',
            'Pre/post increment in expressions: y = x++ + ++x type',
            'Null pointer vs void pointer — what each is, difference',
            'calloc vs malloc — number of arguments (calloc: 2 args), initialization (calloc zeros memory)',
            'Structure vs Union — memory size difference, when union saves space',
            'Call by value vs call by reference — swap example output',
            'Dynamic memory allocation — malloc, calloc, realloc, free',
            'Arrays passed to functions — decay to pointer, sizeof difference',
            'static variables in functions — value persists across calls',
            'const keyword — const int* vs int* const vs const int* const',
          ],
        },
        {
          name: 'Section III — Quantitative Aptitude & Verbal',
          questions: 14,
          time: '14 min',
          topics: [
            'Boats and streams — confirmed Glassdoor "boats and streams, time and work"',
            'Time & Work / Pipes & Cisterns',
            'Algebra & Age problems',
            'Coding-Decoding',
            'Synonyms & Antonyms',
            'Error correction in a sentence',
          ],
        },
        {
          name: 'Section IV — Logical Reasoning',
          questions: 1,
          time: '6 min',
          topics: [
            'Who tells truth / who lies type puzzle',
            'Matrix and logical assignment (confirmed AmbitionBox)',
          ],
        },
      ],
      tips: [
        'OA cutoff ~80% — out of 450 students, ~300 are shortlisted (Glassdoor Mar 2026 confirmed).',
        'No negative marking — attempt all questions.',
        'For ECE/EEE: MPMC section is highest weight. Know 8085 pin diagram, register set, interrupt priority cold.',
        'For CSE: OS (deadlock, semaphore), CN (TCP three-way handshake, OSI layers), DSA (time complexity) are highest weight.',
        'C MCQ is tricky — *p++ vs (*p)++ is the most common trap. Trace each expression step by step.',
        'Aptitude is easy — basic T&W and boats/streams. Don\'t waste time here; speed through it.',
        'After OA, CGPA determines GD batch. Higher CGPA → more competitive peers in the room. This is confirmed by Glassdoor: "batch segregation was based on CGPA."',
      ],
    },
    {
      name: 'Round 2 — Technical Group Discussion 1 (GD1)',
      type: 'interview',
      duration: '20–30 min per batch',
      platform: 'In-person at college / embedUR Chennai office',
      sections: [],
      tips: [
        'Batches of 8–12 students. 1–2 interviewers in the room. Questions asked to the GROUP — first to raise hand and answer correctly progresses.',
        'This is NOT a discussion topic GD (no "Should India ban TikTok?" type). It is a GROUP TECHNICAL INTERVIEW — the interviewer fires questions, students compete to answer first.',
        'Speed + accuracy = selection. Raise your hand the moment you know the answer. Don\'t wait to formulate a perfect answer.',
        'Questions are from 2nd–5th semester core subjects. Mostly MPMC (8085/8051), Circuit Theory, CN basics, OS basics.',
        'Confirmed GD1 questions (Scribd 2024 guide, verbatim): What is a subroutine? What is a program counter? What happens to SP and PC during a subroutine call? Input resistance of OPAMP? Ideal characteristics of OPAMP? Why must OPAMP input resistance be infinite? What are the pins of OPAMP (741)?',
        'From 300 shortlisted after OA → ~30 remain after GD1 (Glassdoor Mar 2026 confirmed).',
        'Even if you don\'t know a question, stay engaged — eye contact and attentive body language keep you visible to the interviewer.',
      ],
    },
    {
      name: 'Round 3 — Technical Group Discussion 2 (GD2)',
      type: 'interview',
      duration: '20–30 min per batch',
      platform: 'In-person',
      sections: [],
      tips: [
        'Smaller batches (6 students). Questions get more targeted and individually directed.',
        'Difficulty increases to medium. Some questions are asked to specific individuals.',
        'Confirmed GD2 topics: ALE pin function (8085), interrupts in 8085 (types and priority), crystal oscillator stability, Fourier transform, Nyquist criteria, latch vs flip-flop, JK vs SR flip-flop, decoder vs demultiplexer, K-map advantages/disadvantages.',
        'More CN/OS depth: IGMP, ICMP, segmentation and fragmentation, CRC, context switching, IPC mechanisms.',
        'From ~30 after GD1 → ~15 remain after GD2 (Glassdoor Mar 2026 confirmed).',
        'At this stage interviewers are specifically evaluating who speaks confidently and with technical depth. Vague or uncertain answers hurt you.',
        'If you fail to answer, someone else can take over — actively listen to others\' answers in case a follow-up is thrown your way.',
      ],
    },
    {
      name: 'Round 4 — Technical HR (1-on-1 Interview)',
      type: 'interview',
      duration: '20–40 min',
      platform: 'In-person at embedUR Chennai office (shortlisted candidates travel to Chennai)',
      sections: [],
      tips: [
        'Individual round with a hiring manager or senior engineer. Questions from all previous rounds may repeat.',
        'Confirmed Round 3/4 topics (Glassdoor 2024): IGMP, ICMP, segmentation/fragmentation types, MAC address layer, network layer protocols, HTTPS vs HTTP, calloc arguments, TLS/SSL, IPC, CSMA/CA vs CSMA/CD, context switching, CRC.',
        'The interviewer WILL ask follow-up questions if you answer correctly — this is a GOOD sign (green flag).',
        '"Don\'t be afraid when asked about networking or data structures — they know our expertise isn\'t there and tough questions won\'t be asked" (direct quote, Scribd embedUR interview guide).',
        'From ~15 after GD2 → ~10 finally selected (Glassdoor Mar 2026). CSE gets QA role; ECE gets SDE role.',
        'No coding on paper or screen in any round — confirmed multiple times. Pure theory.',
        'The final interview was held at Chennai office for external campus candidates. Plan travel accordingly.',
      ],
    },
    {
      name: 'Round 5 — General HR (Culture Fit)',
      type: 'interview',
      duration: '15–20 min',
      platform: 'In-person',
      sections: [],
      tips: [
        'Confirmed HR questions (verbatim from Scribd embedUR guide): "Introduce yourself", "What made you attend this company\'s interview?", "Why embedUR?", "Will you be able to work in networking domain even without much exposure?", "Why should we hire you?", "Share your family background", "Will you pursue higher studies?", "What incident changed your life?"',
        '"Why embedUR?" — mention: 20+ years in wireless networking/IoT, Silicon Valley product DNA, work on WiFi/IEEE 802.11 products used by Fortune 500 clients, learning opportunity in embedded + networking domain from Day 1.',
        '"Will you work in networking domain without exposure?" — say YES confidently. Add: "I\'m eager to learn networking protocols from the ground up and my strong C/MPMC foundation makes me ready to ramp up quickly."',
        'Ask a question at the end — the Scribd guide suggests: "May I know how I performed and what I should improve in myself to be the best version?" — this is specifically praised by embedUR interviewers.',
        'Service agreement (3 years) will be discussed here. Confirm calmly — it has no upfront payment and no document submission requirement.',
        'Speak positively and futuristically — position yourself as an asset to embedUR\'s vision in smart devices and connectivity.',
      ],
    },
  ],

  syllabus: {
    technical: [
      {
        area: '8085 Microprocessor (highest priority topic)',
        topics: [
          'Architecture: 40-pin DIP, 8-bit data bus, 16-bit address bus, 64KB addressable memory',
          'Registers: Accumulator (A, 8-bit), General purpose (B,C,D,E,H,L — 8-bit each, usable as BC/DE/HL pairs), SP (16-bit), PC (16-bit), Flags (8-bit)',
          'Flag register: Sign, Zero, Auxiliary Carry, Parity, Carry flags — when each is set',
          'Program Counter (PC): holds address of NEXT instruction to execute (16-bit)',
          'Stack Pointer (SP): holds address of TOP of stack — LIFO, decrements on PUSH, increments on POP',
          'Subroutine in 8085: CALL instruction saves PC to stack (SP decrements by 2), jumps to subroutine address. RET restores PC from stack.',
          'ALE pin: Address Latch Enable — goes HIGH during T1 to indicate AD0–AD7 carries address, goes LOW for data. Used to demultiplex address/data bus.',
          'SID/SOD: Serial Input Data / Serial Output Data lines for serial communication',
          'Interrupts (priority highest to lowest): TRAP (non-maskable, edge+level triggered) → RST7.5 → RST6.5 → RST5.5 → INTR (maskable) → RST instructions (software)',
          'Addressing modes: Immediate, Register, Direct, Indirect, Implicit',
          'Total pins: 40. Address bus: A8–A15 (8 dedicated), AD0–AD7 (multiplexed with data)',
        ],
      },
      {
        area: '8086 Microprocessor',
        topics: [
          '16-bit processor, 20-bit physical address bus → accesses 1MB memory',
          'Segment registers: CS, DS, SS, ES — 16-bit each',
          'Physical address = Segment × 16 + Offset (20-bit result)',
          '8086 vs 8085: 8086 is 16-bit data, 20-bit address; 8085 is 8-bit data, 16-bit address',
          '8086 has 14 registers: 4 general (AX,BX,CX,DX), 4 segment, 2 pointer (SP,BP), 2 index (SI,DI), IP, Flags',
          'BIU (Bus Interface Unit) + EU (Execution Unit) — pipelining for pre-fetch',
          'Address and data lines: 20 address, 16 data (A0–A19, D0–D15)',
        ],
      },
      {
        area: '8051 Microcontroller (Harvard architecture)',
        topics: [
          'Harvard architecture: separate program memory (ROM) and data memory (RAM) buses',
          'On-chip resources: 4KB ROM (program), 128B RAM (data), 4 × 8-bit I/O ports (P0,P1,P2,P3), 2 × 16-bit Timers (T0,T1), UART, 1 serial port',
          'Why called 8-bit: data bus is 8-bit wide',
          'PSW (Program Status Word): carry, AC, F0, RS1, RS0 (register bank select), OV, parity',
          '4 register banks (0–3), each with R0–R7. Active bank selected by RS1,RS0 bits in PSW',
          'Internal RAM: 128 bytes — lower 32B (register banks), next 16B (bit-addressable), upper 80B (general purpose)',
          'SFRs (Special Function Registers): TMOD, TCON, IE, IP, SCON, PCON, SBUF, SP, PSW, ACC, B',
          'TMOD register: sets Timer mode (modes 0,1,2,3) for T0 and T1',
          'IE register: enables interrupts — EA (global enable), ET0,ET1 (timer), EX0,EX1 (external), ES (serial)',
          '5 interrupt sources: 2 external (INT0, INT1), 2 timer (TF0, TF1), 1 serial (RI/TI)',
          'UART in 8051: full-duplex serial communication, baud rate set by Timer 1 in auto-reload mode',
          '8051 vs 8085: 8051 is a microCONTROLLER (integrated peripherals), 8085 is a microPROCESSOR (needs external chips)',
        ],
      },
      {
        area: 'Computer Networks (embedUR domain — high weight)',
        topics: [
          'OSI model: Physical, Data Link, Network, Transport, Session, Presentation, Application — function of each layer',
          'TCP three-way handshake: SYN (client) → SYN-ACK (server) → ACK (client) — establishes connection',
          'TCP vs UDP: TCP (connection-oriented, reliable, ordered, slower), UDP (connectionless, unreliable, faster — used in streaming, DNS)',
          'MAC address: 48-bit hardware address, Data Link layer (Layer 2), burned into NIC',
          'IPv4: 32-bit, ~4.3B addresses. IPv6: 128-bit — confirmed OA question "no. of bits in IPv4 and IPv6"',
          'IGMP (Internet Group Management Protocol): Layer 3, used for multicast group membership management',
          'ICMP (Internet Control Message Protocol): Layer 3, used for error messages and diagnostics (ping uses ICMP)',
          'CSMA/CA (Collision Avoidance): used in WiFi (802.11) — senses medium, waits random backoff before transmitting',
          'CSMA/CD (Collision Detection): used in Ethernet — detects collision during transmission, retransmits',
          'Socket: combination of IP address + port number — endpoint for network communication',
          'TLS/SSL: cryptographic protocols for secure communication — TLS is successor to SSL. Used in HTTPS (port 443)',
          'HTTPS vs HTTP: HTTPS adds TLS encryption, port 443 vs 80',
          'Segmentation (Transport layer, TCP) vs Fragmentation (Network layer, IP router) — difference',
          'CRC (Cyclic Redundancy Check): error detection technique at Data Link layer',
          'IPC mechanisms: pipes, message queues, shared memory, semaphores, sockets',
        ],
      },
      {
        area: 'Operating Systems',
        topics: [
          'Semaphore: synchronization tool — binary (0 or 1, mutex-like) vs counting (N resources)',
          'Deadlock: 4 necessary conditions — mutual exclusion, hold & wait, no preemption, circular wait',
          'Deadlock avoidance: Banker\'s algorithm — safe state check before resource allocation',
          'Context switching: saving and restoring CPU state (registers, PC, SP) when switching processes',
          'Process states: new, ready, running, waiting/blocked, terminated',
          'IPC: pipes (one-way), message queues, shared memory (fastest), signals, sockets',
        ],
      },
      {
        area: 'C Programming (Embedded focus)',
        topics: [
          'Pointer arithmetic: *p++ (dereference then increment p), (*p)++ (increment value at p), *++p (increment p then dereference)',
          'Null pointer: pointer initialized to NULL (0) — safe "no value" state',
          'Void pointer: generic pointer — can point to any type, must be cast before dereferencing',
          'calloc vs malloc: calloc(n, size) takes 2 args, zeroes memory; malloc(n*size) takes 1 arg, does NOT zero',
          'Structure vs Union: struct allocates sum of all member sizes; union allocates size of LARGEST member',
          'volatile keyword: tells compiler not to optimize — value may change externally (used in embedded for hardware registers)',
          'const pointer variants: const int* p (can\'t change value), int* const p (can\'t change pointer), const int* const p (neither)',
          'static variable in function: retains value between calls; initialized only once',
          'Call by value vs reference: value copies data (original unchanged), reference passes address (original changed)',
        ],
      },
      {
        area: 'Analog/Electronics (ECE/EEE — GD rounds)',
        topics: [
          'OPAMP (741): 8-pin IC — VCC+, VCC-, IN+, IN-, OUT, Offset Null (2 pins), NC',
          'Ideal OPAMP characteristics: infinite input resistance, zero output resistance, infinite open-loop gain, infinite bandwidth, infinite CMRR, zero offset',
          'Why infinite input resistance? So no current is drawn from the input source — doesn\'t load the circuit',
          'Thevenin theorem: any linear circuit reducible to a voltage source (Vth) in series with a resistance (Rth)',
          'Latch vs Flip-Flop: latch is level-triggered (transparent), flip-flop is edge-triggered (clocked)',
          'JK flip-flop vs SR flip-flop: JK has no invalid state (J=1,K=1 = toggle); SR has forbidden state (S=R=1)',
          'Decoder: N inputs → 2^N outputs (one active); Demultiplexer: 1 input → N outputs (routing)',
          'K-map: advantage = simplifies Boolean expression visually; disadvantage = complex for >4 variables',
          'Avalanche breakdown: high reverse voltage causes carrier multiplication (impact ionization), destructive',
          'Zener breakdown: tunneling effect at low reverse voltage, controlled — used in voltage regulators',
          'Crystal oscillator stability: high Q factor (quality factor), temperature stability, precise resonant frequency',
          'Fourier transform: decomposes a signal into frequency components',
          'Nyquist criteria: sampling rate ≥ 2× highest frequency to reconstruct signal without aliasing',
        ],
      },
      {
        area: 'Data Structures (GD/Technical HR)',
        topics: [
          'Linked list: find middle element (slow/fast pointer), reverse (3-pointer technique)',
          'Stack reversal: use recursion or another stack',
          'AVL tree: self-balancing BST, balance factor = height(left) - height(right) ∈ {-1, 0, 1}',
          'AVL tree traversal: inorder (sorted), preorder, postorder',
          'Sorting time complexity: bubble O(n²), merge O(n log n), quick O(n log n) avg',
          'Time complexity analysis: O(n) vs O(log n) vs O(n²) — GD had many TC questions (Glassdoor confirmed)',
        ],
      },
    ],
    coding: [
      // NO CODING ROUNDS in embedUR interview — confirmed multiple sources
      'No coding round in any embedUR interview stage (confirmed: GFG Dec 2024, Glassdoor Oct 2024 — "entirely theory based, no coding rounds").',
      'Exception: referral/off-campus track may include DSA coding round (AmbitionBox confirmed: "coding question on DSA — reverse a linked list").',
      'For QA role: Python basics may be tested conceptually — list comprehension, loops, functions, test frameworks like pytest.',
    ],
    aptitude: [
      'Boats and streams — upstream/downstream speed formula (confirmed as asked in OA)',
      'Time & Work — combined work rate, fraction completed per day',
      'Pipes & Cisterns — fill/empty rates, net combined rate',
      'Algebra — simple linear equations, age problems',
      'Coding-Decoding — letter shift patterns',
      'Synonyms/Antonyms — basic vocabulary',
      'Error correction in sentences — grammar check',
      'Logic puzzle — who tells truth/who lies (1 question)',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'Round 1 — Online Assessment (confirmed multiple drives)',
      question: 'How many pins does the 8085 microprocessor have? List the address and data pins.',
      answer: '40 pins. Dedicated address bus: A8–A15 (8 pins, unidirectional). Multiplexed address/data bus: AD0–AD7 (8 pins — carry 8-bit address during T1, 8-bit data during T2/T3). Total address = 16-bit (A15–A0).',
      explanation: 'Confirmed in Scribd embedUR interview guide as an OA question. The multiplexed AD0–AD7 bus is the key concept — the ALE pin is used to latch the address when AD0–AD7 carries it. 8085 = 8-bit data, 16-bit address, 64KB addressable memory.',
    },
    {
      year: '2024',
      round: 'Round 1 — Online Assessment (confirmed Scribd guide)',
      question: 'What is the purpose of the ALE pin in the 8085 microprocessor?',
      answer: 'ALE (Address Latch Enable) — goes HIGH during T1 state, indicating AD0–AD7 carries a valid ADDRESS. An external latch (like 8212) uses this signal to latch the address. ALE goes LOW during T2/T3 when AD0–AD7 carries DATA. This demultiplexes the combined address/data bus.',
      explanation: 'Confirmed as OA + GD question across multiple embedUR drives (Scribd guide question #40, GFG Dec 2024). Essential concept since embedUR works with embedded hardware — the multiplexed bus and ALE are fundamental to 8085 hardware design.',
    },
    {
      year: '2024',
      round: 'Round 1 — Online Assessment (confirmed Scribd guide)',
      question: 'What are the interrupts in 8085? Which has the highest priority?',
      answer: 'Hardware interrupts (priority highest to lowest): TRAP (highest, non-maskable, edge+level triggered) → RST7.5 → RST6.5 → RST5.5 → INTR (lowest, maskable). Software interrupts: RST0–RST7 (8 instructions). TRAP cannot be masked by software — used for power failure or critical events.',
      explanation: 'Confirmed across Scribd embedUR guide, GFG interview experience, and Glassdoor reviews. TRAP priority and non-maskable nature is the most asked follow-up. Interrupt acknowledge: 8085 completes current instruction, saves PC to stack, jumps to ISR.',
    },
    {
      year: '2024',
      round: 'Round 2 — GD1 (confirmed verbatim, Scribd embedUR interview experience)',
      question: 'What is a subroutine in 8085? What happens to the Stack Pointer and Program Counter when a subroutine is called?',
      answer: 'A subroutine is a reusable block of code called using the CALL instruction. During CALL: (1) PC is pushed onto stack (SP decrements by 2 — saves return address). (2) PC is loaded with subroutine\'s start address. During RET: (1) Return address is popped from stack into PC (SP increments by 2). (2) Execution continues from the instruction after CALL.',
      explanation: 'Confirmed GD1 question (Scribd 2024: "What is a subroutine? What happens to stack pointer and program counter during a subroutine?"). This tests understanding of the call stack — a fundamental concept for anyone writing C/assembly on embedded systems. SP always points to the top of the LIFO stack.',
    },
    {
      year: '2024',
      round: 'Round 2 — GD1 (confirmed verbatim, Scribd embedUR interview experience)',
      question: 'What are the ideal characteristics of an OPAMP? Why must the input resistance be infinite?',
      answer: 'Ideal OPAMP characteristics: (1) Infinite input resistance, (2) Zero output resistance, (3) Infinite open-loop gain (A_OL = ∞), (4) Infinite bandwidth, (5) Infinite CMRR, (6) Zero output offset voltage. Why infinite input resistance: so the OPAMP draws zero current from the input signal source — it doesn\'t "load" the preceding circuit, ensuring the source voltage appears undisturbed at the input.',
      explanation: 'Confirmed GD1 question (Scribd 2024, questions 5–7). OPAMP 741 has 8 pins. Real OPAMP (741) has input resistance ~2MΩ, output resistance ~75Ω, open-loop gain ~200,000 — finite but treated as ideal for circuit analysis. This is a core ECE/EEE question.',
    },
    {
      year: '2024',
      round: 'Round 2/3 — GD (confirmed Scribd guide question bank)',
      question: 'How many bits are in IPv4 and IPv6 addresses?',
      answer: 'IPv4: 32 bits (4 octets, e.g. 192.168.1.1) → ~4.3 billion unique addresses. IPv6: 128 bits (8 groups of 4 hex digits, e.g. 2001:0db8:85a3::8a2e:0370:7334) → ~3.4 × 10³⁸ addresses. IPv6 was introduced due to IPv4 address exhaustion.',
      explanation: 'Confirmed OA question (Scribd guide #30: "No. of bits in IPv4 and IPv6"). Simple but frequently missed under time pressure. This is directly relevant to embedUR\'s networking domain — their products handle TCP/IP protocol stacks.',
    },
    {
      year: '2024',
      round: 'Round 3 — GD2 / Technical HR (confirmed Glassdoor 2024)',
      question: 'What is the difference between CSMA/CA and CSMA/CD? Where is each used?',
      answer: 'CSMA/CD (Collision Detection): transmit then detect collision — if collision occurs, stop and retransmit after random backoff. Used in wired Ethernet (802.3). CSMA/CA (Collision Avoidance): sense medium first, wait for it to be idle + random backoff BEFORE transmitting to AVOID collision. Used in WiFi (802.11). Why CA in WiFi: wireless nodes can\'t detect collisions while transmitting (half-duplex nature of wireless).',
      explanation: 'Confirmed in Glassdoor embedUR R3 questions. This is a CORE topic for embedUR since they build WiFi/802.11 products. Understanding CSMA/CA is directly relevant to their work domain. Follow-up commonly asked: "What is RTS/CTS in 802.11?" (Request to Send/Clear to Send — used to mitigate hidden node problem).',
    },
    {
      year: '2024',
      round: 'Round 3 — Technical HR (confirmed Glassdoor Oct 2024 verbatim)',
      question: 'What is the TCP three-way handshake? What is a semaphore? What is a null pointer vs void pointer?',
      answer: 'TCP 3-way handshake: SYN (client requests connection) → SYN-ACK (server acknowledges + syncs) → ACK (client confirms) — connection established. Semaphore: integer variable used for process synchronization. wait(s): s-- (if s<0, process blocks); signal(s): s++ (wakes a blocked process). Binary semaphore = mutex (0 or 1). Null pointer: pointer holding the value NULL (0) — points to nothing, safe "no value" state. Void pointer: pointer with no specific type (void*) — can hold address of any type, must be cast before dereferencing.',
      explanation: 'Confirmed as asked in Glassdoor Mar 2026 embedUR technical round. Three questions in one session — typical of embedUR\'s rapid-fire individual questioning in R4. All three are fundamental to C/OS/networking work at embedUR.',
    },
    {
      year: '2024',
      round: 'Round 1 — OA / GD (confirmed Scribd + Glassdoor)',
      question: 'What is the difference between a latch and a flip-flop? Difference between JK and SR flip-flop?',
      answer: 'Latch: level-triggered (output changes as long as enable/clock is HIGH — transparent). Flip-flop: edge-triggered (output changes only at rising or falling clock edge — more stable). JK vs SR: SR flip-flop has forbidden/invalid state (S=1, R=1 — output undefined). JK flip-flop eliminates invalid state: J=1, K=1 = TOGGLE output. JK is more versatile than SR.',
      explanation: 'Confirmed Scribd guide question #33 + #37. Sequential logic is core ECE digital design. This comes up in GD rounds especially for ECE/EEE batches. Memory hook: "JK = Just Kills the invalid state of SR."',
    },
    {
      year: '2024',
      round: 'Round 2 — GD1 (confirmed Scribd guide question bank)',
      question: 'What is the difference between a decoder and a demultiplexer?',
      answer: 'Decoder: takes N binary inputs and activates exactly ONE of 2^N outputs based on the binary code. Used in memory address decoding. Example: 3-to-8 decoder — 3 inputs → 8 outputs (one HIGH at a time). Demultiplexer (DEMUX): takes 1 data input and routes it to ONE of N outputs selected by address lines. Think of decoder as a code→output device and DEMUX as a data-routing device. A DEMUX with EN pin behaves like a decoder.',
      explanation: 'Confirmed Scribd guide question #36. Common confusion in digital design. The key insight: decoder has no data input (only select inputs), DEMUX has a single data input that gets routed. Both use address/select lines to determine which output is active.',
    },
    {
      year: '2024',
      round: 'Round 1 — OA C Programming (confirmed GFG Dec 2024 experience)',
      question: 'Predict the output:\nint x = 5;\nint *p = &x;\nprintf("%d %d", *p++, *p);',
      answer: 'Output: 5 5 (though behavior is technically undefined in C due to unsequenced modifications, most compilers print 5 5 or 5 6 depending on evaluation order). Safe answer for interview: explain *p++ dereferences p (gives 5), then increments p; the second *p depends on evaluation order.',
      explanation: 'C output MCQ of pointer + post-increment type — confirmed as the primary C MCQ category in embedUR OA (GFG Dec 2024: "C programming in depth knowledge, pre and post increment, pointers"). In interviews, explain both the concept and the ambiguity rather than just guessing output.',
    },
    {
      year: '2024',
      round: 'HR Round (confirmed verbatim, Scribd embedUR guide)',
      question: '"Will you be able to work in networking domain even if you don\'t have much exposure here?"',
      answer: 'Yes, absolutely. My strong foundation in C programming and MPMC (8085/8051) gives me the systems programming mindset that networking work requires. Protocols like TCP/IP build on similar low-level concepts I\'ve studied. I\'m genuinely excited about learning WiFi/802.11 and networking protocol stacks from embedUR\'s experienced engineers. I see the 3-year commitment as an opportunity to build deep expertise in an area I find technically interesting.',
      explanation: 'Confirmed HR question (Scribd guide: "Will you be able to work in networking domain even if you don\'t have much exposure here?"). This is a comfort/willingness check — not a technical trap. The key is confidence + genuine interest in the domain. Mentioning C + MPMC foundation bridges the gap credibly.',
    },
  ],

  tips: [
    {
      category: 'Domain Orientation — What embedUR Actually Builds',
      icon: '📡',
      points: [
        'embedUR writes C code that runs on WiFi chipsets (IEEE 802.11), networking routers, IoT gateways, and smart edge devices. Their code is at the firmware/protocol stack level — not app-level Java/Python.',
        'Before any interview, read embedUR.ai — understand their 4 focus areas: Wireless, Access/Switching, Mobile, Cloud. Mention specific products in your "Why embedUR?" answer.',
        'CSE students: you will be placed in QA (automation testing with Python) or development depending on performance. ECE/EEE go into device development (C on Linux).',
        'The hiring manager explicitly asks "Can you work in networking even without exposure?" — study TCP/IP, WiFi (CSMA/CA), and basic protocol stack concepts before your interview.',
        'embedUR values fundamentals over project fluff. A student who can explain 8085 subroutine mechanics clearly beats one with 3 projects who can\'t answer what PC does during CALL.',
      ],
    },
    {
      category: 'GD Strategy — How to Win the Technical GD',
      icon: '🙋',
      points: [
        'The GD is NOT a debate or opinion discussion. It is a GROUP TECHNICAL QUIZ. Whoever raises their hand first and answers correctly gets credit.',
        'Preparation strategy: prepare a list of 50+ core MCQ-style questions on MPMC/CN/OS and practice answering them in under 15 seconds.',
        'In the room: sit where the interviewer can see you clearly. Front-center is ideal.',
        'If you don\'t know an answer, stay visibly alert and engaged — eye contact with the interviewer matters even when you\'re not speaking.',
        'If someone gives a partial answer, you can add to it — "To add to what was said, the TRAP interrupt also has the property of being both edge and level triggered..."',
        'After GD1 (300→30) the cut is massive. You need to answer at least 4–5 questions correctly and visibly to survive.',
        'Batch CGPA segregation is real — if your CGPA is 7.0–7.5, you may be in a batch with stronger competition. Compensate with speed and clarity.',
      ],
    },
    {
      category: 'MPMC Preparation — The Core Filter',
      icon: '🔌',
      points: [
        '8085: memorize the 5 interrupt names and priority order (TRAP > RST7.5 > RST6.5 > RST5.5 > INTR). Non-maskable = TRAP only.',
        '8085: know what happens during CALL and RET instruction execution — SP and PC changes, exactly.',
        '8085: ALE pin function is asked almost every drive. Know it cold.',
        '8086: key difference from 8085 — 20-bit physical address, segment registers, 16-bit data. Physical address calculation = CS × 16 + IP.',
        '8051: know the Harvard architecture distinction, on-chip peripherals (4KB ROM, 128B RAM, 4 ports, 2 timers, UART), and register bank switching via PSW.',
        'For ECE: also prepare OPAMP 741 (pin diagram, ideal characteristics), latch vs flip-flop, JK vs SR, decoder vs DEMUX, K-map.',
        'Resource: any VTU/Anna University MPMC lab manual covers exactly the right depth for embedUR.',
      ],
    },
    {
      category: 'Networking Preparation — embedUR\'s Domain',
      icon: '🌐',
      points: [
        'Master TCP three-way handshake. Draw it from memory: Client SYN → Server SYN-ACK → Client ACK.',
        'CSMA/CA (WiFi) vs CSMA/CD (Ethernet) is a MUST-KNOW — this is embedUR\'s direct product domain.',
        'Know OSI all 7 layers with which protocol lives where (HTTP=App, TCP/UDP=Transport, IP=Network, MAC=Data Link, Ethernet=Physical).',
        'IGMP: multicast management, Layer 3. ICMP: error messages (ping), Layer 3. Know the difference.',
        'CRC: error detection at Data Link. Know it conceptually — polynomial division over data, not just definition.',
        'Socket = IP + Port. Knowing this is enough for GD level; deeper for R4 (IPC, binding, listen, accept flow).',
      ],
    },
    {
      category: 'C Programming — Embedded Focus',
      icon: '💾',
      points: [
        'Pointer notation drill: *p++ vs (*p)++ vs *++p vs ++*p — write a table mapping each to "what changes" (pointer or value, before or after).',
        'volatile keyword: critical in embedded C — tells compiler "this value can change outside program flow" (hardware register). Without it, compiler may optimize away hardware register reads.',
        'Null vs void pointer: memorize the one-line difference. Null = pointer to address 0. Void = pointer with no type.',
        'calloc vs malloc: calloc takes TWO arguments (count, size) and zeroes the memory. malloc takes ONE (total bytes) and does NOT zero. Confirmed OA question.',
        'Structure vs Union: struct size = sum of all members (+ padding). Union size = largest member. Union members share the same memory location.',
      ],
    },
  ],

  resources: [
    { label: 'embedUR Careers Portal',                        url: 'https://www.embedur.ai/careers/', type: 'official' },
    { label: 'GFG — embedUR Interview Experience (Dec 2024)', url: 'https://www.geeksforgeeks.org/embedur-interview-experience-on-campus-software-engineer-internship-full-time/', type: 'experience' },
    { label: 'Glassdoor — embedUR Interview Questions',        url: 'https://www.glassdoor.co.in/Interview/embedUR-systems-Interview-Questions-E425029.htm', type: 'experience' },
    { label: 'GFG — 8085 Microprocessor Questions',           url: 'https://www.geeksforgeeks.org/microprocessor-8085/', type: 'practice' },
    { label: 'GFG — 8051 Microcontroller Questions',          url: 'https://www.geeksforgeeks.org/8051-microcontroller/', type: 'practice' },
    { label: 'GFG — Top Embedded C Interview Questions',      url: 'https://www.geeksforgeeks.org/top-embedded-c-interview-questions/', type: 'practice' },
    { label: 'GFG — Computer Networks Interview Questions',   url: 'https://www.geeksforgeeks.org/commonly-asked-computer-networks-interview-questions-set-1/', type: 'practice' },
    { label: 'AmbitionBox — embedUR Interview Reviews',       url: 'https://ambitionbox.com/interviews/embedur-systems-interview-questions/software-engineer/fresher-candidates', type: 'experience' },
  ],

  timeline: [
    { month: 'Month 1', task: '8085 deep dive — architecture, registers, flags, pin diagram, ALE, SID/SOD, interrupts (priority order), subroutine call/return. Draw block diagram from memory.' },
    { month: 'Month 2', task: '8051 architecture — Harvard, on-chip peripherals, PSW, register banks, TMOD, IE, interrupt sources. 8086 — physical address calculation, segment registers.' },
    { month: 'Month 3', task: 'Computer Networks — OSI 7 layers, TCP three-way handshake, TCP vs UDP, IGMP, ICMP, CSMA/CA vs CD, MAC, IPv4/IPv6 bits, TLS/SSL, CRC.' },
    { month: 'Month 4', task: 'C programming — 50 pointer output MCQs, volatile/const/static, calloc vs malloc, struct vs union. OS — deadlock 4 conditions, semaphore, context switching, IPC.' },
    { month: 'Week before', task: 'GD simulation — practice rapid-fire Q&A with peers. 15-second timed answers on MPMC/CN/OS. Prepare "Why embedUR?" and service agreement response.' },
  ],
};

// Add to the registry in Companies.jsx:
// import { EMBEDUR } from '../../data/companies/embedur';
// const COMPANY_DATA = { tcs: TCS, google: GOOGLE, microsoft: MICROSOFT, amazon: AMAZON, zoho: ZOHO, infosys: INFOSYS, wipro: WIPRO, embedur: EMBEDUR };