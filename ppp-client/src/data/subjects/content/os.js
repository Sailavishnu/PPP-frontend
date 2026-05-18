export const OS_CONTENT = {
  process_thread: {
    title: 'Process & Threads',
    why: 'Process vs Thread is the most common OS interview question. You must explain PCB, state transitions, context switching, multithreading, IPC, and zombie/orphan processes — not just the definition.',

    concepts: [
      {
        name: 'What is a Process?',
        body: `A process is a PROGRAM IN EXECUTION — an active, dynamic entity.
A program sitting on disk is passive. Once the OS loads and runs it, it becomes a process.
The same program can produce multiple independent processes.

A process owns its own:
  - Code segment   : compiled instructions
  - Data segment   : global and static variables
  - Heap           : dynamically allocated memory (new/malloc)
  - Stack          : function calls, local variables, return addresses
  - Registers      : CPU state (program counter, stack pointer, etc.)
  - File descriptors, network sockets, environment variables

Processes are ISOLATED — the OS uses virtual memory to prevent one process from accessing another's memory.

Real-world analogy:
  Recipe = Program. Chef cooking the recipe = Process.
  Two chefs cooking the same recipe simultaneously = two separate processes, independent state.`,
        ascii: `Process Memory Layout (virtual address space):
┌─────────────────────┐  High address
│       Stack         │  ← grows downward (local vars, return addresses)
│         ↓           │
│    (unused space)   │
│         ↑           │
│       Heap          │  ← grows upward (dynamic allocation)
├─────────────────────┤
│   Data Segment      │  ← global + static variables
├─────────────────────┤
│   Code Segment      │  ← read-only instructions
└─────────────────────┘  Low address`,
      },

      {
        name: 'Process Control Block (PCB)',
        body: `The OS maintains a PCB for every process — it IS the process from the OS's point of view.
Created when process is created. Destroyed when process terminates.
Stored in kernel memory — user processes cannot tamper with it.

PCB fields:
  PID               : unique process identifier
  Process State     : New / Ready / Running / Waiting / Terminated
  Program Counter   : address of next instruction
  CPU Registers     : all register values — saved here on context switch
  Scheduling Info   : priority, arrival time, CPU burst time
  Memory Info       : page table base address, memory limits
  I/O Status        : list of open files, pending I/O requests
  Accounting Info   : CPU time used, wall-clock time

Edge Case:
  On context switch: ALL CPU registers + PC saved into outgoing PCB.
  Incoming process's register values loaded FROM its PCB.
  This save/restore is the overhead of context switching.`,
        ascii: `PCB structure:
┌──────────────────────────────┐
│ PID            : 1042        │
│ State          : Running     │
│ Program Counter: 0x4A12      │
│ Registers      : AX=5,BX=10 │
│ Priority       : 3           │
│ Memory         : pg_table*   │
│ Open files     : {fd1, fd2}  │
│ Parent PID     : 1001        │
│ CPU time used  : 120ms       │
└──────────────────────────────┘`,
      },

      {
        name: 'Process States & Transitions',
        body: `Five states in a process lifecycle:

New        : process being created — PCB allocated, not yet in memory.
Ready      : in memory, waiting for CPU — in the ready queue.
Running    : actively using the CPU — executing instructions.
Waiting    : blocked, waiting for I/O completion or event — not using CPU.
Terminated : finished execution — resources being cleaned up.

Key transitions:
  New → Ready      : admitted (loaded into RAM)
  Ready → Running  : dispatched by scheduler (CPU assigned)
  Running → Ready  : preempted (time slice up, or higher priority arrives)
  Running → Waiting: process issues I/O request (read file, network call)
  Waiting → Ready  : I/O completes, event occurs
  Running → Terminated: process calls exit() or is killed

Edge Case:
  Only ONE process per CPU core can be in Running state at any instant.
  Waiting ≠ Ready — a Waiting process is NOT eligible for CPU until its event completes.
  A process in Ready state is loaded in memory and eligible for CPU — just waiting for scheduler.`,
        ascii: `          admit              dispatch
   [New] ──────► [Ready] ──────────► [Running] ───► [Terminated]
                   ▲                     │
                   │   I/O complete      │ I/O request / event wait
                   │                     ▼
                [Waiting] ◄─────────────┘
                          preempt
               [Running] ─────────► [Ready]`,
      },

      {
        name: 'What is a Thread?',
        body: `A thread is the smallest unit of CPU execution — a lightweight process.
A process can contain multiple threads. All threads in a process share the same memory space.

Threads share (within same process):
  Code segment, Data segment, Heap, Open files

Each thread has its OWN:
  Thread ID, Program Counter, Stack, Register set

Why use threads?
  Concurrency within a single process.
  Cheaper to create/destroy than processes.
  Faster communication (shared memory — no IPC needed).

Real-world analogy:
  A browser process has:
    Thread 1: renders the UI
    Thread 2: handles network downloads
    Thread 3: runs JavaScript engine
  All share browser memory — but execute independently.

Edge Case:
  Shared memory is both an advantage and a danger.
  One thread can corrupt another's data → synchronization is mandatory.
  A fatal crash in one thread (segfault in C++ JNI) can kill the entire process.`,
        ascii: `Process (shared address space):
┌─────────────────────────────────────────────┐
│  Code Segment  │  Data Segment  │   Heap    │  ← SHARED
├────────────────┴────────────────┴───────────┤
│  Thread 1         │  Thread 2   │  Thread 3 │
│  Stack            │  Stack      │  Stack    │  ← PRIVATE
│  Registers        │  Registers  │  Registers│  ← PRIVATE
│  PC               │  PC         │  PC       │  ← PRIVATE
└─────────────────────────────────────────────┘`,
      },

      {
        name: 'Process vs Thread — Comparison',
        body: `Feature              Process                         Thread
─────────────────────────────────────────────────────────────────────
Memory space         Own separate virtual space       Shares process memory
Creation cost        Heavy (full PCB + memory setup)  Light (stack + registers only)
Communication        IPC — pipes, sockets, shared mem Shared memory — direct, fast
Context switch       Slow (full state save/restore)   Fast (less state)
Isolation            Full — crash is contained        None — crash kills all threads
Synchronization      Not needed (isolated memory)     Mandatory (shared heap)
Java creation        ProcessBuilder / Runtime.exec()  new Thread() / ExecutorService

Real example:
  Chrome uses separate PROCESSES per tab — one tab crash doesn't kill others.
  A Java web server uses THREADS per request — all share the same JVM heap.

Edge Case:
  Multi-process: more memory, safer. Multi-thread: less memory, faster but needs sync.
  Java threads are kernel-level — each maps to a real OS thread.`,
      },

      {
        name: 'Context Switching',
        body: `Context switching is the act of saving the state of a running process (or thread)
and loading the state of another — so the CPU can switch between them.

Steps in a context switch:
  1. Save current process's PC, registers, memory info → into its PCB.
  2. Update PCB state to Ready (or Waiting).
  3. Select next process via scheduler.
  4. Load next process's PC, registers from its PCB.
  5. Update next process state to Running.
  6. Transfer CPU control.

Context switch is PURE OVERHEAD — no useful work is done during it.
Faster CPUs + fewer context switches = better throughput.

Edge Case:
  Thread context switch is faster than process context switch — only stack + registers switch.
  Memory map (page table) does NOT change for threads in the same process.
  Hardware support (multiple register sets in some CPUs) can reduce context switch cost.`,
        ascii: `P1 Running          Context Switch        P2 Running
────────────        ──────────────        ────────────
execute...          save P1 → PCB1        execute...
                    load P2 ← PCB2
                    (CPU idle during this)`,
      },

      {
        name: 'User-Level vs Kernel-Level Threads [EXTRA]',
        body: `User-Level Threads (ULT):
  Managed by a user-space thread library (not the OS kernel).
  OS sees the process as a single thread.
  Thread creation/switching is fast — no system call.
  Disadvantage: if one thread blocks (I/O), the ENTIRE PROCESS blocks
  because the kernel doesn't know about individual threads.

Kernel-Level Threads (KLT):
  Managed directly by the OS kernel.
  Each thread has its own kernel representation.
  If one thread blocks on I/O, other threads in the process continue running.
  Slower creation/switching — requires system call.

Java threads → Kernel-Level Threads (Java maps each Thread to an OS thread).

Mapping models:
  Many-to-One   : many ULTs → one kernel thread. Simple but no parallelism.
  One-to-One    : one ULT → one kernel thread. True parallelism. Java's model.
  Many-to-Many  : many ULTs → pool of kernel threads. Best flexibility.`,
        ascii: `Many-to-One:         One-to-One:           Many-to-Many:
  ULT ULT ULT            ULT ULT ULT              ULT ULT ULT ULT
      │                   │   │   │                  │  │   │  │
   [KLT]              [KLT][KLT][KLT]            [KLT][KLT][KLT]
  (bottleneck)        (Java's model)              (flexible)`,
      },

      {
        name: 'Inter-Process Communication (IPC) [EXTRA]',
        body: `Processes are isolated — they cannot directly share memory.
IPC mechanisms let processes communicate and synchronize.

1. Pipes:
   Unidirectional byte stream between related processes (parent-child).
   Named pipes (FIFOs) work between unrelated processes.
   Simple, but one-directional.

2. Message Queues:
   OS-managed queue. Sender puts message in queue. Receiver reads from queue.
   Messages persist until consumed. Processes don't need to run simultaneously.

3. Shared Memory:
   Fastest IPC — two processes map the same memory region.
   No copying of data — both access same physical memory.
   Requires synchronization (semaphores/mutexes) to avoid race conditions.

4. Sockets:
   Works across machines over a network.
   TCP (reliable) or UDP (fast, unreliable).
   Used in client-server communication.

5. Signals:
   Asynchronous notifications sent to a process.
   E.g., SIGKILL, SIGTERM, SIGSEGV.
   Process can handle or ignore signals (except SIGKILL).

Edge Case:
  Shared memory is fastest but hardest to use correctly — requires explicit sync.
  Pipes are simplest but only work between related processes (unless named pipes).
  Sockets are the most flexible — work across network boundaries.`,
        ascii: `Shared Memory IPC:
Process A          Shared Memory Region         Process B
┌────────┐         ┌────────────────────┐       ┌────────┐
│ write  │────────►│  data lives here   │◄──────│ read   │
└────────┘         └────────────────────┘       └────────┘
Both map same physical memory — no copy overhead`,
      },

      {
        name: 'Zombie & Orphan Processes [EXTRA]',
        body: `Zombie Process:
  A process that has FINISHED execution but its PCB still exists in the process table.
  Why? The parent hasn't called wait() yet to read the child's exit status.
  The child is dead but its entry persists — it's a "zombie."
  Zombies consume a process table slot — too many zombies can exhaust the table.
  Fix: parent must call wait() or waitpid() after fork().

Orphan Process:
  A child process whose PARENT has terminated before the child.
  The child is now "orphaned" — no parent to collect its exit status.
  Fix: the OS assigns the init process (PID 1) as the new parent of orphans.
  init periodically calls wait() → orphans are cleaned up properly.

Edge Case:
  A zombie is different from a running process — it uses NO CPU or memory except the PCB slot.
  Persistent zombies (never cleaned up) can fill the process table, preventing new process creation.`,
        ascii: `Zombie:
  Parent forks Child
  Child exits ──► Child becomes Zombie (PCB remains)
  Parent calls wait() ──► Zombie cleaned up ✓
  Parent never calls wait() ──► Zombie persists ✗

Orphan:
  Parent exits before Child ──► Child becomes Orphan
  init (PID 1) adopts Orphan ──► init calls wait() ──► cleaned up ✓`,
      },
    ],

    formulas: [
      { label: 'Process',           formula: 'Program in execution. Own memory space. Heavy.' },
      { label: 'Thread',            formula: 'Smallest execution unit. Shares process memory. Light.' },
      { label: 'PCB',               formula: 'OS data structure representing a process. Stores all state.' },
      { label: 'Context switch',    formula: 'Save outgoing PCB state. Load incoming PCB state. Pure overhead.' },
      { label: 'ULT vs KLT',        formula: 'ULT: fast, I/O blocks all. KLT: slow create, true parallelism. Java=KLT.' },
      { label: 'IPC fastest',       formula: 'Shared Memory (no copy). Needs synchronization.' },
      { label: 'Zombie',            formula: 'Dead child, parent not called wait(). PCB slot wasted.' },
      { label: 'Orphan',            formula: 'Parent died first. Adopted by init (PID 1).' },
    ],

    freqTypes: [
      {
        type: 'Process vs Thread — most asked OS question',
        approach: 'Cover memory, creation cost, communication, isolation, crash impact.',
        example: {
          q: 'What is the difference between a process and a thread?',
          steps: [
            'Process has its own memory space. Threads share parent process memory.',
            'Process creation is heavy (full PCB + memory). Thread creation is lightweight.',
            'Processes communicate via IPC (slow). Threads communicate via shared memory (fast).',
            'Process crash is isolated. Thread crash can kill entire process.',
            'Java uses kernel-level threads — each Thread object maps to an OS thread.',
          ],
          answer: 'Process = isolated, heavy, safe. Thread = shared, light, needs sync.',
        },
      },
      {
        type: 'What is a zombie process and how to prevent it?',
        approach: 'Explain: child exits, parent not waiting, PCB stays. Fix: wait().',
        example: {
          q: 'What is a zombie process? How does it differ from an orphan?',
          steps: [
            'Zombie: child process finished, parent not called wait() — PCB entry remains.',
            'Orphan: parent finished before child — child adopted by init.',
            'Zombie fix: parent calls wait()/waitpid() after forking.',
            'Zombie danger: too many can exhaust process table — no new processes can be created.',
          ],
          answer: 'Zombie = dead child, uncollected. Orphan = living child, dead parent. Both need init or wait() to resolve.',
        },
      },
    ],
  },


  // ============================================================
  cpu_scheduling: {
    title: 'CPU Scheduling',
    why: 'Scheduling algorithms with Gantt charts, waiting time, and turnaround time calculations are a guaranteed question in OS interviews. Know all algorithms, their formulas, and edge cases cold.',

    concepts: [
      {
        name: 'Why CPU Scheduling?',
        body: `When multiple processes are in the Ready queue, the OS must decide WHICH one gets the CPU next.
This decision is made by the SHORT-TERM SCHEDULER (CPU Scheduler).

Goals of scheduling:
  Maximum CPU utilization    : keep CPU as busy as possible
  Maximum throughput         : maximize processes completed per unit time
  Minimum turnaround time    : minimize time from submission to completion
  Minimum waiting time       : minimize time spent in ready queue
  Minimum response time      : minimize time from request to first response
  Fairness                   : every process gets a fair share of CPU

Key terms:
  Arrival Time (AT)    : when process enters ready queue
  Burst Time (BT)      : CPU time needed by process
  Completion Time (CT) : when process finishes
  Turnaround Time (TAT): CT - AT
  Waiting Time (WT)    : TAT - BT
  Response Time        : first CPU allocation - AT`,
        ascii: `Timeline: [P1 runs] [P2 runs] [P1 runs] [P3 runs]
           0         4         6        10       14   ← time units (Gantt chart)

For P1 (AT=0, BT=6, CT=10):
  TAT = CT - AT = 10 - 0 = 10
  WT  = TAT - BT = 10 - 6 = 4`,
      },

      {
        name: 'Preemptive vs Non-Preemptive',
        body: `Non-Preemptive: once a process gets the CPU, it runs until it FINISHES or voluntarily gives up (I/O wait).
  CPU cannot be forcibly taken away mid-burst.
  Simpler to implement. Can cause poor response time (convoy effect).

Preemptive: CPU can be TAKEN AWAY from a running process and given to another.
  Happens when: time slice expires, higher priority process arrives, or process blocks.
  Better responsiveness. More complex (needs synchronization for shared data).

Edge Case:
  Preemption during a system call or kernel operation is tricky — most OS defer preemption until safe points.`,
      },

      {
        name: 'FCFS — First Come First Served',
        body: `Non-preemptive. Process that arrives first gets CPU first.
Implemented with a simple FIFO queue.
Easy to implement. Fair in arrival order.

Problem — Convoy Effect:
  A long CPU-bound process arrives first → all shorter processes behind it wait.
  Average waiting time is very high.

Edge Case:
  If all processes arrive at time 0, FCFS = order of submission.
  FCFS can cause starvation-like behavior for short processes stuck behind long ones.`,
        ascii: `Processes: P1(BT=10), P2(BT=4), P3(BT=3) — all arrive at 0

Gantt: [───P1(10)───][──P2(4)──][─P3(3)─]
        0            10          14       17

WT : P1=0, P2=10, P3=14
TAT: P1=10, P2=14, P3=17
Avg WT = (0+10+14)/3 = 8   ← high due to convoy effect`,
      },

      {
        name: 'SJF — Shortest Job First',
        body: `Non-preemptive. Process with the SMALLEST burst time is scheduled next.
Optimal — gives minimum average waiting time for a given set of processes.

Problem: requires knowing burst time in advance — not always possible.
Practical approach: predict next burst using exponential averaging of past bursts.

Preemptive version = SRTF (Shortest Remaining Time First):
  If a new process arrives with shorter remaining time than current process → preempt.

Edge Case:
  Starvation: long processes may NEVER get CPU if short processes keep arriving.
  Fix: Aging — gradually increase priority of waiting processes over time.`,
        ascii: `Processes: P1(BT=8,AT=0), P2(BT=4,AT=1), P3(BT=2,AT=2), P4(BT=1,AT=3)

At t=0: only P1 ready → P1 starts (non-preemptive, runs fully)
After P1: P2(4), P3(2), P4(1) ready → pick shortest → P4(1)
Then P3(2), then P2(4)

Gantt: [─P1(8)─][P4(1)][─P3(2)─][──P2(4)──]
        0        8      9        11         15

Avg WT = (0 + 6 + 7 + 8) / 4 = 5.25`,
      },

      {
        name: 'Round Robin (RR)',
        body: `Preemptive. Each process gets a fixed TIME QUANTUM (time slice).
After its quantum expires, it is preempted and moved to the back of the ready queue.
Ensures fairness — every process gets regular CPU time.

Time quantum selection is critical:
  Too large → degenerates to FCFS
  Too small → too many context switches → high overhead

Ideal quantum: slightly larger than average CPU burst interaction time.
General rule: 80% of CPU bursts should be shorter than the quantum.

Edge Case:
  Context switch time adds to overhead — if quantum = 1ms and switch = 0.5ms, 33% overhead.
  RR is best for time-sharing systems (interactive terminals, web servers).`,
        ascii: `Processes: P1(BT=10), P2(BT=4), P3(BT=3) — all at t=0, quantum=3

Gantt: [P1:3][P2:3][P3:3][P1:3][P2:1][P1:4... wait]
        0     3     6     9     12    13

Actually:
[─P1─][─P2─][─P3─][─P1─][P2][─P1─]
 0    3     6     9    12  13   16

P1 CT=16, P2 CT=13, P3 CT=9
WT: P1=16-10=6, P2=13-4=9-4=... (track each quantum)`,
      },

      {
        name: 'Priority Scheduling',
        body: `Each process has a priority number. Higher priority → scheduled first.
Can be preemptive or non-preemptive.

Internal priority: set by OS (memory usage, burst time, I/O ratio).
External priority: set by user/admin.

Problem — Starvation:
  Low priority processes may NEVER execute if high priority processes keep arriving.

Fix — Aging:
  Gradually increase the priority of a process the longer it waits.
  Eventually even the lowest priority process will reach max priority and get CPU.

Edge Case:
  Priority 0 = highest or lowest? Convention differs by OS — always clarify.
  Linux uses nice values: -20 (highest priority) to +19 (lowest priority).`,
        ascii: `Processes: P1(P=3,BT=10), P2(P=1,BT=4), P3(P=2,BT=3) — all at t=0
(lower priority number = higher priority)

Order: P2(P=1) → P3(P=2) → P1(P=3)
Gantt: [──P2──][─P3─][──────P1──────]
        0       4     7             17

WT: P2=0, P3=4, P1=7`,
      },

      {
        name: 'Multilevel Queue Scheduling [EXTRA]',
        body: `The ready queue is divided into MULTIPLE separate queues.
Each queue has its own scheduling algorithm and priority.

Example partition:
  Queue 1: System processes       → Priority: highest, algorithm: RR
  Queue 2: Interactive processes  → Priority: medium,  algorithm: RR
  Queue 3: Batch processes        → Priority: lowest,  algorithm: FCFS

Scheduling between queues:
  Fixed priority: Queue 1 must be empty before Queue 2 runs — starvation possible.
  Time-sliced: each queue gets a percentage of CPU time.

Edge Case:
  A process is permanently assigned to a queue — cannot move between queues.
  This is the limitation fixed by Multilevel Feedback Queue.`,
        ascii: `┌─────────────────────────────────┐  Priority ▲
│  Queue 1: System Processes  [RR]│  Highest  │
├─────────────────────────────────┤           │
│  Queue 2: Interactive       [RR]│           │
├─────────────────────────────────┤           │
│  Queue 3: Batch           [FCFS]│  Lowest   │
└─────────────────────────────────┘`,
      },

      {
        name: 'Multilevel Feedback Queue (MLFQ) [EXTRA]',
        body: `Extension of Multilevel Queue — processes CAN MOVE between queues.
Most practical and flexible scheduling algorithm. Used in most real OS.

Rules:
  New process enters highest priority queue.
  If it uses its full quantum without finishing → demoted to lower queue.
  If it doesn't use its full quantum (I/O bound) → stays or promoted.
  Oldest processes in lower queues are periodically boosted (aging).

Effect:
  CPU-bound (long) processes gradually sink to lower priority queues.
  I/O-bound (short, interactive) processes stay at high priority.
  Self-classifying: processes reveal their nature through behavior.

Edge Case:
  MLFQ is the basis for scheduling in Linux (Completely Fair Scheduler is a variation),
  Windows, and macOS.`,
        ascii: `Q1 (quantum=8):  P1 ──uses full 8ms──► demoted to Q2
Q2 (quantum=16): P1 ──uses full 16ms──► demoted to Q3
Q3 (FCFS):       P1 runs until completion

P2 enters Q1, uses only 3ms (I/O wait) ──► stays in Q1 (interactive, high priority)`,
      },

      {
        name: 'Dispatcher & Dispatch Latency [EXTRA]',
        body: `The DISPATCHER is the module that actually gives CPU control to the process selected by the scheduler.
It handles:
  - Context switching (save/restore registers)
  - Switching to user mode
  - Jumping to correct program counter in the new process

Dispatch Latency:
  Time taken by the dispatcher to stop one process and start another.
  This is PURE OVERHEAD — no useful work is done.
  Goal: keep dispatch latency as small as possible.

Scheduler vs Dispatcher:
  Scheduler: DECIDES which process runs next (policy).
  Dispatcher: EXECUTES that decision (mechanism).

Edge Case:
  Dispatch latency must be measured carefully — high latency ruins real-time systems.
  Linux dispatch latency target: < 1ms for real-time tasks.`,
      },

      {
        name: 'Starvation & Aging [EXTRA]',
        body: `Starvation: a process waits indefinitely because higher-priority processes keep preempting it.
Occurs in: Priority Scheduling, SJF (short jobs always preempt long ones).

Aging: solution to starvation.
  Gradually increase the priority of a process based on how long it has waited.
  Eventually its priority becomes high enough to get the CPU.

Example:
  Process P with priority 40 (low).
  Every 15 minutes of waiting, priority increases by 1.
  After 600 minutes → priority = 40 + 40 = 80 → now among highest priority → gets CPU.

Edge Case:
  Aging must be tuned carefully — too aggressive aging defeats priority scheduling purpose.
  MLFQ implements aging via periodic priority boosting.`,
      },
    ],

    formulas: [
      { label: 'Turnaround Time (TAT)',  formula: 'CT - AT' },
      { label: 'Waiting Time (WT)',      formula: 'TAT - BT  OR  Start Time - AT' },
      { label: 'Response Time',          formula: 'First CPU allocation time - AT' },
      { label: 'Avg Waiting Time',       formula: 'Sum of all WT / number of processes' },
      { label: 'Throughput',             formula: 'Number of processes completed / total time' },
      { label: 'CPU Utilization',        formula: '(CPU busy time / total time) × 100%' },
      { label: 'FCFS',                   formula: 'Non-preemptive. FIFO. Convoy effect.' },
      { label: 'SJF',                    formula: 'Non-preemptive. Min avg WT. Needs burst time in advance.' },
      { label: 'SRTF',                   formula: 'Preemptive SJF. Optimal avg WT.' },
      { label: 'RR',                     formula: 'Preemptive. Time quantum. Fair. Good response time.' },
      { label: 'Priority',               formula: 'Higher priority first. Starvation possible. Fix: Aging.' },
    ],

    freqTypes: [
      {
        type: 'Gantt Chart + WT/TAT calculation — FCFS',
        approach: 'Arrange by arrival time. Calculate CT, then TAT = CT-AT, WT = TAT-BT.',
        example: {
          q: 'Processes: P1(AT=0,BT=5), P2(AT=1,BT=3), P3(AT=2,BT=8), P4(AT=3,BT=2). FCFS. Find avg WT.',
          steps: [
            'Gantt: [P1:0-5][P2:5-8][P3:8-16][P4:16-18]',
            'CT:  P1=5, P2=8, P3=16, P4=18',
            'TAT: P1=5-0=5, P2=8-1=7, P3=16-2=14, P4=18-3=15',
            'WT:  P1=5-5=0, P2=7-3=4, P3=14-8=6, P4=15-2=13',
            'Avg WT = (0+4+6+13)/4 = 23/4 = 5.75',
          ],
          answer: 'Average Waiting Time = 5.75 units',
        },
      },
      {
        type: 'Round Robin calculation',
        approach: 'Simulate with queue. Track remaining burst. Process returns to queue after quantum.',
        example: {
          q: 'P1(BT=10), P2(BT=4), P3(BT=3), all AT=0. Quantum=3. Find avg TAT.',
          steps: [
            't=0: P1(rem=10), P2(rem=4), P3(rem=3). Run P1 for 3 → rem=7.',
            't=3: Run P2 for 3 → rem=1.',
            't=6: Run P3 for 3 → rem=0. P3 done. CT=9.',
            't=9: Run P1 for 3 → rem=4.',
            't=12: Run P2 for 1 → rem=0. P2 done. CT=13.',
            't=13: Run P1 for 3 → rem=1.',
            't=16: Run P1 for 1 → rem=0. P1 done. CT=17.',
            'TAT: P1=17, P2=13, P3=9. Avg = (17+13+9)/3 = 13.',
          ],
          answer: 'Average TAT = 13 units',
        },
      },
    ],
  },


  // ============================================================
  synchronization: {
    title: 'Process Synchronization',
    why: 'Synchronization prevents race conditions in concurrent programs. Critical section, mutex, semaphore, and classic problems are standard interview questions — understand the mechanism, not just the name.',

    concepts: [
      {
        name: 'Race Condition & Critical Section',
        body: `Race Condition: when two or more processes/threads access shared data concurrently
and the outcome depends on the ORDER of execution — unpredictable behavior.

Example:
  Thread 1 reads counter = 5.
  Thread 2 reads counter = 5.
  Thread 1 writes counter = 6 (incremented).
  Thread 2 writes counter = 6 (incremented).
  Expected: counter = 7. Actual: counter = 6 → lost update.

Critical Section: the part of code that accesses shared resources.
Only ONE process/thread should be in its critical section at a time.

Solution must satisfy 3 conditions:
  1. Mutual Exclusion  : only one in critical section at a time.
  2. Progress          : if no one in CS, a waiting process should get in (no deadlock).
  3. Bounded Waiting   : a process waiting to enter CS must get in within bounded time (no starvation).

Edge Case:
  A critical section can be as small as a single instruction (++counter in Java is NOT atomic — it's read+increment+write).
  Java's volatile only ensures visibility, NOT atomicity for compound operations.`,
        ascii: `Race Condition on counter (initial = 0):
Thread 1                    Thread 2
read counter (= 0)
                            read counter (= 0)
increment (= 1)
                            increment (= 1)
write counter = 1
                            write counter = 1  ← LOST INCREMENT!
Expected: 2. Got: 1.`,
      },

      {
        name: 'Mutex (Mutual Exclusion Lock)',
        body: `A mutex is a LOCK that ensures only ONE thread enters the critical section at a time.
Binary — either locked or unlocked.

acquire() / lock()   : if unlocked → lock it and enter. If locked → WAIT (block).
release() / unlock() : unlock, wake up one waiting thread.

Owner concept: the thread that locks a mutex MUST be the one to unlock it.
Non-recursive by default — a thread that tries to re-lock a mutex it holds → DEADLOCK.

Java: synchronized keyword / ReentrantLock class.

Edge Case:
  Priority Inversion: low-priority thread holds mutex, high-priority thread is blocked waiting.
  Fix: Priority Inheritance — temporarily boost the mutex-holding thread's priority.
  ReentrantLock in Java allows the SAME thread to lock again (reentrant) without deadlocking.`,
        code: `import java.util.concurrent.locks.ReentrantLock;

class Counter {
    private int count = 0;
    private final ReentrantLock lock = new ReentrantLock();

    public void increment() {
        lock.lock();                  // acquire mutex
        try {
            count++;                  // critical section
        } finally {
            lock.unlock();            // ALWAYS release in finally
        }
    }

    public int getCount() { return count; }
}

// Java synchronized (implicit mutex)
class SyncCounter {
    private int count = 0;

    public synchronized void increment() {
        count++;                      // only one thread at a time
    }
}`,
      },

      {
        name: 'Semaphore',
        body: `A semaphore is a synchronization variable with an INTEGER value.
Two atomic operations:
  wait(S)   / P(S): if S > 0 → decrement S. Else → BLOCK.
  signal(S) / V(S): increment S. Wake up one blocked process if any.

Binary Semaphore (0 or 1): behaves like a mutex. Value is 0 (locked) or 1 (unlocked).

Counting Semaphore: can be any non-negative integer.
  Initialized to N → allows N processes to use the resource simultaneously.
  Use case: database connection pool of size 10 → semaphore initialized to 10.

Difference from Mutex:
  Mutex: owner must release. Only locking thread can unlock.
  Semaphore: any thread can signal — no ownership concept.
  Semaphore can be used for SIGNALING between threads (one signals, another waits).

Edge Case:
  Semaphore does NOT prevent deadlock — incorrect usage can still deadlock.
  Semaphore is more general than mutex — can signal across threads.`,
        code: `import java.util.concurrent.Semaphore;

class DatabasePool {
    // Only 3 connections allowed simultaneously
    private final Semaphore semaphore = new Semaphore(3);

    public void useConnection(int threadId) throws InterruptedException {
        semaphore.acquire();              // wait(S) — blocks if S=0
        try {
            System.out.println("Thread " + threadId + " using connection");
            Thread.sleep(1000);           // simulate DB work
        } finally {
            semaphore.release();          // signal(S)
            System.out.println("Thread " + threadId + " released connection");
        }
    }
}`,
      },

      {
        name: 'Classic Problem 1 — Producer Consumer',
        body: `Producer creates items and puts them in a BOUNDED BUFFER.
Consumer takes items from the buffer.

Problem: Producer must wait if buffer is FULL. Consumer must wait if buffer is EMPTY.

Solution using 3 semaphores:
  mutex   = 1  : for mutual exclusion on buffer access
  empty   = N  : counts empty slots (initially all N slots empty)
  full    = 0  : counts filled slots (initially 0)

Producer: wait(empty) → wait(mutex) → add item → signal(mutex) → signal(full)
Consumer: wait(full)  → wait(mutex) → remove item → signal(mutex) → signal(empty)

Edge Case:
  Order matters: wait(empty) BEFORE wait(mutex) in producer (and vice versa in consumer).
  Reversing the order can cause DEADLOCK.`,
        ascii: `Buffer: [_][_][_][_][_]  (N=5 slots)
        empty=5, full=0

Producer adds item:
  wait(empty)=4, wait(mutex), [add item], signal(mutex), signal(full)=1

Consumer removes item:
  wait(full)=0, wait(mutex), [remove], signal(mutex), signal(empty)=5`,
        code: `import java.util.concurrent.*;

class ProducerConsumer {
    private final int N = 5;
    private final Semaphore mutex = new Semaphore(1);
    private final Semaphore empty = new Semaphore(N);  // N empty slots
    private final Semaphore full  = new Semaphore(0);  // 0 full slots
    private final int[] buffer = new int[N];
    private int in = 0, out = 0;

    void produce(int item) throws InterruptedException {
        empty.acquire();           // wait for empty slot
        mutex.acquire();           // lock buffer
        buffer[in] = item;
        in = (in + 1) % N;
        System.out.println("Produced: " + item);
        mutex.release();
        full.release();            // signal one more full slot
    }

    int consume() throws InterruptedException {
        full.acquire();            // wait for filled slot
        mutex.acquire();
        int item = buffer[out];
        out = (out + 1) % N;
        System.out.println("Consumed: " + item);
        mutex.release();
        empty.release();           // signal one more empty slot
        return item;
    }
}`,
      },

      {
        name: 'Classic Problem 2 — Dining Philosophers',
        body: `5 philosophers sit at a round table.
Between each pair: one fork (5 forks total).
To eat: philosopher needs BOTH left and right fork.
To think: philosopher needs no forks.

Deadlock scenario:
  All 5 philosophers pick up their LEFT fork simultaneously.
  All wait for RIGHT fork → circular wait → DEADLOCK.

Solutions:
  1. Allow at most 4 philosophers to sit at once (one always waits) → breaks circular wait.
  2. Odd philosophers pick LEFT first, even pick RIGHT first → breaks symmetry.
  3. Use a semaphore of value 4 to limit concurrent diners.
  4. Pick up BOTH forks atomically (in mutex) → no partial state.

Edge Case:
  Solution 2 (asymmetry) is the most commonly cited.
  Solution 4 (atomic pickup) is conceptually simplest but reduces concurrency.`,
        ascii: `    P0
   /  \\
F0    F1
|      |
P4    P1
|      |
F4    F2
   \\  /
    P3──F3──P2

Each Pi needs Fi and F(i+1)%5 to eat.
If all pick Fi simultaneously → DEADLOCK.`,
      },

      {
        name: 'Classic Problem 3 — Readers Writers',
        body: `Multiple readers can read shared data simultaneously — no conflict.
Writers need EXCLUSIVE access — no reader or writer can be present.

Problem variants:
  Readers preference: readers never wait as long as another reader is reading.
    Risk: writers may starve.
  Writers preference: writers get priority.
    Risk: readers may starve.
  Fair (no starvation): alternating access — neither starves.

Solution (readers preference):
  mutex     = 1  : protects readCount
  readWrite = 1  : exclusive access for writers

  Reader: lock(mutex), readCount++, if readCount==1 lock(readWrite), unlock(mutex)
          ... read ...
          lock(mutex), readCount--, if readCount==0 unlock(readWrite), unlock(mutex)

  Writer: lock(readWrite) → write → unlock(readWrite)

Edge Case:
  Java's ReadWriteLock implements this pattern natively.
  ReentrantReadWriteLock allows multiple concurrent readers, exclusive writer.`,
        code: `import java.util.concurrent.locks.*;

class SharedDatabase {
    private final ReadWriteLock rwLock = new ReentrantReadWriteLock();
    private int data = 0;

    public int read() {
        rwLock.readLock().lock();        // multiple readers allowed
        try {
            System.out.println("Reading: " + data);
            return data;
        } finally {
            rwLock.readLock().unlock();
        }
    }

    public void write(int val) {
        rwLock.writeLock().lock();       // exclusive — blocks all
        try {
            data = val;
            System.out.println("Written: " + data);
        } finally {
            rwLock.writeLock().unlock();
        }
    }
}`,
      },

      {
        name: 'Monitor [EXTRA]',
        body: `A monitor is a HIGH-LEVEL synchronization construct that wraps a class with:
  - Mutual exclusion built-in (only one thread inside the monitor at a time)
  - Condition variables for waiting and signaling

Advantage over semaphores:
  Semaphores require careful manual wait()/signal() placement — easy to get wrong.
  Monitors enforce mutual exclusion automatically — programmer only defines entry methods.

In Java: every object HAS a built-in monitor.
  synchronized method/block → uses the object's monitor.
  wait(), notify(), notifyAll() → condition variable operations inside monitor.

Condition variables:
  wait()      : release monitor lock and WAIT for condition.
  notify()    : wake up ONE waiting thread.
  notifyAll() : wake up ALL waiting threads.

Edge Case:
  Always call wait() inside a WHILE loop (not if) — spurious wakeups can occur.
  Spurious wakeup: thread wakes up without being notified — recheck condition.`,
        code: `class BoundedBuffer {
    private final int[] buffer;
    private int count, in, out;

    BoundedBuffer(int size) {
        buffer = new int[size];
        count = in = out = 0;
    }

    synchronized void produce(int item) throws InterruptedException {
        while (count == buffer.length)   // WHILE not IF — spurious wakeup safe
            wait();                       // release lock, wait for space
        buffer[in] = item;
        in = (in + 1) % buffer.length;
        count++;
        notifyAll();                      // wake waiting consumers
    }

    synchronized int consume() throws InterruptedException {
        while (count == 0)
            wait();                       // wait for items
        int item = buffer[out];
        out = (out + 1) % buffer.length;
        count--;
        notifyAll();                      // wake waiting producers
        return item;
    }
}`,
      },

      {
        name: 'Spin Lock & Lock-Free Concepts [EXTRA]',
        body: `Spin Lock: instead of blocking (going to sleep), a waiting thread SPINS in a loop checking if the lock is free.
  while (lock == LOCKED) { }   ← busy waiting
  lock = LOCKED;

When to use spin locks:
  When critical section is VERY SHORT — the spin time is less than the cost of context switch.
  Used in OS kernel (interrupt handlers, CPU scheduling code).

Disadvantage:
  Wastes CPU cycles during spinning.
  Bad for long waits — blocking mutex is better.

Lock-Free Programming:
  Use atomic CPU instructions (Compare-And-Swap / CAS) instead of locks.
  Java: AtomicInteger, AtomicReference, LongAdder.

CAS: compareAndSet(expected, newValue) — atomically: if current == expected, set to newValue, return true. Else return false.

Edge Case:
  ABA Problem: value changes A→B→A — CAS sees A and thinks nothing changed, but it did.
  Fix: AtomicStampedReference (adds a version stamp alongside value).`,
        code: `import java.util.concurrent.atomic.AtomicInteger;

class LockFreeCounter {
    private final AtomicInteger count = new AtomicInteger(0);

    public void increment() {
        count.incrementAndGet();      // atomic — no lock needed
    }

    // Manual CAS loop
    public void incrementCAS() {
        int expected, updated;
        do {
            expected = count.get();
            updated  = expected + 1;
        } while (!count.compareAndSet(expected, updated));
        // if another thread changed count between get() and CAS → retry
    }

    public int getCount() { return count.get(); }
}`,
      },
    ],

    formulas: [
      { label: 'Mutual Exclusion',       formula: 'Only 1 process in critical section at a time.' },
      { label: 'Progress',               formula: 'If CS empty, a waiting process must get in.' },
      { label: 'Bounded Waiting',        formula: 'Waiting time for CS entry is finite.' },
      { label: 'Mutex',                  formula: 'Binary lock. Owner must unlock. Blocks on contention.' },
      { label: 'Semaphore wait(S)',       formula: 'S>0: S--. S==0: block.' },
      { label: 'Semaphore signal(S)',     formula: 'S++. Wake one blocked process.' },
      { label: 'Monitor',                formula: 'Implicit mutex + condition variables. Java: synchronized + wait/notify.' },
      { label: 'Spin Lock',              formula: 'Busy wait. Good for very short CS. Wastes CPU on long waits.' },
      { label: 'CAS (Compare-And-Swap)', formula: 'Atomic: if current==expected, swap. Lock-free.' },
    ],

    freqTypes: [
      {
        type: 'Mutex vs Semaphore — difference',
        approach: 'Ownership, type, use case.',
        example: {
          q: 'What is the difference between a mutex and a semaphore?',
          steps: [
            'Mutex: binary (0/1). Only the OWNER thread can release. Used for mutual exclusion.',
            'Semaphore: integer (0 to N). Any thread can signal. Used for resource counting or signaling.',
            'Mutex = lock protecting a resource. Semaphore = counter controlling access slots.',
            'Java mutex: synchronized / ReentrantLock. Java semaphore: java.util.concurrent.Semaphore.',
          ],
          answer: 'Mutex = ownership-based binary lock. Semaphore = general integer counter for resources/signaling.',
        },
      },
      {
        type: 'Dining Philosophers — explain deadlock and one solution',
        approach: 'Describe circular wait. Give asymmetric solution.',
        example: {
          q: 'How does deadlock occur in Dining Philosophers and how do you solve it?',
          steps: [
            'All 5 pick left fork → all waiting for right fork → circular wait → deadlock.',
            'Solution 1: Allow only 4 philosophers to attempt eating simultaneously.',
            'Solution 2: Odd philosophers pick left first, even pick right first — breaks symmetry.',
            'Solution 3: Pick up both forks inside a synchronized block — atomic pickup.',
          ],
          answer: 'Deadlock from circular wait. Fix: asymmetric pickup order or limit concurrent diners.',
        },
      },
    ],
  },


  // ============================================================
  memory_management: {
    title: 'Memory Management',
    why: 'Memory management covers paging, segmentation, virtual memory, and page replacement algorithms — all with numerical questions. Expect Gantt-style page fault traces in interviews.',

    concepts: [
      {
        name: 'Memory Hierarchy & Basics',
        body: `Memory is organized in a hierarchy — faster = smaller = more expensive:
  Registers → Cache (L1/L2/L3) → RAM (Main Memory) → SSD/HDD (Secondary)

Main memory (RAM) is what the CPU directly accesses for executing programs.
OS manages RAM: decides which process gets how much, where, and handles conflicts.

Key concepts:
  Logical address  : address generated by CPU (virtual address seen by process)
  Physical address : actual address in RAM
  MMU (Memory Management Unit): hardware that translates logical → physical addresses

Every process sees a large, contiguous virtual address space (e.g., 0 to 4GB on 32-bit).
The OS + MMU map this virtual space to actual physical RAM frames.`,
        ascii: `Process sees:          Physical RAM:
[0x0000]               [Frame 0] ← OS kernel
[0x1000] ──► MMU ──►  [Frame 5] ← P1 code
[0x2000]               [Frame 2] ← P1 data
[0xFFFF]               [Frame 8] ← P2 code`,
      },

      {
        name: 'Contiguous Memory Allocation [EXTRA]',
        body: `Each process is allocated a SINGLE contiguous block of memory.
Simple but has serious fragmentation problems.

Fixed Partition:
  Memory divided into fixed-size partitions at boot time.
  Each process gets one partition.
  Internal Fragmentation: process smaller than partition → wasted space inside partition.

Variable Partition:
  Partitions created dynamically to fit each process exactly.
  External Fragmentation: free space exists but scattered in small non-contiguous chunks.

Allocation strategies for variable partition:
  First Fit  : allocate first hole that is big enough. Fast.
  Best Fit   : allocate smallest hole that fits. Minimum waste per allocation but creates tiny unusable holes.
  Worst Fit  : allocate largest hole. Leaves large remaining holes. Poor in practice.

Edge Case:
  External fragmentation is solved by COMPACTION (moving processes to create one large free block) — but expensive.
  Paging eliminates external fragmentation entirely.`,
        ascii: `External Fragmentation:
│ P1(20KB) │ FREE(10KB) │ P2(30KB) │ FREE(15KB) │ P3(10KB) │
Request for 20KB contiguous → FAILS (25KB free but scattered)

Internal Fragmentation (fixed partition of 50KB, process needs 35KB):
│ P1(35KB used) │ 15KB wasted │  ← 15KB internal fragmentation`,
      },

      {
        name: 'Paging',
        body: `Paging eliminates external fragmentation by dividing:
  Physical memory → fixed-size FRAMES
  Process memory  → fixed-size PAGES (same size as frame)

Page size = Frame size (typically 4KB).
Pages of a process can be placed in ANY available frame — non-contiguous in physical memory.
The process sees contiguous virtual memory — mapping is hidden by the OS.

Page Table: maps page number → frame number.
  Stored in kernel memory. Each process has its own page table.

Address Translation:
  Logical address = (page number, offset)
  Physical address = (frame number, offset)

Edge Case:
  Large page tables themselves take memory — e.g., 32-bit address space with 4KB pages = 1M entries.
  Solution: Multi-level paging, Inverted Page Table, or TLB.
  Paging introduces INTERNAL fragmentation — last page may not be fully used.`,
        ascii: `Logical Address: [Page#=2 | Offset=100]
                        │
                   Page Table
                 ┌────────────────┐
                 │ Page 0 → Frame 3│
                 │ Page 1 → Frame 7│
                 │ Page 2 → Frame 1│ ← look up page 2
                 └────────────────┘
                        │ frame = 1
Physical Address: [Frame#=1 | Offset=100]
→ Physical location = 1 × frame_size + 100`,
      },

      {
        name: 'TLB — Translation Lookaside Buffer [EXTRA]',
        body: `The page table is in RAM. Every memory access requires:
  1. Access page table in RAM (to find frame number) — 1 memory access
  2. Access actual data in RAM — 1 memory access
  = 2 memory accesses per instruction → too slow.

TLB: a fast hardware CACHE for page table entries.
  Hit ratio: ~99% of page table lookups are found in TLB.
  TLB Hit  : frame found in TLB → 1 memory access total (TLB + data).
  TLB Miss : not in TLB → access page table in RAM, update TLB → 2 memory accesses.

Effective Access Time (EAT):
  EAT = (TLB hit ratio × 1 memory access) + (TLB miss ratio × 2 memory accesses)
  With 99% hit, 100ns memory:
  EAT = 0.99 × 100 + 0.01 × 200 = 99 + 2 = 101ns ≈ 1% overhead

Edge Case:
  On context switch, TLB must be FLUSHED — otherwise old process's entries remain.
  Modern CPUs use ASIDs (Address Space IDs) in TLB entries to avoid full flush.`,
        ascii: `CPU generates logical address
        │
        ▼
   ┌─────────┐    Hit → frame number
   │   TLB   │ ─────────────────────► Physical RAM
   └─────────┘
        │ Miss
        ▼
   Page Table (in RAM) → frame number
        │
        ▼ (also update TLB)
   Physical RAM`,
      },

      {
        name: 'Segmentation',
        body: `Segmentation divides a process into LOGICAL segments based on program structure:
  Code segment, Data segment, Stack segment, Heap segment.

Each segment has: base address (start in physical memory) + limit (size).
Segment Table: maps segment number → (base, limit).

Logical address = (segment number, offset)
Physical address = base[segment] + offset (if offset < limit)

Advantages:
  Matches programmer's view of memory.
  Protection: different permissions per segment (code=read-only, data=read-write).

Disadvantages:
  External fragmentation (variable-sized segments).
  OS must manage free memory dynamically.

Edge Case:
  If offset >= limit → SEGMENTATION FAULT (memory access violation).
  Combined Segmentation + Paging (Intel x86): each segment is divided into pages.`,
        ascii: `Segment Table:
Seg 0 (code):  base=1000, limit=400
Seg 1 (data):  base=3000, limit=600
Seg 2 (stack): base=5000, limit=200

Logical: (seg=1, offset=100) → 3000+100=3100 ✓
Logical: (seg=0, offset=500) → offset 500 > limit 400 → SEGFAULT ✗`,
      },

      {
        name: 'Virtual Memory & Demand Paging',
        body: `Virtual Memory allows a process to use MORE memory than physically available RAM.
Not all pages need to be in RAM — only pages currently needed are loaded.

Demand Paging: pages are loaded into RAM only when ACCESSED (on demand).
  If page is in RAM → page table entry marked valid → normal access.
  If page is NOT in RAM → PAGE FAULT occurs.

Page Fault handling:
  1. CPU raises page fault exception.
  2. OS finds the page on disk.
  3. OS finds a free frame (or evicts a page using page replacement).
  4. Loads page from disk to frame.
  5. Updates page table entry.
  6. Restarts the interrupted instruction.

Edge Case:
  Page fault is EXPENSIVE — disk access takes milliseconds vs nanoseconds for RAM.
  If page fault rate is high → thrashing (process spends more time paging than executing).`,
        ascii: `Page Table entry:
┌──────────┬──────────────┬──────┐
│ Frame No │ Valid/Invalid│ Dirty│
├──────────┼──────────────┼──────┤
│    5     │    Valid     │  No  │  ← in RAM, can access
│    -     │   Invalid    │  -   │  ← NOT in RAM → PAGE FAULT on access
└──────────┴──────────────┴──────┘`,
      },

      {
        name: 'Page Replacement Algorithms',
        body: `When RAM is full and a new page is needed, OS must EVICT an existing page.
Goal: minimize page faults.

FIFO (First In First Out):
  Evict the page that has been in memory the LONGEST.
  Simple. May evict a heavily used page — poor performance.
  Belady's Anomaly: MORE frames can cause MORE page faults with FIFO.

Optimal (OPT):
  Evict the page that will NOT be used for the LONGEST future time.
  Theoretical best — minimum page faults.
  Cannot be implemented in practice (requires future knowledge).
  Used as benchmark.

LRU (Least Recently Used):
  Evict the page that was used LEAST RECENTLY (longest time since last access).
  Approximates Optimal using past behavior.
  Best practical algorithm.
  Implementation: use a linked list or hardware counter.

Edge Case:
  Belady's Anomaly occurs ONLY in FIFO — LRU and OPT are STACK algorithms (no anomaly).
  LRU requires tracking access time — expensive. Approximations used in practice (clock algorithm).`,
        ascii: `Reference String: 7,0,1,2,0,3,0,4,2,3 — Frames=3

FIFO trace:
  7: [7,-,-] fault   0: [7,0,-] fault   1: [7,0,1] fault
  2: [2,0,1] fault(evict 7)  0: hit     3: [2,3,1] fault(evict 0)
  0: [2,3,0] fault   4: [4,3,0] fault(evict 2) ...
  Total faults: 7

LRU trace (same string):
  Usually fewer faults — evicts least recently used each time.`,
      },

      {
        name: 'Thrashing [EXTRA]',
        body: `Thrashing: a process spends MORE time swapping pages in/out than actually executing.
Occurs when a process does not have enough frames for its working set.

Cause: too many processes in memory → each gets too few frames → high page fault rate
→ OS spends all time doing page replacements → CPU utilization drops → OS loads more processes
→ makes thrashing worse (vicious cycle).

Detection: CPU utilization drops despite high page fault rate.

Solutions:
  Working Set Model: give each process enough frames for its WORKING SET (pages actively used).
  Page Fault Frequency (PFF): monitor fault rate.
    Too high → give more frames.
    Too low  → take frames away.
  Reduce degree of multiprogramming: suspend some processes.

Edge Case:
  Thrashing is a system-wide condition — even a single process starved of frames can cause it.
  SSDs vs HDDs: thrashing is less painful on SSD but still significant.`,
      },

      {
        name: "Belady's Anomaly [EXTRA]",
        body: `Belady's Anomaly: for FIFO page replacement, giving a process MORE frames can result in MORE page faults.
Counterintuitive — more memory = worse performance.

Why does it happen?
  FIFO doesn't track usage frequency — it blindly evicts oldest page.
  More frames can change WHICH page gets evicted, sometimes evicting a more critical one.

Algorithms immune to Belady's Anomaly:
  OPT and LRU — because they are STACK algorithms.
  Stack property: pages in memory with n frames ⊆ pages with n+1 frames.
  FIFO does NOT have the stack property.

Edge Case:
  Knowing that FIFO has Belady's Anomaly is a standard interview question.
  LRU, OPT: more frames = fewer or equal page faults. Always.`,
      },
    ],

    formulas: [
      { label: 'Logical address (paging)',   formula: '(page number, offset). Page = logical / page_size.' },
      { label: 'Physical address',           formula: 'frame_number × frame_size + offset' },
      { label: 'Number of pages',            formula: 'process size / page size (round up)' },
      { label: 'Page table size',            formula: 'number of pages × entry size' },
      { label: 'EAT with TLB',              formula: 'hit_ratio × 1 + (1-hit_ratio) × 2 (memory accesses)' },
      { label: 'Internal fragmentation',     formula: 'partition size - process size (paging, fixed partition)' },
      { label: 'FIFO',                       formula: 'Evict oldest. Subject to Belady\'s Anomaly.' },
      { label: 'OPT',                        formula: 'Evict furthest future use. Optimal. Not implementable.' },
      { label: 'LRU',                        formula: 'Evict least recently used. Best practical. No Belady\'s.' },
    ],

    freqTypes: [
      {
        type: 'Page fault trace — FIFO',
        approach: 'Simulate frame slots. On miss, evict oldest (FIFO). Count faults.',
        example: {
          q: 'Reference string: 1,2,3,4,1,2,5,1,2,3,4,5. Frames=3. FIFO. Count page faults.',
          steps: [
            '1: [1,-,-] FAULT  2: [1,2,-] FAULT  3: [1,2,3] FAULT',
            '4: [4,2,3] FAULT (evict 1)  1: [4,1,3] FAULT (evict 2)  2: [4,1,2] FAULT (evict 3)',
            '5: [5,1,2] FAULT (evict 4)  1: HIT  2: HIT',
            '3: [5,3,2] FAULT (evict 1)  4: [5,3,4] FAULT (evict 2)  5: HIT',
            'Total faults: 9',
          ],
          answer: '9 page faults with FIFO, 3 frames.',
        },
      },
    ],
  },


  // ============================================================
  deadlock: {
    title: 'Deadlock',
    why: 'Deadlock is tested with the four conditions, Resource Allocation Graph, Banker\'s Algorithm, and handling strategies. Know all four — interviews ask you to detect and resolve deadlocks.',

    concepts: [
      {
        name: 'What is Deadlock?',
        body: `Deadlock is a situation where a SET OF PROCESSES are ALL waiting for resources
held by OTHER processes in the set — none can proceed.

Classic example:
  P1 holds Resource A, waits for Resource B.
  P2 holds Resource B, waits for Resource A.
  → Circular wait → neither can proceed → DEADLOCK.

Real-world analogy:
  Two cars on a narrow one-lane bridge from opposite directions.
  Each waits for the other to reverse. Neither moves → deadlock.`,
        ascii: `P1 ──holds──► R1        R2 ──held by──► P2
P1 ──wants──► R2        P2 ──wants──► R1

Circular: P1 → R2 → P2 → R1 → P1 → DEADLOCK`,
      },

      {
        name: 'Four Necessary Conditions (Coffman Conditions)',
        body: `ALL FOUR must hold simultaneously for deadlock to occur.
Removing ANY ONE prevents deadlock.

1. Mutual Exclusion:
   At least one resource must be held in non-sharable mode.
   Only one process at a time can use it.
   Example: printer, mutex lock.

2. Hold and Wait:
   A process is holding at least one resource AND waiting to acquire more.
   Example: P1 holds A, waits for B.

3. No Preemption:
   Resources cannot be forcibly taken from a process.
   A process only releases voluntarily.

4. Circular Wait:
   A circular chain of processes where each holds a resource
   needed by the next process in the chain.
   P1→R2→P2→R3→P3→R1→P1.

Edge Case:
  Circular wait is the NECESSARY condition that ties the others together.
  Deadlock prevention targets eliminating at least one condition.`,
        ascii: `All 4 present → DEADLOCK:
Mutual Exclusion: Printer used exclusively ✓
Hold and Wait: P1 holds Printer, wants Scanner ✓
No Preemption: Cannot snatch Printer from P1 ✓
Circular Wait: P1→Scanner→P2→Printer→P1 ✓`,
      },

      {
        name: 'Resource Allocation Graph (RAG) [EXTRA]',
        body: `A directed graph that represents the state of resource allocation.

Nodes:
  Circles  : processes (P1, P2, ...)
  Squares  : resource types (R1, R2, ...)
  Dots inside squares: resource instances

Edges:
  Request edge  : Pi → Rj  (process Pi is WAITING for resource Rj)
  Assignment edge: Rj → Pi  (resource Rj is HELD by process Pi)

Deadlock detection using RAG:
  If graph has NO CYCLE → NO deadlock.
  If graph has a CYCLE:
    Single instance per resource type → CYCLE = DEADLOCK.
    Multiple instances per resource type → CYCLE may or may not mean deadlock.

Edge Case:
  A cycle with multiple instances: need further analysis (like reduction/Banker's).
  Removing all nodes that CAN complete (not in cycle) — if remaining has cycle → deadlock.`,
        ascii: `RAG with deadlock:
  P1 ──request──► R1 ──assigned──► P2
  P2 ──request──► R2 ──assigned──► P1
  Cycle: P1→R1→P2→R2→P1 → DEADLOCK (single instance each)

RAG without deadlock:
  P1 ──request──► R1 (2 instances) ──one assigned──► P2
  P3 ──holds──► R1 (will release)
  Cycle exists but P3 can complete → release → P1 gets resource → no deadlock`,
      },

      {
        name: 'Deadlock Prevention',
        body: `Prevent deadlock by ensuring at least one Coffman condition NEVER holds.

1. Prevent Mutual Exclusion:
   Make resources sharable if possible (read-only files).
   Cannot always be done — some resources are inherently non-sharable.

2. Prevent Hold and Wait:
   Process must request ALL resources before starting — atomic request.
   Or: process must release all held resources before requesting new ones.
   Downside: low resource utilization, starvation possible.

3. Allow Preemption:
   If process can't get all resources → preempt its held resources.
   Saves preempted resources → given to waiting process.
   Downside: rollback of partially completed work.

4. Prevent Circular Wait:
   Impose a TOTAL ORDERING on resource types.
   Processes must request resources in INCREASING order of type number.
   Example: always acquire R1 before R2 before R3.
   If P1 needs R3 and R1, it must acquire R1 first.

Edge Case:
   Preventing circular wait (method 4) is most practical — imposes ordering discipline.
   Method 2 (request all upfront) leads to poor utilization — process holds R5 for hours even if it needs it only at the end.`,
      },

      {
        name: 'Deadlock Avoidance — Banker\'s Algorithm',
        body: `Avoidance: dynamically check if granting a resource request leads to an UNSAFE state.
Only grant request if resulting state is SAFE.

Safe State: an ordering of all processes exists such that each can complete using available resources + resources released by processes that finish before it.

Banker's Algorithm (Dijkstra):
  Data structures:
    Available[m]       : available instances of each resource type
    Max[n][m]          : max demand of each process
    Allocation[n][m]   : currently allocated
    Need[n][m]         : remaining need = Max - Allocation

  Safety Algorithm:
    Work = Available. Finish[i] = false for all i.
    Find process Pi where: Finish[i]=false AND Need[i] <= Work.
    If found: Work = Work + Allocation[i]. Finish[i] = true. Repeat.
    If all Finish[i]=true → SAFE STATE.

  Resource Request Algorithm:
    If Request[i] <= Need[i] AND Request[i] <= Available:
      Tentatively allocate. Run safety algorithm.
      If safe → grant. Else → rollback, make process wait.

Edge Case:
  Banker's is conservative — may deny requests even if deadlock wouldn't actually occur.
  Requires knowing maximum demand in advance — not always practical.
  O(n²×m) per request — expensive for large systems.`,
        ascii: `State (n=3 processes, m=2 resources A,B):
         Max    Alloc   Need    Available
P0:     [7,5]  [0,1]  [7,4]   A=3, B=3
P1:     [3,2]  [2,0]  [1,2]
P2:     [9,0]  [3,0]  [6,0]

Safety check:
  Work=[3,3]. P1 needs [1,2] ≤ [3,3] → run P1. Work=[3,3]+[2,0]=[5,3].
  P0 needs [7,4] > [5,3] → skip.
  P2 needs [6,0] > [5,3] → skip.
  No more processes can run → UNSAFE STATE → no process can complete → DEADLOCK risk.

  (In this example, the initial allocation leads to unsafe state.)`,
      },

      {
        name: 'Deadlock Detection & Recovery',
        body: `Allow deadlock to occur, then DETECT and RECOVER.

Detection:
  Maintain RAG or Wait-for Graph (only processes — edges show P waiting for P).
  Periodically run cycle detection algorithm.
  If cycle found → deadlock detected.

Wait-for Graph: derived from RAG by collapsing resource nodes.
  Edge Pi → Pj means Pi is waiting for a resource held by Pj.
  Cycle in wait-for graph → deadlock.

Recovery options:
  1. Process Termination:
     Abort all deadlocked processes (drastic).
     Abort one process at a time until cycle broken (costly — each abort requires rerunning detection).
     Selection criteria: priority, resources held, time executed, amount left.

  2. Resource Preemption:
     Select a victim process. Take its resources. Roll it back to a safe state.
     Starvation risk: same process may always be selected as victim → add rollback count to selection criteria.

Ostrich Algorithm [EXTRA]:
  Pretend deadlock doesn't exist. Do nothing.
  Used by UNIX and Windows for certain deadlocks — recovery is left to the user (kill the program).
  Justified when deadlock is very rare and prevention/avoidance cost is too high.

Edge Case:
  Most general-purpose OS use the Ostrich algorithm — deadlocks in user space are the application's problem.
  Database systems use deadlock detection + victim selection (transaction rollback) actively.`,
        ascii: `Wait-for Graph:
P1 ──► P2 ──► P3
              │
              ▼
              P1   ← cycle: P1→P2→P3→P1 → DEADLOCK

Recovery: abort P2 (lowest priority) → cycle broken → P1 and P3 can proceed`,
      },
    ],

    formulas: [
      { label: 'Coffman Condition 1',    formula: 'Mutual Exclusion — resource non-sharable' },
      { label: 'Coffman Condition 2',    formula: 'Hold and Wait — holds one, waits for more' },
      { label: 'Coffman Condition 3',    formula: 'No Preemption — cannot take resource forcibly' },
      { label: 'Coffman Condition 4',    formula: 'Circular Wait — circular chain of waiting' },
      { label: 'RAG cycle (1 instance)', formula: 'Cycle = Deadlock' },
      { label: 'RAG cycle (N instances)',formula: 'Cycle = Possible deadlock, need Banker\'s check' },
      { label: 'Banker\'s Need',         formula: 'Need[i] = Max[i] - Allocation[i]' },
      { label: 'Safe state',             formula: 'Exists ordering where all processes can complete' },
    ],

    freqTypes: [
      {
        type: 'Banker\'s Algorithm — safety check',
        approach: 'Compute Need. Simulate with Work = Available. Find safe sequence.',
        example: {
          q: 'Is the state safe? Processes P0-P2, resources A,B,C. Available=[3,3,2]. Alloc: P0[0,1,0],P1[2,0,0],P2[3,0,2]. Max: P0[7,5,3],P1[3,2,2],P2[9,0,2].',
          steps: [
            'Need: P0=[7,4,3], P1=[1,2,2], P2=[6,0,0]. Work=[3,3,2].',
            'P1 needs [1,2,2] ≤ [3,3,2] ✓ → run P1. Work=[3,3,2]+[2,0,0]=[5,3,2].',
            'P0 needs [7,4,3] > [5,3,2] → skip. P2 needs [6,0,0] > [5,3,2] → skip.',
            'No more can run. Not all finished → UNSAFE. (Or with different numbers — trace through to safe sequence P1→P0→P2.)',
          ],
          answer: 'Run safety algorithm step by step. If all finish → SAFE. Else UNSAFE.',
        },
      },
    ],
  },


  // ============================================================
  file_system: {
    title: 'File System',
    why: 'File systems are not in the basic roadmap but appear in advanced OS interviews. File allocation methods, directory structures, inodes, and free space management are frequently tested at product companies.',

    concepts: [
      {
        name: 'What is a File System? [EXTRA — fully added]',
        body: `A file system is the OS component that manages how data is stored, organized, and retrieved on storage devices.

It provides:
  - Naming: human-readable names for files
  - Organization: directories, subdirectories
  - Access control: permissions (read, write, execute)
  - Space management: track used and free blocks
  - Data integrity: consistency on crash/power failure

Common file systems:
  Windows : NTFS (primary), FAT32 (USB drives)
  Linux   : ext4 (primary), XFS, Btrfs
  macOS   : APFS

File attributes (metadata):
  Name, type, size, permissions, owner, timestamps (created/modified/accessed), location on disk.

Edge Case:
  The file system is a software abstraction — the actual storage is raw blocks on disk.
  Mounting: attaching a file system to a directory in the existing tree.`,
      },

      {
        name: 'Directory Structure [EXTRA — fully added]',
        body: `A directory maps file names to file metadata (or file control blocks).

Types of directory structures:

Single-Level: one directory for all files on the system.
  Problem: naming conflicts (two users can't have file named "resume.pdf").

Two-Level: separate directory per user.
  Solves naming conflict. Users isolated.
  Problem: no sharing between users.

Tree-Structured: hierarchical — directories contain files and subdirectories.
  Most common — used by Windows, Linux, macOS.
  Absolute path: /home/vishnu/projects/app.java
  Relative path: ../projects/app.java

Acyclic Graph Directory: allows SHARING — a file can appear in multiple directories.
  Implemented via hard links (same inode) or soft links (symbolic links).
  Problem: when original file deleted, dangling link remains (for soft links).

General Graph Directory: allows cycles.
  Risk: infinite loops during traversal. Must detect cycles.
  Rare — avoided in practice.

Edge Case:
  Hard link: same file (same inode), different name. File deleted only when ALL hard links removed.
  Soft link (symlink): a file that points to another file by path. Breaks if target is deleted.`,
        ascii: `Tree-Structured Directory:
/
├── home/
│   ├── vishnu/
│   │   ├── projects/
│   │   │   └── app.java
│   │   └── resume.pdf
│   └── alice/
│       └── notes.txt
├── etc/
└── var/`,
      },

      {
        name: 'File Allocation Methods [EXTRA — fully added]',
        body: `How file data is stored in disk blocks.

1. Contiguous Allocation:
   File occupies contiguous blocks on disk.
   Pros: simple, fast sequential access, fast random access (block N = start + N).
   Cons: external fragmentation. File size must be known at creation. Difficult to grow.
   Used by: early file systems, CD-ROM.

2. Linked Allocation:
   File = linked list of disk blocks. Each block has a pointer to the next block.
   Pros: no external fragmentation. File can grow easily.
   Cons: SLOW random access (must traverse links). Pointer space overhead. One bad block → entire file lost.
   FAT (File Allocation Table): keeps the linked list in a separate table in memory → fast traversal.

3. Indexed Allocation:
   One INDEX BLOCK per file — stores pointers to all data blocks of the file.
   Pros: fast random access (go directly to index block, then to data block). No external fragmentation.
   Cons: index block overhead. For small files, index block wastes space. For large files, one index block may not be enough.
   UNIX inode: multi-level indexed allocation.

Edge Case:
  Large file in indexed allocation → use multi-level index (indirect blocks).
  inode: direct blocks (12) + single indirect + double indirect + triple indirect → supports huge files.`,
        ascii: `Contiguous:  [D][D][D][D] ← 4 consecutive blocks

Linked:      [D|•] → [D|•] → [D|•] → [D|NULL]
             Random access = O(n)

Indexed:     Index Block: [ptr1][ptr2][ptr3]
                              │      │      │
                             [D]    [D]    [D]
             Random access = O(1) — go to index, then data`,
      },

      {
        name: 'Free Space Management [EXTRA — fully added]',
        body: `OS must track which disk blocks are FREE so it can allocate them to new files.

1. Bit Vector (Bitmap):
   One bit per block. 0 = free, 1 = used.
   Simple, efficient to find contiguous free blocks.
   Problem: large disk → large bitmap (1TB disk with 4KB blocks = 256MB bitmap).

2. Linked List (Free List):
   Link all free blocks together.
   Traverse to find free block.
   Simple but slow — traversal required.

3. Grouping:
   First free block stores addresses of n free blocks.
   Last of those stores addresses of next n free blocks. Chain of groups.
   Faster than pure linked list.

4. Counting:
   Store (first_free_block, count) pairs.
   Efficient when free blocks are contiguous (after file deletion).

Edge Case:
  Bitmap is standard in modern file systems (ext4, NTFS).
  Bitmap is cached in memory for fast access — written to disk periodically and on unmount.`,
        ascii: `Bitmap (8 blocks):
Block:  0  1  2  3  4  5  6  7
Bit:    1  1  0  1  0  0  1  0
        used  free  used  free free  used  free
Free blocks: 2, 4, 5, 7`,
      },

      {
        name: 'Inode (Index Node) [EXTRA — fully added]',
        body: `An inode is the data structure that represents a file in UNIX/Linux file systems (ext4).
Every file has exactly ONE inode. Directories are just files mapping names to inode numbers.

Inode stores (file METADATA):
  File type (regular, directory, symlink)
  Permissions (rwxrwxrwx)
  Owner UID, Group GID
  File size
  Timestamps (access, modify, change)
  Link count (number of hard links)
  Pointers to data blocks (not the file name!)

File name is stored in the DIRECTORY — not in the inode.
Directory entry: (filename → inode number).

Multi-level block pointers in inode:
  12 direct block pointers        → small files
  1 single indirect pointer       → points to block of pointers
  1 double indirect pointer       → pointer → pointers → data
  1 triple indirect pointer       → pointer → pointer → pointers → data

Edge Case:
  Deleting a file: removes directory entry (name→inode), decrements inode link count.
  Inode (and data blocks) freed only when link count reaches ZERO.
  This is why you can have a file open in a process while its directory entry is deleted — it stays until closed.`,
        ascii: `Directory entry: "app.java" → inode #1042

Inode #1042:
┌──────────────────────────────────────┐
│ size: 4096                           │
│ permissions: rw-r--r--              │
│ owner: vishnu                        │
│ blocks: [direct: 5,7,9], [indir: 12]│
└──────────────────────────────────────┘
       │          │    │
    block 5    block 7  block 9  ← actual file data`,
      },
    ],

    formulas: [
      { label: 'Contiguous allocation random access', formula: 'O(1): start_block + block_number' },
      { label: 'Linked allocation random access',     formula: 'O(n): must traverse n pointers' },
      { label: 'Indexed allocation random access',    formula: 'O(1): index_block → data_block' },
      { label: 'Bitmap size',                         formula: 'total_blocks / 8 bytes' },
      { label: 'Inode direct blocks (ext4)',          formula: '12 direct + 1 indirect + 1 double + 1 triple' },
      { label: 'Hard link',                           formula: 'Same inode, different name. File lives until all links gone.' },
      { label: 'Soft link (symlink)',                 formula: 'Points to path. Breaks if target deleted.' },
    ],

    freqTypes: [
      {
        type: 'File allocation method comparison',
        approach: 'Compare contiguous/linked/indexed on sequential access, random access, fragmentation, growth.',
        example: {
          q: 'Which file allocation method is best for random access? Which for sequential? Why?',
          steps: [
            'Random access: Indexed wins — go directly to index block, then data. O(1).',
            'Sequential access: Contiguous wins — blocks are adjacent on disk. Minimal seek time.',
            'Linked is worst for random — O(n) traversal. FAT partially fixes this with in-memory table.',
            'Growth flexibility: Linked > Indexed > Contiguous.',
            'Fragmentation: Contiguous → external. Linked/Indexed → none (but internal possible).',
          ],
          answer: 'Random → Indexed. Sequential → Contiguous. Growth → Linked/Indexed. Modern OS: indexed (inode).',
        },
      },
      {
        type: 'What is an inode? What does it NOT contain?',
        approach: 'Inode = metadata + block pointers. Does NOT contain filename.',
        example: {
          q: 'What information is stored in an inode? What is NOT stored?',
          steps: [
            'Stored: size, permissions, owner, timestamps, link count, block pointers.',
            'NOT stored: filename. The filename is in the directory entry, not the inode.',
            'This allows hard links — multiple directory entries (names) pointing to same inode.',
          ],
          answer: 'Inode stores all metadata + data block pointers. Filename is in the directory, not the inode.',
        },
      },
    ],
  },



// ============================================================
// ADD INSIDE SUBJECT_CONTENT = { ... }
// CN keys: osi_tcpip | transport_layer | application_layer |
//          ip_addressing | routing
//
// EXTRAS ADDED (beyond the roadmap txt):
//   osi_tcpip         → Encapsulation/Decapsulation detail,
//                       PDU names per layer, OSI vs TCP/IP comparison
//   transport_layer   → Port numbers, Socket concept,
//                       Multiplexing/Demultiplexing,
//                       TCP congestion control (slow start, AIMD),
//                       UDP use cases in depth
//   application_layer → SSL/TLS (how HTTPS works step by step),
//                       ARP, ICMP, Ping, Traceroute
//   ip_addressing     → IPv4 vs IPv6, Classful vs CIDR,
//                       Subnetting with worked example,
//                       Private vs Public IP, Loopback
//   routing           → Distance Vector vs Link State detail,
//                       RIP, OSPF, BGP overview,
//                       ARP in routing context,
//                       Switching vs Routing distinction
// ============================================================

};
