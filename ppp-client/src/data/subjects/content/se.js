export const SE_CONTENT = {

  // ============================================================
  // 1. SOFTWARE PROCESS MODELS & AGILE DEVELOPMENT
  // ============================================================
  se_process_models: {
    title: 'Process Models & Agile Development',
    why: 'Every SE interview starts with SDLC and process models. Waterfall vs Agile, Scrum ceremonies, XP practices, and Agile principles are asked in both fresher and experienced interviews. You must explain trade-offs, not just definitions.',
    concepts: [
      {
        name: 'What is Software Engineering?',
        body: `Software Engineering is the systematic application of engineering principles to the development, operation, and maintenance of software.

It is not just "programming." Programming is writing code. Software engineering is the entire discipline of:
  • Understanding what to build (requirements)
  • Designing how to build it (architecture and design)
  • Building it (implementation)
  • Verifying it works (testing)
  • Deploying and maintaining it (operations)

Why SE is needed:
  A small 100-line script: one person, one day.
  A banking system: 50 engineers, 2 years, millions of lines of code, zero tolerance for bugs.
  Without a disciplined process: projects fail, go over budget, miss deadlines, or produce broken software.

Software Myths (misconceptions that cause project failures):
  Management myths:
    "We have a general objectives document — that's enough to start." → Reality: vague objectives cause massive rework.
    "If we fall behind, we can add more programmers." → Reality: Brooks' Law — adding people to a late project makes it later (ramp-up time, communication overhead).
  
  Customer myths:
    "A general statement of objectives is enough for us to start writing programs." → Reality: requirements must be precise and complete.
    "Software requirements are constantly changing, so that's fine." → Reality: changing requirements are manageable if handled with a change-control process.
  
  Practitioner myths:
    "Once the program is written and works, our job is done." → Reality: maintenance is 60–80% of the total lifecycle cost.
    "The only deliverable is the working program." → Reality: documentation, test plans, design artifacts are essential deliverables.`,
        ascii: `Software Engineering vs Programming:

  Programming:  keyboard → code → run
  
  Software Engineering:
  ┌─────────────────────────────────────────────────────────┐
  │ Stakeholders → Requirements → Design → Code → Test    │
  │                                  ↑                    │
  │              ← Maintenance ──────┘                    │
  └─────────────────────────────────────────────────────────┘
  
  Real cost distribution:
  Requirements + Design:  20%
  Implementation (coding): 20%
  Testing:                 30%
  Maintenance:             60-80% of TOTAL LIFETIME COST`,
      },
      {
        name: 'Generic Process Model (Framework Activities)',
        body: `All software process models share a common set of framework activities regardless of methodology:

1. COMMUNICATION:
   Understand the project objectives and gather requirements from stakeholders.
   Activities: project kick-off, requirements gathering interviews, workshops, observation.

2. PLANNING:
   Estimate effort, schedule, resources. Identify risks. Define milestones.
   Outputs: project plan, risk plan, schedule (Gantt chart, backlog).

3. MODELLING:
   Create models (requirements models, design models) before writing code.
   Requirements modelling: understand what to build (use cases, data flow, user stories).
   Design modelling: decide how to build it (architecture, class diagrams, database schema).

4. CONSTRUCTION:
   Write code (implement the design).
   Unit test: verify individual components work correctly.

5. DEPLOYMENT:
   Deliver software to users or customer environment.
   Gather feedback for next iteration.

These 5 activities apply whether you use Waterfall (done once sequentially) or Agile (done iteratively many times in short cycles).`,
        ascii: `Generic Process Framework:

  Communication → Planning → Modelling → Construction → Deployment
       │              │          │              │              │
  Requirements   Project    Analysis &      Code &        Release &
  Gathering      Schedule    Design        Unit Test       Feedback
  
  In Waterfall: each step once, in sequence.
  In Agile: all five repeated every 2-4 week sprint.`,
      },
      {
        name: 'Waterfall Model',
        body: `The Waterfall model is the original prescriptive process model — sequential, phase-by-phase, no going back.

Phases (in strict sequence):
  1. Requirements: complete, documented, signed-off requirements.
  2. System Design: high-level architecture.
  3. Detailed Design: low-level module design.
  4. Implementation (Coding): write the code.
  5. Integration & Testing: combine modules, test the whole system.
  6. Deployment: release to production.
  7. Maintenance: bug fixes, enhancements.

Rules:
  Each phase MUST be 100% complete before the next begins.
  Going back to a previous phase is very expensive.
  Customer sees working software only at the very end.

When to use Waterfall:
  ✓ Requirements are well-understood, stable, and unlikely to change.
  ✓ Project is short and simple.
  ✓ Technology is well-understood.
  ✓ Customer is not available for frequent interaction.
  ✓ Embedded/safety-critical systems where complete specification upfront is needed.

Problems:
  ✗ Real projects rarely have fully stable requirements upfront.
  ✗ If a requirement was wrong, you discover it only at the end — very costly to fix.
  ✗ No working software until very late in the project.
  ✗ Integration issues discovered late.
  ✗ "Requirements freeze" is unrealistic — business needs change.`,
        ascii: `Waterfall Model:

  Phase 1: ████████ Requirements
                    ↓
  Phase 2:         ████████ System Design
                            ↓
  Phase 3:                 ████████ Detailed Design
                                    ↓
  Phase 4:                         ████████ Coding
                                            ↓
  Phase 5:                                 ████████ Testing
                                                    ↓
  Phase 6:                                         ████ Deploy
  
  Customer sees product only here ──────────────────────────►
  
  If requirements were wrong:
  Discovery at phase 5 → must go back to phase 1 → VERY expensive!`,
      },
      {
        name: 'Incremental & Iterative Models',
        body: `These models address Waterfall's biggest weakness: no working software until the end.

INCREMENTAL MODEL:
  Divide the system into increments (mini-releases). Each increment adds new functionality.
  Increment 1: core features → deliver working subset to customer.
  Increment 2: next priority features → add to increment 1 → deliver.
  Increment 3: more features → add → deliver.
  
  Customer gets working software early and can provide feedback.
  Higher-priority features delivered first — if project is cancelled, most important parts are done.

ITERATIVE MODEL (Evolutionary):
  Build a rough draft of the ENTIRE system first (prototype or rough implementation).
  Refine and improve with each iteration based on feedback.
  Each iteration: requirements → design → code → test (for the whole system).
  
  Unlike incremental (which adds new features), iterative IMPROVES existing ones.
  Both approaches are often combined.

RAD (Rapid Application Development):
  High-speed adaptation of the waterfall using modular components.
  Multiple parallel teams each work on one module as an increment.
  Uses reusable components, code generation, CASE tools.
  Suitable for systems that can be modularized.
  Requires lots of skilled developers working in parallel.`,
        ascii: `Incremental Model:

  Increment 1: [Req][Design][Code][Test] → Working Core System
  Increment 2:                             [Req][Design][Code][Test] → + Feature Set A
  Increment 3:                                                          [Req][Design][Code][Test] → + Feature Set B
  
  Each arrow means customer gets working software at that point.
  Compare: Waterfall delivers nothing until the very last step.`,
      },
      {
        name: 'Spiral Model',
        body: `The Spiral Model combines iterative development with the systematic control of Waterfall, while adding RISK ANALYSIS at every cycle.

Developed by Barry Boehm (1988). Best for large, high-risk projects.

Each loop of the spiral has 4 quadrants:
  1. PLANNING: Determine objectives, alternatives, constraints.
  2. RISK ANALYSIS: Identify and resolve risks. Build prototype if needed to reduce risk.
  3. ENGINEERING: Design, code, test this iteration's deliverables.
  4. EVALUATION: Customer evaluates the result. Plan the next spiral.

The spiral grows outward — each loop produces a more complete product.
  Loop 1: Concept of Operations (high-level prototype)
  Loop 2: Software Requirements
  Loop 3: Software Product Design
  Loop 4: Detailed Design
  Loop 5: Code, Test, Integration
  
Risk-driven: the project continues only if risk is acceptable. High risk → prototype to reduce risk first.
Flexible: can incorporate any other model (Waterfall or Incremental) as an engineering step.

When to use: large projects where risk management is critical (aerospace, defense, banking systems).
Disadvantages: complex to manage, requires risk assessment expertise, expensive for small projects.`,
        ascii: `Spiral Model (4 quadrants per loop):

        Planning        │  Risk Analysis
                        │
  ────────────────────  ●  ─────────────────
        (grows          │  (prototype/
         outward)       │   analysis)
                        │
       Evaluation       │  Engineering
  ◄─── (customer eval) ─●─ (design/code/test)
  
  Each complete loop = one development cycle
  Project grows outward with each cycle
  Risk analysis happens BEFORE engineering starts`,
      },
      {
        name: 'Unified Process (UP / RUP)',
        body: `The Unified Process (UP) is an iterative, use-case driven, architecture-centric software process framework developed by Ivar Jacobson, Grady Booch, and James Rumbaugh (the "Three Amigos" who also created UML).

RUP (Rational Unified Process) is the commercial version by IBM Rational.

UP has FOUR PHASES (each containing multiple iterations):

1. INCEPTION PHASE:
   Establish the business case. Identify the major use cases.
   Estimate cost and schedule roughly. Decide if it's worth proceeding.
   Milestone: Lifecycle Objectives.

2. ELABORATION PHASE:
   Analyze the problem domain. Establish a sound architectural foundation.
   Eliminate the highest-risk elements. Define most use cases.
   Milestone: Lifecycle Architecture.

3. CONSTRUCTION PHASE:
   Build the system iteratively. Develop all remaining components.
   Complete testing and documentation.
   Milestone: Initial Operational Capability (Beta release).

4. TRANSITION PHASE:
   Transfer to users (beta testing, user training, deployment).
   Fix defects discovered in the field.
   Milestone: Product Release.

UP workflows (activities that span all phases but peak at different times):
  Business Modelling, Requirements, Analysis & Design, Implementation, Test, Deployment.`,
        ascii: `Unified Process Phase/Workflow Matrix:

  Workflows    │ Inception │ Elaboration │ Construction │ Transition
  ─────────────│───────────│─────────────│──────────────│────────────
  Business Mod │ ██         │ ███          │ ██            │ █
  Requirements │ ████       │ █████        │ ██            │ █
  Design       │ ██         │ █████        │ ████          │ █
  Implementation│ █         │ ████         │ ████████      │ ███
  Test         │ █          │ ███          │ ███████       │ █████
  Deployment   │            │              │ ███           │ ████████
  
  Each cell height = effort level in that phase.`,
      },
      {
        name: 'Agile Development — Philosophy',
        body: `Agile is a philosophy and set of values for software development that emerged as a direct reaction to heavyweight, documentation-heavy processes like Waterfall.

The Agile Manifesto (2001, 17 signatories):
  "We are uncovering better ways of developing software by doing it and helping others do it."

Four core values:
  Individuals and interactions OVER processes and tools
  Working software OVER comprehensive documentation
  Customer collaboration OVER contract negotiation
  Responding to change OVER following a plan

12 Agile Principles:
  1. Highest priority is customer satisfaction through early and continuous delivery of valuable software.
  2. Welcome changing requirements, even late in development.
  3. Deliver working software frequently (weeks, not months).
  4. Business people and developers must work together daily.
  5. Build projects around motivated individuals. Give them trust.
  6. Face-to-face conversation is the most efficient communication.
  7. Working software is the primary measure of progress.
  8. Agile processes promote sustainable development (no crunch culture).
  9. Continuous attention to technical excellence and good design.
  10. Simplicity — the art of maximizing the amount of work NOT done.
  11. Best architectures emerge from self-organizing teams.
  12. Team regularly reflects and adjusts behavior.

Agile vs Waterfall key difference:
  Waterfall: plan everything upfront → build → deliver.
  Agile: plan a little → build a little → get feedback → adapt → repeat.`,
        ascii: `Agile core mindset:

  Waterfall thinking:            Agile thinking:
  "Build it right the first      "Build something useful now,
   time from a complete plan."    learn, and improve continuously."
  
  Customer involvement: start & end     vs    daily collaboration
  Feedback: at the end                  vs    every sprint (2-4 weeks)
  Embrace change: NO                    vs    YES, welcome it
  Working software: at project end      vs    every sprint
  Documentation: extensive upfront      vs    just enough, just in time`,
      },
      {
        name: 'Extreme Programming (XP)',
        body: `XP (Extreme Programming) is an Agile methodology created by Kent Beck (1999).
It takes good engineering practices to their EXTREME — if code review is good, review every line of code (pair programming). If testing is good, test everything (TDD).

XP VALUES:
  Communication, Simplicity, Feedback, Courage, Respect.

XP PRACTICES (12 core practices):

Planning:
  User Stories: customer writes brief descriptions of features on index cards.
  Release Planning: select user stories for each release.
  Iteration Planning: plan 1–2 week iterations.

Design:
  Simple Design: implement the simplest thing that could possibly work.
  CRC Cards: Class-Responsibility-Collaborator brainstorming sessions.
  Refactoring: continuously improve code design without changing behavior.
  Spike Solutions: quick prototype to explore technical unknowns.

Coding:
  Pair Programming: two developers at one computer — driver types, navigator reviews.
  Collective Code Ownership: anyone can change any code anywhere.
  Coding Standards: team follows a shared coding style.
  Continuous Integration: integrate and build multiple times per day.
  40-Hour Week: no sustained overtime (tired engineers write buggy code).

Testing:
  Test-Driven Development (TDD): write tests BEFORE code.
    Red → Green → Refactor cycle.
  Acceptance Testing: customer writes acceptance tests for each user story.
  On-Site Customer: real customer available full-time.`,
        ascii: `XP Development Cycle:

  User Story Cards
        ↓
  Release Planning (select stories)
        ↓
  ┌─────────────────────────────────────┐
  │  1-2 Week Iteration                 │
  │  1. Iteration Planning              │
  │  2. Pair Programming + TDD          │
  │  3. Continuous Integration          │
  │  4. Acceptance Test by Customer     │
  └──────────────┬──────────────────────┘
                 │ repeat
                 ▼
  Small Release (every few iterations)
  
  TDD Red-Green-Refactor:
  [Write failing test] → [Write minimum code to pass] → [Refactor] → repeat`,
      },
      {
        name: 'Scrum',
        body: `Scrum is the most widely used Agile framework. Created by Ken Schwaber and Jeff Sutherland (1995).

SCRUM ROLES:

Product Owner:
  Owns the Product Backlog (prioritized list of features).
  Represents stakeholders and business.
  Responsible for ROI and product value.
  Prioritizes work — decides WHAT gets built.

Scrum Master:
  Facilitates the Scrum process. Removes impediments blocking the team.
  NOT a manager or project manager — a servant leader.
  Ensures Scrum is understood and enacted correctly.

Development Team:
  Self-organizing, cross-functional (design, dev, test, ops).
  3–9 people (recommended). Collectively owns all the work.
  Decides HOW to build what the Product Owner has prioritized.

SCRUM ARTIFACTS:

Product Backlog:
  Ordered list of everything that might be needed in the product.
  Items are User Stories or Tasks with acceptance criteria.
  Continuously updated and refined (Backlog Refinement).
  Owned and ordered by the Product Owner.

Sprint Backlog:
  Subset of Product Backlog items selected for the current Sprint.
  Plus a plan for delivering the Sprint Goal.
  Owned by the Development Team.

Increment:
  The sum of all Product Backlog items completed during a Sprint plus all previous Sprints.
  Must be in a usable, potentially releasable condition (Done).

SCRUM EVENTS (Ceremonies):

Sprint Planning (start of sprint):
  What will we build in this Sprint? (Product Owner presents top backlog items)
  How will we build it? (Team creates Sprint Backlog with tasks)
  Duration: 2-8 hours for a 2-4 week Sprint.

Daily Scrum (every day):
  15-minute standup. Same time, same place. Three questions:
    What did I do yesterday toward the Sprint Goal?
    What will I do today toward the Sprint Goal?
    Are there any impediments blocking me?
  NOT a status report to managers — team synchronization.

Sprint Review (end of sprint):
  Team demonstrates completed work to stakeholders.
  Product Owner accepts or rejects items.
  Stakeholders provide feedback that updates the Product Backlog.
  Duration: 1-4 hours.

Sprint Retrospective (end of sprint, after Review):
  Team reflects on the PROCESS, not the product.
    What went well?
    What didn't go well?
    What will we commit to improving next sprint?
  Duration: 45 min–3 hours.`,
        ascii: `Scrum Sprint Cycle:

  Product Backlog (prioritized)
  [Feature A] [Feature B] [Feature C] [Feature D] ...
        │
        │ Sprint Planning selects top items
        ↓
  Sprint Backlog (2-4 week sprint)
  [Feature A tasks] [Feature B tasks]
        │
        │  Daily:    ┌──────────────────────┐
        │            │ Daily Scrum (15 min) │
        ↓            └──────────────────────┘
  Sprint Execution
  (team works on Sprint Backlog)
        │
        ↓
  Sprint Review     → Demo to stakeholders → Backlog updated
        │
        ↓
  Sprint Retrospective → Improve process
        │
        ↓
  Increment (potentially shippable product)
        │
        └──────────────────────────────→ Next Sprint`,
      },
      {
        name: 'Personal & Team Process Models',
        body: `PSP (Personal Software Process) — Watts Humphrey, 1995:
  A framework for individual software engineers to improve their personal practice.
  Emphasizes planning, tracking, and quality on a personal level.
  
  PSP activities:
    Planning: size estimation, time estimation, defect prediction.
    Development: design, code, compile, test.
    Post-mortem: compare actual vs planned, analyze defects.
  
  PSP Maturity levels:
    PSP0: baseline personal process (time recording, defect recording).
    PSP1: personal planning process (size/time estimation).
    PSP2: personal quality management (design/code review checklists).
    PSP3: cyclic personal process (iterative development of larger programs).

TSP (Team Software Process) — Watts Humphrey, 1999:
  Applies PSP principles to team-level software development.
  Teams set their own goals, track performance, and improve.
  Relies on team members trained in PSP.
  
  TSP Launch: week-long process where team:
    Reviews project goals.
    Creates a quality plan.
    Defines roles (team leader, planning manager, quality manager, etc.).
    Creates a team development plan.
  
  Difference from Scrum: TSP is more prescriptive with defined roles and metrics. Scrum is more lightweight and adaptive.`,
      },
    ],
    formulas: [
      { label: 'Velocity (Scrum)', formula: 'Story points completed per sprint (used for future sprint planning)' },
      { label: 'Sprint duration', formula: 'Typically 1–4 weeks (most common: 2 weeks)' },
      { label: 'Daily Scrum duration', formula: 'Exactly 15 minutes (timeboxed)' },
      { label: 'Scrum team size', formula: '3–9 developers (Scrum Master + Product Owner + Dev Team)' },
    ],
    freqTypes: [
      {
        type: 'Waterfall vs Agile — when to use each?',
        approach: 'Analyze requirements stability, customer availability, project size and risk.',
        example: {
          q: 'A hospital wants new patient management software. They have a fixed government deadline in 18 months and requirements defined by regulation. Waterfall or Agile?',
          steps: [
            'Requirements: regulated, stable, clearly defined by law → Waterfall strength.',
            'Fixed deadline → Waterfall planning works well for fixed scope.',
            'Healthcare is safety-critical → thorough documentation and testing phases (Waterfall provides these).',
            'However, 18 months is long → some risk of late integration issues.',
            'Compromise: use Incremental/Iterative within a Waterfall-like structure.',
          ],
          answer: 'Waterfall or RUP for stable regulatory requirements and fixed deadline. If some flexibility exists, use Incremental to validate compliance incrementally.',
        },
      },
      {
        type: 'What is the difference between Scrum Master and Project Manager?',
        approach: 'Authority vs facilitation, command vs servant leadership.',
        example: {
          q: 'Why does Scrum have no Project Manager role?',
          steps: [
            'Traditional PM: assigns tasks, monitors individuals, reports to management, owns the plan.',
            'Scrum Master: facilitates process, removes impediments, coaches the team — no authority over people.',
            'In Scrum, the team is SELF-ORGANIZING — it decides how to do the work.',
            'Product Owner owns WHAT to build. Team decides HOW. Scrum Master ensures the process works.',
            'PM role is distributed: PO owns priorities, SM owns process health, Team owns execution.',
          ],
          answer: 'Scrum has no PM because the team self-organizes. PO=what, SM=process, Team=how. Authority is replaced by collaboration and accountability.',
        },
      },
    ],
  },


  // ============================================================
  // 2. REQUIREMENT ENGINEERING & MODELLING
  // ============================================================
  se_requirements: {
    title: 'Requirement Engineering & Modelling',
    why: 'Requirements are the foundation of everything built. Getting them wrong is the most expensive mistake in software development. SRS, functional vs non-functional, elicitation, analysis, validation, and all four modelling types are exam staples.',
    concepts: [
      {
        name: 'What is Requirement Engineering?',
        body: `Requirement Engineering (RE) is the disciplined process of:
  1. Discovering what the stakeholders need (elicitation).
  2. Understanding and organizing those needs (analysis).
  3. Writing them down precisely (specification).
  4. Verifying the requirements are correct (validation).

Why is it critical?
  The cost of fixing a defect increases exponentially with phase:
    Requirements phase:  1×
    Design phase:        3–6×
    Coding phase:       10×
    Testing phase:      30–40×
    Production:         70–100×
  
  A wrong requirement discovered in production costs 100× more to fix than finding it at requirements phase.
  IBM study: 46% of all defects are requirements defects.

Types of Requirements:

FUNCTIONAL REQUIREMENTS:
  Describe WHAT the system should DO — its behaviors, functions, and capabilities.
  Example: "The system shall allow a registered user to log in using username and password."
  Example: "The ATM shall dispense cash only in multiples of ₹500."
  "The system shall..." format.

NON-FUNCTIONAL REQUIREMENTS (Quality Attributes / NFRs):
  Describe HOW WELL the system does what it does — constraints on the system.
  They constrain the entire system, not just one feature.
  
  Performance:   "The system shall respond to user queries within 2 seconds under normal load."
  Scalability:   "The system shall support 10,000 concurrent users."
  Reliability:   "The system shall have 99.9% uptime (maximum 8.7 hours downtime/year)."
  Security:      "All passwords shall be stored using bcrypt with a work factor of 12."
  Portability:   "The application shall run on Windows 10+, macOS 12+, and Ubuntu 20.04+."
  Maintainability: "New payment methods shall be integrable within 5 person-days."
  Usability:     "A new user shall complete account registration in under 3 minutes."`,
        ascii: `Requirements taxonomy:

  Requirements
  ├── Functional ("What does it do?")
  │   ├── User functions (login, search, checkout)
  │   ├── System functions (data processing, calculations)
  │   └── Interface requirements (APIs, UI behavior)
  │
  └── Non-Functional ("How well does it do it?")
      ├── Performance (speed, throughput, response time)
      ├── Reliability (availability, MTBF, fault tolerance)
      ├── Security (authentication, authorization, encryption)
      ├── Usability (ease of use, accessibility)
      ├── Scalability (handling load growth)
      ├── Maintainability (ease of modification)
      └── Portability (platform independence)`,
      },
      {
        name: 'Requirement Elicitation',
        body: `Elicitation is the process of DISCOVERING what stakeholders need.
It is much harder than it sounds — stakeholders often:
  • Don't know exactly what they want.
  • Know what they want but can't articulate it.
  • Contradict each other (HR vs Finance vs IT have different priorities).
  • Assume things are "obvious" and don't mention them.

Elicitation Techniques:

INTERVIEWS (most common):
  Structured: pre-defined questions, focused, efficient.
  Unstructured: open conversation, discovers unexpected information.
  Best for: understanding individual stakeholder needs, sensitive topics.

WORKSHOPS (Joint Application Development — JAD):
  Structured group session with all key stakeholders together.
  Decisions made collectively, conflicts resolved in the room.
  Facilitator guides discussion. Faster consensus than individual interviews.

BRAINSTORMING:
  Free-form idea generation without criticism.
  "Quantity over quality" first, then filter.
  Good for exploring creative solutions and discovering new requirements.

OBSERVATION (Ethnography):
  Analyst observes users doing their actual work.
  Discovers implicit requirements users can't verbalize.
  Example: observing a bank teller reveals: "I need to see all account history on one screen, not switch between three screens."

PROTOTYPING:
  Build a rough mock-up (paper prototype, wireframe, or working prototype).
  Show to stakeholders — they respond to seeing it concretely.
  "I'll know what I want when I see it" — prototype satisfies this.

QUESTIONNAIRES / SURVEYS:
  Good for large numbers of geographically distributed stakeholders.
  Less rich than interviews but scalable.

USE CASE ANALYSIS:
  Document interactions between users (actors) and the system.
  Each use case = one goal a user accomplishes with the system.

DOCUMENT ANALYSIS:
  Review existing documentation: current system manuals, forms, reports, regulations.
  Discover requirements from what's already in use.`,
        ascii: `Elicitation process:

  Stakeholders:        Analyst:
  ┌────────────┐       ┌─────────────────────────────┐
  │ End Users  │──────►│ Interviews                  │
  │ Managers   │──────►│ Workshops                   │
  │ IT Staff   │──────►│ Observation                 │
  │ Customers  │──────►│ Prototyping                 │
  │ Regulators │──────►│ Document Analysis           │
  └────────────┘       └───────────────┬─────────────┘
                                        │
                                        ↓
                              Raw Requirements
                              (conflicting, vague,
                               incomplete, informal)`,
      },
      {
        name: 'Requirement Analysis',
        body: `Analysis takes the raw, informal requirements from elicitation and transforms them into a precise, consistent, complete model.

Goals of analysis:
  Resolve conflicts between stakeholders.
  Remove ambiguity and vagueness.
  Identify missing requirements.
  Detect inconsistencies.
  Prioritize requirements.

Analysis Activities:

1. Problem Recognition:
   Identify the core problem domain. Understand what the system is really solving.

2. Evaluation and Synthesis:
   Evaluate each requirement for feasibility, consistency, completeness.
   Synthesize: create analysis models (use case diagrams, class diagrams, data flow diagrams).

3. Prioritization:
   Not all requirements have equal value or urgency.
   MoSCoW method:
     Must Have: absolutely required for the system to work.
     Should Have: important but not critical for launch.
     Could Have: nice to have, included if time permits.
     Won't Have (this release): explicitly out of scope.

4. Negotiation:
   Resolve conflicts when different stakeholders want incompatible things.
   Balance cost, schedule, and business value.

5. Specification:
   Transform analysed requirements into a formal requirements specification (SRS).

Analysis Models:
  Scenario-based models: use cases, user stories — describe system from user's perspective.
  Class-based models: identify objects, their attributes, and relationships.
  Flow-oriented models: data flow diagrams (DFDs) — how data moves through the system.
  Behavioral models: state diagrams, sequence diagrams — how the system changes state over time.`,
      },
      {
        name: 'SRS — Software Requirements Specification',
        body: `The SRS (Software Requirements Specification) is the formal document containing all agreed requirements.
Also called the Requirements Document or Product Requirements Document (PRD).

It is the CONTRACT between the customer and the development team.

IEEE 830 standard SRS structure:
  1. Introduction
     1.1 Purpose — Why this document exists
     1.2 Scope — What the system does and doesn't do
     1.3 Definitions, Acronyms, Abbreviations
     1.4 References
     1.5 Overview — How the document is organized

  2. Overall Description
     2.1 Product Perspective — How it fits in the larger system
     2.2 Product Functions — Summary of all functions
     2.3 User Characteristics — Who will use it
     2.4 Constraints — Hardware, regulatory, language constraints
     2.5 Assumptions and Dependencies

  3. Specific Requirements (the core)
     3.1 External Interface Requirements (UI, hardware, software, communication)
     3.2 Functional Requirements (detailed, organized by feature)
     3.3 Performance Requirements
     3.4 Design Constraints
     3.5 Software Quality Attributes (reliability, maintainability, portability)
     3.6 Other Requirements

Properties of a good SRS:
  Correct:       Every requirement is accurate.
  Unambiguous:   Each requirement has exactly ONE interpretation.
  Complete:      All necessary requirements are included.
  Consistent:    No two requirements contradict each other.
  Verifiable:    Each requirement can be tested/demonstrated.
  Modifiable:    Structure allows easy changes without extensive rework.
  Traceable:     Each requirement can be traced to its source and to design/test artifacts.`,
        ascii: `SRS quality checklist:

  Requirement: "The system should be fast."
  
  Problem: AMBIGUOUS ("fast" is subjective) + NOT VERIFIABLE (how do you test "fast"?)
  
  Better: "The login API shall respond within 500ms at the 95th percentile
           under a load of 1,000 concurrent users."
  ✓ Unambiguous (500ms, 95th percentile)
  ✓ Verifiable (can be load tested)
  ✓ Complete (specifies the load condition)`,
      },
      {
        name: 'Requirement Validation',
        body: `Validation ensures the requirements CORRECTLY REPRESENT what the customer actually needs.
(Not to be confused with verification: "Did we build the product right?" vs validation: "Did we build the right product?")

Validation Techniques:

REQUIREMENTS REVIEWS (Inspections/Walkthroughs):
  Team reads through the requirements systematically.
  Check for: ambiguity, inconsistency, incompleteness, untestability.
  Formal inspection: assigned roles (author, moderator, reviewer, recorder).
  Walkthrough: author presents to reviewers, less formal.

PROTOTYPING:
  Build an executable prototype of the system.
  Stakeholders interact with it and confirm or correct their requirements.
  Discovers misunderstandings that reading documents never reveals.

TEST-CASE GENERATION:
  Write test cases FROM the requirements.
  If you can't write a test case for a requirement → the requirement is probably ambiguous or untestable.
  Forces clarity: "The system shall be user-friendly" → what test would verify this?

MODEL VALIDATION:
  Verify that the analysis models (use case diagrams, class diagrams, DFDs) accurately reflect requirements.
  Check model completeness, consistency, and correctness.

ACCEPTANCE TEST PLANNING:
  Plan how the customer will formally accept the delivered system.
  Each requirement → at least one acceptance test.
  Agreement upfront prevents disputes later.`,
      },
      {
        name: 'Scenario-Based Modelling — Use Cases',
        body: `Scenario-based models describe system behavior from the USER'S PERSPECTIVE through scenarios — sequences of interactions.

USE CASE:
  A use case describes ONE complete interaction between an ACTOR and the SYSTEM to achieve ONE GOAL.
  Actor: any entity external to the system that interacts with it (User, Admin, External System, Timer).
  Not a feature list — a STORY of how the system is used.

Use Case Components:
  Use Case Name: action phrase (Login, Place Order, Process Payment)
  Actors: who initiates and who benefits
  Preconditions: what must be true before the use case starts
  Main Success Scenario: step-by-step happy path
  Alternative Flows: what happens when things don't go perfectly
  Exception Flows: error conditions
  Postconditions: what is true when the use case ends successfully

Example — Login use case (brief form):
  Name: Login
  Actor: Registered User
  Precondition: User is not logged in. System is available.
  Main Flow:
    1. User navigates to login page.
    2. User enters username and password.
    3. System validates credentials.
    4. System creates session. Redirects to dashboard.
  Alternative: 3a. Invalid credentials → show error, offer retry.
  Alternative: 3b. Account locked after 5 failed attempts → show lockout message.
  Postcondition: User is authenticated and on dashboard.

USER STORIES (Agile version of use cases):
  Format: "As a [role], I want [feature] so that [benefit]."
  Example: "As a customer, I want to save my cart so that I can continue shopping later."
  Much shorter than formal use cases. Used in Agile/Scrum.
  Acceptance Criteria added: "Given/When/Then" format (BDD — Behavior-Driven Development).`,
        ascii: `Use Case vs User Story comparison:

  Use Case (formal, Waterfall/UP):
  ┌─────────────────────────────────────┐
  │ UC-001: Login                       │
  │ Actor: Registered User              │
  │ Precondition: Not logged in         │
  │ Main Flow: 1. Enter credentials...  │
  │ Alternate: 3a. Invalid password...  │
  │ Postcondition: Session created      │
  └─────────────────────────────────────┘
  
  User Story (informal, Agile):
  ┌─────────────────────────────────────┐
  │ As a registered user,               │
  │ I want to log in with my email      │
  │ and password,                       │
  │ so that I can access my account.    │
  │                                     │
  │ Acceptance Criteria:                │
  │ Given valid credentials,            │
  │ When I click Login,                 │
  │ Then I see my dashboard.            │
  └─────────────────────────────────────┘`,
      },
      {
        name: 'Class-Based, Flow-Oriented & Behavioral Modelling',
        body: `CLASS-BASED MODELLING:
  Identifies the objects (entities) in the problem domain.
  Each class has: attributes (data) and operations (behavior).
  Shows relationships: association, aggregation, composition, inheritance.
  
  Analysis class types (Boundary-Control-Entity pattern):
    Boundary class: interface between system and external actors (screens, APIs).
    Control class: handles business logic and coordinates objects.
    Entity class: represents domain data (Customer, Order, Product).
  
  CRC Cards (Class-Responsibility-Collaborator):
    Index card technique for brainstorming classes.
    Front: Class Name, Responsibilities (what it knows/does).
    Back: Collaborators (which other classes it depends on).

FLOW-ORIENTED MODELLING (Data Flow Diagrams):
  Shows HOW DATA FLOWS through the system and what processes transform it.
  DFD symbols:
    External Entity (rectangle/square): source or destination of data outside the system.
    Process (rounded rectangle/circle): transforms data (verb phrases: "Validate Login", "Generate Report").
    Data Store (open rectangle/two parallel lines): where data is kept (database, file).
    Data Flow (arrow): movement of data between elements.
  
  Context Diagram (Level 0 DFD): entire system as one process + all external entities.
  Level 1 DFD: explodes the context diagram into 3–7 main processes.
  Level 2 DFD: explodes each Level 1 process further. Continue until each process is a single function.

BEHAVIORAL MODELLING:
  Shows how the system changes STATE over time in response to events.
  State Diagram / State Machine: represents states and transitions.
    State: a condition the system is in (Logged Out, Browsing, Checking Out).
    Transition: triggered by an event [condition] / action.
  Sequence Diagram: shows how objects interact over time for a specific scenario.`,
        ascii: `DFD example (Library System — Level 1):

  +──────────+    Loan Request    +──────────────+    Loan Record    +──────────+
  │  Member  │──────────────────►│ 1.0 Process   │──────────────────►│  Loans   │
  │(External)│◄──────────────────│  Loan         │◄──────────────────│  (Store) │
  +──────────+    Loan Receipt   │  Request      │    Book Status
                                  +──────┬───────+
                                         │
                                         │ Book Query
                                         ▼
                                  +──────────────+    Book Details    +──────────+
                                  │ 2.0 Check     │◄──────────────────│  Books   │
                                  │  Book         │                   │  (Store) │
                                  │  Availability │
                                  +──────────────+`,
      },
    ],
    formulas: [
      { label: 'Cost of defect by phase', formula: 'Requirements:1× → Design:3-6× → Code:10× → Test:30× → Production:70-100×' },
      { label: 'MoSCoW priority', formula: 'Must Have + Should Have + Could Have + Won\'t Have (this release)' },
    ],
    freqTypes: [
      {
        type: 'Functional vs Non-Functional Requirements — give examples from an e-commerce app',
        approach: 'Functional = what it does; NFR = how well it does it.',
        example: {
          q: 'Write 2 functional and 2 non-functional requirements for Amazon.com.',
          steps: [
            'Functional 1: "The system shall allow authenticated users to add items to their shopping cart."',
            'Functional 2: "The system shall send an order confirmation email within 30 seconds of successful payment."',
            'NFR (Performance): "The product search page shall return results within 1 second for 95% of requests under 50,000 concurrent users."',
            'NFR (Security): "All payment card data shall be tokenized before storage; raw PAN data shall never be persisted."',
          ],
          answer: 'FR: actions the system performs. NFR: constraints on quality, performance, security, availability.',
        },
      },
    ],
  },


  // ============================================================
  // 3. UML MODELLING
  // ============================================================
  se_uml: {
    title: 'UML Modelling',
    why: 'UML is the universal language for software design. Every interview at a product company tests UML — especially Class, Use Case, Sequence, and Activity diagrams. You must be able to draw, read, and explain all 7 diagram types.',
    concepts: [
      {
        name: 'Object-Oriented Concepts in UML',
        body: `UML (Unified Modelling Language) is built on top of object-oriented concepts. Before drawing diagrams, understand the foundation.

CLASS: A blueprint/template describing objects of the same kind.
  Attributes: data the class holds (name, age, salary).
  Operations/Methods: behaviors the class can perform (login(), calculateSalary()).

OBJECT: An instance of a class.
  While the class is the template, objects are the real things created from it.

ENCAPSULATION: Hiding internal details, exposing only what's needed.
  Access modifiers: + (public), - (private), # (protected), ~ (package).

INHERITANCE: One class derives properties and behaviors from another.
  Superclass → Subclass. "is-a" relationship.
  Example: Dog is an Animal.

POLYMORPHISM: Same interface, different behavior.
  Method overriding: subclass provides its own implementation of a parent's method.

ABSTRACTION: Representing the essential features without including implementation details.
  Abstract class: can't be instantiated, may have abstract methods.
  Interface: purely abstract — only method signatures.

ASSOCIATION: A relationship between two classes.
  Simple association: "uses" relationship.
  Aggregation: "has-a" (weak ownership). Car has Wheels.
  Composition: "contains-a" (strong ownership, part dies with whole). House contains Rooms.

DEPENDENCY: One class uses another temporarily (method parameter).

UML diagram categories:
  Structural diagrams: show static structure (Class, Component, Package, Deployment, Object).
  Behavioral diagrams: show dynamic behavior (Use Case, Activity, State, Sequence, Communication).`,
        ascii: `UML notation for a class:

  ┌─────────────────────────────┐
  │       «stereotype»          │  ← optional stereotype (<<entity>>, <<interface>>)
  │         ClassName           │  ← class name (bold, centered)
  ├─────────────────────────────┤
  │ - name : String             │  ← attributes (- private, + public, # protected)
  │ - age : int                 │
  │ # salary : double           │
  ├─────────────────────────────┤
  │ + getName() : String        │  ← operations/methods
  │ + setName(n : String) : void│
  │ # calculateBonus() : double │
  └─────────────────────────────┘`,
      },
      {
        name: 'Class Diagram',
        body: `Class diagrams show the STATIC STRUCTURE of the system — classes, attributes, methods, and their relationships.

The most important UML diagram for software design. Used to:
  Model the domain (what are the key entities?).
  Design the software (how are objects related and organized?).
  Generate code (many tools auto-generate class skeletons from class diagrams).

RELATIONSHIP TYPES (with notation):

Association (plain line ─────):
  Two classes are related in some way.
  Bidirectional: A ───── B  (both know each other)
  Unidirectional: A ──────► B  (A knows B, B doesn't know A)
  Multiplicity: 1, 0..1, *, 1..*, 0..* written at each end.

Aggregation (hollow diamond ◇─────):
  "Has-a" relationship. Part can exist without the whole.
  Example: University ◇── Department  (Department can exist if University closes)

Composition (filled diamond ◆─────):
  "Contains-a" relationship. Part CANNOT exist without the whole.
  Example: House ◆── Room  (Room cannot exist without a House)

Inheritance/Generalization (hollow arrowhead ──────▷):
  Superclass ──────▷ Subclass means Subclass IS-A Superclass.
  Example: Animal ──────▷ Dog

Realization/Implementation (dashed arrowhead - - - ▷):
  Class implements an interface.
  Example: ArrayList - - -▷ List (interface)

Dependency (dashed arrow - - - ─►):
  One class uses another temporarily (often as a method parameter).
  Example: OrderController - - -► EmailService

Multiplicity notation:
  1          exactly one
  0..1       zero or one (optional)
  *  or 0..* zero or more
  1..*       one or more
  2..5       between 2 and 5`,
        ascii: `Class Diagram Example — Library System:

  ┌──────────────┐         ┌──────────────────┐
  │   Library    │1      * │     Book         │
  │─────────────┤──────────┤─────────────────┤
  │-name:String  │ contains│-isbn:String      │
  │-address:Str  │         │-title:String     │
  ├──────────────┤         │-author:String    │
  │+addBook()    │         ├──────────────────┤
  │+removeBook() │         │+getTitle():String│
  └──────────────┘         │+isAvailable():bool│
                           └────────┬─────────┘
                                    │ Inheritance
                                    ▽
                           ┌──────────────────┐
                           │  EBook           │
                           │─────────────────┤
                           │-fileSize:int     │
                           │-format:String    │
                           ├──────────────────┤
                           │+download():void  │
                           └──────────────────┘

  Library ◆── Book (composition — books belong to library)
  Book ──────▷ EBook (inheritance — EBook is-a Book)`,
      },
      {
        name: 'Use Case Diagram',
        body: `Use case diagrams show the FUNCTIONAL REQUIREMENTS of a system from the user's perspective.
They answer: "What can users do with this system?"

NOT implementation — purely functional behavior.

Components:
  System Boundary (rectangle): defines what's inside the system vs outside.
  Actor (stick figure): any external entity interacting with the system.
    Primary actor: initiates a use case (usually on the left).
    Secondary actor: responds to a use case (usually on the right).
  Use Case (ellipse): a function or service the system provides.
  Relationships between use cases:
    <<include>>: one use case ALWAYS includes another sub-use case.
    <<extend>>: one use case OPTIONALLY extends another (conditional behavior).
    Generalization: one use case is a specialization of another.

<<include>> vs <<extend>>:
  <<include>>: the base use case ALWAYS invokes the included one. Mandatory.
    Example: "Place Order" always includes "Calculate Total."
    Use when: common behavior extracted into a sub-use case (code reuse).

  <<extend>>: the extending use case OPTIONALLY adds to the base. Conditional.
    Example: "Login" may extend with "Two-Factor Authentication" (only sometimes).
    Use when: optional or exceptional behavior that doesn't always happen.`,
        ascii: `Use Case Diagram — E-Commerce System:

  ┌─────────────────────────────────────────────────────────────┐
  │                    Online Store System                      │
  │                                                             │
  │    ┌─────────────┐             ┌─────────────────────┐     │
  │    │  Browse     │             │   Place Order       │     │
  │    │  Products   │             │                     │─────────── Payment
  │    └─────────────┘             │   <<include>>       │     │     Gateway
  │                                │         ↓           │     │    (Secondary
  │                                │   Calculate Total   │     │      Actor)
  │                                └──────────────────────┘    │
  │                                                             │
  │    ┌─────────────┐             ┌─────────────────────┐     │
  │    │  View Order │             │   Login             │     │
  │    │  History    │             │         ↑           │     │
  │    └─────────────┘             │   <<extend>>        │     │
  │                                │         |           │     │
  │                                │   2FA Auth          │     │
  │                                └─────────────────────┘     │
  └─────────────────────────────────────────────────────────────┘
         ↑
       Customer
      (stick figure, Primary Actor)`,
      },
      {
        name: 'Sequence Diagram',
        body: `Sequence diagrams show how objects INTERACT OVER TIME for a specific scenario.
They answer: "In what order do objects send messages to each other?"

Best for: documenting the logic of a single use case or scenario. Testing API designs.

Components:
  Lifeline (box at top + dashed vertical line): represents an object or component.
  Activation bar (thin rectangle on lifeline): shows when the object is active/executing.
  Synchronous message (solid arrow ──►): caller waits for the response before continuing.
  Asynchronous message (open arrow ──►): caller continues without waiting.
  Return message (dashed arrow ─ ─►): the response/return value.
  Self-call (arrow that loops back to same lifeline): object calling its own method.
  Create (dashed arrow to a new lifeline): creating a new object.
  Destroy (X at bottom of lifeline): destroying an object.

Combined Fragments (for logic):
  alt: alternative paths (like if/else).
  opt: optional (like if without else).
  loop: iteration.
  par: parallel execution.
  ref: reference to another sequence diagram.`,
        ascii: `Sequence Diagram — User Login:

  :Browser    :WebServer    :AuthService    :Database
      │             │              │              │
      │─POST /login─►             │              │
      │  {user,pwd} │              │              │
      │             │──authenticate(user,pwd)────►│
      │             │              │──query user──►│
      │             │              │◄──user data───│
      │             │◄──auth result─│              │
      │◄─200 OK ────│              │              │
      │  {token}    │              │              │
      │             │              │              │

  Lifelines: Browser, WebServer, AuthService, Database
  Each arrow = a method call or message.
  Order (top to bottom) = time sequence.
  Activation bars show when each object is processing.`,
      },
      {
        name: 'Activity Diagram',
        body: `Activity diagrams show WORKFLOWS — the flow of activities in a process or algorithm.
They answer: "What steps happen, in what order, with what decisions and parallel flows?"

Like flowcharts, but with additional power: parallel flows, swim lanes, object flows.

Components:
  Initial node (filled circle ●): start of activity.
  Final node (circle with inner filled circle ⊙): end of activity.
  Activity (rounded rectangle): an action performed.
  Decision node (diamond ◇): a conditional branch. [condition] on outgoing edges.
  Merge node (diamond ◇): merges conditional flows back together.
  Fork bar (thick horizontal bar): splits flow into PARALLEL activities.
  Join bar (thick horizontal bar): waits for ALL parallel flows to complete.
  Swim lanes (vertical/horizontal partitions): assign activities to actors or components.

When to use Activity Diagrams:
  Model business processes (order processing, hiring workflow).
  Show algorithm logic with branches and loops.
  Model concurrent activities.
  Show activities across multiple actors (swim lanes).`,
        ascii: `Activity Diagram — Order Processing:

    ●  (Start)
    │
    ▼
  ┌──────────────┐
  │ Receive Order│
  └──────┬───────┘
         │
         ▼
  ◇ Item in stock?
  Yes │         │ No
      │         ▼
      │    ┌────────────┐
      │    │Notify OOS  │
      │    └────────────┘
      │
      ▼ (fork)
  ════════════════════════
  │                      │
  ▼                      ▼
┌──────────┐       ┌──────────────┐
│ Pick Item│       │ Process      │
└──────────┘       │ Payment      │
     │             └──────┬───────┘
     ▼                    │
  ════════════════════════ (join)
         │
         ▼
  ┌──────────────┐
  │ Ship Order   │
  └──────┬───────┘
         │
         ⊙ (End)`,
      },
      {
        name: 'State Diagram',
        body: `State diagrams (State Machine diagrams) show the STATES an object can be in and the TRANSITIONS between states triggered by events.

They answer: "What states can this object have? What events cause it to change state?"

Best for: objects whose behavior is highly dependent on their current state (Order, Session, Connection, ATM).

Components:
  State (rounded rectangle): a condition the object is in. Name inside.
    Entry action: /entry: sendConfirmationEmail() — runs when entering this state.
    Exit action: /exit: clearTimer() — runs when leaving this state.
    Do activity: /do: processPayment() — runs while in this state.
  Initial pseudostate (filled circle ●): starting state.
  Final state (circle with inner filled circle ⊙): terminal state.
  Transition (arrow with label): event [guard condition] / action
    Event: what triggers the transition (buttonPressed, timeoutOccurs, paymentReceived).
    Guard [condition]: optional boolean condition that must be true.
    Action: what happens during the transition.
  Choice pseudostate (diamond): decision point in a transition.

Example states for an Order object:
  Pending → Confirmed → Processing → Shipped → Delivered
  Any state → Cancelled (event: customer cancels)`,
        ascii: `State Diagram — ATM Session:

  ●
  │
  ▼
┌──────────┐   card inserted    ┌──────────────┐
│  Idle    │──────────────────► │ Card Inserted│
└──────────┘                    └──────┬───────┘
     ▲                                 │ PIN entered
     │ session end / eject             ▼
     │                          ┌──────────────┐
     │                     ┌────┤ PIN Verify   │────────────┐
     │                     │    └──────────────┘            │
     │               valid │                     invalid ×3 │
     │                PIN  │                                 │
     │                     ▼                                 ▼
     │              ┌──────────────┐              ┌──────────────┐
     │              │  Authorized  │              │    Locked    │
     │              └──────┬───────┘              └──────┬───────┘
     │                     │ transaction                  │ card ejected
     │                     ▼                              │
     │              ┌──────────────┐                      │
     │              │ Transaction  │                      │
     │              │ Processing   │                      │
     │              └──────┬───────┘                      │
     │                     │ done                         │
     └─────────────────────┴──────────────────────────────┘`,
      },
      {
        name: 'Component & Deployment Diagrams',
        body: `COMPONENT DIAGRAM:
  Shows the HIGH-LEVEL architecture of the system — how the software is divided into modules/components and how they depend on each other.
  
  Answers: "What are the major software components? How do they communicate?"
  
  Components (3D box or rectangle with component icon «component»):
    Each component is a replaceable unit of software (a microservice, a library, a module).
  
  Interfaces:
    Provided interface (lollipop ○──): component exposes this interface.
    Required interface (socket ──(─): component needs this interface.
  
  Dependencies (dashed arrows): one component depends on another.
  Ports: define interaction points on a component.
  
  Example: Web App System
    <<component>> Browser UI
    <<component>> REST API Server
    <<component>> Authentication Service
    <<component>> Database Layer
    Browser UI ──► REST API → AuthService → Database Layer

DEPLOYMENT DIAGRAM:
  Shows the PHYSICAL INFRASTRUCTURE — servers, devices, and how software is deployed onto them.
  
  Answers: "Where does the software actually run? What hardware and environments?"
  
  Node (3D box): physical or virtual machine, server, device.
    <<device>>: physical hardware (Web Server, Mobile Phone, Router).
    <<executionEnvironment>>: runtime environment (JVM, Docker container, web server).
  
  Artifact (document icon): a deployable unit (WAR file, JAR, DLL, EXE, Docker image).
  Communication path (line between nodes): network connection between nodes.
  
  Example:
    Node: <<device>> Client PC → deploys: Browser
    Node: <<device>> App Server → deploys: <<artifact>> app.war in <<executionEnvironment>> Tomcat
    Node: <<device>> DB Server → deploys: <<artifact>> MySQL`,
        ascii: `Component Diagram — E-Commerce:

  ┌─────────────────┐       ┌─────────────────┐
  │ <<component>>   │──────►│ <<component>>   │
  │  Web Browser    │  HTTP  │  REST API       │
  │                 │       │  (Spring Boot)  │
  └─────────────────┘       └────────┬────────┘
                                     │ calls
                            ┌────────▼────────┐    ┌─────────────────┐
                            │ <<component>>   │───►│ <<component>>   │
                            │  Business       │    │  Database Layer  │
                            │  Logic          │    │  (Repository)   │
                            └─────────────────┘    └─────────────────┘

Deployment Diagram — 3-Tier:

  ┌─────────────────────┐
  │ <<device>>          │
  │  Client Machine     │
  │  ┌───────────────┐  │
  │  │ Chrome Browser│  │         ┌────────────────────────┐
  │  └───────────────┘  │──HTTP──►│ <<device>>             │
  └─────────────────────┘         │  App Server (AWS EC2)  │
                                  │  ┌──────────────────┐  │
                                  │  │<<executionEnv>>  │  │───SQL───┐
                                  │  │  Docker Container│  │         │
                                  │  │  app.jar         │  │         ▼
                                  │  └──────────────────┘  │  ┌──────────────┐
                                  └────────────────────────┘  │<<device>>    │
                                                               │ DB Server    │
                                                               │ PostgreSQL   │
                                                               └──────────────┘`,
      },
      {
        name: 'Communication (Collaboration) & Package Diagrams',
        body: `COMMUNICATION DIAGRAM (formerly Collaboration Diagram):
  Shows OBJECT INTERACTIONS similar to sequence diagrams, but focused on STRUCTURE rather than time order.
  Sequence diagram: shows time ordering (top-to-bottom).
  Communication diagram: shows spatial arrangement of objects and numbered messages.
  
  Objects represented as boxes. Links between them are lines.
  Messages numbered with sequence numbers (1, 2, 3.1, 3.2, 3.3, 4...).
  Nested interactions: 1.1, 1.2 happen within interaction 1.
  
  Use when: you want to show collaboration patterns and object relationships more than time ordering.

PACKAGE DIAGRAM:
  Shows how the system is organized into NAMESPACES / PACKAGES (modules, subsystems, layers).
  
  Packages group related classes and components together.
  Package (folder tab shape): contains classes, components, or other packages.
  
  Relationships between packages:
    <<use>>: one package uses elements from another.
    <<import>>: makes public elements of one package visible in another.
    <<merge>>: contents of one package are merged into another.
    <<access>>: private use (not re-exported).
  
  Very useful for showing architectural layers:
    Presentation Package → Business Logic Package → Data Access Package → Database`,
        ascii: `Communication Diagram — Login:

  :Browser ──────────────── :AuthController ─────── :UserRepository
     │          1: POST /login      │                      │
     │  ──────────────────────────►│                      │
     │                             │──2: findByUsername──►│
     │                             │◄──3: User object─────│
     │                             │──4: verifyPassword()─┤(self)
     │◄──5: 200 OK {token}─────────│                      │
     │                             │                      │

  Message sequence: 1→2→3→4→5
  Each number = step in the interaction.

Package Diagram — Layered Architecture:

  ┌─────────────────────────────────┐
  │  «package» Presentation Layer   │
  │  [LoginController, HomeView...] │
  └──────────────┬──────────────────┘
                 │ <<use>>
  ┌──────────────▼──────────────────┐
  │  «package» Business Logic Layer │
  │  [AuthService, OrderService...] │
  └──────────────┬──────────────────┘
                 │ <<use>>
  ┌──────────────▼──────────────────┐
  │  «package» Data Access Layer    │
  │  [UserRepo, OrderRepo, JPA...]  │
  └──────────────┬──────────────────┘
                 │ <<use>>
  ┌──────────────▼──────────────────┐
  │  «package» Database             │
  │  [MySQL, migrations...]         │
  └─────────────────────────────────┘`,
      },
    ],
    formulas: [
      { label: 'UML structural diagrams', formula: 'Class, Object, Component, Package, Deployment, Composite Structure' },
      { label: 'UML behavioral diagrams', formula: 'Use Case, Activity, State Machine, Sequence, Communication, Interaction Overview, Timing' },
      { label: '<<include>> vs <<extend>>', formula: '<<include>> = always invoked (mandatory). <<extend>> = conditionally invoked (optional).' },
    ],
    freqTypes: [
      {
        type: 'Draw a class diagram for a University system',
        approach: 'Identify entities, their attributes, and relationships with correct multiplicities.',
        example: {
          q: 'Model: Students enroll in Courses taught by Professors in Departments.',
          steps: [
            'Classes: Student, Course, Professor, Department, Enrollment.',
            'Student: -studentId, -name, -email; enrolls in many Courses (M:N via Enrollment).',
            'Course: -courseId, -title, -credits; taught by one or more Professors.',
            'Professor: -profId, -name; teaches many Courses, belongs to one Department.',
            'Department: -deptId, -name; has many Professors (composition).',
            'Enrollment: -grade, -semester; association class between Student and Course.',
          ],
          answer: 'Department ◆── Professor → teaches ─ Course ─ enrolled in ─ Student (via Enrollment association class).',
        },
      },
      {
        type: '<<include>> vs <<extend>> in Use Case diagrams',
        approach: 'Determine if the relationship is always-required or conditionally-optional.',
        example: {
          q: 'Online banking: "Transfer Funds" — when do you use include vs extend for Authentication?',
          steps: [
            'Every "Transfer Funds" action requires authentication → <<include>> relationship.',
            '"Transfer Funds" <<include>> "Authenticate User" (always happens).',
            'For fraud alerts: "Transfer Funds" may optionally trigger "Send SMS Alert" only for large amounts → <<extend>>.',
            '"Send SMS Alert" <<extend>> "Transfer Funds" (only under certain condition).',
          ],
          answer: 'Authentication: <<include>> (always required). SMS Alert: <<extend>> (conditional/optional).',
        },
      },
    ],
  },


  // ============================================================
  // 4. SOFTWARE DESIGN
  // ============================================================
  se_design: {
    title: 'Software Design',
    why: 'Design is the bridge between requirements and code. Architectural styles, design principles (SOLID, GRASP), design patterns, and coupling/cohesion appear in system design interviews and senior engineering discussions.',
    concepts: [
      {
        name: 'Design Concepts & Principles',
        body: `Software design translates requirements into a blueprint for constructing software.
It operates at two levels:
  Architectural Design: the high-level structure — components, their relationships, and interactions.
  Detailed Design: the low-level implementation details — class structure, method signatures, algorithms.

FUNDAMENTAL DESIGN CONCEPTS:

Abstraction:
  Focus on the essential aspects, hide implementation details.
  Procedural abstraction: named sequence of instructions with defined purpose.
  Data abstraction: named collection of data that describes a data object.

Modularity:
  Divide software into separate named modules, each with a specific purpose.
  Benefits: easier to develop, test, maintain, and reuse.
  Measure: coupling (between modules) and cohesion (within module).

Coupling (between modules — want LOW):
  Degree of interdependence between modules.
  Low coupling: modules are independent, changes in one don't affect others.
  Types (best to worst): Data < Stamp < Control < External < Common < Content.
  Data coupling: modules share only simple data parameters. BEST.
  Content coupling: one module directly modifies another's internal data. WORST.

Cohesion (within a module — want HIGH):
  Degree to which all elements of a module belong together.
  High cohesion: module has one clear, well-defined purpose.
  Types (best to worst): Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental.
  Functional cohesion: module performs exactly one well-defined task. BEST.
  Coincidental cohesion: random collection of unrelated functions. WORST.

Information Hiding:
  Each module hides internal design decisions from all other modules.
  Changes to the hidden information don't affect other modules.
  Basis for encapsulation in OOP.

Separation of Concerns:
  Different aspects of the software (UI, business logic, data access) should be handled by different parts.
  Example: MVC pattern separates Model (data), View (display), Controller (logic).`,
        ascii: `Coupling vs Cohesion:

  Module A              Module B
  ┌────────────┐        ┌────────────┐
  │ All about  │        │ All about  │
  │ one thing  │◄──────►│ one thing  │  LOW coupling
  │ (HIGH      │ simple  │ (HIGH      │  HIGH cohesion
  │  cohesion) │  data   │  cohesion) │
  └────────────┘        └────────────┘  IDEAL!
  
  Module C (BAD):
  ┌───────────────────────────────────┐
  │ Validate input                    │
  │ Send email                        │  LOW cohesion
  │ Format date                       │  (random stuff together)
  │ Calculate tax                     │
  │ Compress image                    │
  └───────────────────────────────────┘`,
      },
      {
        name: 'Architectural Design',
        body: `Software Architecture is the high-level structure of a software system — the set of principal design decisions made about the system.

Why architecture matters:
  Sets constraints for everything built on top of it.
  Hard and expensive to change later.
  Determines system qualities: performance, security, scalability, maintainability.

Key architectural structures:
  Module structure: how code is decomposed into modules/packages.
  Component-and-connector structure: how components interact at runtime.
  Allocation structure: how software maps to hardware and development teams.

Architectural styles and their characteristics:

LAYERED ARCHITECTURE:
  System organized into horizontal layers, each providing services to the layer above.
  Each layer only talks to the layer immediately below it.
  Layers: Presentation → Business Logic → Data Access → Database.
  Pros: separation of concerns, testability, replaceability.
  Cons: performance overhead, tendency for layers to be "pass-through" (anemic layers).
  Use: most enterprise web applications.

MICROSERVICES ARCHITECTURE:
  System composed of many small, independently deployable services.
  Each service owns its own data and runs its own process.
  Services communicate via HTTP/REST or message queues.
  Pros: independent deployment, technology diversity, fault isolation, scalability per service.
  Cons: distributed system complexity, network latency, data consistency challenges.
  Use: Netflix, Amazon, Uber — large-scale systems with many teams.

MONOLITHIC ARCHITECTURE:
  Entire application as a single deployable unit.
  All code compiled and deployed together.
  Pros: simple development, testing, and deployment for small systems. No network overhead.
  Cons: scaling requires scaling the whole thing; large codebase becomes hard to navigate.
  Use: startups, small applications, early-stage products.

EVENT-DRIVEN ARCHITECTURE:
  Components communicate by emitting and consuming events.
  Producer publishes an event; consumers react to it asynchronously.
  Pros: loose coupling, scalability, real-time processing.
  Cons: complex debugging, eventual consistency.
  Use: real-time systems, IoT, event sourcing.`,
        ascii: `Layered Architecture:

  ┌─────────────────────────────────────┐
  │  Presentation Layer                 │  ← HTTP requests/responses
  │  (Controllers, REST endpoints)      │
  ├─────────────────────────────────────┤
  │  Business Logic / Service Layer     │  ← Business rules, workflows
  │  (Services, Domain Objects)         │
  ├─────────────────────────────────────┤
  │  Data Access Layer                  │  ← CRUD operations
  │  (Repositories, DAOs)               │
  ├─────────────────────────────────────┤
  │  Database Layer                     │  ← Persistence
  │  (SQL, NoSQL, ORM)                  │
  └─────────────────────────────────────┘
  
  Each layer depends only on the layer below. No skipping layers.
  Business logic never talks to DB directly — always through Data Access.`,
      },
      {
        name: 'SOLID Design Principles',
        body: `SOLID is a set of five design principles for writing maintainable, extensible, testable object-oriented code.
Coined by Robert C. Martin ("Uncle Bob").

S — Single Responsibility Principle (SRP):
  A class should have only ONE reason to change. One class = one job.
  Bad: UserService handles user authentication, sends emails, AND formats user profiles.
  Good: AuthService, EmailService, UserProfileFormatter — each one job.

O — Open/Closed Principle (OCP):
  Software entities should be OPEN for extension but CLOSED for modification.
  Add new behavior by adding new code, not changing existing (tested) code.
  Bad: If statement ladder for each new shape type in a draw() method.
  Good: Shape interface + each shape implements draw() → add new shapes without touching existing code.

L — Liskov Substitution Principle (LSP):
  Objects of a subclass should be replaceable for objects of the superclass without breaking the program.
  If S is a subtype of T, then objects of type T may be replaced with objects of type S.
  Violation: Square extends Rectangle, but setWidth on a Square changes height too → violates caller's expectation.

I — Interface Segregation Principle (ISP):
  Clients should not be forced to implement interfaces they don't use.
  Split fat interfaces into smaller, specific ones.
  Bad: Animal interface with fly(), swim(), run() — all animals forced to implement all three.
  Good: Flyable, Swimmable, Runnable — animals implement only what they can do.

D — Dependency Inversion Principle (DIP):
  High-level modules should not depend on low-level modules. Both should depend on abstractions.
  Abstractions should not depend on details. Details should depend on abstractions.
  Bad: OrderService directly instantiates MySQLOrderRepository.
  Good: OrderService depends on IOrderRepository interface; MySQLOrderRepository implements it.
  This enables: dependency injection, easy testing with mocks, swapping implementations.`,
        ascii: `SOLID violation vs compliance:

  OCP VIOLATION:
  class ShapeDrawer {
    draw(shape) {
      if shape == "circle": drawCircle()
      else if shape == "rect": drawRect()
      // Adding triangle requires MODIFYING this class!
    }
  }

  OCP COMPLIANT:
  interface Shape { draw() }
  class Circle implements Shape { draw() {...} }
  class Rectangle implements Shape { draw() {...} }
  // Add Triangle by creating new class — no modification!
  
  DIP violation: high-level depends on low-level
  class OrderService {
    MySQLRepo repo = new MySQLRepo(); // DIRECT dependency!
  }
  
  DIP compliant: depend on abstraction
  class OrderService {
    IRepo repo;  // depends on interface
    OrderService(IRepo repo) { this.repo = repo; } // inject!
  }`,
      },
      {
        name: 'Design Patterns',
        body: `Design patterns are reusable solutions to commonly occurring problems in software design.
Popularized by the "Gang of Four" (GoF) — Gamma, Helm, Johnson, Vlissides (1994).

23 GoF patterns organized in 3 categories:

CREATIONAL PATTERNS — object creation:

Singleton: ensure only ONE instance exists globally.
  Use: database connections, configuration objects, loggers.
  Implementation: private constructor + static getInstance() method.
  Thread-safety: use synchronized or double-checked locking.
  
Factory Method: define an interface for creating objects, but let subclasses decide which class to instantiate.
  Use: when the exact type of object to create is determined at runtime.
  
Abstract Factory: provide an interface for creating FAMILIES of related objects.
  Use: GUI toolkits (Windows vs Mac widgets — same interface, different implementations).
  
Builder: separate construction of a complex object from its representation.
  Use: constructing complex objects step-by-step (QueryBuilder, PizzaBuilder).
  Java example: StringBuilder, Lombok's @Builder.
  
Prototype: create new objects by CLONING an existing object.
  Use: when object creation is expensive; copy-on-write.

STRUCTURAL PATTERNS — class composition:

Adapter: convert the interface of a class to another interface clients expect.
  Use: integrating legacy code or third-party libraries with incompatible interfaces.
  Example: Java's InputStreamReader adapts InputStream to Reader.
  
Decorator: dynamically add behaviors to objects without altering their class.
  Use: Java I/O streams (BufferedInputStream wraps FileInputStream, adds buffering).
  
Facade: provide a simplified interface to a complex subsystem.
  Use: simplify a complex API (a high-level PaymentFacade over complex payment gateway).
  
Composite: treat individual objects and compositions uniformly.
  Use: tree structures (file system: files and folders treated same way).
  
Proxy: provide a surrogate to control access to an object.
  Use: lazy loading, caching, access control, remote objects.

BEHAVIORAL PATTERNS — object communication:

Observer: define a one-to-many dependency so that when one object changes state, all dependents are notified.
  Use: event listeners, MVC (View observes Model), pub/sub.
  Java: Observable class, EventListener interface.
  
Strategy: define a family of algorithms, encapsulate each, make them interchangeable.
  Use: sorting strategies, payment methods, compression algorithms.
  
Command: encapsulate a request as an object.
  Use: undo/redo, queuing operations, transactional behavior.
  
Template Method: define the skeleton of an algorithm; let subclasses fill in the steps.
  Use: frameworks (Spring's JdbcTemplate), where the overall flow is fixed but steps vary.
  
Iterator: provide a way to sequentially access elements without exposing underlying representation.
  Java: Iterator interface, for-each loops.
  
State: allow an object to alter its behavior when its internal state changes.
  Use: vending machine, traffic light, TCP connection states.`,
        ascii: `Design Pattern Examples:

Singleton:
  class DatabaseConnection {
    private static DatabaseConnection instance = null;
    private DatabaseConnection() {}
    public static DatabaseConnection getInstance() {
      if (instance == null)
        instance = new DatabaseConnection();
      return instance;
    }
  }

Observer (Publisher-Subscriber):
  interface Observer { update(event) }
  class EventBus {
    List<Observer> subscribers;
    subscribe(Observer o) { subscribers.add(o) }
    publish(Event e) { for each o: o.update(e) }
  }

Strategy:
  interface SortStrategy { sort(array) }
  class QuickSort implements SortStrategy { sort(array) {...} }
  class MergeSort implements SortStrategy { sort(array) {...} }
  class Sorter {
    SortStrategy strategy;
    setStrategy(SortStrategy s) { strategy = s }
    performSort(array) { strategy.sort(array) }
  }`,
      },
      {
        name: 'Architectural Patterns',
        body: `Architectural patterns are higher-level than design patterns — they describe how to organize the entire system.

MVC — Model-View-Controller:
  Model: data and business logic. Knows nothing about the UI.
  View: presentation/UI. Observes Model. Knows nothing about business logic.
  Controller: handles input from user. Updates Model. Selects View.
  Flow: User → Controller → updates Model → notifies View → displays to User.
  Use: web frameworks (Spring MVC, Django, Ruby on Rails), desktop GUIs.

MVP — Model-View-Presenter:
  Same as MVC but View is more passive — View delegates all actions to Presenter.
  Presenter has reference to View (interface). Pulls data from Model, formats it, pushes to View.
  View has no business logic — just displays what Presenter tells it.
  Easier to unit test (mock the View interface).
  Use: Android apps, WinForms.

MVVM — Model-View-ViewModel:
  ViewModel: exposes data streams and commands that the View binds to automatically.
  Data binding: View automatically updates when ViewModel's data changes (no manual update).
  Use: WPF, Angular, React (with state management), SwiftUI.

Repository Pattern:
  Abstracts data access logic behind an interface.
  Business logic works with repository interface, not database directly.
  Enables: switching databases without changing business logic. Easy mocking for tests.

CQRS — Command Query Responsibility Segregation:
  Separate the operations that READ data (queries) from operations that WRITE data (commands).
  Read side: optimized for queries (denormalized, fast reads).
  Write side: optimized for updates (normalized, consistent writes).
  Use: high-performance applications where read and write patterns are very different.

Event Sourcing:
  Instead of storing current state, store the SEQUENCE of events that led to the current state.
  The current state = replaying all events from the beginning.
  Use: audit logs, financial systems, undo history.`,
        ascii: `MVC vs MVP vs MVVM:

  MVC:                    MVP:                   MVVM:
  ┌────────┐             ┌────────┐             ┌────────┐
  │  View  │◄─────────── │  View  │◄─push──────│  View  │
  │        │    notify   │(passive)│            │(data   │
  └────┬───┘             └────┬───┘             │ bind)  │
       │ user input           │ delegate        └────┬───┘
       ▼                      ▼                      │ binds
  ┌──────────┐         ┌──────────────┐        ┌────────────┐
  │Controller│──────►  │  Presenter   │        │ ViewModel  │
  └──────────┘ update  └──────┬───────┘        └──────┬─────┘
       │                      │ update               │ update
       ▼                      ▼                      ▼
  ┌────────┐            ┌────────┐             ┌────────┐
  │ Model  │            │ Model  │             │ Model  │
  └────────┘            └────────┘             └────────┘`,
      },
      {
        name: 'User Interface Design',
        body: `UI design principles ensure the interface is usable, accessible, and consistent.

Nielsen's 10 Usability Heuristics:
  1. Visibility of system status: always keep users informed about what's happening (loading spinners, progress bars).
  2. Match between system and real world: use familiar language, real-world metaphors (recycle bin = trash can).
  3. User control and freedom: support undo and redo. Easy exits from unwanted states.
  4. Consistency and standards: same action should always look and work the same way.
  5. Error prevention: design to prevent problems before they occur (confirmation dialogs, input validation).
  6. Recognition over recall: minimize user memory load. Show options rather than requiring recall.
  7. Flexibility and efficiency of use: shortcuts for experts, without burdening novices (keyboard shortcuts, macros).
  8. Aesthetic and minimalist design: don't clutter with irrelevant information.
  9. Help users recognize, diagnose, and recover from errors: clear error messages with solutions.
  10. Help and documentation: even best systems may need help. Documentation should be easy to search.

Golden Rules of Interface Design (Shneiderman):
  Strive for consistency (same terminology, same actions, same layout).
  Enable frequent users to use shortcuts.
  Offer informative feedback.
  Design dialogs to yield closure.
  Offer simple error handling.
  Permit easy reversal of actions (undo).
  Support internal locus of control (user feels in control).
  Reduce short-term memory load.`,
      },
    ],
    formulas: [
      { label: 'SOLID', formula: 'Single Responsibility + Open/Closed + Liskov Substitution + Interface Segregation + Dependency Inversion' },
      { label: 'GoF pattern categories', formula: 'Creational (5) + Structural (7) + Behavioral (11) = 23 patterns' },
      { label: 'High quality design', formula: 'Low coupling + High cohesion' },
    ],
    freqTypes: [
      {
        type: 'Which design pattern would you use for a payment processing system with multiple providers?',
        approach: 'Multiple interchangeable algorithms → Strategy pattern.',
        example: {
          q: 'System needs to support Razorpay, PayPal, and Stripe with same interface. What pattern?',
          steps: [
            'All three are different algorithms for the same task (process payment).',
            'Strategy pattern: define IPaymentGateway interface with processPayment() method.',
            'RazorpayGateway, PayPalGateway, StripeGateway each implement IPaymentGateway.',
            'PaymentService holds a reference to IPaymentGateway — set at runtime based on user preference.',
            'Adding a new payment provider: create new class, implement interface. No changes to existing code. (OCP satisfied too.)',
          ],
          answer: 'Strategy pattern. Encapsulates each payment algorithm, makes them interchangeable without modifying existing code.',
        },
      },
      {
        type: 'Explain Dependency Inversion with a practical Java example',
        approach: 'High-level class should depend on interface, not concrete implementation.',
        example: {
          q: 'OrderService currently creates a MySQLOrderRepository directly. What is wrong and how to fix it?',
          steps: [
            'Problem: OrderService is tightly coupled to MySQL. Cannot switch to MongoDB without changing OrderService.',
            'Problem: Cannot unit test OrderService without a real MySQL connection.',
            'Fix: Create interface IOrderRepository with save(), findById(), findAll() methods.',
            'MySQLOrderRepository and MongoOrderRepository both implement IOrderRepository.',
            'OrderService constructor takes IOrderRepository — injected from outside (Dependency Injection).',
            'Now: switch DB by injecting different implementation. Mock interface for tests.',
          ],
          answer: 'DIP + Dependency Injection. Depend on abstraction (interface). Inject concrete implementations from outside.',
        },
      },
    ],
  },


  // ============================================================
  // 5. SOFTWARE TESTING & QUALITY MANAGEMENT
  // ============================================================
  se_testing: {
    title: 'Software Testing & Quality Management',
    why: 'Testing is the gatekeeper of software quality. White-box vs black-box, unit vs integration vs system testing, cyclomatic complexity, equivalence partitioning, and quality metrics are tested in every SE interview and written exam.',
    concepts: [
      {
        name: 'Fundamental Testing Concepts',
        body: `Software testing is the process of EXECUTING a program with the intent of finding errors.

Key definitions:
  Error / Bug / Defect / Fault: a human mistake in the code.
  Failure: the visible incorrect behavior when a defect is triggered during execution.
  Test case: specific inputs + expected outputs for a particular scenario.
  Test suite: a collection of test cases.

Testing objectives (per Myers):
  Testing is the process of executing a program to FIND ERRORS (not to prove it works).
  A good test case is one that has a high probability of finding an error.
  A successful test case is one that finds an error.

V&V — Verification and Validation:
  Verification: "Are we building the product RIGHT?" — does it match the specifications?
    Reviews, inspections, walkthroughs, unit tests.
  Validation: "Are we building the RIGHT product?" — does it meet the user's actual needs?
    User acceptance testing, beta testing.

Testing Levels (in order of development):

  UNIT TESTING: test individual functions/methods/classes in isolation.
    Developer writes these. Very fast, very specific.
    Test one unit with all dependencies mocked/stubbed.
  
  INTEGRATION TESTING: test how multiple units work together.
    Finds interface defects — units work individually but fail when combined.
    Approaches: top-down, bottom-up, big bang, sandwich.
  
  SYSTEM TESTING: test the complete, integrated system.
    Validates the system against the requirements specification.
    Functional testing, performance testing, security testing.
  
  ACCEPTANCE TESTING (UAT): customer/end-user validates the system.
    Alpha testing: done at developer's site with customer present.
    Beta testing: done at customer's site without developer present.`,
        ascii: `Testing Pyramid:

          ┌─────────────────┐
          │  Acceptance     │  ← Few, slow, expensive, high confidence
          │  (E2E) Tests    │
         ┌┴─────────────────┴┐
         │  Integration      │  ← Medium number, tests component interactions
         │  Tests            │
        ┌┴───────────────────┴┐
        │    Unit Tests        │  ← Many, fast, cheap, test individual functions
        └─────────────────────┘

  Unit tests: 70% (hundreds or thousands)
  Integration tests: 20% (tens)
  Acceptance/E2E tests: 10% (a few critical flows)
  
  Inverted pyramid = test ice cream cone (anti-pattern): too many manual/E2E tests.`,
      },
      {
        name: 'White-Box Testing',
        body: `White-box testing (glass-box, structural, code-based testing) tests the INTERNAL STRUCTURE of the code.
The tester knows the source code and designs tests based on its logic.

Goals:
  Exercise every statement at least once.
  Exercise every decision (if/else) with both true and false outcomes.
  Exercise every path through the code.

BASIS PATH TESTING (McCabe):
  The most important white-box technique.
  Uses Cyclomatic Complexity to determine the minimum number of independent paths.
  Each independent path must be tested at least once.

Cyclomatic Complexity (V(G)):
  Measures code complexity. Also = minimum number of independent test cases.
  Formula: V(G) = E − N + 2P
    E = number of edges in the flow graph.
    N = number of nodes.
    P = number of connected components (usually 1 for a single function).
  
  Alternative: V(G) = number of decision points + 1.
    Decision points: if, while, for, case, &&, ||, ternary operator (each one counts).
  
  Example: if (a>0 && b>0) { ... } else { ... }
    Decision points = 1 (the compound condition counts as 1 if... but && counts separately in some standards)
    V(G) = 2 (the if + 1 for the function baseline).
  
  Interpretation:
    V(G) 1–10: simple, low risk.
    V(G) 11–20: moderate complexity.
    V(G) 21–50: high complexity, hard to test.
    V(G) > 50: too complex, must refactor.

CONTROL STRUCTURE TESTING:
  Condition testing: test all boolean expressions (simple and compound conditions).
  Loop testing:
    Skip the loop entirely (zero iterations).
    One pass through the loop.
    Two passes.
    M passes (M < maximum).
    Maximum − 1, maximum, maximum + 1 passes.

DATA FLOW TESTING:
  Focuses on variable definitions and uses.
  Define-Use anomalies:
    Defined but never used (waste, potential bug).
    Used before defined (uninitialized variable).
    Defined twice before use (one definition is dead code).`,
        ascii: `Cyclomatic Complexity Example:

  void classify(int n) {
    if (n < 0)           // decision 1
      print("negative");
    else if (n == 0)     // decision 2
      print("zero");
    else if (n % 2 == 0) // decision 3
      print("positive even");
    else
      print("positive odd");
  }
  
  Decision points: 3 (the three if conditions)
  V(G) = 3 + 1 = 4
  
  Need at least 4 independent test cases:
  Path 1: n < 0       → test: n = -5
  Path 2: n == 0      → test: n = 0
  Path 3: n > 0, even → test: n = 4
  Path 4: n > 0, odd  → test: n = 3`,
      },
      {
        name: 'Black-Box Testing',
        body: `Black-box testing (functional testing, behavioral testing) tests the SOFTWARE'S EXTERNAL BEHAVIOR without knowledge of its internal code.

Tests are derived from requirements/specifications, not code.
Can be performed by testers who don't know how to program.

EQUIVALENCE PARTITIONING:
  Divide input data into groups (partitions/classes) where all values in a partition should produce the same result.
  Test ONE value from each partition — if it works for one, it works for all in the class.
  
  Partitions:
    Valid partitions: values that should be accepted.
    Invalid partitions: values that should be rejected.
  
  Example: age field accepting 18–65:
    Valid partition: 18–65 (test: 35)
    Invalid partition 1: < 18 (test: 10)
    Invalid partition 2: > 65 (test: 70)
    Invalid partition 3: non-numeric (test: "abc")
    Minimum test cases: 4 (one per partition)

BOUNDARY VALUE ANALYSIS (BVA):
  Errors tend to cluster at the boundaries of input domains.
  Test: exact boundary values, just below, just above.
  
  For a valid range [min, max]:
    min − 1 (just below lower boundary)
    min (lower boundary)
    min + 1 (just above lower boundary)
    max − 1 (just below upper boundary)
    max (upper boundary)
    max + 1 (just above upper boundary)
  
  Example: age 18–65:
    Test: 17, 18, 19, 64, 65, 66 (6 test cases from BVA)

DECISION TABLE TESTING:
  For systems with complex business rules involving multiple conditions.
  Table shows all combinations of conditions and their expected actions.
  Ensures all rule combinations are tested.

CAUSE-EFFECT GRAPHING:
  Model input conditions (causes) and their resulting actions (effects).
  Systematically derive test cases from the cause-effect relationships.`,
        ascii: `Equivalence Partitioning + BVA for age (18–65):

  Equivalence Classes:
  ←──────────────┬───────────────────────────┬──────────────→
  [Invalid: <18] │ [Valid: 18–65]            │ [Invalid: >65]
  test: 10       │ test: 35 (middle)         │ test: 70
  
  Boundary Values:
  17  18  19 .... 64  65  66
  ↑   ↑   ↑       ↑   ↑   ↑
  
  Combined: test 17,18,19,35,64,65,66 (7 test cases cover everything)`,
      },
      {
        name: 'Object-Oriented Testing',
        body: `OO testing requires strategies that account for unique characteristics of OOP:
  Encapsulation: cannot access private state directly → test through public interface.
  Inheritance: test each class individually, then test inherited behavior.
  Polymorphism: test all possible actual types through a polymorphic reference.

OO TESTING LEVELS:

Class Testing (replaces unit testing for OO):
  Test a class as a unit — instantiate it, call its methods, verify state and output.
  Cover: constructors, each method, state invariants.
  Random testing: use sequences of random method calls.
  Partition testing: identify equivalence classes based on class state.

Integration Testing for OO:
  Thread-based testing: integrate all classes needed for one system input event.
  Use-based testing: test independent classes first, then classes that use them.
  Cluster testing: group related classes (subsystem) and test together.
  
  TOP-DOWN integration: test high-level classes first, stub lower-level.
  BOTTOM-UP integration: test leaf classes first, then classes that use them. No stubs needed.
  
Regression Testing:
  After any change (new feature, bug fix, refactoring): re-run existing tests.
  Ensures that changes didn't break something that was working.
  Automated regression suites are essential — run on every commit (CI/CD).

Test Coverage Metrics:
  Statement coverage: percentage of statements executed by tests. Min acceptable: 70-80%.
  Branch coverage: percentage of decision branches covered (both T and F for each if).
  Path coverage: percentage of all execution paths covered. Often impractical.
  Mutation testing: artificially introduce bugs (mutants) — good tests should catch them.`,
      },
      {
        name: 'Debugging',
        body: `Debugging is the process of LOCATING and CORRECTING the cause of a software failure.

Testing finds failures. Debugging finds the defect causing the failure.

Debugging process:
  1. Reproduce the defect: reliably trigger the failure.
  2. Isolate: narrow down which component/function/line is responsible.
  3. Diagnose: understand WHY the code is failing.
  4. Fix: correct the defect.
  5. Retest: verify the fix works.
  6. Regression test: ensure the fix didn't break anything else.

Debugging strategies:

BRUTE FORCE:
  Add print statements everywhere. Run the program. Read all output.
  Effective but time-consuming for large programs.

BACKTRACKING:
  Start from where the failure is observed. Trace backwards through the code.
  "At this point the value is wrong. Which line could have set it wrong?"

CAUSE ELIMINATION (Binary search):
  Divide the suspect code in half. Is the bug in the first half or second half?
  Narrow down iteratively until you find the exact location.
  Git bisect automates this for commit-level bugs.

INDUCTION:
  Look at the symptoms. Form hypotheses about the cause. Test each hypothesis.

DEDUCTION:
  Use the complete evidence (failing test case, environment, data) to reason deductively to the root cause.

Tools:
  Debuggers (IntelliJ, Eclipse): breakpoints, step-through, variable inspection, call stack.
  Logging frameworks (Log4j, SLF4J): record execution flow.
  Heap/memory profilers: find memory leaks.`,
      },
      {
        name: 'Validation & System Testing',
        body: `VALIDATION TESTING:
  Confirms that the software satisfies customer requirements.
  Produces a checklist: does each requirement in the SRS have corresponding tests?
  
  Alpha testing: conducted by users at the developer's site. Developer observes.
  Beta testing: conducted by users at their own site. No developer present.

SYSTEM TESTING:
  Tests the entire, integrated system against its requirements.
  Types of system tests:
  
  Recovery testing: force software to fail. Verify it recovers properly.
    Simulate crashes, power failures, network drops.
  
  Security testing: verify the system protects against unauthorized access.
    Penetration testing, SQL injection attempts, XSS, authentication bypasses.
  
  Stress testing: operate the system under abnormal amounts of load/requests.
    Find the system's breaking point. Behavior at and beyond limits.
  
  Performance testing: measure response times, throughput, resource utilization.
    Load testing: verify system performs correctly under expected load.
    Spike testing: sudden increase in load (flash sale, viral content).
  
  Compatibility testing: verify the system works on all target platforms, browsers, OS versions.`,
      },
      {
        name: 'Software Quality & Review Techniques',
        body: `SOFTWARE QUALITY attributes (McCall's Quality Model):
  Product Operation:      Correctness, Reliability, Efficiency, Integrity, Usability.
  Product Revision:       Maintainability, Testability, Flexibility.
  Product Transition:     Portability, Reusability, Interoperability.

SOFTWARE QUALITY ASSURANCE (SQA):
  A planned, systematic pattern of activities to ensure software quality throughout development.
  Includes: process standards, reviews and audits, testing management, defect tracking.

REVIEW TECHNIQUES:

Code Walkthrough:
  Author presents the code to a group of reviewers.
  Team examines the code, author walks through it step-by-step.
  Reviewers ask questions, probe for defects.
  Less formal than inspection. Author drives.

Formal Technical Review (Inspection / Fagan Inspection):
  Most effective review technique. Finds 60–90% of defects.
  Defined roles: Moderator (facilitator), Author (creator), Reviewer(s), Recorder (documents defects).
  
  Steps:
    1. Planning: moderator schedules, distributes materials.
    2. Overview: author gives brief presentation.
    3. Individual preparation: each reviewer reads material, notes issues.
    4. Meeting: reviewers present issues (no discussion of solutions — just find defects).
    5. Rework: author fixes defects found.
    6. Follow-up: moderator verifies rework completed.
  
  Rules: no more than 150 lines per hour. 2-hour maximum meetings.

Metrics for quality:
  Defect Density = number of defects / KLOC (1000 lines of code).
  Defect Removal Efficiency (DRE) = defects found before release / total defects × 100%.
  Mean Time Between Failures (MTBF) = mean time between system failures.
  Mean Time To Repair (MTTR) = mean time to fix a failure.

SIX SIGMA for Software:
  Defect rate target: 3.4 defects per million opportunities.
  DMAIC process: Define, Measure, Analyze, Improve, Control.

CAPABILITY MATURITY MODEL INTEGRATION (CMMI):
  Framework for improving software development processes.
  5 levels:
    1 Initial: chaotic, no defined processes.
    2 Managed: basic project management processes.
    3 Defined: standardized processes across the organization.
    4 Quantitatively Managed: processes measured and controlled.
    5 Optimizing: continuous process improvement.`,
        ascii: `Formal Inspection Process:

  ┌──────────┐   ┌───────────┐   ┌────────────┐   ┌──────────┐   ┌───────────┐
  │ Planning │──►│ Overview  │──►│Preparation │──►│ Meeting  │──►│  Rework   │
  └──────────┘   │ by Author │   │(individual)│   │(find     │   │ Follow-up │
                 └───────────┘   └────────────┘   │ defects) │   └───────────┘
                                                   └──────────┘
  
  Meeting rules:
    - Report defects, DON'T solve them
    - Focus on the PRODUCT, not the author
    - No more than 10 reviewers
    - 2-hour time limit
  
  CMMI Levels:
  5: Optimizing ←── Continuous improvement, process innovation
  4: Quantitative ← Measured, data-driven control
  3: Defined ←────── Documented standard processes
  2: Managed ←─────── Basic project management
  1: Initial ←──────── Unpredictable, reactive, chaotic`,
      },
    ],
    formulas: [
      { label: 'Cyclomatic Complexity', formula: 'V(G) = E − N + 2P  OR  number_of_decisions + 1' },
      { label: 'Defect Density', formula: 'Defects / KLOC (defects per 1000 lines of code)' },
      { label: 'DRE (Defect Removal Efficiency)', formula: '(defects found before release / total defects) × 100%' },
      { label: 'BVA test count', formula: '6 test cases for one valid range: min-1, min, min+1, max-1, max, max+1' },
    ],
    freqTypes: [
      {
        type: 'Calculate cyclomatic complexity and test cases for a function',
        approach: 'Count decision points, add 1, then trace one test per independent path.',
        example: {
          q: 'Find V(G) for: if(a>b){ if(c>d){ x=1 } else { x=2 } } else { x=3 }',
          steps: [
            'Decision point 1: a > b (outer if)',
            'Decision point 2: c > d (inner if, only when a>b is true)',
            'Total decisions = 2',
            'V(G) = 2 + 1 = 3',
            'Path 1: a>b is false → x=3',
            'Path 2: a>b true, c>d true → x=1',
            'Path 3: a>b true, c>d false → x=2',
          ],
          answer: 'V(G)=3. Three independent paths, need 3 test cases.',
        },
      },
      {
        type: 'Equivalence Partitioning for a password field (8–20 chars, alphanumeric only)',
        approach: 'Identify valid and invalid partitions, test one value from each.',
        example: {
          q: 'Password must be 8–20 alphanumeric characters. Identify all equivalence classes and test values.',
          steps: [
            'Valid class 1: 8–20 alphanumeric characters → test: "Password1" (9 chars)',
            'Invalid class 1: length < 8 → test: "Pass1" (5 chars)',
            'Invalid class 2: length > 20 → test: "VeryLongPassword12345" (21 chars)',
            'Invalid class 3: contains special characters → test: "Pass@word1"',
            'Invalid class 4: empty string → test: ""',
          ],
          answer: '5 equivalence classes → 5 test cases minimum.',
        },
      },
    ],
  },

};
