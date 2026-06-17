export const OS_CONTENT = {

  // ============================================================
  // 1. OS BASICS
  // ============================================================
  os_basics: {
    title: 'OS Basics',
    why: 'The foundation of every OS interview. You must explain what an OS does, why it exists, what the kernel is, how system calls work, and the different types of OS. Every subsequent OS topic builds on this.',
    concepts: [
      {
        name: 'What is an Operating System?',
        body: `An Operating System (OS) is system software that acts as an intermediary between user applications and the computer hardware.

Think of the OS as a hotel manager:
  The guests (applications) don't directly manage the kitchen, housekeeping, or electricity.
  The manager (OS) allocates rooms (memory), schedules services (CPU), and controls access (security).

Without an OS:
  Every application would need to contain its own disk driver, memory allocator, and I/O code.
  Two programs running simultaneously would clash over the same hardware.
  There would be no protection — any program could corrupt another's memory.

What the OS provides:
  Process management:  create, schedule, suspend, and terminate programs
  Memory management:   allocate and protect memory for each process
  File system:         store and organize data as files and directories
  I/O management:      abstract hardware differences behind a common API
  Security:            user authentication, permissions, access control
  Networking:          socket management, protocol stack
  Inter-process communication: pipes, message queues, shared memory`,
        ascii: `Hardware-Software Stack:
┌──────────────────────────────────────────────┐
│  User Applications (Browser, IDE, Game, etc) │
├──────────────────────────────────────────────┤
│           System Libraries (libc, JDK)       │
├──────────────────────────────────────────────┤
│            Operating System Kernel           │
│   Scheduler │ Memory Mgr │ FS │ I/O │ Net   │
├──────────────────────────────────────────────┤
│    Hardware: CPU, RAM, Disk, NIC, GPU        │
└──────────────────────────────────────────────┘

OS = resource manager + hardware abstractor + security enforcer`,
      },
      {
        name: 'Kernel — The Heart of the OS',
        body: `The kernel is the CORE component of the OS. It runs in privileged mode (kernel mode) with unrestricted access to all hardware.

Kernel responsibilities:
  Process scheduling:    decide which process gets the CPU and for how long
  Memory management:     translate virtual addresses to physical, manage page tables
  Device drivers:        abstract hardware — same read() call works for disk, USB, network
  System call handling:  respond when applications request OS services
  Interrupt handling:    respond to hardware events (keyboard press, disk I/O complete)
  File system:           manage how data is organized on persistent storage

User mode vs Kernel mode:
  User mode:    where applications run. Cannot directly touch hardware or kernel memory.
                If an application crashes, only that process dies — others are unaffected.
  Kernel mode:  where the OS runs. Full hardware access. A bug here can crash the entire system.
  Mode switch:  triggered by system calls, interrupts, or exceptions.

Types of Kernels:
  Monolithic kernel:  all OS services (scheduler, FS, drivers) run in kernel space together.
                      Fast (no IPC overhead between components) but large.
                      Example: Linux kernel.
  Microkernel:        only the bare minimum in kernel space (IPC, basic scheduling).
                      Everything else (device drivers, file systems) runs in user space.
                      More stable (driver crash doesn't crash kernel) but slower IPC.
                      Example: Minix, QNX, L4.
  Hybrid kernel:      monolithic kernel with some microkernel benefits.
                      Example: Windows NT kernel, macOS XNU.
  Exokernel:          minimal abstraction — applications manage hardware resources directly.
                      Research systems, not widely deployed.`,
        ascii: `Monolithic Kernel (Linux):        Microkernel (Minix):
┌────────────────────────────┐   ┌──────────────────────────┐
│        User Space          │   │        User Space         │
│      Applications          │   │  Apps + File Sys + Drivers│
├────────────────────────────┤   ├──────────────────────────┤
│      Kernel Space          │   │     Kernel Space (tiny)  │
│  Scheduler + Memory Mgr    │   │   IPC + Basic Scheduling │
│  File System + Drivers     │   │   (no drivers, no FS)    │
│  Networking + IPC          │   └──────────────────────────┘
└────────────────────────────┘   
Fast but one driver bug can       Stable but user-kernel switches
crash the whole kernel            for every driver call = slower`,
      },
      {
        name: 'System Calls',
        body: `A system call is the ONLY way a user-mode application can request a service from the kernel.

Why is this needed?
  Applications in user mode cannot directly access hardware or kernel memory.
  To read a file, allocate memory, or create a new process, the application must ASK the kernel via a system call.

System call mechanism:
  1. Application places the system call number and arguments in CPU registers
  2. Executes a special CPU instruction (INT 0x80 on x86, SYSCALL on x86-64)
  3. CPU switches from user mode to kernel mode (this is called a trap or mode switch)
  4. Kernel reads the system call number, executes the requested service
  5. Kernel places return value in register, switches back to user mode
  6. Application continues from where it left off

Cost of system calls:
  Each system call involves a mode switch (expensive — cache flushed, registers saved).
  High-performance systems minimize system calls using techniques like mmap, vDSO, io_uring.

System call categories:
  Process control:     fork(), exec(), exit(), wait(), getpid(), kill()
  File management:     open(), read(), write(), close(), lseek(), stat()
  Device management:   ioctl(), read(), write() (same API as files!)
  Memory management:   mmap(), brk(), mprotect()
  Information:         getpid(), gettime(), uname()
  Communication:       pipe(), socket(), send(), recv(), shmget()`,
        ascii: `System Call Flow: read("data.txt")

 User Space         Mode Switch        Kernel Space
 ──────────────     ──────────         ───────────────
 app calls read()
 ──────────────────────────────►  trap instruction
                                      kernel receives
                                      call number = 0
                                      looks up: sys_read
                                      reads from disk
                                      copies data to
                                      user buffer
 ◄─────────────────────────────── returns bytes read
 app continues
 
 The application NEVER directly touched the disk.
 The kernel did it on its behalf.`,
      },
      {
        name: 'Types of Operating Systems',
        body: `Batch OS:
  Jobs collected and submitted as a batch. No interaction during execution.
  CPU busy all the time — no idle waiting for user input.
  Problem: long jobs delay everything behind them. No prioritization.
  Example: early IBM mainframes processing payroll overnight.

Multiprogramming OS:
  Multiple jobs loaded in memory simultaneously.
  When one job waits for I/O, another job uses the CPU.
  CPU utilization improves dramatically.
  No time-sharing — still no user interaction mid-execution.

Time-Sharing (Multitasking) OS:
  Multiple users share CPU by rapid switching (time slices, typically 10–100ms).
  Each user gets the ILLUSION of a dedicated machine.
  Response time is the goal (not throughput).
  Example: Unix, Linux, Windows, macOS.

Real-Time OS (RTOS):
  Must respond to events within a GUARANTEED DEADLINE.
  Hard RTOS: missing a deadline = system failure (aircraft controls, medical devices).
  Soft RTOS: best effort — occasional misses tolerable (video streaming, audio).
  Example: FreeRTOS, VxWorks, QNX.

Distributed OS:
  Manages a collection of physically separate machines as a single system.
  Users and applications don't know WHICH machine executes their request.
  Example: Google's Borg, Kubernetes at OS level.

Embedded OS:
  Designed for specific hardware with limited resources.
  Small footprint, deterministic behavior, no unnecessary features.
  Example: FreeRTOS (IoT devices), Android (smartphones — heavily modified Linux).`,
      },
      {
        name: 'Interrupts and Exceptions',
        body: `The OS doesn't constantly poll devices. Instead, devices INTERRUPT the CPU when they need attention.

Interrupt: asynchronous signal from hardware to the CPU.
  Hardware interrupt: keyboard press, disk I/O complete, network packet arrived.
  Timer interrupt: periodic clock tick — used by scheduler to enforce time slices.

Exception: synchronous event triggered by the CPU itself during instruction execution.
  Division by zero, invalid memory access (segfault), undefined instruction.
  The OS handles exceptions via exception handlers (signal delivery to processes).

Interrupt handling flow:
  1. Hardware raises interrupt line
  2. CPU finishes current instruction, acknowledges interrupt
  3. CPU saves current program counter + registers (context)
  4. CPU jumps to Interrupt Service Routine (ISR) — the kernel's handler
  5. ISR services the interrupt (reads keyboard buffer, completes I/O, etc.)
  6. CPU restores saved context and resumes interrupted process

Interrupt Vector Table (IVT):
  An array in memory mapping interrupt numbers to their ISR addresses.
  INT 0 → division by zero handler address
  INT 14 → page fault handler address
  INT 33 → keyboard handler address`,
        ascii: `Timeline during an interrupt:

  Process A running:  [====executing====]
  Keyboard pressed:                      ← interrupt signal
  CPU acknowledges:                      [save context]
  OS ISR runs:                                          [reads keyboard, stores char]
  ISR finishes:                                                                       [restore context]
  Process A resumes:                                                                               [====continues====]

  Process A had NO IDEA an interrupt happened — transparent preemption`,
      },
    ],
    formulas: [
      { label: 'Mode switch cost', formula: 'Each system call: save/restore registers + TLB flush = hundreds of nanoseconds' },
      { label: 'Interrupt latency', formula: 'Time from interrupt signal to ISR execution: typically 1–10 microseconds' },
    ],
    freqTypes: [
      {
        type: 'Difference between user mode and kernel mode',
        approach: 'Privilege levels, hardware access, and crash isolation.',
        example: {
          q: 'Why does the OS need two modes of CPU operation?',
          steps: [
            'User mode: restricted — applications cannot directly access hardware or kernel memory',
            'Kernel mode: privileged — full access to all hardware and memory',
            'Without this separation, any buggy application could corrupt the OS or other processes',
            'Mode switch happens through system calls (controlled entry) or interrupts',
          ],
          answer: 'Two modes provide protection and isolation. User code runs safely restricted; OS runs privileged.',
        },
      },
      {
        type: 'What happens when you press a key on the keyboard?',
        approach: 'Trace the interrupt path from hardware through OS to application.',
        example: {
          q: 'Describe the full path of a keyboard keypress reaching a text editor.',
          steps: [
            'Key pressed → keyboard controller generates an interrupt signal',
            'CPU saves current context, switches to kernel mode',
            'Keyboard ISR reads the key code from the keyboard buffer',
            'OS stores the character in a kernel input buffer',
            'If a process is waiting (read() syscall blocked), OS marks it ready',
            'Scheduler runs the text editor process, which reads from the buffer',
            'Character appears on screen',
          ],
          answer: 'Hardware interrupt → ISR → kernel buffer → process woken up → application reads character.',
        },
      },
    ],
  },


  // ============================================================
  // 2. PROCESSES & THREADS
  // ============================================================
  process_thread: {
    title: 'Processes & Threads',
    why: 'The most-asked OS topic. PCB, process states, context switching, threads vs processes, zombie/orphan processes — every interview from TCS to Google covers these in depth.',
    concepts: [
      {
        name: 'What is a Process?',
        body: `A process is a PROGRAM IN EXECUTION — an active, dynamic entity.

A program is a static file on disk (bytes of instructions). 
When the OS loads and starts executing it, it becomes a process — alive, consuming resources.

The same program can create multiple independent processes:
  Open 3 Chrome windows → 3 Chrome processes, each with its own memory.

What a process owns (its context):
  Code segment:      read-only compiled instructions of the program
  Data segment:      global variables and static variables
  Heap:              dynamically allocated memory (new / malloc at runtime)
  Stack:             function call frames, local variables, return addresses
  CPU registers:     current register values including Program Counter (PC)
  File descriptors:  handles to open files, sockets, pipes
  Environment:       environment variables, working directory

Key property: ISOLATION
  The OS uses virtual memory to give each process its own address space.
  Process A CANNOT read or write Process B's memory (without explicit sharing).
  If Process A crashes, Process B is unaffected.

Real-world analogy:
  Recipe (code on disk) = program.
  Chef cooking the recipe = process (active execution consuming ingredients/resources).
  Two chefs cooking the same recipe = two INDEPENDENT processes with separate state.`,
        ascii: `Process Virtual Address Space:
┌─────────────────────────────┐  ← High address (e.g., 0xFFFF…)
│      Command-line args      │
│      Environment vars       │
├─────────────────────────────┤
│           Stack             │  grows ↓ downward
│  local vars, return addrs,  │
│  function parameters        │
│             ↓               │
│        (free space)         │
│             ↑               │
│           Heap              │  grows ↑ upward
│  new, malloc, dynamic data  │
├─────────────────────────────┤
│     BSS segment (zero'd)    │  uninitialized global vars
│     Data segment            │  initialized global/static vars
├─────────────────────────────┤
│     Code / Text segment     │  read-only, executable instructions
└─────────────────────────────┘  ← Low address (e.g., 0x0040…)`,
      },
      {
        name: 'Process Control Block (PCB)',
        body: `The Process Control Block (PCB) is the OS data structure that COMPLETELY REPRESENTS a process.

One PCB exists per process. It is created when the process is born and destroyed when it exits.
It lives in kernel memory — user processes cannot access or tamper with it.

From the OS's perspective, THE PCB IS THE PROCESS. Without a PCB, the process doesn't exist.

PCB fields (detailed):
  Process ID (PID):         unique integer identifier for this process
  Process State:            New / Ready / Running / Waiting / Terminated
  Program Counter (PC):     address of the NEXT instruction to execute
  CPU Registers:            values of all CPU registers (AX, BX, SP, BP, flags, etc.)
                            CRITICAL: saved here on context switch, restored when resumed
  Scheduling info:          priority level, arrival time, CPU burst estimates, scheduling queue pointers
  Memory management info:   page table base address (CR3 on x86), memory limits, segment info
  I/O status:               list of open file descriptors, pending I/O operations, I/O device list
  Accounting info:          CPU time consumed, wall clock time, memory high watermark
  Parent PID (PPID):        PID of the parent process that fork()ed this process
  List of child PIDs:       all child processes spawned by this process
  Signal handlers:          pointers to user-defined signal handling functions

Why every field matters:
  Without PC + Registers: can't resume process from where it left off
  Without Memory info: can't access correct virtual→physical mapping
  Without I/O status: process would lose track of open files on resume`,
        ascii: `PCB structure in memory:
┌──────────────────────────────────────────┐
│  PID:              1042                  │
│  PPID:             1001                  │
│  State:            Running               │
│  Program Counter:  0x00400A8C            │  ← next instruction
│  Stack Pointer:    0x7FFE9800            │
│  Registers:        EAX=0, EBX=5, ECX=12 │  ← all saved on switch
│  Priority:         80 (normal)           │
│  Page table base:  0x1A3C0000           │  ← virtual→physical map
│  Open FDs:         0(stdin) 1(stdout)    │
│                    2(stderr) 3(file.txt) │
│  CPU time used:    240ms                 │
│  Start time:       14:32:07              │
└──────────────────────────────────────────┘`,
      },
      {
        name: 'Process States & Transitions (5-State Model)',
        body: `Every process moves through exactly five defined states during its lifetime.

State 1 — New:
  Process is being created. OS allocates a PCB. Program is being loaded into memory.
  Not yet in the ready queue. Very brief state.

State 2 — Ready:
  Process is fully loaded in memory and waiting for its turn on the CPU.
  Can have MANY processes in this state simultaneously (they form the "ready queue").
  CPU is the only thing they're waiting for.

State 3 — Running:
  Process is ACTIVELY EXECUTING on a CPU core.
  At any moment, only ONE process per CPU core can be in this state.
  On an 8-core CPU, at most 8 processes are Running simultaneously.

State 4 — Waiting (Blocked):
  Process is waiting for an event OUTSIDE the CPU to complete.
  Examples: waiting for disk read, network packet, user input, timer, mutex lock.
  CANNOT use the CPU even if it's free — it's genuinely blocked.
  This is NOT the same as Ready (Ready processes WANT the CPU, Waiting processes CAN'T use it).

State 5 — Terminated:
  Process has finished (called exit(), received fatal signal, or was killed).
  Resources are being freed. PCB may linger briefly as a zombie (see below).

Critical Transitions:
  New → Ready:         OS admission (process fully loaded, added to ready queue)
  Ready → Running:     CPU scheduler dispatches this process (selects it from ready queue)
  Running → Ready:     Timer interrupt! Time slice expired. Process preempted.
                       OR higher-priority process became ready (preemption).
  Running → Waiting:   Process makes a blocking system call (read from disk, socket recv)
  Waiting → Ready:     Requested event completes (disk read done, packet arrived)
  Running → Terminated: Process calls exit() or killed by signal`,
        ascii: `Five-State Process Diagram:

                    admitted
  ┌─────┐ ──────────────────────────► ┌───────┐
  │ New │                              │ Ready │◄──────────────┐
  └─────┘                              └───┬───┘               │
                                       scheduled│               │ I/O complete /
                                          (dispatch)            │ event occurs
                                           ↓                    │
                                       ┌─────────┐   I/O req   │
         exit / killed ◄───────────────│ Running │──────────────►┌─────────┐
                        │              └─────────┘               │ Waiting │
                        ↓                   │                    └─────────┘
                   ┌────────────┐           │ timer
                   │ Terminated │           │ interrupt
                   └────────────┘           └──────────────► back to Ready

Note: A process can go Running→Ready (preempted) or Running→Waiting (blocked).
Both are distinct — preempted process is still runnable, blocked process is NOT.`,
      },
      {
        name: 'Context Switching — Step by Step',
        body: `Context switching is the mechanism that enables the OS to multitask:
save the COMPLETE state of one process and restore the complete state of another.

EVERYTHING about the current process must be saved — miss anything and the process is corrupted on resume.

Step-by-step context switch (process A → process B):
  1. Timer fires (or I/O completes, or syscall) → CPU raises interrupt
  2. CPU automatically saves PC and status register on the kernel stack
  3. CPU switches to kernel mode, jumps to interrupt handler
  4. OS saves ALL CPU registers (general purpose, segment, floating point) into A's PCB
  5. OS updates A's state: Running → Ready (or Waiting)
  6. OS runs the scheduler to select the next process (B)
  7. OS loads all of B's CPU registers from B's PCB
  8. OS updates B's state: Ready → Running
  9. OS performs CPU mode switch back to user mode
  10. CPU jumps to B's saved Program Counter — B resumes as if nothing happened

Context switch overhead:
  Direct cost: ~1–10 microseconds (saving/restoring registers, kernel overhead)
  Indirect cost: cache pollution — A had warm caches; B now fills them with its own data
  TLB flush: if A and B are different processes, TLB (address translation cache) must be flushed
  
  Too-frequent context switches reduce throughput because CPU wastes time switching rather than executing.
  This is why time slice length matters — too short = overhead-dominated; too long = poor responsiveness.`,
        ascii: `Context switch timeline:

CPU:     [Process A executing] [switch overhead] [Process B executing]
                                ↑
                         Everything between
                         the brackets is
                         "wasted" time —
                         no user code runs

Detailed switch breakdown:
┌────────────────────────────────────────────────────────────────┐
│ 1. Save A's registers to A's PCB                              │
│ 2. Save A's PC to A's PCB                                     │
│ 3. Update A's state                                           │
│ 4. Run scheduler (choose B)                                   │
│ 5. Load B's PC from B's PCB                                   │
│ 6. Load B's registers from B's PCB                            │
│ 7. Restore B's memory mapping (page table)                    │
│ 8. Flush TLB (if different process)                           │
└────────────────────────────────────────────────────────────────┘
All of this happens EVERY TIME the CPU switches between processes`,
      },
      {
        name: 'What is a Thread?',
        body: `A thread is a LIGHTWEIGHT unit of execution that lives INSIDE a process.
A single process can have multiple threads running concurrently.

A thread is sometimes called a "lightweight process" because:
  • Creating a thread is much cheaper than creating a process
  • Context switching between threads of the same process is cheaper (no memory map change)

What all threads in a process SHARE:
  ✓ Code segment — all threads execute the same program's instructions
  ✓ Data segment — same global variables
  ✓ Heap — dynamic memory allocated with new/malloc
  ✓ Open file descriptors — same files are open for all threads
  ✓ Process ID — same PID for all threads
  ✓ Address space — same virtual memory map

What each thread has INDEPENDENTLY (its own "context"):
  ✗ Stack — each thread has its own call stack (function calls, local variables)
  ✗ Program Counter — each thread executes a different point in the code
  ✗ Registers — each thread has its own CPU register values
  ✗ Thread ID (TID) — unique identifier per thread
  ✗ Signal mask — which signals this thread handles

Why use threads over multiple processes?
  A web server handles 1000 simultaneous users.
  Solution A (multi-process): 1000 processes — each with own address space → 1000× memory overhead + expensive IPC
  Solution B (multi-thread): 1 process, 1000 threads → shared memory, cheap creation, direct data sharing`,
        ascii: `Single-threaded process vs Multi-threaded process:

Single-threaded:              Multi-threaded (3 threads):
┌──────────────────┐         ┌──────────────────────────────────────┐
│     Process      │         │              Process                  │
│  Code            │         │  Code  Data  Heap  Files  (SHARED)   │
│  Data            │         ├───────────┬──────────┬───────────────┤
│  Heap            │         │  Thread 1 │ Thread 2 │   Thread 3    │
│  Stack           │         │  Stack    │ Stack    │   Stack       │
│  PC: 0x100       │         │  PC:0x100 │ PC:0x200 │   PC:0x350    │
│  (one PC)        │         │  Regs..   │ Regs..   │   Regs..      │
└──────────────────┘         └───────────┴──────────┴───────────────┘

Thread 1, 2, 3 can run simultaneously on different CPU cores,
sharing the same heap and global data — communication is instant.`,
      },
      {
        name: 'Process vs Thread — Complete Comparison',
        body: `Feature                 | Process                          | Thread
────────────────────────|──────────────────────────────────|──────────────────────────────
Memory space            | Own virtual address space         | Shares process address space
Creation time           | Heavy (fork+exec: ms range)      | Light (pthread_create: μs range)
Creation overhead       | New page tables, copy-on-write   | Just a new stack + TCB
Communication           | IPC: pipes, sockets, shared mem  | Direct shared memory
Data sharing            | Explicit via IPC mechanisms      | Automatic (globals, heap)
Context switch cost     | High (TLB flush, page table swap)| Low (same address space)
Isolation               | Complete isolation               | None — one thread crash = all threads crash
Crash effect            | Only that process dies           | Whole process may die
Scheduling              | By OS scheduler                  | By OS (KLT) or user library (ULT)
Example                 | Chrome tab per process           | Worker threads in a web server`,
      },
      {
        name: 'User-Level Threads vs Kernel-Level Threads',
        body: `User-Level Threads (ULT):
  Managed entirely by a thread library in user space. The kernel has NO IDEA threads exist.
  The kernel sees the whole process as ONE thread.
  
  Pros:
    • Thread creation/switching requires NO system call — extremely fast
    • Custom scheduling per application
  
  Cons:
    • If ONE thread makes a blocking system call → ENTIRE PROCESS blocks (kernel only sees one thread)
    • Cannot run on multiple CPU cores simultaneously (kernel schedules one "thread" = the process)
  
  Example: early POSIX thread implementations, green threads in early Java

Kernel-Level Threads (KLT):
  OS directly knows about and manages each thread. Each thread has its own kernel TCB.
  
  Pros:
    • If one thread blocks, OS can run another thread of the SAME process
    • True parallelism: multiple threads of one process can run on multiple cores simultaneously
    • Thread-level scheduling by the OS
  
  Cons:
    • Every thread operation (create, context switch) requires a system call → overhead
  
  Example: Java threads (mapped to OS threads), POSIX pthreads, Windows threads

Many-to-Many Model (Hybrid):
  Many user threads mapped to many kernel threads. Best of both worlds.
  OS can run some threads in parallel, others are lightweight user threads.`,
        ascii: `ULT (Many-to-One):          KLT (One-to-One):
  User    KT1                User   KT1  KT2  KT3
  UT1─┐                     UT1 ───►KT1  (OS schedules each)
  UT2─┤──► KT1 (one kernel) UT2 ───►KT2
  UT3─┘                     UT3 ───►KT3
  
  If UT2 blocks → all block   If UT2 blocks → UT1,UT3 still run
  No true parallelism         True parallelism on multicore`,
      },
      {
        name: 'Process Creation: fork() and exec()',
        body: `In Unix/Linux, new processes are created via fork() and exec() system calls.

fork():
  Creates an EXACT COPY of the current process.
  Child gets its own copy of parent's address space (copy-on-write for efficiency).
  Returns 0 in the child. Returns child's PID in the parent. Returns -1 on failure.
  Both parent and child run concurrently after fork().

exec():
  Replaces the current process's address space with a NEW program.
  The calling process's code, data, and stack are completely REPLACED.
  Does NOT create a new process — just loads a new program into the current process.
  Returns only on failure; success means the old code is gone.

Typical pattern (shell running a command):
  1. Shell calls fork() → creates child process
  2. Child calls exec("ls") → replaces itself with "ls" program
  3. Parent waits with wait() → blocks until child exits
  4. Shell resumes, prompts for next command`,
        ascii: `fork() + exec() flow:

  Shell process (PID 100)
       │
       │ fork()
       ├──────────────────────────────┐
       │ parent (PID 100)             │ child (PID 101)
       │ returns child PID = 101      │ returns 0
       │                              │
       │ wait(101)  ← blocking        │ exec("ls -la")
       │   (shell waits)              │   → address space REPLACED by ls
       │                              │   → ls runs
       │                              │   → ls finishes, calls exit()
       │ wait() returns ◄─────────────┘
       │ (child done)
       │ shell prints prompt again`,
        code: `// Java doesn't have fork/exec directly, but ProcessBuilder wraps it:
ProcessBuilder pb = new ProcessBuilder("ls", "-la");
pb.inheritIO(); // share stdin/stdout/stderr with parent
Process p = pb.start();
int exitCode = p.waitFor();
System.out.println("ls exited with: " + exitCode);`,
      },
      {
        name: 'Zombie and Orphan Processes',
        body: `Zombie Process:
  Definition: A process that has COMPLETED execution but whose PCB still exists in the process table.
  
  Why does this happen?
    When a process exits, it doesn't just disappear. It transitions to the Terminated state.
    The OS keeps the PCB alive so the PARENT can call wait() and retrieve the exit status.
    If the parent never calls wait(), the child's PCB lingers → it becomes a zombie.
  
  Properties of a zombie:
    • Consumes NO CPU or memory (it's dead)
    • Occupies ONE slot in the process table
    • Process table has a fixed size — too many zombies can fill it, preventing new processes
  
  Fix: Parent must call wait() or waitpid() to "reap" each child.
  
  Detection: Run "ps aux" on Linux → any Z status process is a zombie.

Orphan Process:
  Definition: A process whose PARENT has terminated while the child is still running.
  
  Why is this a problem?
    When an orphan tries to exit and become a zombie, there's no parent to wait() for it.
    
  Solution: The OS "re-parents" the orphan to the init process (PID 1 on Unix, systemd on modern Linux).
    Init periodically calls wait() to clean up all orphan zombies it has adopted.
  
  Orphans are generally harmless — init handles them properly.`,
        ascii: `Zombie Process Scenario:
  ┌──────────┐    fork()    ┌──────────┐
  │ Parent P │──────────────► Child C  │
  │ (PID 100)│              │ (PID 101)│
  │          │              │          │
  │ (busy,   │              │ finishes │
  │  never   │              │ exit(0)  │
  │  calls   │              └──────────┘
  │  wait()) │                  ↓
  └──────────┘              PCB stays! (zombie)
                            C appears as Z in ps output
                            PID 101 slot is "occupied"

Orphan Process Scenario:
  Parent P (PID 100)   →  terminates (crashes or normal exit)
  Child C (PID 101)    →  still running! Parent is gone.
  OS re-parents C to init (PID 1)
  When C exits → init calls wait(101) → PCB cleaned up`,
      },
    ],
    formulas: [
      { label: 'Context switch overhead', formula: 'Save: n registers + flags + PC. Restore: same set from next PCB. Plus TLB flush for different processes.' },
      { label: 'Thread vs Process creation', formula: 'Thread: allocate stack + TCB (~few KB). Process: allocate new page tables, address space, PCB (~much higher).' },
      { label: 'Max concurrent Running processes', formula: 'Equal to number of CPU cores (one per core at a time)' },
    ],
    freqTypes: [
      {
        type: 'Difference between process and thread — with examples',
        approach: 'Cover memory isolation, creation cost, communication speed, and crash behavior.',
        example: {
          q: 'A web server needs to handle 500 simultaneous connections. Processes or threads?',
          steps: [
            'Multi-process: 500 separate processes. Complete isolation — one crash doesn\'t affect others. Heavy memory overhead (each process has own address space). IPC needed for shared data.',
            'Multi-thread: 1 process, 500 threads. Shared memory — all threads access same connection pool, cache, config. Lightweight creation. One thread crash can take down all 500.',
            'In practice: web servers use a thread pool — fixed number of threads serving a queue of requests.',
          ],
          answer: 'Threads preferred for web servers due to shared memory and lower overhead. Processes for safety-critical isolation (browser tabs).',
        },
      },
      {
        type: 'What is a zombie process and how do you prevent it?',
        approach: 'Explain why PCBs linger and the parent\'s wait() responsibility.',
        example: {
          q: 'Your server spawns child processes but after they finish, "ps aux" shows many Z status processes. Why?',
          steps: [
            'Parent process spawns children but never calls wait() to collect their exit status',
            'When children finish, they transition to Terminated but PCBs remain',
            'Process table fills with zombie entries',
            'Fix: parent must call waitpid() for each child, OR install a SIGCHLD handler that calls wait()',
            'Alternative: double-fork — grandchild is orphaned, adopted by init which auto-reaps',
          ],
          answer: 'Parent isn\'t reaping children. Add wait()/waitpid() after child exits, or use SIGCHLD handler.',
        },
      },
    ],
  },


  // ============================================================
  // 3. CPU SCHEDULING
  // ============================================================
  cpu_scheduling: {
    title: 'CPU Scheduling',
    why: 'Scheduling is how the OS decides WHICH process runs next. Every algorithm — FCFS, SJF, Round Robin, Priority — is a standard interview question with Gantt charts, waiting time calculations, and starvation analysis.',
    concepts: [
      {
        name: 'Why CPU Scheduling?',
        body: `On a single CPU, only ONE process runs at a time. But typically 50–200+ processes are "ready."
The CPU scheduler decides which process in the Ready queue gets the CPU next.

Goals of scheduling (often conflicting):
  Maximize CPU utilization:    keep the CPU busy — never idle if work exists
  Maximize throughput:         complete as many processes as possible per unit time
  Minimize turnaround time:    time from process arrival to completion
  Minimize waiting time:       time a process spends in the Ready queue
  Minimize response time:      time from request submission to first response (important for interactive systems)
  Fairness:                    each process gets its fair share of CPU over time

Scheduling levels:
  Long-term (job) scheduler:   decides which processes to ADMIT into memory from disk queue
  Short-term (CPU) scheduler:  decides which ready process gets the CPU next (runs every ~10ms)
  Medium-term scheduler:       decides which processes to swap to disk when memory is tight

Preemptive vs Non-Preemptive scheduling:
  Non-preemptive: once a process gets the CPU, it keeps it until it VOLUNTARILY releases it
                  (blocks on I/O or terminates). Simple but can cause long waits.
  Preemptive:     OS can FORCIBLY take the CPU away from a running process.
                  Required for real-time and interactive systems. Uses timer interrupts.`,
        ascii: `CPU Scheduler's job:

Ready Queue:  [P3] [P1] [P5] [P2] [P4]
                    ↓  (scheduler picks one)
CPU:                P1 running
                    ↓  (time slice expires or I/O)
I/O Wait Queue:     P1 waits here
Ready Queue:  [P3] [P5] [P2] [P4] [P1 returned from I/O]

Metrics defined:
  Arrival time  (AT):  when process enters ready queue
  Burst time    (BT):  how long process needs on CPU
  Completion time(CT): when process finishes
  Turnaround time(TAT): CT - AT
  Waiting time  (WT):  TAT - BT
  Response time (RT):  time from arrival to first CPU allocation`,
      },
      {
        name: 'FCFS — First Come First Served',
        body: `The simplest scheduling algorithm. Processes are executed IN ARRIVAL ORDER.
Non-preemptive. Implementation: simple FIFO queue.

Advantages:
  Simple to implement. No starvation.

Disadvantages:
  Convoy effect: one long process blocks many short ones behind it.
  Poor average waiting time when process lengths vary widely.
  Not suitable for interactive systems.`,
        ascii: `Processes: P1(AT=0,BT=24), P2(AT=1,BT=3), P3(AT=2,BT=3)

Gantt Chart:
┌──────────────────────┬─────┬─────┐
│          P1          │ P2  │ P3  │
└──────────────────────┴─────┴─────┘
0                      24   27    30

Completion times: P1=24, P2=27, P3=30
Turnaround times: P1=24-0=24, P2=27-1=26, P3=30-2=28
Waiting times:    P1=0,        P2=23,       P3=25
Average WT = (0+23+25)/3 = 16ms

Convoy effect: P2 and P3 (BT=3 each) waited 23 and 25ms!
If P2 had run first: average WT would be much lower.`,
      },
      {
        name: 'SJF — Shortest Job First',
        body: `Selects the process with the SMALLEST burst time next.
Non-preemptive version: once started, process runs to completion.
Preemptive version (SRTF — Shortest Remaining Time First): if a new process arrives with smaller remaining time than current process, preempt.

Advantage: Provably OPTIMAL average waiting time among all non-preemptive algorithms.
Disadvantage: STARVATION — long processes may never execute if short processes keep arriving.
Problem in practice: burst time is not known in advance. Must be ESTIMATED (often using exponential averaging).`,
        ascii: `Processes: P1(AT=0,BT=6), P2(AT=1,BT=8), P3(AT=2,BT=7), P4(AT=3,BT=3)

SJF Non-Preemptive:
┌──────┬─────┬───────┬────────┐
│  P1  │ P4  │  P3   │   P2   │
└──────┴─────┴───────┴────────┘
0      6     9       16       24

At t=0: only P1 available → runs P1
At t=6: P2,P3,P4 all arrived → pick shortest: P4(3)
At t=9: P2(8),P3(7) remain → pick P3
At t=16: only P2 left → runs P2

Waiting times: P1=0, P4=6-3=3, P3=9-2=7, P2=16-1=15
Average WT = (0+3+7+15)/4 = 6.25ms (much better than FCFS = ~13ms)`,
      },
      {
        name: 'Round Robin (RR)',
        body: `Each process gets a FIXED TIME SLICE (quantum), then is preempted and goes back to the end of the ready queue.

Most widely used for time-sharing systems. Ensures fairness and responsiveness.

Quantum choice matters critically:
  Very small quantum (e.g., 1ms): excellent response time but HUGE context switch overhead.
  Very large quantum (e.g., ∞): degenerates to FCFS.
  Typical: 10–100ms in practice.

Rule of thumb: 80% of CPU bursts should be shorter than the quantum.

No starvation: every process gets CPU within (n-1) × quantum time.`,
        ascii: `Processes: P1(BT=24), P2(BT=3), P3(BT=3)  Quantum=4

┌────┬────┬────┬────┬────┬────┬────┐
│ P1 │ P2 │ P3 │ P1 │ P1 │ P1 │ P1 │
└────┴────┴────┴────┴────┴────┴────┘
0    4    7   10   14   18   22   26   30

P1 runs 4ms, preempted → P2 runs 3ms (done!) → P3 runs 3ms (done!)
P1 comes back, runs 4ms, preempted → ... (5 more times total)
P1 total: 24ms spread over multiple time slices

Completion: P2=7, P3=10, P1=30
WT: P2=4, P3=7, P1=30-24=6
Average WT = (4+7+6)/3 = 5.67ms`,
      },
      {
        name: 'Priority Scheduling',
        body: `Each process has a PRIORITY NUMBER. CPU always goes to the HIGHEST priority process.
Can be preemptive or non-preemptive.

Priority assignment:
  External: importance to the user (admin process vs user process)
  Internal: CPU burst estimate, memory requirements, time deadline

Problem: STARVATION (Indefinite Postponement)
  Low-priority processes may NEVER execute if high-priority ones keep arriving.

Solution: AGING
  Gradually INCREASE the priority of a process as it waits.
  A process waiting for 10 minutes gets its priority boosted → eventually gets CPU.
  
Example: Unix/Linux "nice" values (-20 = highest priority, +19 = lowest).`,
        ascii: `Processes: P1(AT=0,BT=10,Pri=3), P2(AT=0,BT=1,Pri=1), 
          P3(AT=0,BT=2,Pri=4), P4(AT=0,BT=1,Pri=5), P5(AT=0,BT=5,Pri=2)
(Lower number = higher priority)

Execution order (non-preemptive, Priority):
P2(Pri=1) → P5(Pri=2) → P1(Pri=3) → P3(Pri=4) → P4(Pri=5)

┌──┬─────┬──────────┬────┬──┐
│P2│ P5  │    P1    │ P3 │P4│
└──┴─────┴──────────┴────┴──┘
0  1     6          16   18  19

Starvation example: 
  P4 (priority 5) arrives at t=0.
  Every second, new high-priority processes arrive.
  P4 never runs → starvation.
  Fix: aging → after waiting 10 min, P4's priority bumps up.`,
      },
      {
        name: 'Multilevel Queue & Multilevel Feedback Queue',
        body: `Multilevel Queue Scheduling:
  Processes permanently assigned to QUEUES based on type.
  Each queue has its own algorithm.
  Strict priority between queues: system processes > interactive > batch.
  
  Problem: starvation of lower queues if upper queues are always busy.

Multilevel Feedback Queue (MLFQ):
  Processes can MOVE BETWEEN QUEUES based on behavior.
  CPU-bound processes move DOWN (penalized for using full quantum without I/O).
  I/O-bound and short processes stay UP (rewarded for doing I/O before quantum expires).
  Aging: process waiting too long in lower queue moves UP.
  
  The most SOPHISTICATED and practical general-purpose scheduler.
  Approximates SJF without knowing burst time in advance.
  Used by: Windows (priority scheduling with feedback), Linux CFS (Completely Fair Scheduler).`,
        ascii: `MLFQ with 3 queues (Q0 highest, Q2 lowest):

  Q0: RR quantum=8ms  (new processes start here)
  Q1: RR quantum=16ms
  Q2: FCFS (lowest priority, CPU-bound)

  P1 arrives → Q0 → runs 8ms, doesn't finish → demoted to Q1
                   → runs 16ms, doesn't finish → demoted to Q2
                   → runs to completion in Q2

  P2 arrives → Q0 → blocks for I/O at 4ms → comes back to Q0 (I/O-bound, stays high priority)
  
  Result: short/interactive processes naturally stay in Q0 (fast response).
          CPU-bound processes sink to Q2 (high throughput, lower priority).`,
      },
      {
        name: 'Scheduling Metrics — Calculation',
        body: `These are calculated in EVERY scheduling question:

  Arrival Time (AT):       when process enters ready queue
  Burst Time (BT):         CPU time needed by the process
  Completion Time (CT):    when process finishes
  Turnaround Time (TAT):   CT - AT  (total time from arrival to completion)
  Waiting Time (WT):       TAT - BT  (time spent waiting, not executing)
  Response Time (RT):      time from arrival to FIRST time on CPU

For n processes:
  Average TAT = Σ(TAT_i) / n
  Average WT  = Σ(WT_i) / n`,
        ascii: `Example: P1(AT=0,BT=5), P2(AT=1,BT=3), P3(AT=2,BT=8), P4(AT=3,BT=6)  FCFS

Gantt: [P1:0-5][P2:5-8][P3:8-16][P4:16-22]

        AT   BT   CT    TAT=CT-AT   WT=TAT-BT
  P1:   0    5    5         5           0
  P2:   1    3    8         7           4
  P3:   2    8   16        14           6
  P4:   3    6   22        19          13

  Avg TAT = (5+7+14+19)/4 = 11.25
  Avg WT  = (0+4+6+13)/4  = 5.75`,
      },
    ],
    formulas: [
      { label: 'Turnaround Time', formula: 'TAT = Completion Time − Arrival Time' },
      { label: 'Waiting Time', formula: 'WT = Turnaround Time − Burst Time' },
      { label: 'Response Time', formula: 'RT = First CPU allocation time − Arrival Time' },
      { label: 'CPU Utilization', formula: 'CPU busy time / Total time × 100%' },
      { label: 'Throughput', formula: 'Number of processes completed / unit time' },
    ],
    freqTypes: [
      {
        type: 'Calculate average waiting time for given processes',
        approach: 'Draw the Gantt chart first, then fill TAT and WT for each process.',
        example: {
          q: 'P1(AT=0,BT=4), P2(AT=1,BT=3), P3(AT=2,BT=1), P4(AT=3,BT=2). Find avg WT using SJF non-preemptive.',
          steps: [
            't=0: only P1 available → P1 runs 0-4',
            't=4: P2(3), P3(1), P4(2) all arrived → pick shortest: P3(1)',
            't=5: P2(3), P4(2) remain → pick P4(2)',
            't=7: only P2 left → P2 runs 7-10',
            'CTs: P1=4, P3=5, P4=7, P2=10',
            'WTs: P1=0, P3=5-2-1=2, P4=7-3-2=2, P2=10-1-3=6',
          ],
          answer: 'Average WT = (0+2+2+6)/4 = 2.5ms',
        },
      },
    ],
  },


  // ============================================================
  // 4. SYNCHRONIZATION
  // ============================================================
  synchronization: {
    title: 'Synchronization',
    why: 'When multiple threads/processes share data, race conditions corrupt it. Mutual exclusion, critical sections, mutex, and condition variables are heavily tested. You must understand the problem deeply before the solution.',
    concepts: [
      {
        name: 'The Critical Section Problem',
        body: `When multiple threads share data and at least one modifies it, a race condition can occur.

Race condition: the outcome depends on the ORDER of execution of threads — which is non-deterministic.

Critical Section: the part of code where a shared resource is accessed.
Only ONE thread should be in the critical section at a time.

Three requirements for solving the critical section problem:

1. Mutual Exclusion: if thread T1 is in the critical section, NO other thread can enter.

2. Progress: if no thread is in the critical section and some threads want to enter,
   the decision of who enters next cannot be postponed indefinitely. Selection must happen.

3. Bounded Waiting: after a thread requests entry, there is a BOUND on how many times
   other threads can enter before this thread gets a turn. No starvation.`,
        ascii: `Race condition example: Two threads incrementing a counter

  Shared: counter = 0
  Both T1 and T2 execute: counter = counter + 1

  Expected result: counter = 2

  Without synchronization:
  T1: reads counter (gets 0)
  T2: reads counter (gets 0)   ← T1 hasn't written back yet!
  T1: writes counter = 0+1 = 1
  T2: writes counter = 0+1 = 1  ← T2 overwrites T1's result!
  
  Actual result: counter = 1  ← WRONG! Lost update.

  This happens because counter++ is NOT atomic:
    1. LOAD counter into register
    2. ADD 1 to register
    3. STORE register back to counter
  Any thread can be interrupted between these steps.`,
      },
      {
        name: 'Mutex (Mutual Exclusion Lock)',
        body: `A mutex is a lock that allows only ONE thread to be in the critical section at a time.

Operations:
  lock()   / acquire(): if the mutex is free, lock it and proceed. If locked, BLOCK until free.
  unlock() / release(): release the mutex, allowing one blocked thread to proceed.

Properties:
  Binary: either locked or unlocked. Only the thread that locked it should unlock it.
  Blocking: threads that cannot acquire the lock are put to SLEEP (not busy-waiting).

When to use mutex:
  Any time two or more threads share mutable data (write or read-while-write).`,
        ascii: `Mutex protecting counter:

  mutex = UNLOCKED initially

  T1: lock(mutex)    ← succeeds, mutex now LOCKED
  T1: reads counter (0)
  T1: counter = 1
  T1: writes counter = 1
  T1: unlock(mutex)  ← mutex UNLOCKED

  T2: lock(mutex)    ← while T1 holds it: T2 BLOCKS here
  (T1 unlocks → T2 wakes up)
  T2: lock acquired, reads counter (1)
  T2: counter = 2
  T2: unlock(mutex)

  Final: counter = 2  ✓ Correct!`,
        code: `// Java synchronized block (built-in mutex)
class Counter {
    private int count = 0;
    private final Object lock = new Object();

    public void increment() {
        synchronized (lock) {          // only one thread enters at a time
            count++;                   // critical section
        }                              // lock released automatically
    }

    public int get() {
        synchronized (lock) {
            return count;
        }
    }
}

// Java ReentrantLock (explicit mutex)
import java.util.concurrent.locks.ReentrantLock;
ReentrantLock mutex = new ReentrantLock();

mutex.lock();
try {
    // critical section
    count++;
} finally {
    mutex.unlock();  // always unlock in finally!
}`,
      },
      {
        name: 'The Producer-Consumer Problem',
        body: `Classic synchronization problem. Basis for understanding bounded buffers and condition variables.

Setup:
  Shared bounded buffer (size N).
  Producers add items to the buffer.
  Consumers remove items from the buffer.

Problems to solve:
  1. Mutual exclusion: producer and consumer cannot access the buffer simultaneously.
  2. Producer must WAIT if buffer is FULL.
  3. Consumer must WAIT if buffer is EMPTY.

Solution uses:
  mutex: for mutual exclusion on the buffer
  empty count semaphore (initialized to N): tracks available slots
  full count semaphore (initialized to 0): tracks available items`,
        ascii: `Buffer: [_][_][_][_][_]   (size=5, initially empty)

Producer:                     Consumer:
wait(empty) ← block if full  wait(full) ← block if empty
wait(mutex)                   wait(mutex)
add item to buffer             remove item from buffer
signal(mutex)                  signal(mutex)
signal(full) ← notify consumer signal(empty) ← notify producer

Scenario:
  empty=5, full=0
  Producer adds item: empty=4, full=1
  Producer adds item: empty=3, full=2
  Consumer takes item: empty=4, full=1
  Consumer takes item: empty=5, full=0
  Consumer calls wait(full) when full=0 → BLOCKS until producer adds`,
      },
      {
        name: 'Condition Variables',
        body: `A condition variable allows a thread to SLEEP and WAIT for a specific condition to become true.
Used together with a mutex.

Operations:
  wait(condVar, mutex):   atomically releases the mutex and puts thread to sleep.
                          When woken, re-acquires the mutex before returning.
  signal(condVar):        wakes ONE sleeping thread waiting on this condition.
  broadcast(condVar):     wakes ALL sleeping threads waiting on this condition.

Pattern:
  Lock mutex
  While condition is NOT met: wait(condVar, mutex)   ← check in a WHILE loop, not if!
  Do work
  Unlock mutex
  Signal condVar (so other threads check condition)

Why while loop and not if?
  Spurious wakeups: a thread can wake up even without a signal (OS-level phenomenon).
  Multiple waiters: when signal() wakes one, by the time it runs, condition might be false again.`,
        code: `// Java: wait/notify pattern (condition variable equivalent)
class BoundedBuffer {
    private int[] buffer;
    private int count, in, out, N;

    BoundedBuffer(int N) {
        this.N = N;
        buffer = new int[N];
        count = in = out = 0;
    }

    public synchronized void produce(int item) throws InterruptedException {
        while (count == N) wait();     // WHILE loop: wait if full
        buffer[in] = item;
        in = (in + 1) % N;
        count++;
        notifyAll();                   // wake waiting consumers
    }

    public synchronized int consume() throws InterruptedException {
        while (count == 0) wait();     // WHILE loop: wait if empty
        int item = buffer[out];
        out = (out + 1) % N;
        count--;
        notifyAll();                   // wake waiting producers
        return item;
    }
}`,
      },
      {
        name: 'The Readers-Writers Problem',
        body: `Many readers can read data simultaneously (no conflict between readers).
Only ONE writer can write at a time. No readers allowed while a writer writes.

Three variants:
  First Readers-Writers (Reader-preference): no reader waits unless a writer holds the lock.
    Risk: writers can STARVE if readers keep coming.
  
  Second Readers-Writers (Writer-preference): once a writer is waiting, no new readers start.
    Risk: readers can STARVE if writers keep coming.
  
  Third Readers-Writers (Fairness): no starvation for either. More complex.

Key variables:
  readCount: number of active readers. If > 0, writer must wait.
  read_mutex: protects readCount.
  write_mutex: writer mutual exclusion (also used by first reader to lock out writers).`,
        ascii: `Reader-preference solution:

  readCount = 0
  read_mutex = unlocked
  write_mutex = unlocked

Reader enters:
  lock(read_mutex)
  readCount++
  if readCount == 1: lock(write_mutex)  ← first reader locks writers out
  unlock(read_mutex)
  ← read data →
  lock(read_mutex)
  readCount--
  if readCount == 0: unlock(write_mutex) ← last reader releases writers
  unlock(read_mutex)

Writer:
  lock(write_mutex)  ← blocked until ALL readers leave
  ← write data →
  unlock(write_mutex)`,
      },
    ],
    formulas: [
      { label: 'Critical section requirements', formula: 'Mutual Exclusion + Progress + Bounded Waiting' },
      { label: 'Mutex guarantee', formula: 'Only one thread in critical section at any time' },
      { label: 'Condition variable pattern', formula: 'while(!condition) wait(cond, mutex); — always use while, not if' },
    ],
    freqTypes: [
      {
        type: 'What is a race condition? Give a concrete example.',
        approach: 'Show the exact instruction-level interleaving that causes incorrect behavior.',
        example: {
          q: 'Two threads both execute balance = balance + 100 on a shared balance=500. What can go wrong?',
          steps: [
            'T1: LOAD balance → register R1 = 500',
            'T2: LOAD balance → register R2 = 500  (T1 hasn\'t written back!)',
            'T1: ADD R1 + 100 = 600, STORE balance = 600',
            'T2: ADD R2 + 100 = 600, STORE balance = 600  (overwrites T1!)',
            'Expected: 700. Actual: 600. Lost update!',
          ],
          answer: 'Race condition. Fix: synchronize balance access with a mutex so only one thread executes the full read-modify-write at a time.',
        },
      },
    ],
  },


  // ============================================================
  // 5. SEMAPHORES
  // ============================================================
  semaphores: {
    title: 'Semaphores',
    why: 'Semaphores are the classic OS synchronization primitive. They underlie mutexes, condition variables, and producer-consumer solutions. Dijkstra\'s P/V operations, counting vs binary, and all classic problems use them.',
    concepts: [
      {
        name: 'What is a Semaphore?',
        body: `A semaphore is a synchronization variable with an INTEGER VALUE and two atomic operations: wait (P) and signal (V).

Invented by Edsger Dijkstra. P = "Proberen" (Dutch: to test). V = "Verhogen" (to increment).

A semaphore with value:
  > 0: that many threads can proceed without blocking
  = 0: threads must wait
  < 0: the absolute value = number of threads currently WAITING

Atomic operations:
  wait(S) / P(S) / down(S):
    S = S - 1
    if S < 0: block this thread (add to semaphore's wait queue)
  
  signal(S) / V(S) / up(S):
    S = S + 1
    if S <= 0: wake one blocked thread (remove from wait queue)

CRITICAL: The check and modification of S are atomic — indivisible.

Types:
  Binary semaphore (value 0 or 1): equivalent to a mutex
  Counting semaphore (any non-negative integer): used to control access to N resources`,
        ascii: `Counting Semaphore: sem = 3 (3 parking spots)

  Car 1 arrives: wait(sem) → sem=2, enters
  Car 2 arrives: wait(sem) → sem=1, enters
  Car 3 arrives: wait(sem) → sem=0, enters
  Car 4 arrives: wait(sem) → sem=-1, BLOCKS (waiting)
  Car 5 arrives: wait(sem) → sem=-2, BLOCKS (waiting)
  
  Car 1 leaves: signal(sem) → sem=-1, wakes Car 4
  Car 4 enters parking spot (sem still -1, but Car 4 now running)
  
  sem value meaning:
    sem > 0:  that many spots free
    sem = 0:  all spots taken, no one waiting
    sem < 0:  |sem| cars are waiting in queue`,
      },
      {
        name: 'Binary Semaphore vs Counting Semaphore',
        body: `Binary Semaphore:
  Value restricted to 0 or 1.
  0 = locked, 1 = unlocked.
  Used exactly like a mutex: protects a critical section.
  Difference from mutex: any thread can signal() a binary semaphore (not just the one that wait()'ed).
  This makes it useful for signaling between threads (not just mutual exclusion).

Counting Semaphore:
  Value can be any non-negative integer (or negative when threads are waiting).
  Initialized to N = number of available resources.
  Use case: control access to N identical resources (database connections, buffer slots, thread pool).`,
        ascii: `Binary Semaphore as mutex:
  sem = 1 (unlocked)
  
  T1: wait(sem) → sem=0 (locked), enters CS
  T2: wait(sem) → sem=-1, BLOCKS
  T1: exits CS, signal(sem) → sem=0, wakes T2
  T2: enters CS
  T2: signal(sem) → sem=1 (unlocked)

Counting Semaphore (3 DB connections):
  sem = 3
  
  T1,T2,T3: each wait(sem) → sem=0, all enter
  T4: wait(sem) → sem=-1, BLOCKS
  T1 finishes: signal(sem) → sem=0, wakes T4
  T4 gets its DB connection`,
      },
      {
        name: 'Classic Problem: Producer-Consumer with Semaphores',
        body: `Three semaphores are needed:
  mutex: binary semaphore for mutual exclusion on buffer (initialized to 1)
  empty: counting semaphore for empty buffer slots (initialized to N = buffer size)
  full:  counting semaphore for filled buffer slots (initialized to 0)`,
        ascii: `Buffer size N=5.  empty=5, full=0, mutex=1

Producer                          Consumer
────────────────                  ─────────────────
wait(empty) ← block if 0          wait(full)  ← block if 0
wait(mutex)                        wait(mutex)
add item to buffer[in]             item = buffer[out]
in = (in+1) % N                    out = (out+1) % N
signal(mutex)                      signal(mutex)
signal(full)  ← notify consumer    signal(empty) ← notify producer

IMPORTANT ORDER:
  Producer must wait(empty) BEFORE wait(mutex).
  Consumer must wait(full) BEFORE wait(mutex).
  Reversing this order causes DEADLOCK.`,
        code: `// Semaphore operations conceptually
// Java equivalent using Semaphore class
import java.util.concurrent.Semaphore;

Semaphore mutex = new Semaphore(1);   // binary — mutual exclusion
Semaphore empty = new Semaphore(N);   // N empty slots
Semaphore full  = new Semaphore(0);   // 0 full slots initially

// Producer thread
void produce(int item) throws InterruptedException {
    empty.acquire();    // wait(empty) — block if buffer full
    mutex.acquire();    // wait(mutex) — enter critical section
    buffer[in] = item;
    in = (in + 1) % N;
    mutex.release();    // signal(mutex)
    full.release();     // signal(full) — notify consumers
}

// Consumer thread
int consume() throws InterruptedException {
    full.acquire();     // wait(full) — block if buffer empty
    mutex.acquire();    // wait(mutex)
    int item = buffer[out];
    out = (out + 1) % N;
    mutex.release();    // signal(mutex)
    empty.release();    // signal(empty) — notify producers
    return item;
}`,
      },
      {
        name: 'Classic Problem: Dining Philosophers',
        body: `5 philosophers sit at a round table. Between each pair: 1 chopstick (5 total).
A philosopher NEEDS BOTH chopsticks (left and right) to eat.

Naive solution (each picks up left then right):
  All 5 pick up their LEFT chopstick simultaneously.
  All 5 try to pick up RIGHT chopstick → all 5 BLOCK → DEADLOCK.

Solution 1: Asymmetric — even philosophers pick left first, odd pick right first.
Solution 2: Allow only 4 philosophers to try simultaneously (counting semaphore = 4).
Solution 3: Pick up both chopsticks atomically or not at all (requires mutex on picking up).`,
        ascii: `Table layout:
          P0
       c0    c4
    P4          P1
       c3    c1
          P3--c2--P2

Deadlock scenario:
  P0 takes c0, waiting for c4
  P1 takes c1, waiting for c0
  P2 takes c2, waiting for c1
  P3 takes c3, waiting for c2
  P4 takes c4, waiting for c3
  → Circular wait → DEADLOCK!`,
      },
      {
        name: 'Semaphore vs Mutex — Key Differences',
        body: `Feature              | Mutex                          | Semaphore
─────────────────────|────────────────────────────────|─────────────────────────────
Ownership            | Only locker can unlock it       | Any thread can signal()
Purpose              | Mutual exclusion                | Mutual exclusion OR signaling
Type                 | Binary only                     | Binary or counting
Initial value        | 1 (unlocked)                   | 0 (for signaling) or N (counting)
Typical use          | Protect shared variable         | Control resource count or signal events
Deadlock prevention  | Priority inheritance possible   | Harder to prevent deadlocks
Signaling            | Not meant for signaling         | Perfect for signaling (e.g., "item added")`,
      },
    ],
    formulas: [
      { label: 'wait(S) / P(S)', formula: 'S--; if S < 0: block thread' },
      { label: 'signal(S) / V(S)', formula: 'S++; if S <= 0: wake one blocked thread' },
      { label: 'Binary semaphore', formula: 'S ∈ {0, 1}. Equivalent to mutex.' },
      { label: 'Counting semaphore init', formula: 'Initialize to N = number of available resources' },
    ],
    freqTypes: [
      {
        type: 'Using semaphores to ensure T2 always runs after T1',
        approach: 'Use a binary semaphore initialized to 0 for signaling.',
        example: {
          q: 'How do you ensure thread T2 always executes AFTER thread T1, regardless of which starts first?',
          steps: [
            'sem = 0 (binary semaphore, initialized to 0)',
            'T1: does its work → signal(sem)',
            'T2: wait(sem) → blocks if T1 hasn\'t signaled yet',
            'When T1 signals, T2 unblocks and proceeds',
            'This enforces ordering regardless of scheduling',
          ],
          answer: 'sem=0 for signaling. T1 does work and signals. T2 waits before proceeding. Guaranteed order.',
        },
      },
    ],
  },


  // ============================================================
  // 6. DEADLOCKS
  // ============================================================
  deadlocks: {
    title: 'Deadlocks',
    why: 'Deadlock is a classic OS and concurrency problem. Conditions, detection, prevention, avoidance (Banker\'s algorithm), and recovery are all standard interview topics. The Resource Allocation Graph is a must-know.',
    concepts: [
      {
        name: 'What is a Deadlock?',
        body: `A deadlock is a situation where a set of processes are ALL waiting for resources held by OTHER processes in the set.
No process can proceed. The entire set is permanently blocked.

Classic example:
  T1 holds resource A, waits for B.
  T2 holds resource B, waits for A.
  Neither can proceed → deadlock.

Real-world analogy:
  Two cars facing each other on a narrow one-lane bridge.
  Car 1 won't reverse until Car 2 moves.
  Car 2 won't reverse until Car 1 moves.
  Neither moves → gridlock (deadlock).

Deadlock vs Starvation:
  Starvation: a process COULD run but the scheduler never picks it.
  Deadlock: a process CANNOT run — it's waiting for a resource that will NEVER become available.`,
        ascii: `Deadlock — Circular Wait:

  Process P1                    Resource R2
  (holds R1)                    (held by P2)
      │                              │
      │ waiting for R2               │
      ▼                              ▼
  Resource R1  ◄──────────  Process P2
  (held by P1)   waiting       (holds R2)
                for R1

  P1 → waits for R2 → held by P2 → waits for R1 → held by P1
  Circular dependency → DEADLOCK`,
      },
      {
        name: 'Four Necessary Conditions (Coffman Conditions)',
        body: `ALL FOUR conditions must be simultaneously true for a deadlock to occur.
Prevent ANY ONE → no deadlock possible.

1. Mutual Exclusion:
   At least one resource must be held in a non-sharable mode.
   Only ONE process at a time can use the resource.
   Example: a printer can only print one job at a time.

2. Hold and Wait:
   A process is holding at least one resource AND waiting to acquire additional resources
   that are currently held by other processes.

3. No Preemption:
   A resource cannot be forcibly taken away from a process holding it.
   The process must VOLUNTARILY release it when done.

4. Circular Wait:
   A set of processes {P1, P2, ..., Pn} exists such that:
   P1 waits for P2, P2 waits for P3, ..., Pn waits for P1.
   A cycle of waiting.

Memory trick: Mutual Hold No-Circular (MHNC)`,
        ascii: `All 4 conditions visualized:

1. Mutual Exclusion: Printer used by P1 → P2 must wait
   P1: [====printing====]   P2: [waiting...]

2. Hold and Wait:
   P1: holds Printer, WANTS Scanner
   P2: holds Scanner, WANTS Printer

3. No Preemption: OS cannot snatch Printer from P1

4. Circular Wait: P1→needs Scanner→held by P2→needs Printer→held by P1
   P1 ──► Scanner ◄── P2 ──► Printer ◄── P1 (cycle!)`,
      },
      {
        name: 'Resource Allocation Graph (RAG)',
        body: `A directed graph used to DETECT and VISUALIZE deadlocks.

Nodes:
  Circles: processes (P1, P2, ...)
  Rectangles: resource types. Dots inside = number of instances.

Edges:
  Request edge: P → R  (process P is waiting for resource R)
  Assignment edge: R → P  (instance of resource R is assigned to process P)

Deadlock detection:
  For single-instance resources: if the RAG has a CYCLE → deadlock.
  For multi-instance resources: cycle is NECESSARY but not sufficient. Need Banker's algorithm.`,
        ascii: `RAG Example — DEADLOCK:

  P1 ──request──► R1 ──assign──► P2
  P2 ──request──► R2 ──assign──► P1

  Graph: P1 → R1 → P2 → R2 → P1  ← CYCLE = DEADLOCK

RAG Example — NO DEADLOCK:

  R1[●●] ──assign──► P1  (R1 has 2 instances)
  R1[●●] ──assign──► P2
  P3 ──request──► R1

  P3 is waiting but P1 or P2 will eventually release R1.
  No cycle involving P3 → not a deadlock, just waiting.`,
      },
      {
        name: 'Deadlock Handling Strategies',
        body: `There are four approaches:

1. Prevention: Eliminate at least one of the 4 Coffman conditions at DESIGN TIME.
2. Avoidance: Dynamically check every resource request — only grant if safe state guaranteed.
3. Detection + Recovery: Allow deadlocks to happen, detect them, then break them.
4. Ignore (Ostrich Algorithm): Pretend deadlocks don't happen. Used in most general-purpose OS (Windows, Linux).
   Rationale: deadlocks are rare enough that the overhead of prevention/detection isn't worth it.
   User simply restarts the hung program.`,
      },
      {
        name: 'Deadlock Prevention — Break Each Condition',
        body: `Strategy: eliminate at least one Coffman condition.

1. Eliminate Mutual Exclusion:
   Make resources sharable. Only possible for truly sharable resources (read-only files).
   Cannot apply to inherently exclusive resources (printer, write-locked file).

2. Eliminate Hold and Wait:
   Option A: Process must request ALL needed resources at once BEFORE starting.
     Problem: low resource utilization, starvation if many resources needed.
   Option B: Process must release all held resources before requesting more.
     Problem: data may be in inconsistent state during release.

3. Allow Preemption:
   If a process holding resources cannot get what it needs, FORCIBLY TAKE BACK all its resources.
   Process restarts later.
   Applicable to resources whose state can be saved/restored (CPU, memory pages).
   NOT applicable to printer, database lock (partial print is useless).

4. Eliminate Circular Wait:
   Assign a GLOBAL ORDERING to all resources (R1, R2, ..., Rn).
   Processes must ALWAYS request resources in INCREASING order.
   No backward requests → no cycle → no deadlock.
   
   Example: all processes must lock mutex_A before mutex_B. If all follow this, no circular wait possible.`,
      },
      {
        name: "Deadlock Avoidance — Banker's Algorithm",
        body: `Avoidance: DYNAMICALLY check if granting a resource request leaves the system in a SAFE STATE.
If safe: grant the request. If unsafe: make the process wait (even if resource is physically available).

Safe State: there exists a SAFE SEQUENCE — an order to run all processes to completion without deadlock.
  In a safe sequence, each process's remaining needs can be met by currently available resources
  PLUS resources freed by previously completed processes in the sequence.

Unsafe State: no safe sequence exists. Deadlock is POSSIBLE (not certain, but risky).
Deadlocked State: processes are ALREADY deadlocked.

Banker's Algorithm (multi-resource):
  For each process i:
    Allocation[i]: currently allocated resources
    Max[i]: maximum resources it may ever need
    Need[i]: remaining resources it may still request = Max[i] - Allocation[i]
  Available: currently free resource instances`,
        ascii: `Banker's Algorithm Safety Check:

  Resources: 3 types (A, B, C)
  Available: A=3, B=3, C=2

  Process  Max      Alloc    Need (Max-Alloc)
  P0       7,5,3    0,1,0    7,4,3
  P1       3,2,2    2,0,0    1,2,2
  P2       9,0,2    3,0,2    6,0,0
  P3       2,2,2    2,1,1    0,1,1
  P4       4,3,3    0,0,2    4,3,1

  Safety check (find process whose Need ≤ Available):
  Available = (3,3,2)
  P1 needs (1,2,2) ≤ (3,3,2) → run P1, release (2,0,0)
  Available = (5,3,2)
  P3 needs (0,1,1) ≤ (5,3,2) → run P3, release (2,1,1)
  Available = (7,4,3)
  P4 needs (4,3,1) ≤ (7,4,3) → run P4, release (0,0,2)
  Available = (7,4,5)
  P0 needs (7,4,3) ≤ (7,4,5) → run P0, release (0,1,0)
  Available = (7,5,5)
  P2 needs (6,0,0) ≤ (7,5,5) → run P2

  Safe sequence: P1→P3→P4→P0→P2 ✓ SAFE STATE`,
      },
      {
        name: 'Deadlock Detection and Recovery',
        body: `Detection: allow deadlocks to form, then periodically run a detection algorithm.
  For single-instance: look for a cycle in the RAG.
  For multi-instance: similar to Banker's safety algorithm but on current allocation state.

Recovery options:

1. Process Termination:
   Option A: Kill ALL processes in the deadlock. Simple but loses all their work.
   Option B: Kill ONE process at a time, run detection again. Slower but less waste.
   Which process to kill? Lowest priority, shortest time run, most resources held, fewest resources needed.

2. Resource Preemption:
   Force a process to give up some resources. Three sub-issues:
   Select a victim: which process to preempt from?
   Rollback: preempted process must be rolled back to a safe earlier state (checkpoint).
   Starvation: same process may keep getting preempted. Solution: count rollbacks and limit.`,
      },
    ],
    formulas: [
      { label: 'Coffman conditions (all 4 needed for deadlock)', formula: 'Mutual Exclusion + Hold & Wait + No Preemption + Circular Wait' },
      { label: 'Need matrix', formula: 'Need[i] = Max[i] − Allocation[i]' },
      { label: 'Safe state condition', formula: 'Safe sequence exists where every process can complete using available + freed resources' },
    ],
    freqTypes: [
      {
        type: 'How do you prevent deadlocks when using multiple locks?',
        approach: 'Explain lock ordering — the most practical prevention technique.',
        example: {
          q: 'Thread T1 locks mutex_A then mutex_B. Thread T2 locks mutex_B then mutex_A. What happens?',
          steps: [
            'T1 locks A, T2 locks B',
            'T1 tries to lock B → blocked (T2 holds B)',
            'T2 tries to lock A → blocked (T1 holds A)',
            'Deadlock! (Hold+Wait + Circular Wait + Mutual Exclusion + No Preemption)',
            'Fix: enforce a global ordering. Both T1 and T2 must lock A before B.',
            'With ordering: T2 also tries to lock A first → one succeeds, other waits → sequential, no deadlock',
          ],
          answer: 'Deadlock by circular wait. Fix: all threads must acquire locks in the same global order.',
        },
      },
    ],
  },


  // ============================================================
  // 7. MEMORY MANAGEMENT
  // ============================================================
  memory_management: {
    title: 'Memory Management',
    why: 'Memory management is how the OS gives each process its own view of memory while physically sharing RAM. Fragmentation, allocation strategies, and the difference between contiguous and non-contiguous allocation appear frequently.',
    concepts: [
      {
        name: 'Goals of Memory Management',
        body: `The OS must manage physical RAM efficiently for multiple simultaneously running processes.

Goals:
  Allocation:   give each process the memory it needs
  Protection:   ensure process A cannot access process B's memory
  Sharing:      allow controlled sharing (shared libraries, IPC shared memory)
  Relocation:   a process can be loaded at any physical address
  Efficiency:   minimize wasted memory (fragmentation)
  Virtual memory: let programs use more memory than physically available

Physical address: the actual address on RAM hardware.
Logical (virtual) address: the address a PROCESS sees. Translated to physical by hardware (MMU).

Memory Management Unit (MMU):
  Hardware component that translates virtual addresses to physical addresses.
  Works with page tables maintained by the OS.`,
      },
      {
        name: 'Contiguous Memory Allocation',
        body: `Each process occupies a single contiguous (uninterrupted) block of physical memory.

Fixed Partitioning:
  Memory divided into fixed-size partitions at system startup.
  One process per partition.
  Problem: Internal Fragmentation — process is smaller than partition, space inside partition is wasted.
  Example: partition=64KB, process=15KB → 49KB wasted INSIDE the partition.

Variable Partitioning:
  Partitions sized to exactly fit each process.
  Problem: External Fragmentation — free memory exists in total, but scattered in small non-contiguous chunks.
  No single piece is large enough for the next process even though total free > needed.

Allocation strategies for variable partitioning:
  First Fit:   allocate first hole large enough. Fast, may leave large holes intact.
  Best Fit:    allocate smallest hole that fits. Minimal waste per allocation, but slow (scan all) and creates tiny leftover holes.
  Worst Fit:   allocate largest hole. Leaves largest remainder. Often worst in practice.

Compaction:
  Solution to external fragmentation: move all processes to one end, combine free space.
  Very expensive — requires relocating all running processes.`,
        ascii: `Memory before allocation (variable partitioning):
┌──────────────────────────┐  64MB
│  P3: 20MB                │
├──────────────────────────┤
│  FREE: 10MB              │  ← not enough for 15MB request
├──────────────────────────┤
│  P2: 8MB                 │
├──────────────────────────┤
│  FREE: 6MB               │  ← too small
├──────────────────────────┤
│  P1: 12MB                │
├──────────────────────────┤
│  FREE: 8MB               │  ← too small
└──────────────────────────┘  0MB

Total free = 10+6+8 = 24MB. New process needs 15MB.
But NO SINGLE hole is 15MB → External Fragmentation!`,
      },
      {
        name: 'Internal vs External Fragmentation',
        body: `Internal Fragmentation:
  Wasted space INSIDE an allocated partition.
  Caused by: fixed partitioning, page-based allocation.
  Example: process needs 18KB, page size=4KB, so allocated 20KB (5 pages). 2KB wasted internally.
  
External Fragmentation:
  Wasted space OUTSIDE allocated regions — free memory exists but is scattered in small pieces.
  Caused by: variable partitioning, frequent allocations/deallocations.
  Example: 20MB free total, but split as 3MB+7MB+10MB. Cannot allocate 18MB.
  
Solution to internal fragmentation: smaller allocation units (smaller page size).
Solution to external fragmentation: paging (non-contiguous allocation — eliminates it completely) or compaction.`,
        ascii: `Internal Fragmentation:        External Fragmentation:
┌─────────────────────┐        ┌───────────────────────┐
│ Partition: 20KB     │        │  Process A: 10MB      │
│ Process:   18KB     │        ├───────────────────────┤
│ WASTED:     2KB     │        │  FREE: 3MB            │
│ (inside partition)  │        ├───────────────────────┤
└─────────────────────┘        │  Process B: 8MB       │
                               ├───────────────────────┤
                               │  FREE: 2MB            │
                               ├───────────────────────┤
                               │  Process C: 6MB       │
                               └───────────────────────┘
                               New process needs 4MB.
                               Total free=5MB but max
                               chunk=3MB. Cannot allocate!`,
      },
    ],
    formulas: [
      { label: 'Internal Fragmentation', formula: 'Allocated size − Process size (wasted inside partition)' },
      { label: 'External Fragmentation', formula: 'Total free memory that cannot be used due to scattered non-contiguous chunks' },
    ],
    freqTypes: [
      {
        type: 'Compare First Fit, Best Fit, Worst Fit',
        approach: 'Trace through a memory state and show which strategy picks which hole.',
        example: {
          q: 'Holes: 100KB, 500KB, 200KB, 300KB, 600KB. Process needs 212KB. Which hole does each strategy pick?',
          steps: ['First Fit: scan left to right → first hole ≥ 212KB = 500KB → allocate there', 'Best Fit: smallest hole ≥ 212KB = 300KB → allocate there (212KB used, 88KB leftover)', 'Worst Fit: largest hole = 600KB → allocate there (212KB used, 388KB leftover)'],
          answer: 'First Fit: 500KB hole. Best Fit: 300KB hole. Worst Fit: 600KB hole.',
        },
      },
    ],
  },

  // ============================================================
  // 8. PAGING & SEGMENTATION
  // ============================================================
  paging: {
    title: 'Paging & Segmentation',
    why: 'Paging is the cornerstone of modern memory management. It eliminates external fragmentation completely. Page tables, TLB, and address translation calculation are asked in every OS interview.',
    concepts: [
      {
        name: 'Paging — The Concept',
        body: `Paging divides PHYSICAL memory into fixed-size blocks called FRAMES.
Paging divides LOGICAL (virtual) memory into fixed-size blocks called PAGES.
Page size = Frame size (typically 4KB today).

The OS maintains a PAGE TABLE for each process, mapping page numbers to frame numbers.
Pages of a process can be placed in ANY free frame — they do NOT need to be contiguous.

Key benefits:
  ✓ Eliminates external fragmentation completely (any frame works for any page)
  ✓ Simple allocation (maintain a free-frame list)
  ✓ Each process has its own page table → process isolation
  ✓ Enables virtual memory (pages not in use can be swapped to disk)

Drawback:
  Internal fragmentation: last page may not be fully used.
  Page table can be large for big address spaces (solution: multi-level page tables).`,
        ascii: `Logical address space (16 pages):    Physical memory (32 frames):
┌────┐                               ┌────┐ Frame 0: (OS)
│ P0 │──page table──► Frame 5        │    │ Frame 1: P1's page 0
│ P1 │                               │    │ Frame 2: (free)
│ P2 │                               │    │ Frame 3: P2's page 1
│ P3 │                               │    │ Frame 4: (free)
└────┘                               │    │ Frame 5: P0's page 0 ← P0 here
                                     │    │ Frame 6: P1's page 1
                                     └────┘

Pages scattered in frames — non-contiguous physically, but LOOKS contiguous to process!`,
      },
      {
        name: 'Address Translation in Paging',
        body: `Virtual (logical) address = page number + page offset
Physical address = frame number + page offset

Translation steps:
  1. Split virtual address: page number = address / page size. Offset = address % page size.
  2. Use page number to INDEX into the page table.
  3. Page table entry gives the FRAME number.
  4. Physical address = frame number × page size + offset.

Address bits:
  If virtual address space = 2^m bytes, page size = 2^n bytes:
  Page number needs (m-n) bits.
  Offset needs n bits.
  Page table has 2^(m-n) entries.`,
        ascii: `Example: Page size=4KB=2^12. Virtual address = 0x3A4B (14-bit system for simplicity)

Binary: 0011 1010 0100 1011
        ────── ──────────
        page=  offset=
        0011   1010 0100 1011
        = 3    = 0x24B (587)

Page table: page 3 → frame 7

Physical address = frame 7 × 4096 + 587
                 = 28672 + 587
                 = 29259 = 0x724B`,
      },
      {
        name: 'Page Table Entries and Protection',
        body: `Each page table entry (PTE) contains:
  Frame number:     which physical frame holds this page
  Valid/Present bit: 1=page in physical memory, 0=page on disk (triggers page fault)
  Dirty bit:         1=page modified since loaded from disk (must write back on eviction)
  Reference bit:     1=page recently accessed (used by replacement algorithms)
  Protection bits:   Read/Write/Execute permissions
  
Protection via paging:
  Each process has its OWN page table → process A's page 5 maps to a DIFFERENT frame than B's page 5.
  Processes cannot access each other's frames without explicit sharing.`,
      },
      {
        name: 'TLB — Translation Lookaside Buffer',
        body: `Problem: every memory access requires TWO memory accesses:
  1. Access page table in memory to get frame number
  2. Access actual data in physical memory
  This DOUBLES memory access time!

Solution: TLB (Translation Lookaside Buffer)
  A small, ultra-fast hardware cache inside the MMU.
  Caches recently used page-number → frame-number translations.
  Typical size: 32–1024 entries.

TLB Hit: page number found in TLB → frame number retrieved immediately. No page table access.
TLB Miss: page number NOT in TLB → must access page table in memory (slow). Then store result in TLB.

Hit Ratio (h): fraction of accesses served by TLB.
Effective Memory Access Time (EMAT):
  EMAT = h × (TLB time + memory time) + (1-h) × (TLB time + 2 × memory time)

Example: TLB time=10ns, memory=100ns, hit ratio=95%:
  EMAT = 0.95 × (10+100) + 0.05 × (10+200) = 0.95×110 + 0.05×210 = 104.5 + 10.5 = 115ns
  (vs 200ns without TLB — significant speedup)`,
        ascii: `Address translation with TLB:

  Virtual address → page number
         ↓
   ┌─────────────┐
   │    TLB      │ ← checked FIRST (fast, in CPU)
   │ P3 → F7    │
   │ P5 → F2    │
   │ P8 → F11   │
   └──────┬──────┘
    hit ↗ │ miss
         ↓
   ┌─────────────────┐
   │   Page Table    │ ← in main memory (slow)
   │   (full table)  │
   └────────┬────────┘
            │ frame number
            ↓
   Physical address = frame × page_size + offset`,
      },
      {
        name: 'Segmentation',
        body: `Segmentation divides the logical address space into variable-size SEGMENTS based on LOGICAL MEANING.
Each segment corresponds to a logical unit of a program: code, stack, heap, data, each procedure.

A logical address = <segment number, offset>
Segment table: maps segment number → {base address, limit (size)}

Address translation:
  Physical address = segment base + offset
  Must check: offset < limit (otherwise → segmentation fault)

Advantages over paging:
  Segments match programmer's view (code segment, data segment)
  No internal fragmentation (segments are exactly the right size)
  Sharing: two processes can share a segment (e.g., shared library code segment)

Disadvantages:
  External fragmentation (variable-size segments create holes)
  Segment table access overhead

Most modern systems use PAGING or a combination (segmented paging).`,
        ascii: `Segmentation example:

  Program segments:
  Segment 0: Code    (1000 bytes)
  Segment 1: Data    (2000 bytes)
  Segment 2: Stack   (1500 bytes)

  Segment table:
  ┌─────┬──────────────┬───────┐
  │ Seg │ Base Address │ Limit │
  ├─────┼──────────────┼───────┤
  │  0  │   1400       │ 1000  │
  │  1  │   6300       │ 2000  │
  │  2  │   4300       │ 1500  │
  └─────┴──────────────┴───────┘

  Logical address (1, 53) → Segment 1, offset 53
  Base = 6300, Limit = 2000
  53 < 2000 ✓
  Physical = 6300 + 53 = 6353`,
      },
    ],
    formulas: [
      { label: 'Page number', formula: 'p = logical_address / page_size' },
      { label: 'Page offset', formula: 'd = logical_address mod page_size' },
      { label: 'Physical address', formula: 'frame_number × page_size + offset' },
      { label: 'EMAT with TLB', formula: 'h×(TLB_time + mem_time) + (1-h)×(TLB_time + 2×mem_time)' },
      { label: 'Number of page table entries', formula: '2^(m-n) where m=virtual address bits, n=page offset bits' },
    ],
    freqTypes: [
      {
        type: 'Translate a virtual address to physical address',
        approach: 'Split address into page number and offset, look up frame, compute physical address.',
        example: {
          q: 'Page size=1KB. Virtual address=2500. Page table: [0→3, 1→7, 2→1, 3→5]. Find physical address.',
          steps: [
            '1KB = 1024 bytes. Page number = 2500 / 1024 = 2 (integer division). Offset = 2500 % 1024 = 452.',
            'Page table[2] = 1. Frame = 1.',
            'Physical address = 1 × 1024 + 452 = 1476.',
          ],
          answer: 'Physical address = 1476.',
        },
      },
    ],
  },


  // ============================================================
  // 9. VIRTUAL MEMORY
  // ============================================================
  virtual_memory: {
    title: 'Virtual Memory',
    why: 'Virtual memory lets programs use more memory than physically available. Page faults, demand paging, page replacement algorithms (FIFO, LRU, Optimal), and Belady\'s anomaly are standard exam and interview questions.',
    concepts: [
      {
        name: 'What is Virtual Memory?',
        body: `Virtual memory is a technique that gives each process the ILLUSION of having more memory than physically exists.
Only the ACTIVE portions of a process need to be in physical RAM.
Inactive parts are kept on DISK (swap space / page file) and brought in only when needed.

Benefits:
  Programs larger than physical RAM can run.
  More processes can run simultaneously (each partially resident).
  Process isolation: each process has its own virtual address space.

How it works:
  Each page has a VALID/PRESENT bit in the page table entry.
  Valid=1: page is in physical memory → normal access.
  Valid=0: page is on disk → accessing it triggers a PAGE FAULT.

Page fault handling:
  1. Process tries to access a page with Valid=0
  2. MMU raises a page fault interrupt
  3. OS takes over (page fault handler)
  4. OS locates the page on disk
  5. OS finds a free frame (or evicts a page if no free frame)
  6. OS reads the page from disk into the frame (slow — disk I/O)
  7. OS updates the page table: Valid=1, frame number set
  8. Faulting instruction restarts — this time it succeeds

Working Set: the set of pages a process is actively using at any given time.
Thrashing: process spends more time handling page faults than doing actual work.
  Happens when too many processes compete for too few frames.`,
        ascii: `Virtual Memory layout:

  Physical RAM (say 8 frames)     Disk (swap space)
  ┌────────────────────────┐     ┌────────────────────────┐
  │ Frame 0: P1 page 0    │     │ P1 page 3 (swapped out)│
  │ Frame 1: P2 page 0    │     │ P2 page 2 (swapped out)│
  │ Frame 2: P1 page 1    │     │ P3 page 0 (swapped out)│
  │ Frame 3: P2 page 1    │     │ P3 page 1 (swapped out)│
  │ Frame 4: P3 page 2    │     └────────────────────────┘
  │ Frame 5: OS           │
  │ Frame 6: (free)       │     When P1 accesses page 3:
  │ Frame 7: (free)       │     → page fault → load from disk
  └────────────────────────┘     → put in Frame 6 or 7`,
      },
      {
        name: 'Demand Paging',
        body: `Demand paging: pages are brought into memory ONLY WHEN DEMANDED (accessed), not in advance.

At program start: NO pages are loaded. Process starts with an empty page table.
First instruction fetch: page fault → load code page.
First data access: page fault → load data page.
... and so on.

Pure demand paging: never bring a page until it's referenced.
Pre-paging: load multiple pages at startup or based on prediction (working set prefetch).

Advantage: fast process startup (no loading entire program).
Disadvantage: many page faults at startup ("warming up" the working set).

Free Frame List:
  OS maintains a list of free frames.
  When a page fault occurs and free frames exist: easy — just use one.
  When NO free frames: must EVICT a page (page replacement).`,
      },
      {
        name: 'Page Replacement Algorithms',
        body: `When all frames are full and a new page is needed, OS must evict (replace) a page.
Goal: minimize page faults.

We evaluate algorithms by counting PAGE FAULTS for a reference string with a given number of frames.`,
        ascii: `Reference string: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2
Frames = 3

We need to trace through each algorithm on this string and count faults.`,
      },
      {
        name: 'FIFO Page Replacement',
        body: `Evict the page that has been in memory the LONGEST (first in, first out).
Simple to implement with a queue.

Problem: Belady's Anomaly — INCREASING the number of frames can INCREASE page faults!
  (Counterintuitive. Only FIFO suffers from this. LRU and Optimal do not.)`,
        ascii: `Reference: 1 2 3 4 1 2 5 1 2 3 4 5   Frames=3

        1  2  3  4  1  2  5  1  2  3  4  5
Frames: 1  1  1  4  4  4  5  5  5  5  4  4
        -  2  2  2  1  1  1  1  1  3  3  3
        -  -  3  3  3  2  2  2  2  2  2  5
Fault:  F  F  F  F  F  F  F  -  -  F  F  F
Count:  1  2  3  4  5  6  7  7  7  8  9  10

Total page faults = 9 out of 12 references

Eviction order: oldest page (by arrival time)
Frame 4 arrives → evicts 1 (which arrived earliest: frame 1,2,3 → 1 is oldest)`,
      },
      {
        name: 'LRU — Least Recently Used',
        body: `Evict the page that was used LEAST RECENTLY (longest time since last access).
Based on principle of temporal locality: recently used pages likely needed again soon.

Not stack-based anomaly: more frames NEVER increases faults.
Approximations used in practice (pure LRU needs hardware timestamps):
  Counter-based: CPU adds timestamp on every access — compare on eviction.
  Stack-based: maintain a stack of page numbers, recently used at top.
  Clock algorithm: circular list with reference bits — cheap hardware approximation.`,
        ascii: `Reference: 1 2 3 4 1 2 5 1 2 3 4 5   Frames=3

        1  2  3  4  1  2  5  1  2  3  4  5
Frames: 1  1  1  4  4  4  5  5  5  5  4  4
        -  2  2  2  1  1  1  1  1  3  3  3
        -  -  3  3  3  2  2  2  2  2  2  5
Fault:  F  F  F  F  F  F  F  -  -  F  F  F
Count:  1  2  3  4  5  6  7  7  7  8  9  10

Hmm — same count for this string. Let's show LRU eviction decision at step 4:
  Frames have: 1, 2, 3. New page=4 needed.
  LRU asks: which of 1,2,3 was least recently used?
  Access history: 1,2,3 → 3 is most recent, 1 is least recent → evict 1.`,
      },
      {
        name: 'Optimal Page Replacement (OPT / Belady\'s Optimal)',
        body: `Evict the page that will NOT BE USED for the LONGEST TIME in the future.

Cannot be implemented in practice (requires knowing future references — impossible in real systems).
Used as a BENCHMARK to compare other algorithms.

Provides the MINIMUM possible page faults for any algorithm with the given frames.`,
        ascii: `Reference: 7 0 1 2 0 3 0 4 2 3 0 3   Frames=3

Step 1: 7 → fault, load 7.         Frames: [7,-,-]
Step 2: 0 → fault, load 0.         Frames: [7,0,-]
Step 3: 1 → fault, load 1.         Frames: [7,0,1]
Step 4: 2 → fault. Must evict. 
  Future uses: 7 never used, 0 at step 5, 1 at step... not for a while
  Evict 7 (used farthest in future / never)
  Frames: [2,0,1]
Step 5: 0 → hit. Frames: [2,0,1]
Step 6: 3 → fault. Evict 1 (next use is farthest away). Frames: [2,0,3]
Step 7: 0 → hit.
Step 8: 4 → fault. Evict 2 (not needed for longest). Frames: [4,0,3]
Step 9: 2 → fault. Evict 4. Frames: [2,0,3]
Step 10: 3 → hit.
Step 11: 0 → hit.
Step 12: 3 → hit.

OPT page faults = 6 (compare to FIFO=9 — optimal is much better)`,
      },
      {
        name: "Thrashing",
        body: `Thrashing occurs when a process (or system) spends more time HANDLING PAGE FAULTS than doing useful work.

Cause:
  Too many processes competing for too few frames.
  Each process gets fewer frames than its working set needs.
  Every memory access triggers a page fault → page fault handling triggers I/O → CPU waits.
  CPU utilization drops toward 0% even though system is "busy" (busy with I/O, not computation).

Detection: CPU utilization drops while page fault rate is very high.

Solutions:
  Working Set Model: give each process at least its WORKING SET size in frames.
  Page Fault Frequency: monitor fault rate per process. Too high? Give more frames. Too low? Take frames away.
  Reduce Multiprogramming: admit fewer processes so each gets adequate frames.
  Swap out entire processes to free up frames for remaining processes.`,
        ascii: `CPU Utilization vs Degree of Multiprogramming:

CPU util%
  │
  │          ●
  │        ●   ●
  │      ●       ●
  │    ●           ●
  │  ●               ●●●● thrashing
  │●                        (CPU util plummets)
  └─────────────────────────► # processes
  low    optimal    too many

Adding more processes past the peak causes thrashing.
Each process gets so few frames it spends all time in page fault handling.`,
      },
    ],
    formulas: [
      { label: 'Effective Access Time (with page faults)', formula: 'EAT = (1-p) × memory_access + p × (page_fault_time)' },
      { label: 'p = page fault rate', formula: 'fraction of accesses that cause a page fault' },
      { label: 'OPT is optimal', formula: 'Minimum page faults for any reference string with n frames' },
    ],
    freqTypes: [
      {
        type: 'Trace FIFO and LRU for a reference string',
        approach: 'Draw the frame table step by step, mark hits and faults, count total faults.',
        example: {
          q: 'Reference string: 1 2 3 1 2 4 1 2 3 4. Frames=3. Compare FIFO and LRU page faults.',
          steps: [
            'FIFO: 1(F)→2(F)→3(F)→1(hit)→2(hit)→4(F,evict 1)→1(F,evict 2)→2(F,evict 3)→3(F,evict 4)→4(F,evict 1) = 7 faults',
            'LRU:  1(F)→2(F)→3(F)→1(hit)→2(hit)→4(F,evict 3)→1(hit)→2(hit)→3(F,evict 4)→4(F,evict 3) = 6 faults',
          ],
          answer: 'FIFO=7 faults. LRU=6 faults. LRU is better for this string.',
        },
      },
    ],
  },


  // ============================================================
  // 10. DISK SCHEDULING
  // ============================================================
  disk_scheduling: {
    title: 'Disk Scheduling',
    why: 'Disk I/O is the biggest performance bottleneck in computing. Disk scheduling algorithms minimize seek time. FCFS, SSTF, SCAN, C-SCAN, LOOK are all exam topics with seek calculation problems.',
    concepts: [
      {
        name: 'How a Hard Disk Works',
        body: `A hard disk drive (HDD) stores data on spinning magnetic platters.

Components:
  Platter:     spinning disk coated with magnetic material
  Track:       concentric circle on platter
  Sector:      smallest unit of storage (typically 512B or 4KB) — arc of a track
  Cylinder:    same track on all platters (stacked vertically)
  Read/Write head: reads/writes magnetic patterns
  Arm:         moves heads across tracks (mechanical movement = slow)

Time components for a disk access:
  Seek time:       time to move the arm to the correct TRACK. Largest component. ~3–15ms.
  Rotational latency: time for the correct sector to rotate under the head. ~4ms average (7200 RPM disk).
  Transfer time:   time to read/write the data once under the head. Smallest. ~0.5ms.

Total access time = Seek time + Rotational latency + Transfer time

Disk scheduling targets: MINIMIZE TOTAL SEEK TIME (arm movement).
The head's current position determines which requests are fast to serve next.`,
        ascii: `Disk tracks (numbered 0–199):

       0  20  40  60  80  100 120 140 160 180 200
       |   |   |   |   |   |   |   |   |   |   |
Track: ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
       
Head currently at track 50.
Requests waiting: [98, 183, 37, 122, 14, 124, 65, 67]
Which order to service them → that's the scheduling algorithm's job.`,
      },
      {
        name: 'FCFS — First Come First Served',
        body: `Service disk requests in ARRIVAL ORDER. No optimization for seek distance.

Advantage: simple, fair (no starvation).
Disadvantage: wild arm movement, very high total seek distance.`,
        ascii: `Head at 53. Requests: [98, 183, 37, 122, 14, 124, 65, 67]

Order: 53→98→183→37→122→14→124→65→67

Movement: |98-53|+|183-98|+|37-183|+|122-37|+|14-122|+|124-14|+|65-124|+|67-65|
        =    45  +   85   +   146  +   85   +   108   +   110  +   59   +   2
        = 640 tracks total movement

Arm moves wildly back and forth — very inefficient.`,
      },
      {
        name: 'SSTF — Shortest Seek Time First',
        body: `Always service the request CLOSEST to the current head position.
Greedy algorithm — locally optimal at each step.

Advantage: significantly reduces average seek time vs FCFS.
Disadvantage: STARVATION — requests far from current head may wait indefinitely if closer requests keep arriving.`,
        ascii: `Head at 53. Requests: [98, 183, 37, 122, 14, 124, 65, 67]

From 53: closest = 65 (dist=12)
From 65: closest = 67 (dist=2)
From 67: closest = 37 (dist=30)
From 37: closest = 14 (dist=23)
From 14: closest = 98 (dist=84)
From 98: closest = 122 (dist=24)
From 122: closest = 124 (dist=2)
From 124: closest = 183 (dist=59)

Order: 53→65→67→37→14→98→122→124→183
Total: 12+2+30+23+84+24+2+59 = 236 tracks (vs 640 for FCFS!)`,
      },
      {
        name: 'SCAN (Elevator Algorithm)',
        body: `The head moves in ONE DIRECTION, servicing all requests along the way.
When it reaches the END, it REVERSES direction.
Like an elevator: goes up servicing floors, reaches top, goes down servicing floors.

Advantage: more uniform distribution of wait times. No starvation.
Disadvantage: requests just behind the current position wait for a full round trip.`,
        ascii: `Head at 53, moving toward higher tracks.
Requests: [98, 183, 37, 122, 14, 124, 65, 67]
Max track = 199

Upward pass: 53→65→67→98→122→124→183→199
Reverse:    199→37→14

Order: 53→65→67→98→122→124→183→199→37→14
Total: 12+2+31+24+2+59+16+162+23 = 331 tracks

(Better than FCFS, slightly worse than SSTF but no starvation)`,
      },
      {
        name: 'C-SCAN — Circular SCAN',
        body: `Head moves in ONE DIRECTION only (say, always toward higher tracks).
After reaching the highest requested track, it JUMPS BACK to track 0 (without servicing on the return) and continues.

Advantage: more uniform wait time than SCAN. Track 0 always waits the same maximum time.
Disadvantage: wasted jump-back time (though jump is usually fast with no service stops).`,
        ascii: `Head at 53. Requests: [98, 183, 37, 122, 14, 124, 65, 67]

Upward: 53→65→67→98→122→124→183→(199 end)
Jump back to 0 without servicing
Then: 0→14→37

Order: 53→65→67→98→122→124→183→199→0→14→37
Seek:   12+2+31+24+2+59+16  +199+14+23 = 382

C-SCAN gives more uniform wait times — good for real-time disk access.`,
      },
      {
        name: 'LOOK and C-LOOK',
        body: `LOOK: like SCAN, but head only goes as far as the LAST request in each direction. Doesn't travel to the physical end of disk.
C-LOOK: like C-SCAN, but jumps back to the FIRST request (not track 0) on the return.

More efficient than SCAN/C-SCAN in practice — no wasted movement beyond last request.

Comparison Summary:
  Algorithm | Starvation | Seek Efficiency | Implementation
  FCFS      | No         | Worst           | Simple
  SSTF      | Yes        | Better          | Simple
  SCAN      | No         | Good            | Moderate
  C-SCAN    | No         | Good            | Moderate
  LOOK      | No         | Best            | Moderate
  C-LOOK    | No         | Best            | Moderate`,
      },
    ],
    formulas: [
      { label: 'Total access time', formula: 'Seek time + Rotational latency + Transfer time' },
      { label: 'Average rotational latency', formula: '(1 / (2 × RPM)) × 60,000 ms  (half rotation)' },
      { label: 'Total seek distance', formula: 'Sum of |head_position changes| across all movements' },
    ],
    freqTypes: [
      {
        type: 'Calculate total seek movement for SCAN',
        approach: 'Sort requests, determine direction, trace movement including end-of-disk reversal.',
        example: {
          q: 'Head at 100, moving toward high numbers. Requests: [55, 58, 39, 18, 90, 160, 150, 38, 184]. Max=200. Calculate SCAN total seek distance.',
          steps: [
            'Sort: 18,38,39,55,58,90,100(head),150,160,184',
            'Moving up: 100→150→160→184→200 (end)',
            'Reverse, moving down: 200→90→58→55→39→38→18',
            'Distances: 50+10+24+16 + 110+32+3+16+1+20 = 282 tracks',
          ],
          answer: 'Total = 282 tracks seek movement',
        },
      },
    ],
  },

  // ============================================================
  // 11. FILE SYSTEMS
  // ============================================================
  file_systems: {
    title: 'File Systems',
    why: 'File systems organize persistent storage. Inodes, directory structures, file allocation methods, and journaling are standard OS interview topics. Every developer works with files daily — understanding how they\'re stored is essential.',
    concepts: [
      {
        name: 'What is a File System?',
        body: `A file system is the OS component that manages how data is organized, stored, and retrieved on persistent storage (disk, SSD, flash).

Without a file system:
  Disk is just raw blocks numbered 0,1,2,3,...,N.
  You'd need to manually track which blocks hold which data.
  No names, no directories, no permissions, no metadata.

What a file system provides:
  Files:           named containers for data (byte sequences or records)
  Directories:     hierarchical organization of files and other directories
  Metadata:        file name, size, permissions, timestamps, owner
  Allocation:      which disk blocks belong to which file
  Free space:      track which blocks are unallocated
  Protection:      read/write/execute permissions per user/group

Common file systems:
  FAT32:  simple, universal compatibility, no journaling, 4GB file size limit
  NTFS:   Windows standard. Journaling, large files, encryption, compression
  ext4:   Linux standard. Journaling, large files, backward compatibility with ext3
  APFS:   Apple File System. Optimized for SSDs, snapshots, encryption
  ZFS:    Sun/Oracle. Copy-on-write, built-in RAID, checksums, snapshots`,
      },
      {
        name: 'Inode (Index Node)',
        body: `An inode is the data structure that stores ALL METADATA about a file — EXCEPT the file name.

An inode contains:
  File size
  Owner (user ID, group ID)
  File type (regular file, directory, symlink, device)
  Permissions (read/write/execute for owner/group/others)
  Timestamps (created, last modified, last accessed)
  Link count (how many directory entries point to this inode)
  Pointers to data blocks (where the actual file content lives on disk)

What an inode does NOT contain:
  The file NAME — file names are stored in DIRECTORY ENTRIES.
  A directory maps: "filename" → inode number.

This separation allows HARD LINKS: multiple filenames pointing to the SAME inode (same file data).
File is truly deleted only when link count = 0 AND no process has it open.`,
        ascii: `Directory: /home/alice/
┌────────────────────────────────┐
│ Filename        │ Inode number │
├─────────────────┼──────────────┤
│ notes.txt       │    1024      │
│ photo.jpg       │    2048      │
│ resume.pdf      │    3096      │
└────────────────────────────────┘

Inode 1024 (notes.txt):
┌─────────────────────────────────┐
│ Size:        2048 bytes         │
│ Owner:       alice (UID=1001)   │
│ Permissions: rw-r--r--          │
│ Modified:    2024-01-15 14:32   │
│ Link count:  1                  │
│ Direct blocks:  [5,8,12]        │
│ Indirect block: [100 → blocks]  │
└─────────────────────────────────┘

Actual data is in disk blocks 5, 8, 12 (and more via indirect)`,
      },
      {
        name: 'File Allocation Methods',
        body: `How does the file system decide which disk blocks to assign to a file?

1. Contiguous Allocation:
   File occupies consecutive blocks on disk.
   Directory entry: start block + length.
   
   Pros: simple, sequential reads are FAST (no seeking between blocks).
   Cons: external fragmentation over time. File cannot grow easily.
   Example: CD-ROM file systems, older DOS.

2. Linked Allocation:
   Each block contains data AND a pointer to the NEXT block.
   Directory entry: just the first block number.
   Last block has pointer = NULL.
   
   Pros: no external fragmentation. File can grow easily.
   Cons: random access is SLOW (must follow chain). Pointer overhead. One broken pointer = data loss.
   Example: FAT (File Allocation Table) stores the "next block" links in a separate table.

3. Indexed Allocation:
   One index block holds pointers to ALL data blocks.
   Directory entry: pointer to the index block.
   
   Pros: no external fragmentation. Direct access possible (jump to block i using index[i]).
   Cons: overhead of index block. For large files, index block may not fit one disk block.
   Solution: multi-level indexing (indirect blocks in inodes).`,
        ascii: `Contiguous:    [D1][D2][D3][D4][D5] ← consecutive blocks for one file
Linked:        [D1]→[D3]→[D7]→[D2]→NULL  (scattered but linked)
Indexed:       Index block: [D1,D3,D7,D2]
               Data at: block D1, block D3, block D7, block D2

Inode multi-level indexing (ext4 style):
  Direct pointers (12):      → point directly to data blocks
  Single indirect:           → points to a block of pointers → each points to data block
  Double indirect:           → pointer → block of pointers → each block of pointers → data
  Triple indirect:           → 3 levels of indirection (handles very large files)

  With 4KB blocks and 4-byte pointers:
    Each indirect block holds 4096/4 = 1024 pointers
    Double indirect: 1024 × 1024 × 4KB = 4GB of data
    Triple indirect: 1024³ × 4KB = 4TB of data`,
      },
      {
        name: 'Directory Structure',
        body: `A directory is a special file that maps FILE NAMES to INODE NUMBERS.

Directory structures:
  Single-level: one directory for all files. No organization. Name conflicts between users.
  Two-level: one directory per user. No sharing between users.
  Tree-structured: hierarchical directories (Unix, Windows standard). Full path = /home/user/docs/file.txt
  Acyclic-graph: allows sharing (hard links and symlinks) without cycles.
  General graph: allows cycles — must handle infinite loops in directory traversal (uncommon).

Path types:
  Absolute path: from root. /home/alice/notes.txt
  Relative path: from current directory. ../alice/notes.txt

Hard link: creates another directory entry pointing to the SAME inode.
  Both names are equal — deleting one doesn't delete the file.
  
Symbolic link (symlink): a special file containing a PATH to another file.
  If the target is deleted, symlink is broken (dangling pointer).`,
      },
      {
        name: 'Journaling',
        body: `Problem: if power fails mid-write, the file system can be in an INCONSISTENT state.
  Example: file metadata updated (inode says 2 blocks) but second block not yet written.
  
Journaling: before making changes, LOG the intended changes to a JOURNAL (write-ahead log).
  If crash occurs: replay or undo the journal on reboot → file system returns to consistent state.

Three journaling modes:
  Writeback: only metadata journaled. Fast but data may be inconsistent after crash.
  Ordered (default in ext3/ext4): data written BEFORE metadata journaled. Good balance.
  Journal: both data and metadata journaled. Safest but most write overhead.

Journaling is why your Linux/Windows file system survives power loss without corruption.`,
        ascii: `Journaling — write a file:

  Without journaling:
    1. Write data blocks         ← power fails here
    2. Update inode              ← not done!
    Result: inode says file exists but data is garbage

  With journaling (ordered mode):
    1. Write data blocks         ← power fails here
    2. Write journal entry: "about to update inode to point to these blocks"
    3. Apply the change (update inode)
    4. Mark journal entry as committed
    
    On reboot: journal shows uncommitted entry → redo step 3 safely`,
      },
    ],
    formulas: [
      { label: 'Max file size with direct pointers only', formula: '12 × block_size (typically 12 × 4KB = 48KB)' },
      { label: 'Max file size with single indirect', formula: '(block_size/pointer_size) × block_size' },
      { label: 'Hard link deletion condition', formula: 'File data deleted only when: link_count == 0 AND no process has it open' },
    ],
    freqTypes: [
      {
        type: 'What happens internally when you delete a file on Linux?',
        approach: 'Trace the unlink() system call through directory, inode, and data block management.',
        example: {
          q: 'You call rm notes.txt. What does the OS actually do?',
          steps: [
            'OS looks up "notes.txt" in the current directory → finds inode number 1024',
            'OS removes the directory entry for "notes.txt"',
            'OS decrements link count of inode 1024',
            'If link count reaches 0 AND no process has the file open: inode and data blocks are freed',
            'If a process still has the file open: inode persists until last process closes it',
            'Free blocks are returned to the free block list for reuse',
          ],
          answer: 'rm removes the directory entry and decrements link count. Data freed only when count=0 and no open handles.',
        },
      },
    ],
  },

};
