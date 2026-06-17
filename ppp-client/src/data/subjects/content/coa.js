export const COA_CONTENT = {

  // ============================================================
  // 1. ORGANIZATION vs ARCHITECTURE
  // ============================================================
  org_vs_arch: {
    title: 'Organization vs Architecture',
    why: 'The very first COA question in most interviews. Architecture = what the programmer sees (ISA). Organization = how it is physically built. Knowing the distinction with concrete examples separates strong candidates from weak ones.',
    concepts: [
      {
        name: 'What is Computer Architecture?',
        body: `Computer Architecture (also called Instruction Set Architecture, ISA) is the ABSTRACT MODEL of a computer that a programmer or compiler writer can see and use.

It defines the INTERFACE between software and hardware.

Architecture specifies:
  • Instruction set: which operations the CPU can perform (ADD, SUB, LOAD, STORE, BRANCH…)
  • Data types: what sizes of integers, floats the CPU natively handles (8-bit, 16-bit, 32-bit, 64-bit)
  • Registers: how many programmer-visible registers, their names and widths
  • Addressing modes: how memory addresses are computed (direct, indirect, indexed…)
  • Memory model: how the address space is organized, byte ordering (big/little endian)
  • Instruction formats: how many bits per instruction, layout of opcode and operand fields
  • Privilege levels: user mode vs kernel mode from the program's perspective

Key insight: Architecture is the CONTRACT between software writers and hardware designers.
Two different chips can have the SAME architecture (run the same programs) but completely different internal organization.

Example: Intel Core i5 and Intel Core i9 both implement the x86-64 architecture.
  They run the same programs.
  But internally, i9 has more cores, larger caches, deeper pipelines — different organization.`,
        ascii: `Architecture = What the programmer sees:

  Assembly/Machine code view:
  ┌──────────────────────────────────────────────┐
  │  MOV R1, 5        ; R1 = 5                  │
  │  MOV R2, 10       ; R2 = 10                 │
  │  ADD R3, R1, R2   ; R3 = R1 + R2 = 15       │
  │  STORE R3, 0x1000 ; Memory[0x1000] = 15     │
  └──────────────────────────────────────────────┘
  Programmer sees: registers R1,R2,R3 and these instructions.
  Programmer does NOT see: how many transistors, pipeline stages, cache banks.`,
      },
      {
        name: 'What is Computer Organization?',
        body: `Computer Organization (also called Microarchitecture) describes the PHYSICAL IMPLEMENTATION of a given architecture — the actual hardware design.

Organization specifies:
  • Number and type of ALUs (Arithmetic Logic Units): does one ALU handle all operations or multiple specialized ones?
  • Pipeline depth: how many stages, how are they arranged?
  • Cache structure: L1/L2/L3 sizes, associativity, replacement policies
  • Bus widths: 32-bit or 64-bit data bus between CPU and memory?
  • Control unit design: hardwired or microprogrammed?
  • Clock frequency: 1 GHz, 3 GHz, 5 GHz?
  • Superscalar execution: can multiple instructions execute simultaneously?
  • Branch predictor: how does it guess which branch will be taken?
  • Out-of-order execution: can instructions execute in a different order than written?

Key insight: Organization is INVISIBLE to the programmer (in theory).
  A program written for x86 runs on a Pentium 4 (slow, simple organization) and an Intel Skylake (fast, complex organization) without any changes.
  Same architecture, different organization.

Real-world analogy:
  Architecture = the specification of a car (4 wheels, steering wheel, accelerator, brake, seats for 5 people)
  Organization = the actual engineering (V6 engine vs electric, McPherson strut vs multi-link suspension, aluminum frame vs steel)
  Both cars satisfy the "car specification" but are built very differently.`,
        ascii: `Organization = How the hardware is actually built:

  ┌─────────────────────────────────────────────────────┐
  │                  CPU Internals (Organization)       │
  │                                                     │
  │  Fetch ─► Decode ─► Execute ─► Memory ─► Writeback │  ← Pipeline stages
  │              │                                      │
  │         ┌───┴────┐  ┌──────┐  ┌────────┐           │
  │         │  ALU   │  │ FPU  │  │ Branch │           │  ← Execution units
  │         │(integer)│ │(float)│  │Predictor│          │
  │         └────────┘  └──────┘  └────────┘           │
  │                                                     │
  │  L1 Cache (32KB)  L2 Cache (256KB)  L3 (8MB)       │  ← Cache hierarchy
  └─────────────────────────────────────────────────────┘
  
  Programmer doesn't configure any of this — it's transparent.`,
      },
      {
        name: 'Key Differences — Side by Side',
        body: `Feature              │ Architecture (ISA)              │ Organization (Microarchitecture)
─────────────────────│─────────────────────────────────│────────────────────────────────────────
What it defines      │ Programmer-visible interface     │ Physical hardware implementation
Visibility           │ Visible to programmer/compiler   │ Invisible to programmer (transparent)
Who cares about it   │ Software engineers, compilers    │ Hardware engineers, chip designers
Changes between      │ Generations of compatible CPUs   │ Can change while keeping same ISA
Examples (same arch) │ x86-64 ISA                       │ Intel Nehalem vs Sandy Bridge vs Skylake
Example (diff arch)  │ x86 vs ARM vs RISC-V             │ Different ISAs = incompatible binaries
Includes             │ Instructions, registers, modes   │ Pipeline, cache, ALU count, frequency
Stability            │ Very stable (backward compat.)   │ Changes with every new chip generation

Examples of the same architecture, different organization:
  x86-64 architecture:
    Intel Pentium 4 (2000): 20-stage pipeline, NetBurst microarchitecture, 3.8 GHz
    Intel Core 2 (2006):    14-stage pipeline, Core microarchitecture, 3.0 GHz
    Intel Skylake (2015):   14-19 stage pipeline, massive out-of-order engine, 4.0 GHz+
  All run the same x86-64 assembly code. Completely different internal organization.`,
      },
      {
        name: 'Von Neumann Architecture — The Foundation',
        body: `All modern computers are based on the Von Neumann architecture, proposed by John von Neumann in 1945.

Core concept: the STORED PROGRAM model.
  Instructions and data are both stored in the SAME memory (RAM).
  CPU fetches instructions from memory, decodes them, and executes them.

Five components:
  1. CPU (Central Processing Unit): fetches, decodes, executes instructions.
     Contains: ALU, Control Unit, Registers.
  2. Memory Unit: stores both instructions (program) and data.
  3. Input Unit: receives data from outside (keyboard, disk, network).
  4. Output Unit: sends results outside (display, disk, network).
  5. System Bus: connects all components (Address, Data, Control buses).

Von Neumann Bottleneck:
  Instructions AND data share the SAME bus between CPU and memory.
  CPU can only do one memory operation at a time.
  CPU is far faster than memory → CPU often waits for memory → bottleneck.
  Solutions: caches, pipelining, memory hierarchy.

Harvard Architecture alternative:
  Separate memory for instructions and data.
  Can fetch instruction and data simultaneously (no bottleneck).
  Used in microcontrollers (Arduino, embedded systems), DSPs.
  Modern CPUs use a "Modified Harvard Architecture" — L1 cache is split (separate instruction and data cache), but main memory is unified.`,
        ascii: `Von Neumann Architecture:

  ┌─────────────────────────────────────────────────────────┐
  │                         CPU                             │
  │  ┌─────────────┐    ┌─────────────┐                    │
  │  │   Control   │    │     ALU     │                    │
  │  │    Unit     │    │ (arithmetic │                    │
  │  │  (fetch,    │    │  & logic)   │                    │
  │  │  decode,    │    └─────────────┘                    │
  │  │  execute)   │         ↑↓                            │
  │  └──────┬──────┘    ┌─────────────┐                    │
  │         └───────────│  Registers  │                    │
  │                     └─────────────┘                    │
  └──────────────────────────┬──────────────────────────────┘
                             │ System Bus (Address+Data+Control)
              ┌──────────────┼─────────────────┐
              ↓              ↓                  ↓
        ┌──────────┐   ┌──────────┐      ┌──────────┐
        │  Memory  │   │  Input   │      │  Output  │
        │(RAM/ROM) │   │(Keyboard)│      │(Display) │
        └──────────┘   └──────────┘      └──────────┘`,
      },
    ],
    formulas: [
      { label: 'Architecture (ISA)', formula: 'Programmer-visible specification: instructions, registers, addressing modes' },
      { label: 'Organization (Microarchitecture)', formula: 'Physical implementation: pipeline, cache, ALUs, frequency' },
      { label: 'Von Neumann Bottleneck', formula: 'Single shared bus for instructions and data limits throughput' },
    ],
    freqTypes: [
      {
        type: 'Two computers have the same architecture. Can they have different performance?',
        approach: 'Yes — different organization. Same ISA, different pipeline depth, cache size, clock.',
        example: {
          q: 'Intel Core i3 and Core i9 both run x86-64 programs. Why is i9 faster?',
          steps: [
            'Both have the same architecture (x86-64 ISA) — identical instruction set, same registers visible to programs.',
            'Organization differs: i9 has more cores, larger L3 cache, deeper out-of-order window, higher frequency.',
            'These are organization-level differences — invisible to the program, but enormously impact performance.',
            'Same binary executable runs on both, just faster on i9.',
          ],
          answer: 'Same architecture = same program compatibility. Different organization = different performance. i9 has superior microarchitecture.',
        },
      },
    ],
  },


  // ============================================================
  // 2. INSTRUCTION CYCLE
  // ============================================================
  instruction_cycle: {
    title: 'Instruction Cycle',
    why: 'The instruction cycle is what the CPU does every nanosecond of its life. Fetch-Decode-Execute is in every COA exam. You must be able to trace each phase, describe the micro-operations, and explain what each register does at each step.',
    concepts: [
      {
        name: 'What is the Instruction Cycle?',
        body: `The instruction cycle (also called fetch-decode-execute cycle or machine cycle) is the FUNDAMENTAL PROCESS the CPU repeats continuously while a program runs.

Simple version: the CPU
  1. FETCHES the next instruction from memory.
  2. DECODES what that instruction means.
  3. EXECUTES the operation.
  4. Goes back to step 1 and repeats forever.

Every line of a program — every addition, comparison, jump — goes through this cycle.
A modern CPU does this billions of times per second (3 GHz = 3 billion cycles/second).

The cycle involves several key registers working together:
  PC  (Program Counter / Instruction Pointer): holds the address of the NEXT instruction to fetch.
  MAR (Memory Address Register): holds the address being sent to memory.
  MDR (Memory Data Register / MBR — Memory Buffer Register): holds data being read from or written to memory.
  IR  (Instruction Register): holds the currently fetched instruction being decoded/executed.
  ACC (Accumulator): general-purpose register often used for arithmetic results.`,
        ascii: `Instruction Cycle — Big Picture:

     ┌─────────────────────────────────────────────────────┐
     │                                                     │
     ▼                                                     │
  FETCH: Get instruction from memory at address in PC     │
     │                                                     │
     ▼                                                     │
  DECODE: Figure out what the instruction means           │
     │                                                     │
     ▼                                                     │
  FETCH OPERANDS: Get data needed for the operation       │
     │                                                     │
     ▼                                                     │
  EXECUTE: ALU performs the operation                     │
     │                                                     │
     ▼                                                     │
  WRITE BACK: Store result in register or memory          │
     │                                                     │
     └─────────────────────────────────────────────────────┘
     (PC is incremented at each cycle to point to next instruction)`,
      },
      {
        name: 'FETCH Phase — Detailed Micro-operations',
        body: `Goal: bring the next instruction from memory into the CPU's Instruction Register.

The PC (Program Counter) always points to the address of the next instruction to execute.

Micro-operations (RTL — Register Transfer Language notation):
  Step 1: MAR ← PC
    Copy the Program Counter value into the Memory Address Register.
    MAR now holds the address of the instruction to fetch.
  
  Step 2: MDR ← Memory[MAR], PC ← PC + 1
    Send the address (MAR) to memory via the address bus.
    Memory responds by putting the instruction bytes on the data bus.
    MDR receives the instruction from the data bus.
    SIMULTANEOUSLY, PC is incremented to point to the NEXT instruction.
    (PC incremented by instruction size — typically 4 bytes for 32-bit ISA)
  
  Step 3: IR ← MDR
    Copy the instruction from MDR into the Instruction Register.
    IR now holds the full instruction. Fetch phase complete.

Why two registers (MAR and MDR)?
  MAR is the address register — wired to the address bus (output only to memory).
  MDR is the data register — wired to the data bus (bidirectional: read and write).
  Their separation keeps address and data signals on separate buses.`,
        ascii: `FETCH phase — register transfers:

                CPU                              Memory
  ┌──────────────────────────────┐         ┌───────────────────┐
  │ PC = 0x1000                  │         │ 0x1000: ADD R1,R2 │
  │                              │         │ 0x1004: MOV R3,R1 │
  │ Step 1: MAR ← 0x1000        │         │ ...               │
  │                              │         └───────────────────┘
  │ Step 2: Address bus ─────────┼────────────► 0x1000
  │         MDR ← Memory[0x1000]│◄─────────── "ADD R1,R2" arrives
  │         PC ← 0x1004 (+4)    │             (via data bus)
  │                              │
  │ Step 3: IR ← MDR             │
  │ IR = "ADD R1,R2"             │
  │ PC = 0x1004 (ready for next) │
  └──────────────────────────────┘`,
      },
      {
        name: 'DECODE Phase',
        body: `Goal: determine what operation the fetched instruction represents and prepare for execution.

The Control Unit reads the IR (Instruction Register) and interprets the instruction.

What the Control Unit does during decode:
  1. Reads the OPCODE field (first few bits of the instruction).
     Opcode specifies: ADD? LOAD? STORE? BRANCH? COMPARE?
  2. Identifies the OPERANDS: which registers or memory addresses are involved.
  3. Determines the ADDRESSING MODE: how to compute the effective address.
  4. Sets up control signals: activates the appropriate hardware paths for this instruction.
  5. If operands are in memory, computes their effective addresses.

This phase requires no memory access (usually) — the instruction is already in IR.
Decode is typically very fast — one clock cycle in simple CPUs.

In pipelined CPUs, multiple instructions are decoded simultaneously in different stages.`,
        ascii: `DECODE phase — control unit interprets IR:

  IR = 1001 0001 0010 0011  (16-bit instruction example)
       ──── ──── ──── ────
       │    │    │    │
       │    │    │    └── Source register 2: R3
       │    │    └──────── Source register 1: R2
       │    └────────────── Destination register: R1
       └─────────────────── Opcode: 1001 = ADD

  Control Unit reads opcode 1001:
    → "This is an ADD instruction"
    → "Operands are R1 (dest), R2 (src1), R3 (src2)"
    → Sets control signals to connect R2 and R3 to ALU inputs
    → Sets ALU operation to ADD
    → Sets write-back to R1`,
      },
      {
        name: 'EXECUTE Phase',
        body: `Goal: perform the actual operation specified by the instruction.

The ALU (or other functional unit) carries out the operation.

For different instruction types:
  
  Arithmetic/Logic (ADD, SUB, AND, OR, NOT):
    ALU reads operands from specified registers.
    Performs the operation (addition, subtraction, bitwise AND, etc.).
    Stores result in destination register.
    Updates flags register (zero flag, carry flag, overflow flag, sign flag).
  
  LOAD (memory read):
    Compute effective address (from instruction fields + base register).
    MAR ← effective address.
    MDR ← Memory[MAR]   (send address to memory, wait for data).
    Destination register ← MDR.
  
  STORE (memory write):
    Compute effective address.
    MAR ← effective address.
    MDR ← source register value.
    Memory[MAR] ← MDR   (write data to memory).
  
  BRANCH (jump):
    Check condition (branch condition flag).
    If taken: PC ← target address (from instruction or register).
    If not taken: PC unchanged (already incremented during fetch).`,
        ascii: `EXECUTE for ADD R1, R2, R3 (R1 = R2 + R3):

  Before:
    R2 = 5,   R3 = 3,   R1 = ? (will be overwritten)
  
  Control signals activate:
    R2 → ALU input A  (value 5)
    R3 → ALU input B  (value 3)
    ALU operation = ADD
  
  ALU computes: 5 + 3 = 8
  
  Write back:
    R1 ← 8
    Flags: Zero=0, Carry=0, Overflow=0
  
  After:
    R1 = 8, R2 = 5 (unchanged), R3 = 3 (unchanged)

EXECUTE for LOAD R1, 0x2000 (R1 = Memory[0x2000]):
  MAR ← 0x2000
  MDR ← Memory[0x2000]    (memory access — slowest step!)
  R1 ← MDR`,
      },
      {
        name: 'Full Instruction Cycle Trace',
        body: `Let's trace an entire program execution cycle by cycle.

Program (simplified assembly):
  Address 0x100: LOAD R1, 0x500    ; R1 = Memory[0x500] = 10
  Address 0x104: LOAD R2, 0x504    ; R2 = Memory[0x504] = 20
  Address 0x108: ADD R3, R1, R2    ; R3 = R1 + R2 = 30
  Address 0x10C: STORE R3, 0x508   ; Memory[0x508] = 30

CYCLE 1 (Fetch LOAD R1, 0x500):
  MAR ← PC (0x100)
  MDR ← Memory[0x100] = "LOAD R1, 0x500"
  PC ← 0x104
  IR ← MDR

CYCLE 2 (Decode LOAD R1, 0x500):
  Control unit: opcode = LOAD, dest = R1, addr = 0x500

CYCLE 3 (Execute LOAD R1, 0x500):
  MAR ← 0x500
  MDR ← Memory[0x500] = 10
  R1 ← MDR = 10

CYCLE 4-6: Same for LOAD R2, 0x504 → R2 = 20

CYCLE 7-8: Fetch+Decode ADD R3, R1, R2

CYCLE 9 (Execute ADD):
  ALU: R1(10) + R2(20) = 30 → R3 ← 30

CYCLE 10-12: Fetch+Decode STORE R3, 0x508

CYCLE 13 (Execute STORE):
  MAR ← 0x508
  MDR ← R3 = 30
  Memory[0x508] ← 30`,
      },
      {
        name: 'Interrupt Handling in the Instruction Cycle',
        body: `At the END of each instruction cycle, BEFORE fetching the next instruction, the CPU checks for interrupts.

An interrupt is a signal that says: "Stop what you're doing and handle something urgent."
  Hardware interrupt: disk I/O completed, keyboard pressed, timer fired.
  Software interrupt: program requests OS service (system call), divide-by-zero error.

Interrupt handling process:
  1. CPU finishes current instruction completely (doesn't interrupt mid-instruction).
  2. CPU checks the interrupt request line.
  3. If interrupt pending AND interrupts are enabled:
     a. Current PC saved to stack (return address).
     b. Current processor state (registers, flags) saved.
     c. PC loaded with address of Interrupt Service Routine (ISR) from Interrupt Vector Table.
     d. CPU starts executing the ISR.
  4. ISR handles the interrupt (reads keyboard buffer, signals disk completion, etc.).
  5. ISR executes RETI (Return from Interrupt) — restores saved state, resumes original program.

Why is interrupt handling important?
  Without interrupts, the CPU would have to constantly POLL devices ("Is the disk done yet? How about now? Now?").
  Interrupts allow the CPU to do useful work and ONLY handle I/O when it's actually ready.
  This is why your CPU isn't constantly busy just checking devices.`,
        ascii: `Instruction cycle with interrupt check:

  ┌───────┐     ┌────────┐     ┌─────────┐
  │ FETCH │────►│ DECODE │────►│ EXECUTE │
  └───────┘     └────────┘     └────┬────┘
                                    │
                              ┌─────▼──────┐
                              │ Interrupt  │── No → back to FETCH
                              │  Check     │
                              └─────┬──────┘
                                    │ Yes (interrupt pending)
                              ┌─────▼──────────────────┐
                              │ Save PC + state to stack│
                              │ Load ISR address into PC│
                              └─────────────────────────┘
                                    │ (ISR runs, then RETI)
                              ┌─────▼──────────────┐
                              │ Restore PC + state  │
                              │ Resume original pgm │
                              └─────────────────────┘`,
      },
    ],
    formulas: [
      { label: 'Fetch micro-ops', formula: 'MAR←PC; MDR←Memory[MAR], PC←PC+n; IR←MDR' },
      { label: 'Memory access time', formula: 'Dominates execute phase for LOAD/STORE — cache miss = many cycles penalty' },
      { label: 'CPI (Cycles Per Instruction)', formula: 'Total clock cycles / Number of instructions' },
    ],
    freqTypes: [
      {
        type: 'Trace the instruction cycle for LOAD R1, address 0x200',
        approach: 'Walk through each micro-operation explicitly with register values.',
        example: {
          q: 'PC=0x100. Instruction at 0x100 is LOAD R1, 0x200. Memory[0x200]=42. Trace all micro-ops.',
          steps: [
            'FETCH: MAR←0x100; MDR←Memory[0x100]="LOAD R1,0x200"; PC←0x104; IR←MDR.',
            'DECODE: opcode=LOAD, destination=R1, memory_address=0x200.',
            'EXECUTE: MAR←0x200; MDR←Memory[0x200]=42; R1←42.',
            'INTERRUPT CHECK: none pending → back to FETCH (PC=0x104).',
          ],
          answer: 'After cycle: R1=42, PC=0x104, ready to fetch next instruction.',
        },
      },
    ],
  },


  // ============================================================
  // 3. CPU ARCHITECTURE
  // ============================================================
  cpu_architecture: {
    title: 'CPU Architecture',
    why: 'Understanding the internal structure of a CPU — ALU, Control Unit, buses, data path — is foundational to COA. Interviewers ask about hardwired vs microprogrammed control, single-bus vs multi-bus organization, and how the data flows.',
    concepts: [
      {
        name: 'Inside the CPU — Major Components',
        body: `The CPU contains several major components that work together during every instruction cycle.

━━━ ALU — Arithmetic Logic Unit ━━━
  The "calculator" of the CPU. Performs all arithmetic and logical operations.
  
  Arithmetic: ADD, SUB, MUL, DIV, increment, decrement, negate.
  Logical:    AND, OR, XOR, NOT, bit shifts (left shift, right shift, rotate).
  Comparison: sets flags based on result (zero, negative, overflow, carry).
  
  ALU takes two inputs (A and B from registers) and produces one output.
  The operation performed is selected by the control unit via control signals.
  
  Flags register (also called Status Register / Condition Code Register):
    Zero flag (Z):     result was zero.
    Carry flag (C):    unsigned overflow (carry out of MSB).
    Overflow flag (V): signed overflow (result too large for the data type).
    Sign/Negative flag (N): result is negative (MSB = 1).
    Parity flag (P):   number of 1-bits in result is even.

━━━ Control Unit (CU) ━━━
  The "conductor" of the CPU. Orchestrates all operations.
  Reads the opcode from IR, generates the sequence of control signals that makes everything else work.
  
  Tells ALU: which operation to perform.
  Tells registers: which ones to read, which to write.
  Tells memory: read or write, which address.
  Controls the timing of every operation.
  
  Two types of control unit implementation:
  Hardwired: logic gates and circuits. Very fast. Hard to modify.
  Microprogrammed: uses a micro-program ROM. Each machine instruction = sequence of micro-ops. Flexible, easier to design, slightly slower.

━━━ Register File ━━━
  Small, ultra-fast storage inside the CPU.
  Accessible in 1 clock cycle (vs 100s for RAM).
  Modern CPUs have 16–32 general-purpose registers.
  Special registers: PC, SP (Stack Pointer), IR, MAR, MDR, FLAGS.

━━━ Buses inside the CPU ━━━
  Internal buses transfer data between components.
  Three types: Address bus (unidirectional, CPU→memory), Data bus (bidirectional), Control bus (control signals).`,
        ascii: `CPU Internal Structure:

┌─────────────────────────────────────────────────────────────────┐
│                           CPU                                   │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Register File                          │  │
│  │  [R0][R1][R2]...[R15]  [PC][SP][IR][MAR][MDR][FLAGS]    │  │
│  └──────────────────────────────────┬─────────────────────┘  │
│                                     │ Internal Bus             │
│  ┌────────────────────┐             │                          │
│  │    Control Unit    │─── signals ─►│                          │
│  │  (reads IR opcode, │             │                          │
│  │   generates all    │    ┌────────▼──────────┐               │
│  │   control signals) │    │       ALU          │              │
│  └────────────────────┘    │  ADD,SUB,AND,OR,   │              │
│                             │  shifts, compare   │              │
│                             └────────────────────┘              │
│                                     │ Results                   │
│                             ┌───────▼────────────┐              │
│                             │   Flags Register   │              │
│                             │  Z, C, V, N, P     │              │
│                             └────────────────────┘              │
└───────────────────────────────────────┬─────────────────────────┘
                                        │ External Bus (to memory/I/O)`,
      },
      {
        name: 'Single-Bus vs Multiple-Bus CPU Organization',
        body: `The INTERNAL BUS structure determines how components communicate and how many operations can happen in parallel.

━━━ SINGLE-BUS ORGANIZATION ━━━
  All components (ALU, registers, memory interface) share ONE internal bus.
  Advantage: simple design, low cost.
  Disadvantage: only ONE transfer per clock cycle. Performance bottleneck.
  
  To do R3 = R1 + R2, you need:
    Bus cycle 1: R1 → Bus → ALU input A (latch it)
    Bus cycle 2: R2 → Bus → ALU input B
    Bus cycle 3: ALU output → Bus → R3
    = 3 bus transfers, 3 clock cycles minimum.

━━━ TWO-BUS ORGANIZATION ━━━
  Two separate buses. One feeds ALU input A, another feeds ALU input B.
  Can read two registers simultaneously.
  To do R3 = R1 + R2:
    Bus cycle 1: R1 → Bus1 → ALU A, R2 → Bus2 → ALU B (simultaneously!)
    Bus cycle 2: ALU output → result bus → R3
    = 2 bus cycles.

━━━ THREE-BUS ORGANIZATION ━━━
  Bus A and Bus B for two source reads. Bus C for writing back result.
  Most modern CPUs use this or more.
  To do R3 = R1 + R2:
    Single bus cycle: R1→BusA, R2→BusB, ALU result→BusC→R3
    = 1 bus cycle!
  
  Three-bus is the standard for high-performance CPUs.`,
        ascii: `Three-Bus Organization:

Register File
  R1 ──Bus A──►┐
  R2 ──Bus B──►│  ALU  ──Bus C──► R3 (result)
                └──────┘
  
  All three happen in ONE clock cycle:
  - R1 and R2 are read simultaneously (via Bus A and Bus B)
  - ALU computes the result
  - Result written to R3 (via Bus C)
  
  vs Single-Bus: same operation takes 3 cycles
  R1 → bus → latch A    (cycle 1)
  R2 → bus → latch B    (cycle 2)
  ALU result → bus → R3 (cycle 3)`,
      },
      {
        name: 'Hardwired vs Microprogrammed Control Unit',
        body: `The Control Unit is the most complex part of the CPU to design. Two approaches:

━━━ HARDWIRED CONTROL UNIT ━━━
  Control signals are generated directly by combinational logic circuits.
  IR bits feed into a decoder → combinational logic → control signals.
  
  How it works:
    The opcode bits from IR are decoded by logic gates.
    Each combination of opcode + current state → specific set of control signals.
    The logic is "burned in" to the hardware.
  
  Speed: VERY FAST — pure combinational logic, one propagation delay.
  Flexibility: VERY RIGID — to add a new instruction, you redesign the chip.
  Used in: RISC CPUs (ARM, MIPS, RISC-V) where instruction sets are simple and fixed.

━━━ MICROPROGRAMMED CONTROL UNIT ━━━
  Each machine instruction is implemented as a sequence of MICRO-OPERATIONS stored in a ROM.
  The Control Unit has a micro-program counter that steps through micro-ops for each instruction.
  
  How it works:
    IR opcode is used as an address/index into the Control Store (ROM).
    Control Store contains micro-routines for each instruction.
    Each micro-instruction specifies which control signals to assert.
    CU steps through the micro-routine, asserting signals in sequence.
  
  Speed: SLOWER — extra level of indirection through ROM.
  Flexibility: VERY FLEXIBLE — add/modify instructions by updating the ROM.
  Used in: CISC CPUs (early Intel x86) where complex instructions need many micro-ops.
  
  Modern Intel x86 CPUs: use a hybrid approach.
    Simple x86 instructions → decoded directly to micro-ops (like hardwired).
    Complex x86 instructions → micro-coded (from microcode ROM).`,
        ascii: `Hardwired vs Microprogrammed:

Hardwired:
  IR = [opcode = ADD]
         ↓
  Decoder (logic gates)
         ↓
  Combinational logic → [ALU_add=1, R_read=R1,R2, R_write=R3]
         ↓ (one propagation delay — very fast)
  Control signals asserted

Microprogrammed:
  IR = [opcode = ADD]
         ↓
  Opcode → Control Store address (e.g., address 0x40)
         ↓
  Control Store ROM[0x40]: micro-instruction 1 → [read R1→BusA]
  Control Store ROM[0x41]: micro-instruction 2 → [read R2→BusB]
  Control Store ROM[0x42]: micro-instruction 3 → [ALU add, write BusC→R3]
         ↓ (multiple ROM accesses — slower, but very flexible)`,
      },
      {
        name: 'Data Path — How Data Flows Through the CPU',
        body: `The DATA PATH is the collection of functional units (ALU, registers, multiplexers, buses) and their interconnections — the physical route data takes as it's processed.

A typical single-cycle data path (for a RISC processor like MIPS):

Instruction fetch stage:
  PC → Instruction Memory → IR
  PC → Adder (+4) → new PC (for sequential execution)
  OR: PC → Branch adder (PC + offset) → branch target PC

Decode/Register read stage:
  IR → Register File (read addresses)
  Register File → data buses (two read ports)

Execute stage:
  Two register values (or register + immediate) → ALU inputs
  ALU performs operation → ALU result

Memory stage:
  ALU result → Data Memory address
  Data in: Data Memory → read data
  Data out: register value → Data Memory write data

Write-back stage:
  Result (from ALU or from memory) → Register File (write port)

Control signals from the Control Unit determine:
  Which ALU operation to perform.
  Whether second ALU input is a register or an immediate value.
  Whether to read from memory (LOAD) or write to memory (STORE).
  Where to write the result (which register).
  Whether to take a branch.`,
        ascii: `Simplified RISC Data Path:

PC ─► [Instruction Memory] ──────────────────► IR
│                                              │
│                                    ┌─────────▼──────────┐
PC+4 (adder)                        │   Control Unit      │
│                                    │ (reads opcode,      │
│                                    │  generates signals) │
│                                    └────────┬────────────┘
│                                             │ control signals
│                              ┌──────────────▼──────────────────┐
│              ┌───────────────┤         Register File            ├─────────────┐
│              │               │   R0  R1  R2  ...  R31           │             │
│              │               └──────────┬──────────┬────────────┘             │
│              │                          │ RS data   │ RT data                  │
│              │                    ┌─────▼───────────▼────┐                    │
│              │                    │          ALU          │                    │
│              │                    │  +  -  AND  OR  SLT  │                    │
│              │                    └──────────┬────────────┘                    │
│              │                               │ ALU result                      │
│              │                        ┌──────▼──────────────┐                 │
│              │                        │   Data Memory       │                 │
│              │                        │  (for LOAD/STORE)   │                 │
│              │                        └──────────┬──────────┘                 │
│              │                                   │ mem data / ALU result       │
│              └───────────────────────────────────▼────────────────────────────┘
│                                        Write back to Register File
│
└──► Mux ──► Next PC (sequential or branch target)`,
      },
    ],
    formulas: [
      { label: 'ALU flags', formula: 'Z (zero), C (carry), V (overflow), N (negative), P (parity)' },
      { label: 'Single-bus transfer time', formula: 'R3 = R1+R2 takes 3 bus cycles minimum' },
      { label: 'Three-bus transfer time', formula: 'R3 = R1+R2 takes 1 bus cycle (all parallel)' },
    ],
    freqTypes: [
      {
        type: 'Compare hardwired and microprogrammed control units',
        approach: 'Speed vs flexibility tradeoff, RISC vs CISC connection.',
        example: {
          q: 'Why do RISC processors use hardwired control while CISC processors traditionally used microprogrammed control?',
          steps: [
            'RISC: small, fixed instruction set — only ~30–50 instructions. Hardwired logic is feasible. Speed is critical.',
            'CISC: hundreds of complex instructions with variable formats. Hardwired for all of them is impractical. Microprogrammed control is manageable.',
            'Hardwired: generates control signals in one propagation delay — maximum speed.',
            'Microprogrammed: ROM lookup for each micro-op — multiple cycles. More flexible.',
            'Modern x86 CPUs: hybrid — decode CISC instructions into RISC-like micro-ops internally.',
          ],
          answer: 'RISC → hardwired (simple ISA, maximum speed). CISC → microprogrammed (complex ISA, flexibility). Modern: hybrid.',
        },
      },
    ],
  },


  // ============================================================
  // 4. REGISTERS
  // ============================================================
  registers: {
    title: 'Registers',
    why: 'Registers are the fastest storage in a computer. Understanding general-purpose vs special-purpose registers, their roles in the instruction cycle, and how they enable fast computation is fundamental to COA.',
    concepts: [
      {
        name: 'What Are Registers?',
        body: `Registers are small, ultra-fast storage locations built directly INTO the CPU chip.

They are the FASTEST storage in the entire computer system.
A register access takes 1 clock cycle.
Main memory (RAM) takes 100–300 clock cycles.
Cache takes 4–50 cycles.

A register typically holds a single value — one word of data (32-bit or 64-bit).

Why so fast?
  Registers are flip-flop circuits embedded in the CPU.
  They are physically adjacent to the ALU — connected by very short, direct wires.
  No address decoding, no bus arbitration, no cache lookup needed.

How many registers?
  RISC architectures: 16, 32, or 64 general-purpose registers.
  CISC architectures (x86-32): 8 general-purpose registers (EAX, EBX, ECX, EDX, ESP, EBP, ESI, EDI).
  x86-64: 16 general-purpose registers (RAX, RBX, ..., R8–R15).
  
Register spilling:
  If a program needs more values than there are registers → "spill" extra values to cache/RAM.
  Loading a spilled value back wastes cycles. Good compilers minimize spilling.`,
        ascii: `Memory hierarchy access times:

  Registers    │████│  ~1 cycle    ← inside CPU
  L1 Cache     │████████│  ~4 cycles
  L2 Cache     │██████████████│  ~12 cycles
  L3 Cache     │████████████████████████████████│  ~40 cycles
  Main RAM     │██████████████████...████████████████████│  ~200 cycles
  
  Register is 200× faster than RAM for random access.
  This is why compilers work hard to keep frequently used variables in registers.`,
      },
      {
        name: 'Types of Registers',
        body: `GENERAL-PURPOSE REGISTERS (GPR):
  Used for any purpose — storing operands, addresses, intermediate results.
  Compiler assigns variables to GPRs to avoid slow memory accesses.
  
  x86-64 GPRs: RAX, RBX, RCX, RDX, RSI, RDI, RSP, RBP, R8–R15
  ARM GPRs: R0–R12 (general), R13 (SP), R14 (LR), R15 (PC)
  MIPS GPRs: $zero, $at, $v0-v1, $a0-a3, $t0-t9, $s0-s7, $sp, $ra, ...

SPECIAL-PURPOSE REGISTERS (cannot be used for arbitrary data):
  
  PC — Program Counter (Instruction Pointer):
    Always holds the address of the NEXT instruction to be fetched.
    Automatically incremented after each fetch.
    Modified by JUMP, CALL, BRANCH instructions.
    In x86-64: called RIP (Register Instruction Pointer).
  
  SP — Stack Pointer:
    Points to the TOP of the current stack frame in memory.
    Automatically decremented on PUSH, incremented on POP.
    Critical for function calls, local variables, return addresses.
    In x86-64: RSP.
  
  IR — Instruction Register:
    Holds the currently executing instruction (fetched from memory).
    Not directly accessible to programmers.
    Control unit reads IR to decode the instruction.
  
  MAR — Memory Address Register:
    Holds the address for a memory read or write operation.
    Connected to the address bus.
    Not accessible to programmers — internal CPU register.
  
  MDR/MBR — Memory Data Register / Memory Buffer Register:
    Holds data being read from or written to memory.
    Connected to the data bus.
    Not accessible to programmers — internal CPU register.
  
  FLAGS / Status Register / Condition Code Register (CCR):
    Holds the results of the most recent comparison or arithmetic operation.
    Individual bits indicate conditions: Zero, Carry, Overflow, Sign, Parity.
    Used by conditional branch instructions (JZ, JNZ, JC, JO, etc.).
    In x86-64: RFLAGS register.
  
  Base Register and Index Register:
    Used for addressing modes.
    Base: starting address of a data structure or array.
    Index: offset into the structure (e.g., which element of an array).`,
        ascii: `x86-64 Register Overview:

  64-bit   32-bit   16-bit  8-bit(high/low)
  RAX      EAX      AX      AH / AL    ← accumulator (arithmetic)
  RBX      EBX      BX      BH / BL    ← base (indexing)
  RCX      ECX      CX      CH / CL    ← counter (loops)
  RDX      EDX      DX      DH / DL    ← data (I/O, multiply)
  RSI      ESI      SI      SIL        ← source index
  RDI      EDI      DI      DIL        ← destination index
  RSP      ESP      SP      SPL        ← stack pointer (special)
  RBP      EBP      BP      BPL        ← frame pointer (special)
  R8–R15   R8D-R15D R8W-R15W R8B-R15B  ← extended GPRs (x86-64 only)
  
  RIP (64-bit)                          ← instruction pointer (PC)
  RFLAGS (64-bit)                       ← status flags

  Backward compatibility:
  RAX is 64-bit. EAX is lower 32 bits. AX is lower 16 bits. AL is lower 8 bits.`,
      },
      {
        name: 'Registers in Function Calls — The Call Stack',
        body: `When your program calls a function, registers play a critical role in managing state.

The CALL STACK is a region of memory that stores:
  Return addresses: where to resume after the function returns.
  Local variables: variables declared inside the function.
  Function arguments: values passed to the function.
  Saved registers: register values the called function saves before using those registers.

Function call mechanism (x86-64 calling convention, simplified):
  
  Caller's actions before CALL:
    Puts first 6 arguments in registers: RDI, RSI, RDX, RCX, R8, R9.
    Additional arguments pushed onto stack.
    Calls CALL instruction.
  
  CALL instruction:
    Pushes return address (next PC value) onto the stack.
    Jumps to function start address.
    Stack grows downward (SP decremented by 8 bytes).
  
  Callee's setup (function prologue):
    PUSH RBP (save old frame pointer).
    MOV RBP, RSP (establish new stack frame).
    SUB RSP, N (allocate space for local variables).
  
  Function executes, uses registers and stack.
  
  Callee's cleanup (function epilogue):
    MOV RSP, RBP (deallocate local variables).
    POP RBP (restore old frame pointer).
    RET instruction: pops return address from stack into PC → jumps back.`,
        ascii: `Call stack visualization:

Memory (grows downward):

High addresses
    ┌──────────────────────────────┐
    │      main()'s frame          │
    │  local var x = 5             │
    │  saved RBP                   │
    │  return address (OS/startup) │
    ├──────────────────────────────┤ ← old RBP / new frame boundary
    │      calculate(a, b)'s frame │
    │  local var result = 10       │
    │  saved RBP = main's RBP      │
    │  (arguments via registers)   │
    ├──────────────────────────────┤ ← RSP points here (top of stack)
    │  (next function would grow   │
    │   downward from here)        │
    └──────────────────────────────┘
Low addresses

RSP (Stack Pointer) = address of top of stack
RBP (Base Pointer) = address of start of current frame`,
      },
    ],
    formulas: [
      { label: 'Register access time', formula: '~1 clock cycle' },
      { label: 'PUSH operation', formula: 'SP ← SP − word_size; Memory[SP] ← register' },
      { label: 'POP operation', formula: 'register ← Memory[SP]; SP ← SP + word_size' },
      { label: 'CALL instruction', formula: 'Memory[SP−size] ← PC+size; SP ← SP−size; PC ← function_address' },
    ],
    freqTypes: [
      {
        type: 'Why are there special registers like MAR and MDR not accessible to programmers?',
        approach: 'Internal pipeline registers — needed by CPU internally, expose them to programmer creates hazards.',
        example: {
          q: 'Why can\'t a programmer directly write to the MAR register?',
          steps: [
            'MAR is directly wired to the address bus — writing to it would trigger a memory read/write.',
            'If programmers could write MAR directly, they could bypass all address translation (virtual memory, permissions).',
            'MAR is used by the CPU\'s own microcode/datapath — exposing it would create pipeline hazards.',
            'Instead, programmers use LOAD/STORE instructions which internally set MAR as a micro-operation.',
          ],
          answer: 'MAR/MDR are internal pipeline registers. Exposing them would break memory protection and cause hazards. Memory is accessed only through controlled LOAD/STORE instructions.',
        },
      },
    ],
  },

  // ============================================================
  // 5. MEMORY HIERARCHY
  // ============================================================
  memory_hierarchy: {
    title: 'Memory Hierarchy',
    why: 'The memory hierarchy — registers, cache, RAM, disk — is one of the most fundamental concepts in computer architecture. The speed-cost-size tradeoff, locality principles, and why caches work are asked in every architecture interview.',
    concepts: [
      {
        name: 'Why a Memory Hierarchy?',
        body: `The ideal memory would be: infinitely large, infinitely fast, infinitely cheap.
In reality, these three goals conflict with each other:
  Faster memory = more expensive and physically smaller (transistors need to be close).
  Cheaper memory = slower and larger.

The memory hierarchy solves this with layers — each layer has different speed/size/cost characteristics.

Layer 1 — Registers: inside CPU. ~1 cycle. Tiny (kilobytes). Most expensive per bit.
Layer 2 — L1 Cache: on CPU die. ~4 cycles. Small (32–64 KB). Very expensive.
Layer 3 — L2 Cache: on CPU die. ~12 cycles. Medium (256 KB – 1 MB). Expensive.
Layer 4 — L3 Cache: on CPU die or package. ~40 cycles. Large (4–64 MB). Moderate cost.
Layer 5 — Main Memory (DRAM): separate chips. ~100–300 cycles. Large (4–256 GB). Cheap.
Layer 6 — SSD/Flash: separate device. ~100,000 cycles. Very large (500 GB – 4 TB). Very cheap.
Layer 7 — HDD: mechanical disk. ~10,000,000 cycles. Huge (1–20 TB). Cheapest per GB.
Layer 8 — Remote/Tape: off-site, cloud. Massive. Almost free per GB.

The hierarchy works because of LOCALITY:
  Most programs access a small subset of their data most of the time.
  By keeping this hot data in fast memory, average access time approaches the fast layers.`,
        ascii: `Memory Hierarchy Pyramid:

         ▲ Speed (fast→slow)           ▼ Size (small→large)
         │                              │
    ┌────┴────┐                    ┌───┴───┐
    │Registers│  ← 1 cycle        │  ~KB  │  Registers
    ├─────────┤                    ├───────┤
    │ L1 Cache│  ← 4 cycles       │  ~KB  │  L1 Cache
    ├─────────┤                    ├───────┤
    │ L2 Cache│  ← 12 cycles      │  ~MB  │  L2 Cache
    ├─────────┤                    ├───────┤
    │ L3 Cache│  ← 40 cycles      │  ~MB  │  L3 Cache
    ├─────────┤                    ├───────┤
    │   RAM   │  ← 200 cycles     │  ~GB  │  Main Memory
    ├─────────┤                    ├───────┤
    │   SSD   │  ← 100K cycles    │  ~TB  │  SSD
    ├─────────┤                    ├───────┤
    │   HDD   │  ← 10M cycles     │  ~TB  │  HDD
    └─────────┘                    └───────┘
         ▼ Cost per GB (cheap→expensive as we go up)`,
      },
      {
        name: 'Locality of Reference',
        body: `The entire memory hierarchy works because of a fundamental observation about how programs behave: LOCALITY.

━━━ TEMPORAL LOCALITY ━━━
  If a memory location is accessed NOW, it is likely to be accessed AGAIN SOON.
  
  Why? Loops — the same instructions and variables are accessed over and over.
  
  Example:
    for (int i = 0; i < 1000000; i++) {
        sum += array[i];   // sum is accessed 1 million times!
    }
    sum has extreme temporal locality — access it once → cache it → 999,999 fast accesses.

━━━ SPATIAL LOCALITY ━━━
  If a memory location is accessed, NEARBY memory locations are likely to be accessed SOON.
  
  Why? Arrays — access element [i], will likely access [i+1], [i+2], ... sequentially.
  Why? Instructions — execute instruction at address X, likely next is X+4, X+8 (sequential flow).
  
  Example:
    for (int i = 0; i < 1000; i++) {
        process(array[i]);
    }
    array[0] accessed → cache loads array[0..63] (cache line) → array[1..15] all fast hits!

━━━ SEQUENTIAL LOCALITY ━━━
  Instructions are accessed mostly sequentially.
  Exception: jumps and function calls.
  CPU prefetchers exploit this — speculatively fetch the next cache lines.

Why caches work:
  Because programs are NOT random — they exhibit strong locality.
  A 32 KB L1 cache can effectively serve a 1 GB program if that program has good locality.
  The 20% of hot code/data accessed 80% of the time fits in cache.`,
        ascii: `Locality visualization:

Temporal Locality (time axis):
  Same address accessed repeatedly:
  Time: t1    t2    t3    t4    t5
  Addr: 0x100 0x200 0x100 0x100 0x100  ← 0x100 hot!
  Cache keeps 0x100 in cache → t3,t4,t5 are fast hits.

Spatial Locality (address axis):
  Nearby addresses accessed together:
  Access at 0x100 → cache loads block [0x100 .. 0x13F]
  Access at 0x104 → ALREADY IN CACHE (was in same block)!
  Access at 0x108 → ALREADY IN CACHE!
  Access at 0x110 → ALREADY IN CACHE!
  Access at 0x140 → miss (next block), cache loads [0x140..0x17F]`,
      },
      {
        name: 'Main Memory — DRAM',
        body: `DRAM (Dynamic RAM) is the main memory of a computer system (what we call "RAM").

"Dynamic" because each bit is stored in a CAPACITOR that slowly discharges.
Must be REFRESHED thousands of times per second (capacitors recharged) or data is lost.
This refresh adds latency and power consumption.

Organization:
  Memory is organized as a 2D array of rows and columns.
  Access: send row address (RAS — Row Address Strobe), then column address (CAS — Column Address Strobe).
  RAS latency + CAS latency = access time.
  
  Access to a new row: activate it first (row activation time).
  Access to columns in the SAME open row: much faster (can send column address only).
  This is why sequential access is much faster than random access in DRAM.

Modern DRAM types:
  DDR4: standard in 2015–2023 computers. Transfers on rising and falling edges of clock.
  DDR5: current standard (2020+). Higher bandwidth, lower voltage, on-die ECC.
  LPDDR5: low-power version for phones and laptops.
  
  "DDR4-3200" means: 3200 MT/s (mega-transfers per second) = 1600 MHz clock × 2 (double data rate).

DRAM vs SRAM:
  DRAM: capacitor per bit. Dense, cheap, but slow and needs refresh. Used for main memory.
  SRAM: 6 transistors per bit. Fast (cache speed), no refresh needed, but expensive and large. Used for caches.`,
        ascii: `DRAM Row/Column structure:

  Row 0: [col0][col1][col2]...[col1023]
  Row 1: [col0][col1][col2]...[col1023]
  ...
  Row 4095: [col0][col1]...[col1023]
  
  Access element at Row 2, Col 5:
    1. Activate Row 2 (RAS pulse)  ← slow: ~15ns
    2. Access Col 5 (CAS pulse)    ← faster once row open: ~10ns
    3. Precharge (prepare for next row)
  
  Sequential read (Row 2, Col 0,1,2,3...):
    Activate Row 2 ONCE, then read Col 0,1,2,3... rapidly
    Much faster than random access (which requires row activation each time)`,
      },
      {
        name: 'ROM and Its Types',
        body: `ROM (Read-Only Memory) retains data without power. Used for firmware, boot code.

Types of ROM:

Mask ROM: programmed during manufacturing. Cannot be changed. Very cheap in volume. Used for mass-produced devices.

PROM (Programmable ROM): user can program ONCE using a special programmer (burns fuses). After programming, it's permanent.

EPROM (Erasable Programmable ROM): can be erased by UV light (ultraviolet) through a quartz window and reprogrammed. Useful for development.

EEPROM (Electrically Erasable Programmable ROM): erased and reprogrammed electrically without removal from circuit. Byte-addressable. Slower than flash.

Flash Memory: a type of EEPROM. Erased in blocks (not bytes). Very fast, high density. Used in SSDs, USB drives, phones. NOR flash (execute-in-place) vs NAND flash (storage).

Modern use:
  UEFI/BIOS firmware stored in flash chip on motherboard.
  Flash erased/programmed by firmware update utilities.`,
      },
    ],
    formulas: [
      { label: 'Effective memory access time (with cache)', formula: 'EMAT = hit_rate × T_cache + (1 − hit_rate) × T_memory' },
      { label: 'DDR bandwidth', formula: 'Bandwidth = bus_width × frequency × 2 (double data rate) = e.g., 64-bit × 1600 MHz × 2 = 25.6 GB/s' },
      { label: 'DRAM refresh rate', formula: 'Typical: every 64 ms for all rows (64 ms / number_of_rows = refresh interval per row)' },
    ],
    freqTypes: [
      {
        type: 'Why is accessing an array in row-major order faster than column-major in C?',
        approach: 'Spatial locality and cache line loading.',
        example: {
          q: 'int A[1000][1000]. Compare: row-major scan (A[i][j] with j inner) vs column-major (A[i][j] with i inner).',
          steps: [
            'C stores 2D arrays in row-major order: A[0][0], A[0][1], ..., A[0][999], A[1][0], ...',
            'Row-major scan (j inner): A[0][0], A[0][1], A[0][2]... → sequential, spatial locality → cache lines loaded once, 16 accesses per miss.',
            'Column-major scan (i inner): A[0][0], A[1][0], A[2][0]... → skips 1000 ints = 4000 bytes between accesses → each access is a new cache line → near-zero reuse.',
            'Row-major: ~1,000,000 / 16 = 62,500 cache misses. Column-major: ~1,000,000 misses.',
          ],
          answer: 'Row-major is 16× faster due to spatial locality. Column-major thrashes the cache.',
        },
      },
    ],
  },


  // ============================================================
  // 6. CACHE MEMORY
  // ============================================================
  cache_memory: {
    title: 'Cache Memory',
    why: 'Cache is the most important performance optimization in hardware. Cache hits vs misses, direct-mapped vs set-associative, replacement policies, and write policies are all standard exam and interview questions.',
    concepts: [
      {
        name: 'What is Cache Memory and Why Does It Exist?',
        body: `Cache memory bridges the enormous speed gap between the CPU (works at ~1 cycle per operation) and main RAM (takes ~200 cycles per access).

The Problem:
  Modern CPUs execute billions of operations per second.
  A LOAD instruction needs data from RAM.
  RAM takes 200+ cycles to respond.
  Without cache: CPU executes 1 instruction, then WAITS for 200 cycles for the next memory access.
  CPU utilization: ~0.5% (1 useful cycle out of 200).

The Solution — Cache:
  Keep recently and frequently used data in a small, fast memory (cache) on the CPU chip.
  Before going to slow RAM: check the cache first.
  If data is in cache (hit): get it in 4 cycles. Proceed immediately.
  If data is not in cache (miss): go to RAM (200 cycles), load the block into cache, proceed.

Cache effectiveness requires locality (which most programs exhibit):
  Temporal locality: same data accessed repeatedly → stays in cache.
  Spatial locality: nearby data accessed together → loaded together in one block.

Cache hierarchy:
  L1 (Level 1): closest to CPU core. Split into I-cache (instructions) and D-cache (data). ~32–64 KB, ~4 cycles.
  L2 (Level 2): unified (instructions + data). ~256 KB – 1 MB, ~12 cycles.
  L3 (Level 3): shared among all cores. ~4–64 MB, ~40 cycles.`,
        ascii: `Cache miss penalty visualization:

Without cache:
  CPU: [execute] [wait200] [execute] [wait200] ...
  Effective IPC ≈ 0.5% CPU utilization on memory-intensive code

With cache (95% hit rate):
  CPU: [execute][hit4][execute][hit4][execute][hit4]...[execute][miss200]...
  Average memory access = 0.95×4 + 0.05×200 = 3.8 + 10 = 13.8 cycles  ← much better!
  
Cache hit and miss:
  Request for address 0x1234
         ↓
  Check L1 cache
    Hit (data in L1): return in ~4 cycles
    Miss: check L2
      Hit (data in L2): return in ~12 cycles, fill L1
      Miss: check L3
        Hit (data in L3): return in ~40 cycles, fill L2, L1
        Miss (data in RAM): return in ~200 cycles, fill L3, L2, L1`,
      },
      {
        name: 'Cache Organization — Direct-Mapped Cache',
        body: `Cache is divided into fixed-size CACHE LINES (also called cache blocks).
Each line holds a fixed number of bytes (typically 64 bytes = 16 × 4-byte integers).

When data is loaded from memory into cache, an entire CACHE LINE is loaded (not just one byte).
This exploits spatial locality: adjacent data items come in together.

DIRECT-MAPPED CACHE:
  Each memory block maps to EXACTLY ONE cache line.
  The cache line index = (block address) MOD (number of cache lines).

  Address bits breakdown for a direct-mapped cache:
  | Tag | Index | Offset |
  Tag:    which memory block is stored in this cache line.
  Index:  which cache line to check.
  Offset: which byte within the cache line.

  Example: 8 KB cache, 64-byte blocks.
  Number of lines = 8192 / 64 = 128 lines.
  Index bits = log₂(128) = 7 bits.
  Offset bits = log₂(64) = 6 bits.
  Tag bits = 32 − 7 − 6 = 19 bits (for 32-bit address space).

Hit check:
  1. Extract Index from address → go to that cache line.
  2. Check Valid bit: is there actual data here?
  3. Compare Tag field in cache line against Tag bits from address.
  4. If Valid=1 AND Tag matches → CACHE HIT! Return data at Offset.
  5. Otherwise → CACHE MISS. Fetch from RAM.

Disadvantage of direct-mapped:
  Two frequently used memory blocks can map to the SAME cache line → conflict misses.
  They evict each other repeatedly → thrashing.`,
        ascii: `Direct-Mapped Cache (4-line example, 4-byte blocks):

  Memory blocks:   Block 0 (addr 0-3)
                   Block 1 (addr 4-7)
                   Block 2 (addr 8-11)
                   Block 3 (addr 12-15)
                   Block 4 (addr 16-19)  ← maps to same line as Block 0!
                   Block 5 (addr 20-23)  ← maps to same line as Block 1!

  Cache (4 lines):
  ┌──────┬─────┬──────────────────┐
  │ Line │Valid│ Tag | Data       │
  ├──────┼─────┼──────────────────┤
  │  0   │  1  │ Tag=0 | [0-3]   │  ← currently holds Block 0
  │  1   │  1  │ Tag=0 | [4-7]   │  ← holds Block 1
  │  2   │  0  │  --  | --       │  ← empty
  │  3   │  0  │  --  | --       │  ← empty
  └──────┴─────┴──────────────────┘

  Access Block 4 (maps to Line 0):
    Index=0, Tag=1
    Cache Line 0 has Tag=0 ≠ 1 → MISS!
    Load Block 4, evict Block 0.
    
  Access Block 0 again: MISS again! (Block 4 just replaced it)
  This is a conflict miss — block 0 and block 4 fight for Line 0.`,
      },
      {
        name: 'Set-Associative and Fully Associative Cache',
        body: `To fix direct-mapped conflict misses, we use set-associative or fully associative caches.

N-WAY SET-ASSOCIATIVE CACHE:
  Cache is divided into SETS.
  Each set has N cache lines (called "ways").
  A memory block maps to exactly ONE set (set index bits still used).
  Within the set, the block can go into ANY of the N ways.
  
  2-way set-associative: each set has 2 ways → 2 choices for placement.
  4-way: 4 choices. 8-way: 8 choices.
  
  Hit check:
    1. Compute set index → go to that set.
    2. Check all N ways in parallel (hardware does this simultaneously).
    3. If any way has Valid=1 AND matching Tag → HIT!
  
  Reduces conflict misses: two conflicting blocks can both stay in the same set in different ways.
  Hardware cost: N comparators working in parallel.

FULLY ASSOCIATIVE CACHE:
  Any block can go into ANY cache line. No index bits.
  Eliminates conflict misses entirely.
  Hit check: compare tag with ALL cache line tags simultaneously (expensive hardware).
  Only practical for very small caches (TLB — Translation Lookaside Buffer uses this).

Comparison:
  Direct-mapped (1-way): fast lookup, many conflict misses.
  2-way: halves conflict misses, slightly slower lookup.
  4-way: common sweet spot for L1 caches.
  8-way: common for L2/L3 caches.
  Fully associative: no conflicts, very expensive hardware. Used for TLB only.`,
        ascii: `Set-Associative Cache (2-way, 2 sets):

  Set 0: [Way 0: Tag=A, Data=...] [Way 1: Tag=B, Data=...]
  Set 1: [Way 0: Tag=C, Data=...] [Way 1: Empty]

  Block X (maps to Set 0):
    → goes to Way 0 OR Way 1 in Set 0
    → 2 choices! No conflict if Set 0 has space.

  Access pattern that breaks direct-mapped but works in 2-way:
    Block 0 (Set 0), Block 4 (Set 0 too)
    Direct-mapped: they fight for line 0 → thrash!
    2-way set-associative: Block 0 in Way 0, Block 4 in Way 1 → both resident!`,
      },
      {
        name: 'Cache Replacement Policies',
        body: `When a cache miss occurs and the target set is FULL (all ways occupied), we must EVICT one existing cache line to make room.

Which one to evict? The replacement policy decides.

LRU — Least Recently Used:
  Evict the line that was accessed LEAST RECENTLY (longest time ago).
  Based on temporal locality: if not used recently, less likely needed soon.
  Most commonly used. Works very well in practice.
  Requires tracking "time of last use" for each way — hardware overhead.
  For 2-way: just 1 bit per set to track which way was used more recently.
  For 8-way: more complex LRU approximations used.

FIFO — First In, First Out:
  Evict the line that has been in cache the LONGEST (regardless of when last used).
  Simpler to implement than LRU (just a counter).
  Suffers from Belady's anomaly in some patterns.

Random Replacement:
  Evict a randomly selected way.
  Surprisingly effective and trivial to implement.
  Used in some ARM processors for its simplicity.
  Average performance close to LRU.

LFU — Least Frequently Used:
  Evict the line with the LOWEST access count.
  Problem: a line accessed millions of times long ago may never be evicted.
  Rarely used in hardware caches.

Pseudo-LRU (PLRU):
  Approximation of LRU using a binary tree of bits.
  Much simpler hardware than true LRU.
  Common in 8-way and 16-way caches.`,
        ascii: `LRU eviction in 2-way set:

  Way 0: [Block A — last used: time 5]
  Way 1: [Block B — last used: time 10]

  Access Block C (miss, set is full):
    LRU evicts Way 0 (Block A, used at t=5 vs B at t=10)
    Way 0 ← Block C

  After: Way 0: [Block C — time 15]
         Way 1: [Block B — time 10]

  Access Block A again: MISS (was evicted)
  Access Block B: HIT (still in Way 1)
  
LRU tracks recency of use. Block A was cold — correct eviction.`,
      },
      {
        name: 'Write Policies — Write-Through vs Write-Back',
        body: `When a program WRITES data (STORE instruction), we must decide: update only the cache, or also update main memory?

WRITE-THROUGH:
  When a write hits a cached line: update BOTH cache AND main memory simultaneously.
  
  Pros: Main memory is always up-to-date. Simple. Cache and RAM are consistent at all times.
  Cons: Every write goes to slow RAM → performance degraded for write-heavy workloads.
  
  Write buffer: often used with write-through. Writes queued in a buffer, written to RAM asynchronously. CPU doesn't wait for RAM.

WRITE-BACK:
  When a write hits a cached line: update ONLY the cache line (mark it "dirty").
  Write to RAM is deferred until the cache line is EVICTED.
  
  Dirty bit: each cache line has a dirty bit. If dirty=1, the line has been modified and must be written back to RAM when evicted.
  
  Pros: Write-heavy workloads only touch RAM once per eviction, not on every write. Much higher performance.
  Cons: More complex. If system crashes before eviction, dirty data is lost. Cache and RAM can be inconsistent.
  
  Most modern CPUs use write-back for L1 and L2 caches.

WRITE MISS HANDLING:
  Write-allocate: on write miss, load the block into cache first, then write.
    Used with write-back (since you'll modify the block in cache).
  
  No-write-allocate: on write miss, write directly to RAM without loading into cache.
    Used with write-through (already going to RAM anyway).

Common combinations:
  Write-back + Write-allocate: most L1/L2 caches.
  Write-through + No-write-allocate: simple systems, some L1 I-caches.`,
        ascii: `Write-Through vs Write-Back:

  STORE R1 → Memory[0x1000]:

  Write-Through:
  ┌─────┐                    ┌──────────┐         ┌─────────┐
  │ CPU │── write value ────►│  Cache   │─AND────►│   RAM   │
  └─────┘                    │(updated) │         │(updated)│
  Both updated simultaneously. Simple, but slow for RAM.

  Write-Back:
  ┌─────┐                    ┌──────────┐         ┌─────────┐
  │ CPU │── write value ────►│  Cache   │         │   RAM   │
  └─────┘                    │(updated) │         │(stale!) │
                              │dirty=1   │
                              └──────────┘
  RAM updated ONLY when cache line is evicted (or flushed).
  Fast writes! But RAM is stale until eviction.`,
      },
    ],
    formulas: [
      { label: 'Cache hit rate', formula: 'hits / (hits + misses)' },
      { label: 'Average access time (AMAT)', formula: 'T_hit + (1 − hit_rate) × T_miss_penalty' },
      { label: 'Number of cache lines', formula: 'cache_size / line_size' },
      { label: 'Index bits', formula: 'log₂(number_of_sets) = log₂(cache_lines / ways)' },
      { label: 'Offset bits', formula: 'log₂(cache_line_size_in_bytes)' },
      { label: 'Tag bits', formula: 'address_bits − index_bits − offset_bits' },
    ],
    freqTypes: [
      {
        type: 'Calculate tag, index, offset bits for a given cache configuration',
        approach: 'Start with offset (log2 of block size), then index (log2 of sets), remainder is tag.',
        example: {
          q: '16 KB 4-way set-associative cache, 64-byte blocks, 32-bit addresses. Find tag, index, offset bits.',
          steps: [
            'Offset bits: log₂(64) = 6 bits.',
            'Number of lines = 16 KB / 64 B = 256 lines.',
            'Number of sets = 256 / 4 (4-way) = 64 sets.',
            'Index bits: log₂(64) = 6 bits.',
            'Tag bits: 32 − 6 − 6 = 20 bits.',
          ],
          answer: 'Tag=20 bits, Index=6 bits, Offset=6 bits.',
        },
      },
    ],
  },


  // ============================================================
  // 7. VIRTUAL MEMORY (COA perspective)
  // ============================================================
  virtual_memory_coa: {
    title: 'Virtual Memory',
    why: 'Virtual memory is where OS and COA intersect. Address translation hardware (MMU, TLB, page tables), the physical implementation of paging in hardware, and how the CPU performs address translation are core COA topics.',
    concepts: [
      {
        name: 'Virtual Memory from the Hardware Perspective',
        body: `Virtual memory gives every process the ILLUSION of having the entire address space to itself.
On a 64-bit system, every process thinks it has 2^64 bytes (18 exabytes) of private address space.
In reality, physical RAM might be 8 GB or 16 GB.

This illusion is maintained by the CPU's Memory Management Unit (MMU).

Virtual address: what the program uses (e.g., 0x7FFF1234).
Physical address: actual location in RAM (e.g., 0x0034A000).

The MMU translates every virtual address to a physical address at hardware speed.
This translation happens for EVERY memory access — instruction fetch, data load, data store.

Benefits:
  Isolation: process A's virtual address 0x1000 maps to different physical memory than process B's 0x1000.
  Protection: page table entries include permission bits (read-only, no-execute).
  More memory than RAM: pages not actively used can be swapped to disk.
  Simplified loading: programs can be loaded at any physical address — virtual addresses are constant.`,
        ascii: `Virtual → Physical Translation:

  Process A                        Physical RAM
  Virtual address 0x1000 ──MMU──► Physical 0x5000
  Virtual address 0x2000 ──MMU──► Physical 0x9000

  Process B
  Virtual address 0x1000 ──MMU──► Physical 0x7000  ← different!
  Virtual address 0x2000 ──MMU──► Physical 0x3000

  Same virtual address → completely different physical address per process.
  Perfect isolation enforced by hardware.`,
      },
      {
        name: 'Page Table Structure in Hardware',
        body: `The page table is stored in MAIN MEMORY but accessed by hardware (the MMU).
On 64-bit systems, a single flat page table would be impossibly large.

Example: 64-bit virtual address space, 4 KB pages.
  Number of pages = 2^64 / 2^12 = 2^52 pages.
  Each page table entry = 8 bytes.
  Single-level page table size = 2^52 × 8 = 32 petabytes PER PROCESS!
  Clearly not feasible.

Solution: MULTI-LEVEL PAGE TABLES.
  Divide the virtual address into multiple fields.
  x86-64 uses 4-level page tables:
    PML4 table (Page Map Level 4)
    PDPT (Page Directory Pointer Table)
    PD (Page Directory)
    PT (Page Table)
    Offset (within page)
  
  The top-level table (PML4) is always in memory.
  Lower-level tables are only created for address ranges ACTUALLY USED.
  Most of the 2^64 address space is unused → most of the table structure doesn't exist → saves memory.

Page Table Entry (PTE) bits:
  Frame number: which physical frame holds this virtual page.
  Present/Valid bit: 1 = in RAM, 0 = not in RAM (triggers page fault).
  Read/Write bit: 0 = read-only, 1 = writable.
  User/Supervisor bit: 0 = kernel only, 1 = user-accessible.
  Dirty bit: 1 = page has been written to (must write back if evicted).
  Accessed bit: 1 = page has been accessed recently (used by page replacement).
  NX/XD bit: No-Execute / Execute-Disable. 1 = page cannot contain executable code.`,
        ascii: `x86-64 4-level page table address translation:

Virtual address: 48 bits used (sign-extended)
┌─────┬────────┬────────┬────────┬────────┬──────────────┐
│Sign │ PML4   │  PDPT  │   PD   │   PT   │   Offset     │
│ext  │ (9 bit)│ (9 bit)│ (9 bit)│ (9 bit)│  (12 bits)   │
└─────┴────┬───┴───┬────┴───┬────┴───┬────┴──────────────┘
           │       │        │        │
           ▼       ▼        ▼        ▼
  CR3 → [PML4 table] → [PDPT] → [PD] → [PT] → Physical Frame
  
  CR3 register: holds physical address of PML4 table for current process.
  OS switches CR3 on context switch (changes entire virtual address space).
  
  4 memory accesses just to translate ONE virtual address!
  → Why TLB (cache of recent translations) is critical.`,
      },
      {
        name: 'TLB — Translation Lookaside Buffer',
        body: `The TLB is a hardware cache specifically for page table entries (PTEs).

Problem: without TLB, EVERY memory access requires 4 memory accesses for page table traversal PLUS the actual data access = 5 total.

TLB solution:
  Cache the most recently used virtual→physical translations.
  On a TLB hit: translation in 1 cycle, no page table walk needed.
  On a TLB miss: walk the page table (4 memory accesses), cache result in TLB.

TLB is fully associative: any virtual page number can be in any TLB entry.
Small but fast: typically 16–64 entries for L1 TLB. 512–2048 entries for L2 TLB.

TLB hit rate is typically 99%+ for normal workloads (temporal locality of address translations).

TLB Miss Handling:
  Hardware TLB miss handler (x86): CPU itself walks the page table. Fast but only works for the specific page table format.
  Software TLB miss handler (MIPS, SPARC): OS handles TLB miss via exception. Flexible but slower.

TLB and Context Switches:
  On a process switch, all TLB entries become invalid (they belonged to the old process).
  Naive approach: FLUSH the entire TLB on context switch.
  Better: ASID (Address Space ID) tags each TLB entry with which process owns it.
    TLB entries with different ASID remain valid across context switches.
    Only need to flush TLB when ASIDs are recycled.`,
        ascii: `TLB integration in address translation:

Virtual Address (VA)
         │
    VPN (virtual page number) extracted
         │
         ▼
    ┌─────────────────┐
    │      TLB        │ ← Checked FIRST (hardware, 1 cycle)
    │ VPN | PFN | bits│
    │ ─── │ ─── │ ─── │
    │ 0x5 │ 0x3 │ R/W │ ← recent translation cached
    │ 0x7 │ 0x9 │ R   │
    └──────┬──────┘
    TLB Hit│         TLB Miss → walk page table (4 RAM accesses)
           │              → load result into TLB
           ▼
    Physical Frame Number (PFN)
           │
    PFN | Offset → Physical Address
           │
           ▼
         RAM`,
      },
    ],
    formulas: [
      { label: 'Virtual address bits (x86-64)', formula: '48 bits used: 9+9+9+9+12 (PML4+PDPT+PD+PT+Offset)' },
      { label: 'Page size', formula: 'Typically 4 KB = 2^12 bytes (12 offset bits)' },
      { label: 'EMAT with TLB', formula: 'h×(TLB_time + T_mem) + (1−h)×(TLB_time + n×T_mem + T_mem) where n=page table levels' },
      { label: 'CR3 register', formula: 'Holds physical address of top-level page table for current process' },
    ],
    freqTypes: [
      {
        type: 'How does the CPU translate a virtual address to a physical address?',
        approach: 'Trace: VA → TLB check → (if miss) page table walk → physical address.',
        example: {
          q: 'Process accesses virtual address 0x40001234 on a 2-level page table system (10+10+12).',
          steps: [
            '1. VPN1 = bits[31:22] = 0x100; VPN2 = bits[21:12] = 0x001; Offset = 0x234.',
            '2. Check TLB: if VPN1.VPN2 cached → get PFN immediately (1 cycle).',
            '3. TLB miss: read CR3 → Page Directory physical address.',
            '4. Read PDE[VPN1] from Page Directory → get Page Table physical address.',
            '5. Read PTE[VPN2] from Page Table → get PFN (Physical Frame Number).',
            '6. Physical address = PFN × 4096 + 0x234.',
            '7. Store translation in TLB for future use.',
          ],
          answer: 'TLB hit: 1 cycle + memory access. TLB miss: 2 RAM reads (page table walk) + memory access.',
        },
      },
    ],
  },


  // ============================================================
  // 8. ADDRESSING MODES
  // ============================================================
  addressing_modes: {
    title: 'Addressing Modes',
    why: 'Addressing modes define how an instruction specifies the location of its operands. They are a direct part of the ISA and appear in nearly every COA exam. You must identify the mode and compute the effective address for each.',
    concepts: [
      {
        name: 'What Are Addressing Modes?',
        body: `An instruction needs to specify WHERE its operands are.
The operand could be: a constant value embedded in the instruction, a register, a memory location.
The method used to specify the operand location is called the ADDRESSING MODE.

Why multiple addressing modes?
  Different situations need different ways to specify data:
  "Use the value 5" → immediate (constant in instruction)
  "Use the value in register R1" → register direct
  "Use the value at memory address 0x1000" → direct
  "Use the value at the address stored in R1" → register indirect
  "Use the value at address (R1 + 4)" → base + displacement (for struct fields)
  "Use the value at address (R1 + R2)" → base + index (for array indexing)

Effective Address (EA):
  The ACTUAL memory address where the operand is located.
  Computed differently for each addressing mode.
  For register modes: no memory access needed.
  For memory modes: EA must be computed, then memory is accessed.`,
      },
      {
        name: 'All Addressing Modes with Examples',
        body: `━━━ 1. IMMEDIATE ADDRESSING ━━━
  The operand is a CONSTANT VALUE embedded directly in the instruction itself.
  No memory access needed. The value is part of the instruction encoding.
  
  Example: MOV R1, #5      → R1 = 5 (the number 5 is in the instruction)
           ADD R1, R1, #10  → R1 = R1 + 10
  
  Effective Address: N/A (no address — the value IS in the instruction)
  Use: initializing registers, small constants, loop increments.
  Limitation: constant must fit in the instruction's immediate field (e.g., 8 bits, 12 bits).

━━━ 2. REGISTER (DIRECT) ADDRESSING ━━━
  The operand is in a REGISTER. No memory access needed.
  Fastest addressing mode for operands (registers accessed in 1 cycle).
  
  Example: MOV R1, R2     → R1 = R2
           ADD R3, R1, R2  → R3 = R1 + R2
  
  EA: N/A (operand is in register, not memory)
  Use: arithmetic, logic operations, moving data between registers.

━━━ 3. DIRECT (ABSOLUTE) ADDRESSING ━━━
  The instruction contains the EXACT MEMORY ADDRESS of the operand.
  
  Example: LOAD R1, 0x1000  → R1 = Memory[0x1000]
           STORE R1, 0x2000  → Memory[0x2000] = R1
  
  EA = address field in the instruction
  Use: global variables, fixed memory locations.
  Limitation: address is fixed at compile time. No flexibility.

━━━ 4. INDIRECT ADDRESSING ━━━
  The instruction gives an address, which contains ANOTHER ADDRESS (the address of the actual operand).
  Like following a pointer — dereference once.
  
  Example: LOAD R1, (0x1000)
    Memory[0x1000] contains the value 0x2000.
    R1 = Memory[Memory[0x1000]] = Memory[0x2000]
  
  EA = Memory[address in instruction]
  Two memory accesses: one to get EA, one to get operand.
  Use: pointer indirection, implementing pointer variables.

━━━ 5. REGISTER INDIRECT ADDRESSING ━━━
  A register holds the address of the operand.
  The register is a POINTER — it stores an address, not the value.
  
  Example: LOAD R1, (R2)  → R1 = Memory[R2]  (R2 contains the address)
           STORE R1, (R3)  → Memory[R3] = R1
  
  EA = contents of register
  One register read, one memory access.
  Use: pointer dereferencing in high-level languages (e.g., *ptr in C).

━━━ 6. BASE + DISPLACEMENT (Base + Offset) ADDRESSING ━━━
  Effective address = base register + a constant displacement in the instruction.
  The displacement is a signed constant embedded in the instruction.
  
  Example: LOAD R1, 8(R2)  → R1 = Memory[R2 + 8]
  
  EA = R2 + 8
  Use: accessing structure/record fields (base = struct start, displacement = field offset).
       Stack frame access: 8(SP) accesses stack variable at offset 8 from stack pointer.
  
  This is the MOST IMPORTANT addressing mode in practice — used for ALL struct and stack access.

━━━ 7. INDEXED ADDRESSING ━━━
  Effective address = base address (in instruction) + index register.
  Index register typically holds the LOOP COUNTER for array access.
  
  Example: LOAD R1, 0x1000(R2)  → R1 = Memory[0x1000 + R2]
  
  EA = constant_address + index_register
  Use: scanning arrays where R2 is the offset from the array start.

━━━ 8. BASE + INDEX ADDRESSING ━━━
  Effective address = base register + index register (both in registers).
  Maximum flexibility for array and pointer arithmetic.
  
  Example: LOAD R1, (R2, R3)  → R1 = Memory[R2 + R3]
  
  EA = R2 + R3
  Use: 2D arrays (R2 = row start, R3 = column offset).

━━━ 9. BASE + INDEX + DISPLACEMENT ━━━
  EA = base_register + index_register × scale + displacement.
  
  Example (x86): MOV EAX, [EBX + ECX*4 + 8]
  EA = EBX + ECX×4 + 8
  
  Use: accessing element [i] of an array starting at a displaced address.
  Handles: base struct pointer + array field + element index × element_size in one instruction.

━━━ 10. PC-RELATIVE ADDRESSING ━━━
  EA = PC + displacement (signed offset from the instruction's address).
  Used for BRANCH instructions and position-independent code.
  
  Example: BEQ +20  → if equal, jump to (PC + 20)
  
  EA = PC + offset
  Benefit: code can be loaded at any address and still work (position-independent).
  Use: all conditional and unconditional branches.

━━━ 11. AUTO-INCREMENT / AUTO-DECREMENT ━━━
  EA = register, then register is automatically incremented (or decremented).
  Useful for sequential array/memory scans.
  
  Example: LOAD R1, (R2)+  → R1 = Memory[R2]; R2 = R2 + element_size
           STORE R1, -(R3)  → R3 = R3 - element_size; Memory[R3] = R1
  
  Use: string processing, stack push/pop implementations.`,
        ascii: `Summary of addressing modes:

Mode              │ Operand Location              │ EA Calculation
──────────────────│───────────────────────────────│────────────────────────
Immediate         │ Constant in instruction       │ N/A (value = constant)
Register          │ Register                       │ N/A (value = reg)
Direct            │ Memory[address_in_instr]      │ EA = address field
Indirect          │ Memory[Memory[address]]       │ EA = Memory[addr field]
Register Indirect │ Memory[register]              │ EA = reg value
Base+Displacement │ Memory[base_reg + const]      │ EA = reg + displacement
Indexed           │ Memory[const + index_reg]     │ EA = const + index_reg
Base+Index        │ Memory[base_reg + index_reg]  │ EA = base + index
PC-Relative       │ Memory[PC + displacement]     │ EA = PC + offset
Auto-Increment    │ Memory[reg], then reg++       │ EA = reg (then reg +=)`,
      },
    ],
    formulas: [
      { label: 'Direct', formula: 'EA = address_in_instruction' },
      { label: 'Register Indirect', formula: 'EA = contents_of_register' },
      { label: 'Base + Displacement', formula: 'EA = base_register + constant' },
      { label: 'Indexed', formula: 'EA = constant_address + index_register' },
      { label: 'PC-Relative', formula: 'EA = PC + signed_offset' },
      { label: 'Base+Index+Displacement (x86)', formula: 'EA = base + index × scale + displacement' },
    ],
    freqTypes: [
      {
        type: 'Identify the addressing mode and compute EA',
        approach: 'Identify which registers and constants are involved, then apply the formula.',
        example: {
          q: 'Given: R1=0x100, R2=0x200. Memory[0x100]=0x500, Memory[0x300]=42. Find operand for each: (a) LOAD R3, #25 (b) LOAD R3, R1 (c) LOAD R3, (R1) (d) LOAD R3, 0x200(R1)',
          steps: [
            '(a) Immediate: operand = 25 (the constant itself). No memory access.',
            '(b) Register: operand = R1 = 0x100. No memory access.',
            '(c) Register Indirect: EA = R1 = 0x100. Operand = Memory[0x100] = 0x500.',
            '(d) Base+Displacement: EA = R1 + 0x200 = 0x100 + 0x200 = 0x300. Operand = Memory[0x300] = 42.',
          ],
          answer: '(a) 25, (b) 0x100, (c) 0x500, (d) 42.',
        },
      },
    ],
  },

  // ============================================================
  // 9. INSTRUCTION FORMATS
  // ============================================================
  instruction_formats: {
    title: 'Instruction Formats',
    why: 'Instruction formats define how bits are organized in a machine instruction. Fixed vs variable length, the tradeoff between instruction count and code size, and decoding implications are core COA topics.',
    concepts: [
      {
        name: 'What is an Instruction Format?',
        body: `An instruction format defines the BINARY LAYOUT of a machine instruction — how many bits, which bits represent the opcode, operands, addressing mode, and immediate values.

Every instruction in the ISA must fit into one or more defined formats.
The format determines: what operations are possible, how many operands, how addresses are specified.

Key fields in an instruction:
  OPCODE: specifies WHICH operation to perform (ADD, LOAD, BRANCH...). Typically 4–8 bits.
  OPERAND FIELDS: specify WHERE the data is (register numbers, memory addresses, constants).
  ADDRESSING MODE bits: sometimes explicitly encoded, sometimes implied by the opcode.

Design tradeoffs:
  More opcode bits → more instruction types → richer ISA.
  More operand bits → larger addresses/constants → more flexibility.
  Fixed-length instructions → easier hardware decoding, simpler pipelining.
  Variable-length instructions → more compact code, but complex decode hardware.`,
        ascii: `Generic instruction format:
┌──────────────────────────────────────────────────────────┐
│  Opcode  │   Operand 1  │   Operand 2  │   Operand 3    │
│  (n bits)│  (m bits)    │  (m bits)    │  (m bits)      │
└──────────────────────────────────────────────────────────┘
Instruction width: typically 16, 32, or 64 bits total.

Example 32-bit MIPS R-type format:
│ opcode(6)│ rs(5)│ rt(5)│ rd(5)│shamt(5)│ funct(6) │
│000000    │ 01001│ 01010│ 01011│ 00000  │ 100000   │
→ ADD R11, R9, R10 (R11 = R9 + R10)`,
      },
      {
        name: 'Fixed vs Variable Length Instructions',
        body: `FIXED-LENGTH INSTRUCTIONS:
  Every instruction is the SAME number of bits (typically 32 bits for RISC).
  
  Advantages:
    Simple, fast decoding — no need to determine instruction length first.
    Easy pipelining — instruction fetch always gets one complete instruction.
    Predictable performance.
    No alignment issues.
  
  Disadvantages:
    Less efficient encoding — short instructions waste bits.
    Code density is lower — programs take more memory.
    Limited immediate value size (constrained by fixed bit budget).
  
  Used in: RISC architectures — MIPS, ARM (32-bit Thumb-2: uses both 16 and 32-bit), RISC-V.

VARIABLE-LENGTH INSTRUCTIONS:
  Instructions can be 1 to 15+ bytes depending on the operation.
  
  Advantages:
    Better code density — simple operations use fewer bytes.
    More flexibility — large immediate values can have their own encoding.
    Legacy compatibility — x86 keeps adding new instruction formats.
  
  Disadvantages:
    Complex decoding — must determine instruction length before decoding.
    Harder to pipeline — can't fetch the next instruction until current one is decoded.
    Variable alignment issues.
    Hardware is more complex and power-hungry.
  
  Used in: CISC architectures — x86, x86-64.
  
  x86 instruction length: 1 to 15 bytes.
  A modern x86 instruction = prefixes (0–4 bytes) + opcode (1–3 bytes) + ModRM + SIB + displacement + immediate.`,
        ascii: `Fixed-length (MIPS 32-bit):

Instruction 1: [32 bits exactly]
Instruction 2: [32 bits exactly]
Instruction 3: [32 bits exactly]
Always 4 bytes. Simple decode.

Variable-length (x86):
Instruction 1: [2 bytes] (MOV AL, 5)
Instruction 2: [5 bytes] (MOV EAX, 0x12345678)
Instruction 3: [1 byte]  (NOP)
Instruction 4: [7 bytes] (MOV [EBX+EAX*4+8], 0xFFFF)

Decoder must figure out where each instruction ends before decoding the next.`,
      },
      {
        name: 'MIPS Instruction Formats — A Complete Example',
        body: `MIPS uses 32-bit fixed-length instructions with 3 formats:

━━━ R-Type (Register) — arithmetic and logic ━━━
  │ opcode(6) │ rs(5) │ rt(5) │ rd(5) │ shamt(5) │ funct(6) │
  
  opcode: for R-type, always 000000 (the funct field distinguishes operations).
  rs, rt: source registers.
  rd: destination register.
  shamt: shift amount (for shift instructions, else 00000).
  funct: function code — specifies the exact operation (ADD=100000, SUB=100010, AND=100100...).
  
  Example: ADD $rd, $rs, $rt
  Encoding: opcode=000000, rs=01001, rt=01010, rd=01011, shamt=00000, funct=100000

━━━ I-Type (Immediate) — arithmetic with immediate, loads, stores, branches ━━━
  │ opcode(6) │ rs(5) │ rt(5) │ immediate(16) │
  
  opcode: specifies the operation (ADDI=001000, LOAD=100011, STORE=101011, BEQ=000100...).
  rs: source register (base register for LOAD/STORE, compared register for branches).
  rt: destination (for ADDI) or source (for STORE).
  immediate: 16-bit signed constant (can represent -32768 to 32767, sign-extended to 32 bits).
  
  Example: ADDI $rt, $rs, 100
  Encoding: opcode=001000, rs=reg_num, rt=reg_num, immediate=0000000001100100

━━━ J-Type (Jump) — unconditional jumps ━━━
  │ opcode(6) │ address(26) │
  
  address: 26-bit jump target (bits 27:2 of the target address, bits 31:28 from current PC).
  
  Example: J 0x00400020
  Encoding: opcode=000010, address=26-bit_form_of_target`,
        ascii: `MIPS 32-bit format breakdown:

R-Type: ADD $s3, $s1, $s2
31    26 25  21 20  16 15  11 10  6 5     0
┌───────┬─────┬─────┬─────┬─────┬───────┐
│000000 │10001│10010│10011│00000│100000 │
│ R-type│ $s1 │ $s2 │ $s3 │  0  │ ADD   │
└───────┴─────┴─────┴─────┴─────┴───────┘

I-Type: ADDI $t0, $s0, 4
31    26 25  21 20  16 15            0
┌───────┬─────┬─────┬────────────────┐
│001000 │10000│01000│0000000000000100│
│ ADDI  │ $s0 │ $t0 │      4        │
└───────┴─────┴─────┴────────────────┘`,
      },
    ],
    formulas: [
      { label: 'MIPS R-type', formula: 'opcode(6)+rs(5)+rt(5)+rd(5)+shamt(5)+funct(6) = 32 bits' },
      { label: 'MIPS I-type', formula: 'opcode(6)+rs(5)+rt(5)+immediate(16) = 32 bits' },
      { label: 'MIPS J-type', formula: 'opcode(6)+address(26) = 32 bits' },
      { label: 'Max immediate value (16-bit signed)', formula: '−32,768 to 32,767 (sign-extended to 32 bits)' },
    ],
    freqTypes: [
      {
        type: 'Decode a 32-bit MIPS instruction',
        approach: 'Extract opcode first, identify type, then extract fields.',
        example: {
          q: 'Decode: 0x00AF8020 (binary: 00000000 10101111 10000000 00100000)',
          steps: [
            'Bits [31:26] = 000000 → opcode = 0 → R-type instruction.',
            'Bits [25:21] = 00101 = 5 → rs = $5 (=$a1).',
            'Bits [20:16] = 01111 = 15 → rt = $15 (=$t7).',
            'Bits [15:11] = 10000 = 16 → rd = $16 (=$s0).',
            'Bits [10:6] = 00001 → shamt = 1.',
            'Bits [5:0] = 000000 → funct = 0 = SLL (shift left logical).',
            'Instruction: SLL $s0, $t7, 1 → $s0 = $t7 << 1.',
          ],
          answer: 'SLL $s0, $t7, 1 — shift $t7 left by 1 bit and store in $s0.',
        },
      },
    ],
  },


  // ============================================================
  // 10. PIPELINING
  // ============================================================
  pipelining: {
    title: 'Pipelining',
    why: 'Pipelining is the single most important performance technique in CPU design. Hazards — structural, data, and control — with their exact solutions are mandatory exam knowledge. Speedup calculation and pipeline diagrams appear in every COA exam.',
    concepts: [
      {
        name: 'What is Pipelining?',
        body: `Pipelining is a technique where multiple instructions are overlapped in execution.
Instead of completely finishing one instruction before starting the next, the CPU SIMULTANEOUSLY works on multiple instructions at different stages.

Analogy — Car Assembly Line:
  Without pipelining: one car is fully assembled at one station before starting the next.
  With pipelining: station 1 puts on the engine (car 1), station 2 does the body (car 2), station 3 does paint (car 3) — all simultaneously.

MIPS 5-stage pipeline:
  Stage 1 — IF  (Instruction Fetch):  PC → Memory → fetch instruction into pipeline register.
  Stage 2 — ID  (Instruction Decode): decode instruction, read source registers from register file.
  Stage 3 — EX  (Execute):           ALU computes result or effective address.
  Stage 4 — MEM (Memory Access):      load or store data from/to data memory.
  Stage 5 — WB  (Write Back):        write result to destination register.

Without pipelining (single-cycle):
  Each instruction takes 5 cycles (all 5 stages sequential).
  Throughput: 1 instruction per 5 cycles = 0.2 IPC.

With pipelining (5-stage):
  Each stage takes 1 cycle.
  After the pipeline is full: 1 instruction COMPLETES every cycle.
  Throughput: 1 IPC (in ideal conditions).
  
  Speedup = number of stages (in ideal conditions).
  5-stage pipeline → up to 5× speedup.`,
        ascii: `Pipeline execution diagram:

Time:      1    2    3    4    5    6    7    8    9
─────────────────────────────────────────────────────
Instr 1:  [IF] [ID] [EX] [MEM][WB]
Instr 2:       [IF] [ID] [EX] [MEM][WB]
Instr 3:            [IF] [ID] [EX] [MEM][WB]
Instr 4:                 [IF] [ID] [EX] [MEM][WB]
Instr 5:                      [IF] [ID] [EX] [MEM][WB]

Without pipeline: 5 instructions × 5 cycles = 25 cycles.
With pipeline:    Instruction 5 completes at cycle 9. Still 5 cycles for first, then 1 per cycle.
Speedup ≈ 25/9 ≈ 2.8 (less than 5 due to pipeline fill/drain time).
As number of instructions grows: speedup approaches 5 asymptotically.`,
      },
      {
        name: 'Pipeline Registers',
        body: `Between each pipeline stage, there are PIPELINE REGISTERS (also called latch or interstage registers).
These registers hold the state produced by one stage so the NEXT stage can use it while the PREVIOUS stage starts on the next instruction.

MIPS pipeline registers:
  IF/ID:  holds: instruction bits, PC+4.
  ID/EX:  holds: decoded control signals, register values read from register file, immediate value, PC+4.
  EX/MEM: holds: ALU result, zero flag (for branches), RT register value (for STORE), destination register number.
  MEM/WB: holds: data from memory (for LOAD), ALU result (for non-LOAD), destination register number.

Why pipeline registers?
  Without them, each stage would need to hold results while waiting for later stages.
  Data would be overwritten when the next instruction enters the stage.
  Pipeline registers ensure each instruction's data is preserved through all stages.`,
        ascii: `Pipeline registers between stages:

  [IF] ──IF/ID──► [ID] ──ID/EX──► [EX] ──EX/MEM──► [MEM] ──MEM/WB──► [WB]
         holds:           holds:          holds:            holds:
         instr            ctrl sig        ALU result        mem data
         PC+4             reg values      zero flag         ALU result
                          imm field       dest reg#         dest reg#
                          PC+4

  At each clock edge, values shift one stage to the right (like a shift register).
  The instruction's data "flows" from left to right through the pipeline.`,
      },
      {
        name: 'Pipeline Hazards — Structural Hazard',
        body: `A HAZARD is a situation that prevents the next instruction from executing in its designated pipeline stage.
Hazards reduce pipeline throughput by introducing STALLS (bubble/NOP cycles).

STRUCTURAL HAZARD:
  Two instructions need the SAME hardware resource at the SAME time.

Classic example — single unified memory (instruction fetch AND data memory):
  Instruction 1 is in MEM stage (reading data from memory).
  Instruction 4 is in IF stage (reading instruction from memory).
  Both need the MEMORY at the same time → structural hazard!

Solution 1: STALL — insert a bubble (NOP) to delay one instruction.
  Hardware inserts a pipeline bubble automatically.
  1 cycle wasted = reduced throughput.

Solution 2: SEPARATE RESOURCES — Harvard architecture style.
  Split instruction memory and data memory (or separate I-cache and D-cache in practice).
  Both accesses can happen simultaneously.
  Most modern CPUs do this: separate L1 instruction cache and L1 data cache.

Example — register file port conflict:
  If two instructions both need to WRITE BACK in the same cycle but the register file has only one write port → structural hazard.
  Solution: implement 2 write ports in the register file.`,
        ascii: `Structural hazard — memory conflict:

  Cycle:    1    2    3    4    5    6
  Instr1:  [IF] [ID] [EX] [MEM]← CONFLICT!
                                  Both in MEM same cycle
  Instr4:  [IF] [IF] ← STALL    [IF] [ID] [EX] [MEM][WB]
  (Instr4 must wait 1 cycle)

  Solution: separate I-cache and D-cache
  Instr1's [MEM] accesses D-cache
  Instr4's [IF] accesses I-cache
  No conflict → no stall.`,
      },
      {
        name: 'Pipeline Hazards — Data Hazard',
        body: `DATA HAZARD:
  An instruction depends on the result of a previous instruction that is still in the pipeline.
  The dependent instruction reads a register BEFORE the earlier instruction has written its result.

Three types of data dependencies (RAW is the critical one):
  RAW (Read After Write) — TRUE DATA DEPENDENCY: most common and problematic.
    Instr 2 reads a register that Instr 1 is still computing.
  WAR (Write After Read) — ANTI-DEPENDENCY: rare in simple pipelines.
  WAW (Write After Write) — OUTPUT DEPENDENCY: rare in simple pipelines.

RAW hazard example:
  I1: ADD R3, R1, R2    ; R3 = R1 + R2  (writes R3 in WB stage, cycle 5)
  I2: SUB R4, R3, R5    ; R4 = R3 - R5  (reads R3 in ID stage, cycle 3)
  Problem: I2 reads R3 at cycle 3, but I1 doesn't write R3 until cycle 5!
  I2 reads the OLD (stale) value of R3.

Solutions:

STALLING (Pipeline interlock):
  Detect dependency in hardware. Stall (pause) I2 until I1 has written R3.
  I1 writes R3 in WB at cycle 5.
  I2 must read R3 in ID. Move I2's ID to cycle 6 → stall for 2 cycles.
  Wastes 2 cycles → 40% performance loss for every RAW hazard.

FORWARDING / BYPASSING (Preferred solution):
  Don't wait for the result to be written to the register file.
  "Forward" the result from WHEREVER IT IS in the pipeline (EX/MEM or MEM/WB register) directly to the ALU input.
  
  I1 result is ready in EX/MEM register at cycle 4.
  Forward it directly to I2's ALU input at cycle 4.
  I2 can execute at cycle 4 instead of waiting until cycle 6!
  Zero stall cycles for EX-EX forwarding.
  
  Load-Use Hazard (cannot fully forward):
    LOAD R1, addr ; R1 available in MEM stage (after memory read)
    ADD R2, R1, R3 ; needs R1 at EX stage — but load data not ready yet!
    Cannot forward from MEM to EX (data not ready one cycle early).
    Must stall 1 cycle (insert bubble).`,
        ascii: `Data hazard and forwarding:

Without forwarding (stalls):
  Cycle:  1    2    3    4    5    6    7
  I1 ADD: [IF] [ID] [EX] [MEM][WB]    ← R3 written in cycle 5
  I2 SUB:      [IF] [ID] [stall][stall][ID][EX][MEM][WB]
                         ← I2 must wait until cycle 5 for R3

With EX→EX forwarding:
  Cycle:  1    2    3    4    5
  I1 ADD: [IF] [ID] [EX] [MEM][WB]
  I2 SUB:      [IF] [ID] [EX] [MEM][WB]
                        ↑ Forward EX/MEM result → I2's ALU input
                          No stall! 

Load-Use hazard (1 stall unavoidable):
  Cycle:  1    2    3    4    5    6
  LOAD R1:[IF] [ID] [EX] [MEM][WB]
  ADD R2:      [IF] [ID] [stall][EX][MEM][WB]
                          ↑ 1 bubble inserted. Cannot avoid.
                  MEM result only available at end of cycle 4,
                  ADD needs it at beginning of cycle 4.`,
      },
      {
        name: 'Pipeline Hazards — Control Hazard',
        body: `CONTROL HAZARD (Branch Hazard):
  Caused by BRANCH instructions. The CPU doesn't know which instruction to fetch next until the branch is resolved.

The problem:
  During ID or EX stage, the branch instruction determines: "take the branch or fall through?"
  While waiting for this decision, the CPU has already fetched 1–3 instructions after the branch.
  If the branch IS taken, those fetched instructions are from the WRONG path → must be discarded (flushed).

Solutions:

STALL (Branch penalty):
  Freeze the pipeline until branch outcome is known.
  5-stage MIPS: branch resolved in MEM stage → 3 cycles wasted per branch.
  Very expensive: if 20% of instructions are branches → 3 × 20% = 60% of cycles wasted!

BRANCH PREDICTION:
  CPU GUESSES whether branch will be taken, continues fetching along the predicted path.
  If correct: no penalty (keep those instructions).
  If wrong: FLUSH the incorrectly fetched instructions (misprediction penalty).
  
  Static prediction: always predict "not taken" (branch falls through). Simple.
  Dynamic prediction: use Branch Prediction Unit (BPU) with history of past behavior.
    1-bit predictor: remember last outcome (taken/not taken). 93% accuracy typical.
    2-bit predictor: two-bit saturating counter. More stable. Industry standard.
    Correlating predictor: uses history of MULTIPLE previous branches.
    Modern CPUs: tournament predictors, TAGE predictors. 95–99% accuracy.
  
  Misprediction penalty on modern deep pipelines: 10–20 cycles per misprediction.

DELAYED BRANCH:
  Used in MIPS. Always execute 1 instruction AFTER a branch (the "delay slot") regardless of outcome.
  Compiler fills the delay slot with a useful instruction from BEFORE the branch.
  If nothing useful: put NOP.
  Effectively gives the hardware 1 free cycle to determine branch outcome.

BRANCH RESOLUTION EARLY:
  Design: resolve branch in the ID stage instead of EX.
  Move comparator to ID stage. Only 1 cycle penalty instead of 3.
  Used in simple RISC designs.`,
        ascii: `Control hazard:

  Cycle:   1    2    3    4    5    6
  BEQ R1,R2,LOOP: [IF][ID][EX][MEM][WB]
  Instr A:        [IF][ID][EX] ← wrong if branch taken!
  Instr B:             [IF][ID] ← wrong if branch taken!
  LOOP:                             [IF]← correct

  Without prediction: stall 3 cycles per branch (3 bubbles inserted).

  With 2-bit predictor predicts "not taken":
  Correct prediction → no penalty! A and B continue.
  Wrong prediction → flush A and B → 2-cycle penalty.
  With 95% accuracy and 20% branch frequency:
    Penalty = 0.20 × (1 - 0.95) × 2 = 0.002 cycles per instruction average.
  Excellent!`,
      },
      {
        name: 'Pipeline Performance — Speedup Calculation',
        body: `Ideal pipeline speedup = number of stages.
But hazards, stalls, and pipeline fill/drain reduce actual speedup.

THROUGHPUT: instructions completed per cycle.
  Ideal: 1 instruction/cycle (IPC = 1).
  With stalls: IPC = 1 / (1 + stall_cycles_per_instruction).

LATENCY: time for one instruction to complete.
  Single-cycle: n cycles (where n = number of stages).
  Pipelined: also n cycles (same latency — pipeline doesn't speed up individual instructions).
  
  Pipelining improves THROUGHPUT, not individual instruction LATENCY.

Speedup formula:
  Time without pipeline = N instructions × k cycles/instruction = N × k cycles
  Time with pipeline = k + (N-1) cycles ≈ N cycles for large N
  Speedup = (N × k) / (k + N - 1) ≈ k (number of stages) for large N

With stalls:
  Effective CPI = Ideal CPI + stall cycles per instruction
  Speedup = (CPI_without_pipeline × clock_period_single) / (CPI_with_hazards × clock_period_pipelined)
  
  Note: pipelining also REDUCES cycle time (each stage is simpler → faster clock).
  This multiplies the speedup.`,
        ascii: `Speedup calculation example:

  Single-cycle CPU: each instruction takes 10ns.
  5-stage pipelined CPU: each stage takes 2ns (clock period = 2ns).
  
  For 1000 instructions:
    Single-cycle: 1000 × 10ns = 10,000ns
    Pipeline (ideal): (5 + 999) × 2ns = 2,008ns
    Ideal speedup: 10,000 / 2,008 ≈ 4.98 ≈ 5 ✓
  
  With 1 stall cycle per 4 instructions (load-use hazards):
    Stall CPI = 1 + (1/4) = 1.25
    Pipeline time = 1000 × 1.25 × 2ns = 2,500ns
    Actual speedup: 10,000 / 2,500 = 4.0

  Formula:
    Speedup = (CPI_nonpipelined / CPI_pipelined) × (T_nonpipelined / T_pipelined)
            = (5 / 1.25) × (10ns / 2ns)
            = 4 × 5 = 20?   No — CPI_nonpipelined is 1, T_nonpipelined is 10ns.
  
  Correctly: Speedup = T_nonpipelined / T_pipelined = 10,000 / 2,500 = 4.`,
      },
    ],
    formulas: [
      { label: 'Ideal pipeline throughput', formula: '1 instruction per clock cycle (IPC = 1)' },
      { label: 'Pipeline speedup (large N)', formula: '≈ number of stages k' },
      { label: 'CPI with stalls', formula: 'CPI = 1 + stall_rate × stall_cycles' },
      { label: 'Pipeline time', formula: 'k + (N−1) cycles for N instructions through k-stage pipeline' },
      { label: 'Load-use stall', formula: '1 cycle stall unavoidable (even with forwarding)' },
    ],
    freqTypes: [
      {
        type: 'Identify hazard type and solution for a given instruction sequence',
        approach: 'Check each pair for RAW dependency, structural conflicts, or branch instructions.',
        example: {
          q: 'Identify hazards: (1)LOAD R1,[addr] (2)ADD R3,R1,R2 (3)BEQ R3,R0,LOOP (4)SUB R5,R3,R4',
          steps: [
            'I1→I2: LOAD R1 → ADD uses R1. Load-Use RAW hazard → 1 cycle stall (cannot avoid).',
            'I2→I3: ADD writes R3 → BEQ reads R3. RAW hazard → forwarding from MEM/WB to branch comparator, or 1 stall.',
            'I3: BEQ → Control hazard. Pipeline fetches I4 before knowing branch outcome. If taken, I4 is wrong.',
            'I2→I4: ADD writes R3 → SUB reads R3. RAW hazard → forwarding from EX/MEM resolves it (no stall).',
          ],
          answer: 'Load-use stall (I1→I2): 1 stall. Branch hazard (I3): prediction/stall. All other RAW hazards: forwarding handles them.',
        },
      },
    ],
  },


  // ============================================================
  // 11. RISC vs CISC
  // ============================================================
  risc_cisc: {
    title: 'RISC vs CISC',
    why: 'RISC vs CISC is a classic computer architecture question asked in virtually every interview. You must compare design philosophies, instruction sets, pipeline friendliness, and give real examples (ARM vs x86).',
    concepts: [
      {
        name: 'Historical Context — Why Two Philosophies?',
        body: `In the 1970s–1980s, computers had very limited RAM. Programmers wrote in assembly.
The dominant idea: make instructions as POWERFUL as possible — one instruction does as much as possible.
This became CISC (Complex Instruction Set Computer).

The x86 architecture (1978) had hundreds of instructions, some very complex:
  MOVSB: copy an entire string from one memory location to another in a single instruction.
  ENTER/LEAVE: set up and tear down entire stack frames with one instruction.
  Loop control instructions that combine decrement + branch.

As hardware improved, researchers (led by David Patterson and John Hennessy) made a discovery:
  Compilers mostly used only 20% of the instruction set (the simple ones).
  The complex instructions were rarely generated by compilers — mainly hand-coded assembly.
  Complex instructions were SLOW to decode and complicated pipelining.
  
Their insight: FEWER, SIMPLER instructions executed FASTER is better than fewer complex ones.
This became RISC (Reduced Instruction Set Computer).`,
      },
      {
        name: 'RISC — Reduced Instruction Set Computer',
        body: `RISC Design Principles:
  1. SIMPLE instructions only: each instruction does one simple, clearly defined operation.
  2. FIXED instruction length: all instructions the same size (32 bits for most RISC).
  3. LOAD-STORE architecture: only LOAD and STORE instructions access memory. All other operations (ADD, SUB, AND...) work ONLY on registers.
  4. Large register set: 32 or more general-purpose registers to minimize memory access.
  5. Hardwired control unit: simple, fast — no microcode ROM.
  6. Pipeline-friendly: single-cycle execution (almost) for most instructions.
  7. Compiler optimization: rely on compiler to optimize instruction sequences.

Benefits:
  Fast decode: fixed length, regular format → 1-cycle decode always.
  High clock frequency: simple stages → shorter critical path → faster clock.
  Good pipelining: simple instructions pipeline efficiently.
  Lower power: simpler logic = fewer transistors = less heat.
  
Disadvantages:
  More instructions needed: a task that CISC does in 1 instruction may need 3–5 RISC instructions.
  Higher code size: more instructions = larger binary size (somewhat offset by compilers).
  Requires sophisticated compiler: relies heavily on compiler to generate good code.

Examples: ARM (smartphones, Apple M-series), MIPS (routers, old game consoles), RISC-V (open-source), SPARC, PowerPC.`,
        ascii: `RISC key characteristics:

  ✓ Fixed 32-bit instructions
  ✓ Load-Store: only LD/ST touch memory
  ✓ 32 general-purpose registers
  ✓ Hardwired control (no microcode)
  ✓ Single-cycle execution per instruction
  ✓ Regular pipeline stages

  RISC ADD example:
    ADD R3, R1, R2     ; R3 = R1 + R2  (one simple instruction)
    Encoding: [opcode:6][rs:5][rt:5][rd:5][shamt:5][funct:6] = 32 bits fixed

  RISC array access (no memory-to-memory ops):
    LOAD R1, 0(R5)     ; R1 = Memory[R5] — must load first
    ADD R1, R1, R2     ; then compute
    STORE R1, 0(R5)    ; then store back`,
      },
      {
        name: 'CISC — Complex Instruction Set Computer',
        body: `CISC Design Principles:
  1. COMPLEX instructions: single instructions perform multi-step operations.
  2. VARIABLE instruction length: instructions can be 1 to 15+ bytes.
  3. Memory-to-memory operations: arithmetic instructions can access memory directly.
  4. Many addressing modes: immediate, direct, indirect, indexed, base+displacement, etc.
  5. Microprogrammed control unit: handles complex instruction decoding.
  6. Small register set (originally): x86 had only 8 GPRs in 32-bit mode.
  7. Backward compatibility: x86 still runs 8086 code from 1978.

Benefits:
  Fewer instructions per program: powerful instructions do more work per line.
  Smaller code size: historically important when RAM was expensive.
  Assembly programming: easier to write assembly (before compilers were good).
  Hardware handles complexity: programmer doesn't need to know micro-ops.

Disadvantages:
  Variable length: complex, slow decode.
  Hard to pipeline: complex instructions take multiple cycles.
  Complex hardware: microcode ROM, many special cases.
  Rarely used instructions: 80% of instructions used 20% of the time.

Examples: Intel x86, x86-64 (all modern PCs and servers), AMD processors.

CISC example — x86 string copy:
  REP MOVSB  ; copy entire string: a SINGLE instruction that internally loops, copying byte-by-byte
  Equivalent RISC code: needs a full loop with LOAD, STORE, increment, decrement, compare, branch.`,
        ascii: `CISC characteristics:

  ✗ Variable instruction length (1-15 bytes for x86)
  ✗ Memory operands in arithmetic (ADD [mem1], [mem2] — two memory accesses!)
  ✗ Few registers (8 in original x86-32)
  ✗ Microprogrammed decode
  ✗ Many addressing modes
  ✓ Powerful single instructions
  ✓ Smaller code footprint

  CISC ADD example (x86):
    ADD [0x1000], [0x2000]   ; Memory-to-memory: add memory locations directly!
    Internally this does: LOAD, ADD, STORE — but as ONE instruction.

  CISC string copy:
    REP MOVSB               ; one instruction copies the entire string`,
      },
      {
        name: 'RISC vs CISC — Complete Comparison',
        body: `Feature                 │ RISC                             │ CISC
────────────────────────│──────────────────────────────────│────────────────────────────────────
Instruction set size    │ Small (50–200 instructions)       │ Large (hundreds to thousands)
Instruction length      │ Fixed (32 bits typically)         │ Variable (1–15 bytes for x86)
Instructions per second │ Billions (fast decode, fast clock)│ Fewer (complex decode, slower clock)
Instructions per task   │ More needed                       │ Fewer needed
Code size               │ Larger (more instructions)        │ Smaller
Memory access           │ LOAD/STORE only                   │ Memory operands in any instruction
Register count          │ Many (32+)                        │ Few (8 in x86-32, 16 in x86-64)
Pipelining              │ Excellent (regular, predictable)  │ Harder (variable length, complex ops)
Transistors             │ Fewer (simpler design)            │ More (complex decode, microcode)
Power consumption       │ Lower                             │ Higher
Clock frequency         │ Higher (simpler stages)           │ Lower
Compiler dependency     │ High (compiler must optimize)     │ Lower
Examples                │ ARM, MIPS, RISC-V, PowerPC        │ Intel x86, x86-64, AMD

Modern convergence:
  The RISC vs CISC distinction has blurred significantly.
  Modern Intel x86 CPUs internally TRANSLATE x86 (CISC) instructions to internal micro-ops (RISC-like).
  The x86 decoder acts as a CISC→RISC translator.
  The internal execution engine is essentially RISC.
  So modern x86: CISC interface, RISC execution.
  
  ARM (RISC) added Thumb/Thumb-2 instruction sets (16-bit compressed instructions for code density).
  RISC-V has compressed instruction extensions.
  The boundary is much less sharp today.`,
      },
    ],
    formulas: [
      { label: 'RISC instruction width', formula: 'Fixed 32 bits' },
      { label: 'x86 instruction width', formula: '1–15 bytes (variable)' },
      { label: 'RISC registers', formula: '32 general-purpose (MIPS, ARM); 16 in x86-64; 31 in ARM64' },
    ],
    freqTypes: [
      {
        type: 'Why do modern Intel CPUs decode x86 to micro-ops?',
        approach: 'CISC interface for compatibility + RISC execution for performance.',
        example: {
          q: 'Intel still uses x86. Why internally translate to RISC-like micro-ops?',
          steps: [
            'x86 is variable-length — impossible to pipeline CISC instructions directly efficiently.',
            'Translation: decode stage converts 1–4 x86 instructions into fixed-size micro-ops.',
            'After decode, the execution backend looks like a RISC CPU: fixed-size, regular micro-ops.',
            'This enables: out-of-order execution, deep pipelining, multiple execution units in parallel.',
            'Maintains backward compatibility (runs all x86 code) while getting RISC-like performance.',
          ],
          answer: 'CISC→RISC translation gives both: x86 compatibility AND pipelined RISC execution efficiency.',
        },
      },
    ],
  },

  // ============================================================
  // 12. I/O ORGANIZATION
  // ============================================================
  io_organization: {
    title: 'I/O Organization',
    why: 'I/O organization — programmed I/O, interrupt-driven I/O, DMA, and I/O buses — is the last major piece of computer organization. Understanding how data moves between CPU/memory and external devices is fundamental for both COA and OS courses.',
    concepts: [
      {
        name: 'The I/O Problem',
        body: `The CPU is extremely fast (billions of operations/second).
I/O devices are extremely slow (milliseconds to seconds for disk, seconds for keyboard).

The challenge: how should the CPU communicate with these slow devices?

Three approaches have evolved:

1. Programmed I/O: CPU directly controls everything, waits for I/O.
2. Interrupt-Driven I/O: CPU starts I/O, does other work, device interrupts when done.
3. DMA (Direct Memory Access): CPU delegates the entire transfer to a DMA controller.

I/O devices communicate through:
  Memory-Mapped I/O: device registers appear as normal memory addresses.
  Port-Mapped I/O: special IN/OUT instructions access I/O space (separate from memory).

Modern computers use all three methods for different purposes:
  High-speed interfaces (PCIe, NVMe) → DMA.
  Low-speed devices (keyboard, mouse) → Interrupt-driven.
  Simple microcontrollers → Programmed I/O.`,
        ascii: `I/O device speed spectrum:

  CPU (instruction):    1 ns
  RAM access:         100 ns
  NVMe SSD:           100 μs = 100,000 ns
  SATA SSD:         1,000 μs = 1,000,000 ns
  HDD:             10,000 μs = 10,000,000 ns
  Keyboard:     500,000 μs = 500,000,000 ns
  
  CPU is 10^9 faster than keyboard.
  CPU cannot just WAIT for keyboard input — it would waste all that time.`,
      },
      {
        name: 'Programmed I/O (Polling)',
        body: `In programmed I/O, the CPU DIRECTLY controls the I/O device and ACTIVELY WAITS for it to complete.

Also called BUSY-WAIT or POLLING.

How it works:
  1. CPU sends a command to the device (write to device register).
  2. CPU repeatedly reads the STATUS REGISTER of the device: "are you done yet?"
  3. CPU loops (busy-waits) until the device signals DONE.
  4. CPU reads/writes the data register.

Example — reading a character from keyboard:
  CPU: LOOP: read status_register; if not_ready, jump to LOOP; read data_register.

Advantage: simple to implement. No interrupt hardware needed.
Disadvantage: EXTREME CPU waste.
  Reading a file from disk: 10ms seek time.
  At 3 GHz: 10ms = 30,000,000 clock cycles.
  The CPU spins in a loop checking the disk for 30 million cycles doing NOTHING useful.
  While busy-waiting: no other program can run.

Use cases: simple microcontrollers where there's nothing else to do (an embedded temperature sensor that just reads temperature in a loop). NOT appropriate for modern multitasking systems.`,
        ascii: `Programmed I/O timing:

  CPU:   [send command][poll][poll][poll][poll]...[poll][read data]
  Disk:  [seek...................................][ready][data]
  
  CPU is WASTING cycles doing nothing but checking "are you ready yet?"
  During this time: 0 other work gets done.

Code pattern:
  write(DISK_CMD, READ);          // send read command
  while (read(DISK_STATUS) != DONE); // busy wait
  data = read(DISK_DATA);         // finally get data`,
      },
      {
        name: 'Interrupt-Driven I/O',
        body: `Instead of busy-waiting, the CPU starts the I/O operation and returns to doing useful work.
When the device finishes, it INTERRUPTS the CPU.

How it works:
  1. CPU sends command to device and returns to other work.
  2. CPU runs other programs/processes while device operates.
  3. Device finishes → asserts INTERRUPT line.
  4. CPU finishes current instruction → acknowledges interrupt.
  5. CPU saves current state (PC, registers) to stack.
  6. CPU jumps to Interrupt Service Routine (ISR) in the OS.
  7. ISR reads data from device, processes it.
  8. ISR restores CPU state → CPU resumes whatever it was doing.

Interrupt Controller (PIC/APIC):
  Multiple devices can interrupt simultaneously.
  The Programmable Interrupt Controller prioritizes and manages multiple interrupt sources.
  CPU has an IMR (Interrupt Mask Register) — can temporarily disable specific interrupts.

Types of interrupts:
  External (hardware): keyboard, timer, disk completion, network packet arrival.
  Internal (software/exception): system calls, divide-by-zero, page fault, undefined instruction.
  Vectored: each interrupt type has its own ISR address in the Interrupt Vector Table.
  Non-vectored: all interrupts go to the same ISR, which then reads a status register to determine source.

Advantage: CPU does useful work while device operates. Efficient.
Disadvantage: for HIGH-SPEED devices (network, disk), interrupts per second can be ENORMOUS.
  10 Gbps network: can generate millions of interrupts per second.
  Overhead of interrupt handling (save/restore state) becomes too high.
  Solution for this: DMA.`,
        ascii: `Interrupt-Driven I/O timing:

  CPU:   [send command][run process B][run process C][ISR: read data][continue]
  Disk:  [seek...........................................][done!→interrupt]
  
  CPU is PRODUCTIVE during disk operation.
  Interrupt arrives → quick ISR handles it → back to work.

Interrupt Vector Table (IVT):
  Address 0x00: Divide-by-zero handler address
  Address 0x04: Debug handler address
  ...
  Address 0x08: Keyboard ISR address
  Address 0x0C: Timer ISR address
  Address 0x10: Disk ISR address
  
  Interrupt number 2 → CPU reads IVT[2] → jumps to that ISR.`,
      },
      {
        name: 'DMA — Direct Memory Access',
        body: `DMA allows I/O devices to transfer data DIRECTLY to/from main memory WITHOUT involving the CPU for every byte.

The CPU only sets up the transfer. The DMA controller does all the work.

How it works:
  1. CPU programs the DMA controller:
     Source address (disk sector or network buffer).
     Destination address in RAM.
     Transfer count (number of bytes).
     Direction (read from device or write to device).
  
  2. CPU gives DMA the GO signal and returns to other work.
  
  3. DMA controller takes control of the system bus (CPU yields temporarily):
     Reads data from device → writes to RAM directly.
     Or reads from RAM → writes to device directly.
     Performs entire transfer without CPU intervention.
  
  4. DMA interrupts CPU when transfer is COMPLETE.
  
  5. CPU simply resumes — data is already in RAM.

Bus mastering / cycle stealing:
  BURST mode: DMA takes the bus for the entire transfer. Fast but blocks CPU from memory.
  CYCLE STEALING: DMA steals one bus cycle at a time (between CPU accesses). Slower but less disruptive.

Advantage:
  CPU overhead reduced to just setup + completion interrupt.
  For 10 MB file transfer: without DMA → CPU involved in copying 10,000,000 bytes.
  With DMA → CPU sends setup (few cycles) + receives 1 interrupt at completion.

Modern DMA:
  Scatter-gather DMA: can transfer to/from non-contiguous memory regions.
  PCIe devices (GPU, NVMe SSD): have their own DMA engines, transfer gigabytes/second.`,
        ascii: `DMA data transfer comparison:

Without DMA (CPU handles each byte):
  CPU: [send cmd][get byte][store byte][get byte][store byte]...[10MB bytes]
  CPU is directly involved in EVERY byte transfer.

With DMA:
  CPU: [program DMA][run other code.......................][receive interrupt]
  DMA: [transfer 10MB bytes directly to RAM................]
  
  DMA programming steps:
  WRITE(DMA_SRC_ADDR, disk_buffer_address)
  WRITE(DMA_DST_ADDR, 0x50000)   // RAM destination
  WRITE(DMA_COUNT, 10 * 1024 * 1024)  // 10 MB
  WRITE(DMA_CONTROL, START)      // go!
  // CPU continues with other work
  
  // Later: DMA interrupt fires
  ISR: check DMA status, data is in RAM at 0x50000.`,
      },
      {
        name: 'I/O Buses — Connecting Devices',
        body: `An I/O bus is a communication pathway connecting the CPU, memory, and I/O devices.

SYSTEM BUS (Front-Side Bus):
  Connects CPU to main memory (RAM).
  Highest bandwidth bus in the system.
  Modern: Intel's DMI, AMD's Infinity Fabric.

PERIPHERAL BUS (I/O Bus):
  Connects the system bus to slower peripherals.
  Provides a bridge from high-speed system bus to various device speeds.

Key I/O buses:

PCIe (PCI Express) — current standard for high-speed devices:
  Used for: GPU, NVMe SSD, network cards, RAID controllers.
  Point-to-point serial lanes (each lane = differential pair, 1 bit/cycle × 2 directions).
  Versions: PCIe 3.0 (1 GB/s per lane), PCIe 4.0 (2 GB/s), PCIe 5.0 (4 GB/s).
  Configuration: ×1, ×4, ×8, ×16 lanes (e.g., GPU uses PCIe ×16 = 64 GB/s bidirectional on PCIe 5.0).

USB (Universal Serial Bus) — peripherals:
  Used for: keyboard, mouse, flash drives, smartphones, external drives.
  USB 2.0: 480 Mbps. USB 3.0: 5 Gbps. USB 3.1: 10 Gbps. USB4: 40 Gbps.
  Hot-pluggable: can connect/disconnect while system runs.

SATA (Serial ATA) — storage:
  Used for: traditional HDDs and SSDs.
  SATA III: 6 Gbps theoretical, ~600 MB/s real.
  Being replaced by NVMe over PCIe for SSDs (much faster: 7 GB/s for PCIe 4.0 NVMe).

I²C and SPI — embedded:
  Low-speed serial buses for sensors, displays, microcontrollers.
  Used inside laptops for keyboard, temperature sensors, battery management.`,
        ascii: `Modern system bus hierarchy:

  ┌─────────────────────────────────────────────────────┐
  │                 CPU (multi-core)                    │
  │   Core 0  Core 1  Core 2  Core 3                   │
  │        └───┴───┴────┘                               │
  │            L3 Cache (shared)                        │
  └──────────────────┬──────────────────────────────────┘
                     │ Memory Controller (in CPU die)
                     │ DDR5 memory bus (~100 GB/s)
              ┌──────┴──────┐
              │   RAM (DDR5)│
              └─────────────┘
                     │
                     │ PCIe Root Complex (also in CPU)
                     │
  ┌──────────────────┼──────────────────────────┐
  │  PCIe ×16         │  PCIe ×4       PCIe ×1  │
  │    ↓               ↓                  ↓      │
  │   GPU          NVMe SSD           Network    │
  │ (Gaming/AI)   (7 GB/s)            Card       │
  └──────────────────────────────────────────────┘
  
  USB Controller → USB hub → keyboard, mouse, webcam
  SATA Controller → HDD, older SATA SSD`,
      },
    ],
    formulas: [
      { label: 'DMA efficiency', formula: 'CPU cycles for DMA transfer = setup_cycles + 1 interrupt. Without DMA = setup + n × (transfer_cycle_cost)' },
      { label: 'PCIe 4.0 bandwidth', formula: '×16 slot = 16 lanes × 2 GB/s/lane = 32 GB/s (each direction)' },
      { label: 'USB 3.0', formula: '5 Gbps = ~500 MB/s practical throughput' },
    ],
    freqTypes: [
      {
        type: 'Compare programmed I/O, interrupt-driven I/O, and DMA',
        approach: 'Focus on CPU involvement, efficiency, and appropriate use cases.',
        example: {
          q: 'You are designing a system that transfers 1 GB of data from disk to RAM. Which I/O method?',
          steps: [
            'Programmed I/O: CPU copies each byte. For 1 GB: 1 billion CPU cycles minimum. CPU completely occupied. Other processes freeze. UNACCEPTABLE.',
            'Interrupt-driven: send 1 byte, interrupt, send next byte. For 1 GB: 1 billion interrupts. Each interrupt = context save/restore overhead. Also UNACCEPTABLE for bulk transfer.',
            'DMA: CPU programs DMA (source address, dest address, 1 GB count). DMA transfers all 1 GB directly to RAM. CPU does other work. One interrupt at completion. PERFECT.',
          ],
          answer: 'DMA. Only DMA is practical for large bulk transfers. CPU overhead is constant (setup + 1 interrupt) regardless of transfer size.',
        },
      },
    ],
  },

};
