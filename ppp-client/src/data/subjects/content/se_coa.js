export const SE_COA_CONTENT = {
  sdlc: {
    title: 'SDLC — Software Development Life Cycle',
    why: 'SDLC models are asked in every SE interview. You must compare Waterfall vs Agile, know the phases, and explain which model fits which project. Not just definitions — real reasoning.',

    concepts: [
      {
        name: 'What is SDLC?',
        body: `SDLC is a structured process for planning, creating, testing, and delivering software.
It defines PHASES and the ORDER in which activities happen.
Goal: deliver high-quality software on time, within budget, meeting requirements.

Common phases (all models include some version of these):
  1. Requirements Gathering : understand what to build. Stakeholder interviews, use cases.
  2. System Design          : architecture, database schema, tech stack, UI mockups.
  3. Implementation (Coding): developers write code per design specs.
  4. Testing                : verify functionality, performance, security.
  5. Deployment             : release to production environment.
  6. Maintenance            : bug fixes, updates, feature additions post-release.`,
        ascii: `Linear (Waterfall):
[Requirements]→[Design]→[Implementation]→[Testing]→[Deployment]→[Maintenance]

Iterative (Agile):
Sprint 1: [Req]→[Design]→[Code]→[Test]→[Deploy small piece]
Sprint 2: [Req]→[Design]→[Code]→[Test]→[Deploy next piece]
...repeat until full product`,
      },
      {
        name: 'Waterfall Model',
        body: `Sequential, linear model. Each phase completes before next begins.
No going back — like water flowing downward.

Phases: Requirements → System Design → Implementation → Testing → Deployment → Maintenance.

Pros:
  Simple to understand and manage.
  Well-documented at each phase.
  Works when requirements are clear, fixed, and well-understood.

Cons:
  No flexibility — changes after requirements phase are costly.
  Customer sees product only at the END — late discovery of problems.
  Testing is late — bugs found after full system built → expensive to fix.

Best for:
  Short, well-defined projects. Government/defense contracts. Embedded systems with fixed hardware.

Edge Case:
  Cost of fixing a bug found in maintenance = 100× cost of fixing in requirements phase (Boehm's curve).
  Waterfall works only when requirements WILL NOT change — rare in software.`,
      },
      {
        name: 'Iterative & Incremental Model',
        body: `Build software in small iterations. Each iteration adds a piece of functionality.
After each iteration: working (partial) software is available.

Iterative: refine the same features over iterations.
Incremental: add new features each iteration. Each increment is shippable.

Advantage: early partial product, feedback incorporated early, risk reduced.

Spiral Model:
  Combination of iterative + risk analysis.
  Each spiral = one iteration = (planning → risk analysis → engineering → evaluation).
  Best for large, complex, high-risk projects.
  Cost and time to complete not known at start — determined by risk assessments.`,
        ascii: `Incremental:
Increment 1: [Login feature]          → released
Increment 2: [Dashboard feature]      → released
Increment 3: [Reporting feature]      → released
Each increment builds on previous — working software grows each time`,
      },
      {
        name: 'V-Model (Verification & Validation)',
        body: `Extension of Waterfall. Each development phase has a corresponding TEST phase.
Development and testing happen in parallel planning — not sequential.

Left side (development): Requirements → System Design → Architecture → Coding.
Right side (testing, corresponding to left):
  Requirements     ↔ Acceptance Testing
  System Design    ↔ System Testing
  Architecture     ↔ Integration Testing
  Coding           ↔ Unit Testing

Advantage: test plans written EARLY alongside development specs.
Disadvantage: still sequential, no iteration.

Edge Case:
  V-Model is widely used in medical device and aviation software — high safety requirements.
  Each test artifact is traceable to a specific requirement.`,
        ascii: `Requirements ──────────────────────► Acceptance Test
  System Design ──────────────────► System Test
    Architecture ────────────────► Integration Test
      Implementation ─────────► Unit Test
                         CODE (bottom of V)`,
      },
      {
        name: 'UML Diagrams [EXTRA]',
        body: `UML (Unified Modeling Language): standard notation for visualizing software design.

Structural diagrams (what the system IS):
  Class Diagram        : classes, attributes, methods, relationships. Most common.
  Component Diagram    : system components and dependencies.
  Deployment Diagram   : physical deployment on hardware/servers.

Behavioral diagrams (what the system DOES):
  Use Case Diagram     : actors and system interactions. Requirements visualization.
  Sequence Diagram     : message flow between objects over time. API call chains.
  Activity Diagram     : workflow, flowchart-like. Business process modeling.
  State Machine Diagram: states and transitions of an object.

Most interview-relevant:
  Class diagram      → OOP design questions.
  Sequence diagram   → API interaction, system design flows.
  Use case diagram   → requirements gathering.

Edge Case:
  UML is a language, not a methodology — can be used with any SDLC.
  Don't over-engineer diagrams — sketch enough to communicate design intent.`,
        ascii: `Sequence Diagram — User Login:
User          Browser         Server          DB
 │──POST /login──►│               │            │
 │                │──HTTP POST───►│            │
 │                │               │──SELECT───►│
 │                │               │◄──User─────│
 │                │◄──200 OK──────│            │
 │◄──Dashboard────│               │            │`,
      },
    ],

    formulas: [
      { label: 'Waterfall',       formula: 'Sequential. Fixed requirements. No iteration. Late testing.' },
      { label: 'Iterative',       formula: 'Repeated cycles. Refine each cycle. Early partial product.' },
      { label: 'Incremental',     formula: 'Add features each cycle. Each increment shippable.' },
      { label: 'Spiral',          formula: 'Iterative + risk analysis. Best for large risky projects.' },
      { label: 'V-Model',         formula: 'Each dev phase ↔ test phase. Test plans written early.' },
    ],

    freqTypes: [
      {
        type: 'Waterfall vs Agile',
        approach: 'Requirements flexibility, delivery cadence, customer involvement, team size.',
        example: {
          q: 'When would you choose Waterfall over Agile?',
          steps: [
            'Choose Waterfall: requirements fully known upfront, unlikely to change (e.g., safety-critical avionics).',
            'Choose Waterfall: fixed-price contracts where scope is legally defined.',
            'Choose Agile: requirements evolve, customer wants frequent releases, innovation project.',
            'Choose Agile: startup building new product — need to learn from market quickly.',
          ],
          answer: 'Waterfall: fixed requirements, regulated industries. Agile: evolving requirements, frequent delivery needed.',
        },
      },
    ],
  },


  agile_scrum: {
    title: 'Agile & Scrum',
    why: 'Agile is the dominant methodology in software companies. Scrum roles, ceremonies, and artifacts are asked in every interview. Know the Agile Manifesto values and Scrum events cold.',

    concepts: [
      {
        name: 'Agile Manifesto',
        body: `Agile Manifesto (2001): 4 values and 12 principles for software development.

4 Core Values:
  1. Individuals and interactions  OVER processes and tools.
  2. Working software              OVER comprehensive documentation.
  3. Customer collaboration        OVER contract negotiation.
  4. Responding to change          OVER following a plan.

("While there is value in the items on the right, we value the items on the left more.")

Key principles:
  Deliver working software frequently (weeks, not months).
  Welcome changing requirements, even late in development.
  Business people and developers work together daily.
  Sustainable development pace — no crunch culture.
  Regular reflection and adaptation (retrospectives).`,
      },
      {
        name: 'Scrum Framework',
        body: `Scrum is the most popular Agile framework.
Work done in fixed-length SPRINTS (1–4 weeks, typically 2 weeks).
Each sprint delivers a potentially shippable product increment.

Three Scrum Roles:
  Product Owner (PO): represents stakeholders/business. Owns the Product Backlog.
    Prioritizes backlog. Defines acceptance criteria. Says WHAT to build.
  Scrum Master (SM) : servant-leader. Removes impediments. Facilitates ceremonies.
    Coaches team on Scrum. Does NOT manage the team — not a project manager.
  Development Team  : cross-functional, self-organizing. 3–9 members. Decides HOW to build.

Three Scrum Artifacts:
  Product Backlog  : ordered list of all desired features/fixes. Owned by PO.
  Sprint Backlog   : subset of Product Backlog committed to in current sprint. Owned by Dev Team.
  Product Increment: sum of all completed work — must be in "Done" state.

Definition of Done (DoD): shared agreement on what "done" means — code reviewed, tested, deployable.

Edge Case:
  Scrum Master is NOT a project manager — has no authority over team members.
  Sprint goals are fixed — no new items added mid-sprint (except in rare emergencies).
  Velocity: sum of story points completed per sprint — used for planning, not for performance evaluation.`,
        ascii: `Product Backlog          Sprint Planning         Sprint (2 weeks)
┌──────────────┐        ┌──────────────┐        ┌──────────────┐
│ Feature A(8) │──────► │ Feature A(8) │──────► │ Daily Standup│
│ Feature B(5) │        │ Feature C(3) │        │ Dev Work     │
│ Feature C(3) │        │ Bug Fix  (2) │        │ Sprint Review│
│ Feature D(2) │        └──────────────┘        │ Retrospective│
│ ...          │             Sprint Backlog      └──────────────┘
└──────────────┘`,
      },
      {
        name: 'Scrum Ceremonies (Events)',
        body: `5 Scrum Events — all time-boxed:

Sprint (time-box: 1–4 weeks):
  Container for all other events. Fixed duration. New sprint starts immediately after previous ends.

Sprint Planning (time-box: 8hr for 4-week sprint):
  Team + PO select backlog items for sprint.
  Team defines HOW to build selected items.
  Output: Sprint Goal + Sprint Backlog.

Daily Scrum / Stand-up (time-box: 15 minutes):
  Dev team only. Same time, same place.
  Each member answers: What did I do yesterday? What will I do today? Any impediments?
  NOT a status report to Scrum Master — team synchronization tool.

Sprint Review (time-box: 4hr for 4-week sprint):
  Team demonstrates completed increment to stakeholders.
  PO accepts or rejects completed items.
  Product Backlog may be updated based on feedback.

Sprint Retrospective (time-box: 3hr for 4-week sprint):
  Team inspects HOW they worked (process, tools, relationships).
  What went well? What to improve? Action items for next sprint.
  Continuous improvement mechanism.

Edge Case:
  Daily Scrum is for the Dev Team — Scrum Master and PO may attend but should not dominate.
  Sprint Review ≠ Retrospective. Review = WHAT was built. Retro = HOW the team worked.`,
      },
      {
        name: 'Kanban vs Scrum [EXTRA]',
        body: `Both are Agile frameworks. Different focus.

Scrum:
  Fixed-length sprints. Sprint commitments.
  Defined roles (PO, SM, Dev Team).
  Sprint velocity tracked.
  Best for: product development with defined features.

Kanban:
  Continuous flow — no sprints.
  No fixed roles required.
  Work In Progress (WIP) limits per column.
  Cycle time and throughput tracked (not velocity).
  Best for: support/maintenance work, continuous delivery, unpredictable request flow.

Kanban board: visualizes work in states.
  Columns: Backlog | To Do | In Progress | Review | Done.
  WIP limit: max items in each column simultaneously — forces focus, reveals bottlenecks.

Edge Case:
  Scrumban: hybrid — uses Scrum's structure with Kanban's WIP limits.
  Kanban doesn't inherently include retrospectives or planning — team adds them as needed.`,
      },
    ],

    formulas: [
      { label: 'Sprint duration',         formula: '1–4 weeks. Typically 2 weeks.' },
      { label: 'Sprint Planning',         formula: '8hr max for 4-week sprint' },
      { label: 'Daily Scrum',             formula: '15 minutes. Dev team only.' },
      { label: 'Sprint Review',           formula: '4hr max for 4-week sprint. Demo to stakeholders.' },
      { label: 'Sprint Retrospective',    formula: '3hr max. Process improvement. Team only.' },
      { label: 'Velocity',               formula: 'Sum of story points completed per sprint' },
    ],

    freqTypes: [
      {
        type: 'Scrum roles — who does what',
        approach: 'PO=what, SM=how(process), Dev=how(technical).',
        example: {
          q: 'What is the difference between Scrum Master and Product Owner?',
          steps: [
            'Product Owner: owns Product Backlog. Prioritizes features by business value. Defines acceptance criteria. Voice of the customer.',
            'Scrum Master: servant-leader. Removes blockers. Facilitates ceremonies. Coaches on Scrum. No authority over team.',
            'PO decides WHAT to build. SM ensures team can work effectively. Dev decides HOW to build.',
          ],
          answer: 'PO = business priorities and backlog. SM = process facilitator and impediment remover.',
        },
      },
    ],
  },


  testing: {
    title: 'Software Testing',
    why: 'Testing questions cover levels (unit/integration/system), types (black/white box), and test strategies. Interviewers also ask about TDD and how to write good test cases.',

    concepts: [
      {
        name: 'Testing Levels',
        body: `Unit Testing:
  Tests individual functions/methods/classes in isolation.
  Written by developers. Fast. No dependencies (use mocks/stubs).
  Tools: JUnit (Java), pytest (Python), Jest (JS).

Integration Testing:
  Tests interactions between multiple units/modules.
  Checks data flow between components (e.g., service calls database correctly).
  Types: Big Bang (all at once), Top-Down, Bottom-Up, Sandwich.

System Testing:
  Tests the entire integrated system against requirements.
  Performed by QA team. Tests functional and non-functional requirements.

Acceptance Testing (UAT):
  Business stakeholders validate the system meets requirements.
  Alpha testing: done internally. Beta testing: done by external users.

Regression Testing:
  Re-run existing tests after code change to ensure nothing broken.
  Automated regression suite is critical in CI/CD.

Edge Case:
  Unit tests should be FAST (milliseconds) — hundreds run per second in CI.
  Integration tests are slower — isolate them in a separate CI stage.
  Test Pyramid: many unit tests, fewer integration, few E2E — for optimal speed + coverage.`,
        ascii: `Test Pyramid:
         /─────\      ← E2E / UI tests (few, slow, brittle)
        /───────\     ← Integration tests (moderate)
       /─────────\    ← Unit tests (many, fast, stable)
      └───────────┘`,
      },
      {
        name: 'Black Box vs White Box vs Grey Box Testing',
        body: `Black Box Testing:
  Tester has NO knowledge of internal code.
  Tests from user's perspective — input/output only.
  Techniques: Equivalence Partitioning, Boundary Value Analysis, Decision Table.

White Box Testing:
  Tester has FULL knowledge of code — tests internal logic.
  Checks code paths, branches, loops.
  Techniques: Statement coverage, Branch coverage, Path coverage.
  Done by: developers (unit tests, code review).

Grey Box Testing:
  Partial knowledge of internals — tests with some knowledge of architecture.
  API testing, database testing — tester knows data models but not full code.

Equivalence Partitioning: divide input into classes where all values behave the same.
  Field accepts 1–100: valid class [1,100], invalid [<1], invalid [>100]. Test one from each.

Boundary Value Analysis: test at boundaries — errors cluster there.
  Field accepts 1–100: test 0,1,2 and 99,100,101.

Edge Case:
  100% code coverage does NOT mean bug-free — tests may not check correct outputs.
  Branch coverage > statement coverage — tests all decision outcomes (if/else both paths).`,
      },
      {
        name: 'TDD — Test Driven Development [EXTRA]',
        body: `TDD: write the TEST before writing the implementation.

Red → Green → Refactor cycle:
  Red    : write a failing test for new functionality.
  Green  : write MINIMUM code to make the test pass.
  Refactor: clean up code without breaking tests.

Benefits:
  Forces clear thinking about requirements before coding.
  Tests as documentation — show what code is supposed to do.
  High test coverage naturally.
  Encourages small, single-responsibility functions.

BDD (Behavior-Driven Development):
  Extension of TDD. Tests written in natural language (Given-When-Then).
  Given a logged-in user, When they click checkout, Then an order is created.
  Tools: Cucumber, JBehave.

Edge Case:
  TDD slows initial development — investment pays off in reduced debugging and maintenance.
  Difficult to apply TDD to UI, legacy code without tests, or exploratory algorithms.`,
        code: `// TDD Example in Java (JUnit)
// Step 1: Write failing test (RED)
@Test
public void testAdd_twoPositives_returnsSum() {
    Calculator calc = new Calculator();
    assertEquals(5, calc.add(2, 3));   // FAILS — Calculator doesn't exist yet
}

// Step 2: Write minimum code (GREEN)
public class Calculator {
    public int add(int a, int b) {
        return a + b;                  // simplest possible implementation
    }
}

// Step 3: Refactor if needed, re-run tests — still GREEN`,
      },
      {
        name: 'Design Patterns — Overview [EXTRA]',
        body: `Design patterns are reusable solutions to commonly occurring design problems.
Introduced by Gang of Four (GoF) — 23 patterns in 3 categories.

Creational Patterns (how objects are created):
  Singleton   : only one instance exists. E.g., DB connection pool, logger.
  Factory     : create objects without specifying exact class. Decouples creation.
  Builder     : construct complex objects step by step. E.g., SQL query builder.
  Prototype   : clone existing objects. E.g., deep copy.

Structural Patterns (how objects are composed):
  Adapter     : bridge incompatible interfaces. E.g., reading XML as JSON.
  Decorator   : add behavior to objects dynamically without subclassing. E.g., Java I/O streams.
  Facade      : simplified interface to complex subsystem. E.g., home theater remote.
  Proxy       : surrogate/placeholder for another object. E.g., lazy loading, caching.

Behavioral Patterns (how objects communicate):
  Observer    : one-to-many notification. E.g., event listeners, pub-sub.
  Strategy    : swap algorithms at runtime. E.g., sorting algorithm selector.
  Command     : encapsulate request as object. E.g., undo/redo.
  Iterator    : sequential access without exposing internals.
  Template Method: define algorithm skeleton in parent, steps in subclasses.

Edge Case:
  Singleton is the most abused pattern — often introduces hidden global state.
  Prefer dependency injection over Singleton where possible.`,
        code: `// Singleton (thread-safe in Java)
public class DBConnection {
    private static volatile DBConnection instance;

    private DBConnection() {}     // private constructor

    public static DBConnection getInstance() {
        if (instance == null) {
            synchronized (DBConnection.class) {
                if (instance == null) {
                    instance = new DBConnection();
                }
            }
        }
        return instance;
    }
}

// Observer Pattern
interface Observer { void update(String event); }

class EventBus {
    private List<Observer> observers = new ArrayList<>();
    void subscribe(Observer o) { observers.add(o); }
    void publish(String event) {
        observers.forEach(o -> o.update(event));
    }
}`,
      },
    ],

    formulas: [
      { label: 'Unit test',           formula: 'Test one method/class in isolation. Fast. Mocks dependencies.' },
      { label: 'Integration test',    formula: 'Test multiple components together. Slower.' },
      { label: 'System test',         formula: 'Full system against requirements. Done by QA.' },
      { label: 'Black box',           formula: 'No code knowledge. Input-output testing.' },
      { label: 'White box',           formula: 'Full code knowledge. Path/branch/statement coverage.' },
      { label: 'TDD cycle',           formula: 'Red (fail) → Green (pass) → Refactor' },
      { label: 'Boundary Value',      formula: 'Test at min-1, min, min+1, max-1, max, max+1' },
    ],

    freqTypes: [
      {
        type: 'Unit test vs Integration test',
        approach: 'Isolation, speed, dependencies, when to use.',
        example: {
          q: 'What is the difference between unit testing and integration testing?',
          steps: [
            'Unit test: tests one function/class in isolation. Dependencies replaced with mocks. Milliseconds per test.',
            'Integration test: tests multiple real components together — actual DB, actual service calls.',
            'Unit tests: catch logic bugs early, fast feedback. Integration tests: catch interface bugs.',
            'Use mocks in unit tests to avoid hitting real DB/network.',
          ],
          answer: 'Unit = isolated, fast, mocked deps. Integration = real components, slower, catches wiring bugs.',
        },
      },
    ],
  },


  git_devops: {
    title: 'Git & DevOps / CI-CD',
    why: 'Every company uses Git. Merge vs Rebase, branching strategies, and CI/CD pipeline stages are standard interview questions — especially at product companies.',

    concepts: [
      {
        name: 'Git Core Concepts',
        body: `Git is a distributed version control system. Every developer has a FULL copy of the repository.

Key areas in a local Git repo:
  Working Directory : files you see and edit.
  Staging Area (Index): snapshot of changes to include in next commit.
  Local Repository  : committed history. .git folder.
  Remote Repository : server copy (GitHub, GitLab, Bitbucket).

Core commands:
  git init          : create new local repo.
  git clone <url>   : copy remote repo to local.
  git add <file>    : stage changes.
  git commit -m ""  : save staged snapshot to local repo.
  git push          : send local commits to remote.
  git pull          : fetch + merge remote changes into local.
  git fetch         : download remote changes WITHOUT merging.
  git status        : show working directory and staging area state.
  git log           : commit history.
  git diff          : show unstaged changes.
  git stash         : temporarily shelve uncommitted changes.

Edge Case:
  git pull = git fetch + git merge. Can cause unexpected merge commits.
  git pull --rebase = git fetch + git rebase. Cleaner linear history.
  git fetch is safe — doesn't modify working directory or local branches.`,
        ascii: `Working Dir → [git add] → Staging → [git commit] → Local Repo → [git push] → Remote
                                                        ←─────────────────────────── [git pull/fetch]`,
      },
      {
        name: 'Branching & Merging',
        body: `Branch: a lightweight pointer to a commit. Branches allow parallel development.

Common commands:
  git branch <name>       : create branch.
  git checkout <name>     : switch to branch.
  git checkout -b <name>  : create + switch.
  git merge <branch>      : merge branch into current.
  git rebase <branch>     : reapply commits on top of another branch.
  git branch -d <name>    : delete branch.

Merge vs Rebase:
  Merge   : creates a MERGE COMMIT — records that two branches were combined. Preserves history.
  Rebase  : moves your commits ON TOP of another branch — linear history, no merge commit.
            Rewrites commit history — never rebase public/shared branches.

Fast-forward merge: if current branch has no new commits — just moves pointer forward. No merge commit.
3-way merge: both branches have diverged — creates merge commit.

Conflict resolution:
  Conflicts occur when same line changed in both branches.
  Git marks conflict in file. Developer manually resolves. Then git add + git commit.

Edge Case:
  Never rebase commits that have been pushed to a shared branch — rewrites history causes chaos for others.
  git cherry-pick <commit-hash>: apply a single specific commit from one branch to another.`,
        ascii: `Merge:                          Rebase:
main: A─B─C─M (merge commit)   main: A─B─C─D'─E' (linear)
             ╱                  feature: moved on top of C
feature: D─E

Merge preserves history.        Rebase = cleaner history, rewrites commits.`,
      },
      {
        name: 'Git Branching Strategies [EXTRA]',
        body: `GitFlow:
  Long-lived branches: main, develop.
  Short-lived: feature, release, hotfix branches.
  main: production-ready code only.
  develop: integration branch for features.
  feature/*: branch off develop, merge back to develop.
  release/*: branch off develop, merge to main + develop.
  hotfix/*: branch off main, merge to main + develop.
  Complex but structured. Good for versioned releases.

GitHub Flow:
  Simple: main + feature branches.
  Feature branch → Pull Request → Review → Merge to main → Deploy.
  main is always deployable.
  Good for continuous deployment, web apps.

Trunk-Based Development:
  Everyone commits to main (trunk) directly or via very short-lived branches (< 1 day).
  Uses feature flags to hide incomplete features in production.
  Requires strong CI/CD. Used by Google, Facebook.
  Best for: small teams, high deployment frequency.

Edge Case:
  GitFlow adds complexity — overkill for small teams or continuous deployment.
  Long-lived feature branches create merge hell — keep branches short.`,
      },
      {
        name: 'CI/CD — Continuous Integration / Delivery / Deployment',
        body: `CI (Continuous Integration):
  Developers merge code to shared branch FREQUENTLY (multiple times per day).
  Each merge triggers automated build + tests.
  Goal: detect integration issues early. Fast feedback.

CD (Continuous Delivery):
  Every passing build is automatically prepared for release.
  Deployment to production requires MANUAL approval.
  Ensures software is always in a releasable state.

CD (Continuous Deployment):
  Every passing build is automatically DEPLOYED to production.
  No manual approval. Full automation. Requires high test confidence.

CI/CD Pipeline stages:
  1. Source        : code pushed/merged → pipeline triggered.
  2. Build         : compile code, build Docker image, resolve dependencies.
  3. Unit Tests    : fast tests run first.
  4. Static Analysis: linting, code quality (SonarQube), security scan (SAST).
  5. Integration Tests: test with real DB/services.
  6. Staging Deploy : deploy to staging environment.
  7. E2E / Smoke Tests: verify key flows work in staging.
  8. Prod Deploy   : deploy to production (manual gate for CD, auto for Continuous Deployment).
  9. Monitoring    : alerts, dashboards, rollback if metrics degrade.

Tools:
  CI/CD: Jenkins, GitHub Actions, GitLab CI, CircleCI, AWS CodePipeline.
  Containers: Docker, Kubernetes.
  IaC: Terraform, Ansible.

Edge Case:
  Fail fast: if unit tests fail, don't run expensive integration tests — save time.
  Blue-Green deployment: two identical prod environments. Switch traffic to new version.
  Canary deployment: route small % of traffic to new version — catch issues before full rollout.`,
        ascii: `CI/CD Pipeline:
[Code Push]→[Build]→[Unit Tests]→[Static Analysis]→[Integration Tests]
→[Deploy to Staging]→[E2E Tests]→[Manual Gate?]→[Deploy to Prod]→[Monitor]
         ← If any stage fails, pipeline stops. Team notified immediately.`,
      },
    ],

    formulas: [
      { label: 'git pull',           formula: 'git fetch + git merge' },
      { label: 'git pull --rebase',  formula: 'git fetch + git rebase' },
      { label: 'Merge',              formula: 'Creates merge commit. Preserves history. Safe on shared branches.' },
      { label: 'Rebase',             formula: 'Linear history. Rewrites commits. Never on shared branches.' },
      { label: 'CI',                 formula: 'Frequent merges + auto build + auto test. Early defect detection.' },
      { label: 'Continuous Delivery',formula: 'Auto prepare release. Manual deploy trigger.' },
      { label: 'Continuous Deploy',  formula: 'Auto deploy on every passing build. No manual gate.' },
    ],

    freqTypes: [
      {
        type: 'Merge vs Rebase — when to use which',
        approach: 'History preservation vs cleanliness. Shared vs private branch.',
        example: {
          q: 'When would you use git rebase instead of git merge?',
          steps: [
            'Use rebase: updating a LOCAL feature branch with latest main changes before raising PR — keeps linear history.',
            'Use merge: integrating a completed feature branch into main — merge commit documents the integration.',
            'Never rebase: any commit already pushed to shared/remote branch — rewrites history confuses teammates.',
            'Golden rule: rebase local, merge shared.',
          ],
          answer: 'Rebase local feature branches for clean history. Merge for integrating to shared branches.',
        },
      },
    ],
  },


  // ============================================================
  // COMPUTER ORGANIZATION & ARCHITECTURE
  // ============================================================

  cpu_org: {
    title: 'CPU Organization',
    why: 'CPU internals — ALU, registers, instruction cycle, and addressing modes — are tested in COA interviews. Understand the fetch-decode-execute cycle completely.',

    concepts: [
      {
        name: 'CPU Components',
        body: `CPU (Central Processing Unit): the brain of the computer. Executes instructions.

Main components:
  ALU (Arithmetic Logic Unit):
    Performs arithmetic operations: add, subtract, multiply, divide.
    Performs logical operations: AND, OR, NOT, XOR.
    Performs comparison: equal, less than, greater than.

  Control Unit (CU):
    Directs the operation of the CPU.
    Decodes instructions and generates control signals.
    Coordinates data flow between ALU, registers, memory, and I/O.

  Registers: small, ultra-fast storage inside CPU.
    PC  (Program Counter)     : address of next instruction to fetch.
    IR  (Instruction Register): currently executing instruction.
    MAR (Memory Address Reg)  : address to read/write in memory.
    MDR (Memory Data Reg)     : data read from / to be written to memory.
    ACC (Accumulator)         : primary working register for ALU results.
    SP  (Stack Pointer)       : top of the stack.
    GPRs (General Purpose)    : R0–R15 in RISC, EAX/EBX/ECX/EDX in x86.

  Buses: communication pathways between components.
    Address bus : carries memory address. Unidirectional (CPU → Memory).
    Data bus    : carries data. Bidirectional.
    Control bus : carries control signals (read/write, interrupt). Bidirectional.

Edge Case:
  Bus width determines capacity: 32-bit address bus → can address 2^32 = 4GB RAM.
  64-bit address bus → 2^64 = 16 exabytes (theoretical max for 64-bit CPUs).`,
        ascii: `┌──────────────────────────────────────────────┐
│                     CPU                     │
│  ┌────────────┐    ┌───────────────────┐    │
│  │  Control   │    │    Registers      │    │
│  │   Unit     │    │  PC IR MAR MDR   │    │
│  └────────────┘    │  ACC SP GPRs     │    │
│         │          └────────┬──────────┘    │
│         ▼                   ▼               │
│  ┌──────────────────────────────────────┐   │
│  │              ALU                     │   │
│  └──────────────────────────────────────┘   │
└──────────────────┬───────────────────────────┘
                   │ System Bus
     ┌─────────────┼──────────────┐
   [Memory]      [I/O]         [Storage]`,
      },
      {
        name: 'Instruction Cycle — Fetch-Decode-Execute',
        body: `The CPU continuously repeats this cycle for every instruction.

1. FETCH:
   MAR ← PC  (copy program counter to memory address register)
   MDR ← Memory[MAR]  (read instruction from memory)
   IR  ← MDR  (load instruction into instruction register)
   PC  ← PC + 1  (increment PC to point to next instruction)

2. DECODE:
   Control Unit decodes the opcode in IR.
   Identifies operation type and operands.
   Generates control signals.

3. EXECUTE:
   ALU performs the operation.
   Result may be stored in register or written to memory.
   Flags updated (zero, carry, overflow, sign).

4. WRITE BACK (in pipelined CPUs):
   Result written back to register file or memory.

Edge Case:
  RISC CPUs: all instructions are fixed-length (32-bit) — uniform decode. Fast pipeline.
  CISC CPUs (x86): variable-length instructions — complex decode unit needed.
  Memory access is the bottleneck — cache reduces this dramatically.`,
        ascii: `CPU Cycle:
Fetch: PC→MAR, Memory→MDR, MDR→IR, PC++
Decode: CU reads IR opcode, identifies operation
Execute: ALU computes, result→register
Repeat forever until HALT instruction`,
      },
      {
        name: 'Addressing Modes',
        body: `Addressing mode specifies HOW the operand of an instruction is located.

Immediate  : operand IS the literal value in the instruction.
  MOV R1, #5   → R1 = 5. No memory access.

Register   : operand is in a register.
  MOV R1, R2   → R1 = R2. No memory access. Fastest.

Direct     : instruction contains the MEMORY ADDRESS of operand.
  MOV R1, [1000] → R1 = Memory[1000].

Indirect   : instruction contains a register/memory location that HOLDS the address.
  MOV R1, [R2] → R1 = Memory[R2]. R2 acts as a pointer.

Register Indirect: register holds the address. Common in C pointers.

Indexed    : address = base + index register. Used for array access.
  MOV R1, [R2 + R3] → R1 = Memory[R2 + R3].

Base + Offset: address = base register + constant offset. Used for struct member access.
  MOV R1, [R2 + 8] → R1 = Memory[R2 + 8].

Edge Case:
  Immediate mode: fastest (no memory access), but limited to small constants in instruction.
  Indirect mode: flexible (pointer), but slowest (multiple memory accesses).`,
      },
      {
        name: 'Interrupts',
        body: `An interrupt is a signal to the CPU that an event needs immediate attention.
CPU pauses current execution, saves state, and runs the Interrupt Service Routine (ISR).
After ISR completes: restores state and resumes previous execution.

Types:
  Hardware Interrupt (External):
    Generated by hardware devices (keyboard press, disk I/O complete, timer).
    Asynchronous — can occur at any time.

  Software Interrupt (Internal / Trap):
    Generated by software via special instruction (INT in x86).
    Used for system calls — user program requests OS service.
    Synchronous — occurs at specific instruction.

  Exception:
    Internal error condition — divide by zero, invalid opcode, page fault, segfault.
    CPU handles by switching to kernel mode.

Interrupt handling steps:
  1. CPU finishes current instruction (or aborts on exception).
  2. Saves PC and processor state (PSW) onto stack.
  3. Loads ISR address from Interrupt Vector Table (IVT).
  4. Executes ISR.
  5. Restores saved state. Resumes interrupted program.

Edge Case:
  Interrupt Vector Table (IVT): array of ISR addresses indexed by interrupt number.
  Maskable interrupts: can be disabled (IF flag clear). Non-maskable (NMI): always handled.`,
      },
      {
        name: 'DMA — Direct Memory Access [EXTRA]',
        body: `DMA allows I/O devices to transfer data DIRECTLY to/from memory WITHOUT CPU involvement.
Without DMA: CPU must read each byte from I/O device and write to memory — CPU is bottlenecked by I/O.
With DMA: CPU initiates transfer, DMA controller handles the rest, CPU free for other work.

DMA process:
  1. CPU instructs DMA controller: source, destination, byte count.
  2. DMA takes control of bus (cycle stealing or burst mode).
  3. DMA transfers data directly device ↔ memory.
  4. DMA sends interrupt to CPU when transfer complete.
  5. CPU resumes, processes transferred data.

DMA modes:
  Burst mode    : DMA takes bus for entire transfer — CPU waits. Fast but CPU blocked.
  Cycle stealing: DMA takes bus one cycle at a time — slower but CPU can interleave.
  Transparent   : DMA transfers only when CPU not using bus — no conflict.

Edge Case:
  DMA requires memory-mapped I/O or special DMA channels.
  Modern GPUs are essentially specialized DMA engines for graphics memory.`,
      },
      {
        name: 'RISC vs CISC [EXTRA]',
        body: `RISC (Reduced Instruction Set Computer):
  Small set of simple, fixed-length instructions.
  Instructions execute in ONE clock cycle (pipeline-friendly).
  Load/Store architecture: only LOAD and STORE instructions access memory. All operations on registers.
  More registers (32+). Compiler does more work.
  Examples: ARM (mobile/Apple Silicon), MIPS, RISC-V.

CISC (Complex Instruction Set Computer):
  Large set of complex, variable-length instructions.
  One instruction can do multiple operations (load + add + store).
  Instructions take multiple clock cycles.
  Fewer registers. Hardware does more work.
  Examples: x86 (Intel/AMD — all your laptops and servers).

Modern reality:
  Modern x86 CPUs translate CISC instructions to internal RISC-like micro-ops.
  The RISC vs CISC distinction blurred — both achieve high performance through different approaches.
  ARM dominates mobile (efficiency). x86 dominates server/desktop (compatibility + raw power).

Edge Case:
  Apple M1/M2/M3 chips: ARM RISC → outstanding performance per watt vs x86.
  x86 backward compatibility: runs software from 1980s — CISC legacy advantage.`,
        ascii: `RISC:                      CISC:
Fixed 32-bit instructions  Variable 1-15 byte instructions
ADD R1, R2, R3            ADD AX, [memory_addr]
LOAD R1, [addr]           (load + add in one instruction)
All ops on registers       Can operate directly on memory`,
      },
    ],

    formulas: [
      { label: 'Instruction cycle',   formula: 'Fetch → Decode → Execute → (Write Back)' },
      { label: 'Address bus width',   formula: '32-bit → 4GB addressable. 64-bit → 16EB addressable.' },
      { label: 'Immediate mode',      formula: 'Fastest — operand in instruction. No memory access.' },
      { label: 'Indirect mode',       formula: 'Slowest — multiple memory accesses (pointer dereference).' },
      { label: 'RISC key feature',    formula: 'Fixed-length, 1-cycle, load-store, many registers.' },
      { label: 'CISC key feature',    formula: 'Variable-length, multi-cycle, memory operands allowed.' },
    ],

    freqTypes: [
      {
        type: 'Trace the fetch-decode-execute cycle for ADD R1, R2',
        approach: 'Walk through each micro-step using PC, MAR, MDR, IR, ACC.',
        example: {
          q: 'Trace the instruction cycle for: ADD R1, R2 (add R2 to R1, store in R1).',
          steps: [
            'Fetch: MAR ← PC. MDR ← Memory[MAR]. IR ← MDR. PC ← PC+1.',
            'Decode: CU reads IR. Opcode=ADD, operands=R1, R2.',
            'Execute: ALU input A = R1, input B = R2. ALU computes A+B.',
            'Write Back: R1 ← ALU result. Flags updated (zero, carry, overflow).',
          ],
          answer: 'PC→MAR→Memory→MDR→IR→Decode→ALU compute→result→R1.',
        },
      },
    ],
  },


  memory_hierarchy: {
    title: 'Memory Hierarchy & Cache',
    why: 'Cache mapping, hit ratio, and memory hierarchy speed comparisons are core COA interview questions. Cache-aware programming also appears in system design.',

    concepts: [
      {
        name: 'Memory Hierarchy',
        body: `Memory is organized in levels — faster levels are smaller and more expensive per byte.
The CPU accesses the FASTEST level first.

Hierarchy (fastest to slowest):
  CPU Registers  : ~1 cycle.  Bytes.     Inside CPU. Direct manipulation.
  Cache (L1)     : ~4 cycles. 32–64KB.   Per-core. Instruction cache + data cache.
  Cache (L2)     : ~12 cycles.256KB–1MB. Per-core or shared.
  Cache (L3)     : ~40 cycles.4–32MB.    Shared among all cores.
  RAM (Main Mem) : ~100ns.    GBs.       DRAM. Volatile.
  SSD            : ~100μs.    TBs.       Non-volatile. 1000× slower than RAM.
  HDD            : ~10ms.     TBs.       Non-volatile. 100000× slower than RAM.

Principle of Locality (why cache works):
  Temporal locality  : recently accessed data likely accessed again soon. Keep in cache.
  Spatial locality   : data near recently accessed data likely needed soon. Cache whole cache line.

Cache line: typical unit of cache transfer = 64 bytes.
  When address X is accessed, X and its 63 neighboring bytes are loaded into cache.

Edge Case:
  Cache miss penalty: accessing RAM takes ~100× longer than L1 cache.
  Cache thrashing: program accesses memory in pattern that constantly evicts and reloads — poor spatial locality.`,
        ascii: `Speed ▲                    Size ▼
Registers (1 cycle, bytes)
L1 Cache  (4 cycles, 32KB)
L2 Cache  (12 cycles, 256KB)
L3 Cache  (40 cycles, 16MB)
RAM       (100ns, 16GB)
SSD       (100μs, 1TB)
HDD       (10ms, 4TB)
Speed ▼                    Size ▲`,
      },
      {
        name: 'Cache Mapping Techniques [EXTRA]',
        body: `When cache is full, a new block must REPLACE an existing one.
Cache mapping determines HOW memory blocks map to cache lines.

1. Direct Mapped Cache:
   Each memory block maps to EXACTLY ONE cache line.
   Line = (block address) mod (number of cache lines).
   Simple, fast. Conflict misses: two frequently used blocks map to same line → constant eviction.

2. Fully Associative Cache:
   A memory block can go to ANY cache line.
   Most flexible, fewest conflict misses.
   Expensive: checking all lines in parallel requires complex hardware.
   Replacement policy needed: LRU, FIFO, Random.

3. N-Way Set Associative Cache (most common):
   Cache divided into SETS of N lines each.
   Block maps to a set (like direct mapped), but within the set, can go to any of N lines.
   2-way, 4-way, 8-way — balance between direct mapped and fully associative.
   Modern CPUs: L1 = 4-way, L2 = 8-way, L3 = 16-way.

Cache replacement policies (for associative caches):
  LRU (Least Recently Used): evict line not used for longest. Best hit rate.
  FIFO: evict oldest loaded line. Simple.
  Random: random eviction. Surprisingly good in practice, simpler hardware.

Edge Case:
  Direct mapped: fastest lookup (one location to check), but highest conflict miss rate.
  Fully associative: lowest miss rate, but slowest + most expensive hardware.
  N-way is the engineering compromise.`,
        ascii: `Direct Mapped (8 cache lines):
Memory block 0 → Cache line 0
Memory block 8 → Cache line 0  ← conflict!
Memory block 16→ Cache line 0  ← conflict!

4-Way Set Associative (8 sets, 4 ways):
Block 0 → Set 0 (can use any of 4 ways in set 0)
Block 8 → Set 0 (goes to different way in set 0 — no conflict if < 4 competing blocks)`,
      },
      {
        name: 'Cache Performance',
        body: `Hit ratio h: fraction of accesses found in cache.
Miss ratio: 1 - h.

AMAT (Average Memory Access Time):
  AMAT = h × cache_time + (1-h) × main_memory_time

Example:
  Cache time = 4 cycles. Main memory = 100 cycles. Hit ratio = 0.95.
  AMAT = 0.95 × 4 + 0.05 × 100 = 3.8 + 5 = 8.8 cycles.

Multi-level AMAT:
  AMAT = L1_time + L1_miss_rate × (L2_time + L2_miss_rate × (L3_time + L3_miss_rate × RAM_time))

Write policies:
  Write-through: write to cache AND memory simultaneously. Memory always up-to-date. Slower writes.
  Write-back   : write to cache only. Write to memory only when evicted (dirty bit). Faster writes.

Edge Case:
  High miss rate (< 90% hit) → performance barely better than no cache.
  Write-back: dirty bit marks cache line has been modified — must write to memory on eviction.`,
      },
    ],

    formulas: [
      { label: 'AMAT',                      formula: 'h × t_cache + (1-h) × t_memory' },
      { label: 'Direct mapped line',         formula: 'line = block_number mod num_cache_lines' },
      { label: 'Cache line size',            formula: 'Typically 64 bytes' },
      { label: 'Hit ratio → AMAT impact',   formula: '95% hit: ~9 cycles. 99% hit: ~5 cycles (cache=4, mem=100)' },
    ],

    freqTypes: [
      {
        type: 'AMAT calculation',
        approach: 'Plug h, cache time, memory time into formula.',
        example: {
          q: 'L1 hit ratio=0.9, L1 time=5ns, RAM time=100ns. Calculate AMAT.',
          steps: [
            'AMAT = h × L1 + (1-h) × RAM',
            'AMAT = 0.9 × 5 + 0.1 × 100',
            'AMAT = 4.5 + 10 = 14.5 ns',
          ],
          answer: 'AMAT = 14.5 ns',
        },
      },
    ],
  },


  pipelining: {
    title: 'Pipelining',
    why: 'Pipelining is how CPUs achieve high throughput. Hazards and solutions are key interview topics — know all three hazard types and their fixes.',

    concepts: [
      {
        name: 'What is Pipelining?',
        body: `Pipelining: overlap execution of multiple instructions by dividing instruction cycle into stages.
Each stage works on a DIFFERENT instruction simultaneously — assembly line analogy.

Classic 5-stage RISC pipeline:
  IF  (Instruction Fetch)   : fetch instruction from memory using PC.
  ID  (Instruction Decode)  : decode opcode, read registers.
  EX  (Execute)             : ALU operation or address calculation.
  MEM (Memory Access)       : read/write data memory (load/store).
  WB  (Write Back)          : write result to register file.

Without pipelining: each instruction takes 5 cycles. 4 instructions = 20 cycles.
With pipelining: after pipeline full, one instruction COMPLETES per cycle.
  4 instructions = 5 + (4-1) = 8 cycles. Throughput 2.5× better.

Throughput = 1 instruction per clock cycle (ideally).
Latency per instruction still = 5 cycles (all stages still needed).

Edge Case:
  Pipelining improves THROUGHPUT, not LATENCY of individual instruction.
  Deeper pipeline = higher clock speed possible = more stages = more hazard risk.`,
        ascii: `Without pipeline (sequential):
Inst1: [IF][ID][EX][MEM][WB]
Inst2:                       [IF][ID][EX][MEM][WB]   ← 10 cycles for 2 instructions

With pipeline:
Cycle:  1    2    3    4    5    6    7
Inst1: [IF] [ID] [EX][MEM] [WB]
Inst2:      [IF] [ID] [EX][MEM] [WB]
Inst3:           [IF] [ID] [EX][MEM][WB]
After filling: 1 instruction completes per cycle`,
      },
      {
        name: 'Pipeline Hazards',
        body: `Hazards: conditions that prevent next instruction from executing in its designated cycle.
Three types:

1. Structural Hazard:
   Two instructions need the SAME hardware resource at the same time.
   Example: single memory port — one instruction fetching, another accessing data memory.
   Fix: add more hardware (separate instruction and data caches — Harvard architecture).

2. Data Hazard:
   Instruction depends on result of PREVIOUS instruction not yet completed.
   RAW (Read After Write): most common. Instruction reads register before previous write completes.
   Fix: Forwarding (bypass) — route result directly from EX/MEM stage to EX input.
        Stalling — insert NOPs (bubble) until data ready.

3. Control Hazard (Branch Hazard):
   Branch instruction changes PC — pipeline has already fetched wrong instructions.
   Fix: Branch prediction — guess direction, continue. Flush if wrong.
        Delayed branching — execute instruction AFTER branch regardless (branch delay slot).
        Stalling — wait until branch resolved (simple but slow).

Edge Case:
  Forwarding eliminates most RAW hazards but not LOAD-USE hazard (load result needed next cycle → 1 stall always).
  Modern out-of-order CPUs: execute instructions in different order to avoid hazards — very complex.`,
        ascii: `Data Hazard (RAW):
ADD R1, R2, R3    [IF][ID][EX][MEM][WB]
SUB R4, R1, R5        [IF][ID][**][EX]      ← needs R1 at ID/EX, not ready yet

With Forwarding:
ADD R1, R2, R3    [IF][ID][EX]──────────────► result forwarded
SUB R4, R1, R5        [IF][ID][EX]◄──────────  R1 available via bypass

With Stall (no forwarding):
ADD R1, R2, R3    [IF][ID][EX][MEM][WB]
                           NOP NOP
SUB R4, R1, R5                  [IF][ID][EX]  ← 2 cycle penalty`,
      },
      {
        name: "Flynn's Taxonomy [EXTRA]",
        body: `Classification of computer architectures based on instruction and data streams.

SISD (Single Instruction, Single Data):
  Traditional uniprocessor. One instruction, one data element at a time.
  Example: classic CPU executing sequential program.

SIMD (Single Instruction, Multiple Data):
  One instruction operates on MULTIPLE data elements simultaneously.
  Used in graphics, signal processing, ML inference.
  Example: add 4 floats simultaneously using SSE/AVX instructions on x86.
  GPU cores are largely SIMD.

MISD (Multiple Instruction, Single Data):
  Multiple instructions on same data. Rare — fault-tolerant systems (space shuttle flight computer).

MIMD (Multiple Instruction, Multiple Data):
  Multiple processors, each executing different instructions on different data.
  Most modern multicore CPUs, distributed systems, clusters.
  Example: 8-core CPU with each core running a different thread.

Edge Case:
  GPUs: SIMT (Single Instruction, Multiple Threads) — variation of SIMD.
  MIMD is the dominant architecture for general-purpose parallel computing.`,
      },
    ],

    formulas: [
      { label: 'Pipeline throughput (ideal)',  formula: '1 instruction per clock cycle' },
      { label: 'Pipeline time (n instr, k stages)', formula: 'k + (n-1) cycles' },
      { label: 'Speedup (ideal)',              formula: 'k stages → k× speedup over sequential' },
      { label: 'Structural hazard fix',        formula: 'Add hardware resources (separate I-cache and D-cache)' },
      { label: 'Data hazard (RAW) fix',        formula: 'Forwarding (bypass) or stalling (NOP insertion)' },
      { label: 'Control hazard fix',           formula: 'Branch prediction + flush on misprediction' },
    ],

    freqTypes: [
      {
        type: 'Identify hazard type and fix',
        approach: 'Structural = resource conflict. Data = value dependency. Control = branch.',
        example: {
          q: 'LOAD R1, [R2] followed immediately by ADD R3, R1, R4. What hazard? How to fix?',
          steps: [
            'ADD needs R1 which is loaded by LOAD. LOAD result available after MEM stage.',
            'ADD needs R1 at EX stage — only 1 cycle after LOAD starts MEM. Not yet available.',
            'This is a LOAD-USE Data Hazard (RAW). Forwarding alone cannot fix it — one stall always needed.',
            'Fix: compiler inserts a NOP (or reorders unrelated instruction) between LOAD and ADD.',
          ],
          answer: 'Load-use data hazard. One pipeline stall mandatory. Compiler reorders code to fill the slot.',
        },
      },
    ],
  },


  instruction_set: {
    title: 'Instruction Set Architecture (ISA)',
    why: 'ISA defines what the programmer/compiler sees. Instruction formats, types, and RISC vs CISC are standard COA topics.',

    concepts: [
      {
        name: 'What is ISA?',
        body: `ISA (Instruction Set Architecture): the contract between hardware and software.
Defines: instruction set, register set, data types, memory model, addressing modes, I/O model.

ISA is the abstraction layer — compiler targets ISA, hardware implements it.
Same ISA can have different microarchitecture implementations.
  Example: Intel Core i9 and AMD Ryzen both implement x86-64 ISA — different microarchitecture.

Types of instructions in a typical ISA:
  Data Transfer  : MOV, LOAD, STORE, PUSH, POP.
  Arithmetic     : ADD, SUB, MUL, DIV, INC, DEC.
  Logical        : AND, OR, NOT, XOR, SHIFT, ROTATE.
  Control Flow   : JMP, CALL, RET, JZ (jump if zero), JNZ, JGT.
  I/O            : IN, OUT (or memory-mapped I/O).
  Special        : NOP, HALT, INT (interrupt).`,
      },
      {
        name: 'Instruction Format',
        body: `An instruction is a binary word that encodes what to do and on what data.

Fields in a typical instruction:
  Opcode    : what operation (ADD, SUB, LOAD...). Typically 4–8 bits.
  Operands  : registers or immediate values.
  Mode bits : addressing mode.

RISC instruction (fixed 32-bit, e.g., MIPS):
  [6-bit opcode][5-bit rs][5-bit rt][5-bit rd][5-bit shamt][6-bit funct]  ← R-type
  [6-bit opcode][5-bit rs][5-bit rt][16-bit immediate]                     ← I-type
  [6-bit opcode][26-bit address]                                            ← J-type

CISC instruction (variable width, x86):
  [prefix][opcode 1-3 bytes][ModRM][SIB][displacement][immediate]
  Can be 1–15 bytes.

Edge Case:
  Fixed-length instructions simplify pipeline decode stage — uniform width, no variable parsing.
  Variable-length instructions are harder to decode but allow more information density.`,
        ascii: `MIPS R-type: ADD R1, R2, R3
┌────────┬──────┬──────┬──────┬───────┬────────┐
│ opcode │  rs  │  rt  │  rd  │ shamt │  funct │
│ 000000 │00010 │00011 │00001 │ 00000 │ 100000 │
│ 6 bits │5 bits│5 bits│5 bits│5 bits │ 6 bits │
└────────┴──────┴──────┴──────┴───────┴────────┘`,
      },
    ],

    formulas: [
      { label: 'ISA definition',         formula: 'Contract between hardware and software. Defines instructions, registers, memory model.' },
      { label: 'RISC instruction width', formula: 'Fixed 32-bit. Simple decode. Pipeline-friendly.' },
      { label: 'CISC instruction width', formula: 'Variable 1–15 bytes. Complex decode.' },
    ],

    freqTypes: [
      {
        type: 'RISC vs CISC — key architectural differences',
        approach: 'Instruction size, cycles, memory access, register count, who does work.',
        example: {
          q: 'What are the main differences between RISC and CISC architectures?',
          steps: [
            'RISC: fixed 32-bit instructions, 1 cycle per instruction, load-store only, 32+ registers, compiler does optimization.',
            'CISC: variable-length instructions, multiple cycles, can access memory in ALU ops, fewer registers, hardware does complex work.',
            'RISC examples: ARM, MIPS, RISC-V. CISC: x86 (Intel/AMD).',
            'Modern x86 translates CISC to internal RISC micro-ops for pipelining.',
          ],
          answer: 'RISC: simple, fast, fixed. CISC: complex, flexible, backward compatible. Modern CPUs blur the line.',
        },
      },
    ],
  },


  // ============================================================
  // SYSTEM DESIGN
  // ============================================================

};
