export const INFOSYS = {
  id: 'infosys',
  name: 'Infosys',
  logo: 'I',
  color: '#007CC3',
  tagline: "India's #2 IT firm — 3 distinct hiring tracks, world-class Mysore training, largest fresher intake after TCS",
  role: 'Systems Engineer (SE) / Digital Specialist Engineer (DSE) / Specialist Programmer (SP)',
  ctc: 'SE: ₹3.6–4.5 LPA | DSE: ₹6.25 LPA + ₹75K joining bonus | SP L1: ₹10 LPA | SP L2: ₹16 LPA | SP L3: ₹21 LPA',
  bond: '12 months service agreement (verify in offer letter); Mysore training is mandatory for all freshers',
  difficulty: 'Easy–Medium (SE) | Medium (DSE) | Medium–Hard (SP via HackWithInfy)',
  eligibility: {
    cgpa: '60% / 6.0 CGPA in 10th & 12th; 65% / 6.5 CGPA in graduation; no active backlogs; max 2-year education gap',
    branches: ['CSE', 'IT', 'ISE', 'ECE', 'EEE', 'AI/ML', 'Data Science', 'Cybersecurity', 'MCA', 'M.Sc (5-yr integrated)'],
    gaps: 'Max 2 years gap across entire academics (10th to graduation)',
    attempts: 'Candidates who participated in any Infosys process in the last 9 months are NOT eligible to reapply',
  },

  // ─── TRACK OVERVIEW ────────────────────────────────────────────────────────
  // Infosys has 3 distinct fresher tracks — each with different OA format, salary, and role:
  //
  // 1. SE (Systems Engineer) — ₹3.6–4.5 LPA
  //    OA: 5-section aptitude test (100 min). No dedicated coding section.
  //    Entry via: Campus placement, InfyTQ certification, off-campus IRT
  //
  // 2. DSE (Digital Specialist Engineer) — ₹6.25 LPA + ₹75K bonus
  //    OA: 3 coding questions in 3 hours (Easy/Medium/Hard)
  //    Entry via: HackWithInfy, off-campus DSE drive
  //
  // 3. SP (Specialist Programmer) — ₹10/16/21 LPA (L1/L2/L3)
  //    OA: HackWithInfy competition (3 coding questions + possible Round 2 hackathon)
  //    Entry via: HackWithInfy ONLY; top coders nationally
  // ────────────────────────────────────────────────────────────────────────────

  rounds: [
    // ── TRACK 1: SE (Systems Engineer) ──────────────────────────────────────
    {
      name: '[SE Track] Online Assessment — Infosys Reasoning Test (IRT)',
      type: 'online',
      duration: '100 min',
      platform: 'Infosys proprietary platform (campus) / TCS iON (some off-campus)',
      sections: [
        {
          name: 'Mathematical Ability',
          questions: 10,
          time: '35 min',
          topics: [
            'Number System, HCF & LCM',
            'Percentages, Profit & Loss, Discount',
            'Simple & Compound Interest',
            'Time, Speed & Distance',
            'Time & Work / Pipes & Cisterns',
            'Permutations & Combinations',
            'Probability',
            'Data Interpretation (tables, bar graphs)',
          ],
        },
        {
          name: 'Logical Reasoning',
          questions: 15,
          time: '25 min',
          topics: [
            'Syllogisms & Logical Deductions',
            'Blood Relations',
            'Coding-Decoding',
            'Seating Arrangements (linear, circular)',
            'Data Sufficiency',
            'Cryptarithmetic',
            'Series & Sequences',
            'Direction-based problems',
          ],
        },
        {
          name: 'Verbal Ability',
          questions: 20,
          time: '20 min',
          topics: [
            'Reading Comprehension (2 passages)',
            'Sentence Correction / Error Identification',
            'Fill in the blanks (grammar)',
            'Synonyms & Antonyms',
            'Para jumbles',
            'Critical Reasoning',
          ],
        },
        {
          name: 'Pseudocode',
          questions: 5,
          time: '10 min',
          topics: [
            'Trace pseudocode output (language-independent)',
            'Loops, conditionals, functions in pseudocode',
            'Array traversal logic',
            'Recursive function trace',
          ],
        },
        {
          name: 'Puzzle Solving',
          questions: 5,
          time: '10 min',
          topics: [
            'Arrangement puzzles (tabular, circular, square)',
            'Logic grid puzzles',
            'Mathematical puzzles',
            'Pattern recognition',
          ],
        },
      ],
      tips: [
        'SECTIONAL CUTOFF — this is the most important rule. Failing even one section eliminates you regardless of overall score. Do NOT skip or rush any section.',
        'Logical Reasoning is the hardest section and carries the most weight. Prioritize it in preparation.',
        'Time is extremely tight: 100 min for 55 questions. Mathematical section is 3.5 min/question — fast enough, but Logical is only 1.67 min/question.',
        'No negative marking officially (verify for your specific drive — some campus drives add it).',
        'Pseudocode section is unique to Infosys — practice tracing logic without worrying about language syntax. Think like a compiler.',
        'Cutoff per section is approximately 70–80th percentile of the appearing batch. Aim for 8/10 in Maths, 11–12/15 in Logical, 17/20 in Verbal.',
        'The English Writing Test (email/essay) appears in some drives as a 6th section — check your specific test notification.',
      ],
    },
    // ── TRACK 2 & 3: DSE/SP Coding OA ───────────────────────────────────────
    {
      name: '[DSE/SP Track] Online Coding Assessment (HackWithInfy / DSE OA)',
      type: 'online',
      duration: '180 min (3 hours)',
      platform: 'HackerEarth (HackWithInfy) / Infosys proprietary',
      sections: [
        {
          name: 'Coding Problems',
          questions: 3,
          time: '180 min',
          topics: [
            'Easy: Array/String manipulation (basic loops, sorting, searching)',
            'Medium: Greedy / Simulation / Pattern-based / String advanced',
            'Hard: Dynamic Programming (knapsack variants, longest subsequence) or Graph (BFS/DFS, shortest path)',
          ],
        },
      ],
      tips: [
        'You must solve at least 2 problems completely to be shortlisted for DSE; solving 1 hard + 1 medium may qualify for SP Cat-2.',
        'Strict output format matters — even correct logic fails if extra spaces or newlines appear. Test your output format carefully.',
        'Choose Python, Java, or C++ — pick what you know best. Infosys allows all major languages.',
        'SP has two categories: Category 1 (shortlisted for hackathon finals) and Category 2 (direct interview). Solving 2/3 well typically earns Cat-2.',
        'HackWithInfy Round 1 (national): Easy=array, Medium=string/simulation, Hard=DP or Graph (confirmed 2024 pattern).',
        'Partial credit exists but is limited — aim for complete AC on at least 2 problems.',
        'Mock tests are provided by Infosys before HackWithInfy — complete them. Questions from mock tests sometimes reappear in a modified form.',
      ],
    },
    // ── TECHNICAL INTERVIEW (ALL TRACKS) ─────────────────────────────────────
    {
      name: 'Technical Interview',
      type: 'interview',
      duration: '30–60 min',
      platform: 'Virtual (Webex/Teams) or In-person',
      sections: [],
      tips: [
        'Infosys technical interviews are RESUME-DRIVEN — 60–70% of questions come directly from what you wrote on your resume.',
        'Golden Rule: Never write anything on your resume you cannot explain for 5 minutes. The interviewer will go deep on every bullet point.',
        'Standard opening: "Tell me about yourself" (2 min) → "Explain your project" → Technical follow-ups on project tech stack.',
        'Core subjects always asked: OOP concepts (Java/C++ — pick one and master it), DBMS (SQL queries + normalization), OS basics, CN basics.',
        'DSA: 1–2 problems at easy-to-medium level. Writing code on paper/screen is required. Infosys interviewers don\'t expect LeetCode-hard solutions.',
        'SQL: Write a JOIN query on the spot. "Second highest salary" query, GROUP BY + HAVING, INNER vs LEFT JOIN — all confirmed 2024.',
        'For DSE/SP (Glassdoor 2024): "DSA + SQL focused. DSA was standard tree/DP question. SQL JOINS. 2–3 OS questions based on resume."',
        'Favorite subject question is common: pick one core CS subject you genuinely know well (not the hardest-sounding one).',
        'Know Infosys basic facts: founded 1981 by Narayana Murthy + 6 co-founders, HQ Bengaluru, CEO Salil Parekh (since 2018), ~345K employees.',
      ],
    },
    // ── HR INTERVIEW ───────────────────────────────────────────────────────────
    {
      name: 'HR Interview',
      type: 'interview',
      duration: '15–30 min',
      platform: 'Virtual or In-person',
      sections: [],
      tips: [
        'Infosys HR is largely a formality if you cleared technical — focus on communication and confidence.',
        'Standard HR questions: introduce yourself, why Infosys, strengths/weaknesses, 5-year goal, relocation willingness, higher studies plan.',
        '"Why Infosys?" — mention: world-class Mysore training (Global Education Center), work on cutting-edge digital transformation, Infosys Cobalt (cloud), Infosys BPM, client diversity. Avoid generic answers.',
        'Bond/service agreement: be prepared to say yes to the 12-month commitment calmly and confidently.',
        'Salary is non-negotiable for SE/DSE freshers. SP packages are sometimes negotiable at L1/L2.',
        'HR may ask: "Do you have any other offers?" — be honest. It does not disqualify you but may affect urgency of your onboarding.',
        'End with a question: "What does the onboarding at Mysore involve?" or "How soon does team allocation happen after training?" — shows genuine interest.',
      ],
    },
  ],

  syllabus: {
    technical: [
      {
        area: 'OOP Concepts (Java/C++ — pick one)',
        topics: [
          'Class & Object — difference, real-world example',
          'Encapsulation — access modifiers, getters/setters',
          'Inheritance — single, multilevel, multiple (C++), why Java doesn\'t allow multiple',
          'Polymorphism — compile-time (overloading) vs runtime (overriding)',
          'Abstraction — abstract class vs interface (when to use which)',
          'Constructor types — default, parameterized, copy constructor',
          'static keyword — static method vs instance method',
          'Exception hierarchy in Java — Throwable → Exception / Error → checked/unchecked',
          'Singleton class implementation',
          'Output-based OOP questions (inheritance + method overriding output)',
        ],
      },
      {
        area: 'DBMS & SQL',
        topics: [
          'Normalization: 1NF → 2NF → 3NF → BCNF with examples',
          'Keys: Primary, Foreign, Candidate, Composite, Super key',
          'Joins: INNER, LEFT OUTER, RIGHT OUTER, FULL OUTER — write queries on the spot',
          'SQL: GROUP BY, HAVING, WHERE — know the execution order',
          'Aggregate functions: SUM, COUNT, AVG, MAX, MIN',
          'Second highest salary query (using subquery / DENSE_RANK)',
          'Transactions: ACID properties — know each with definition',
          'Indexes: B-tree index, Bitmap index — when to use',
          'Triggers: definition and use case',
          'Referential integrity — foreign key cascades',
        ],
      },
      {
        area: 'Operating Systems',
        topics: [
          'Process vs Thread — memory model differences',
          'Process states: new, ready, running, waiting, terminated',
          'CPU Scheduling: FCFS, SJF, Round Robin, Priority — compute average waiting time',
          'Deadlock: 4 conditions (mutual exclusion, hold & wait, no preemption, circular wait)',
          'Deadlock Prevention vs Detection vs Avoidance (Banker\'s algorithm concept)',
          'Memory management: paging vs segmentation',
          'Virtual memory — page fault, thrashing',
          'Semaphores and mutex — difference',
        ],
      },
      {
        area: 'Computer Networks',
        topics: [
          'OSI model: all 7 layers + function of each',
          'TCP/IP model: 4 layers, how it maps to OSI',
          'TCP vs UDP — when to use which, key differences',
          'HTTP vs HTTPS — SSL/TLS basics',
          'IP addressing: IPv4, subnetting basics',
          'DNS, DHCP — what they do',
          'Socket: IP + Port combination',
        ],
      },
      {
        area: 'Data Structures & Algorithms',
        topics: [
          'Arrays: sorting (bubble, insertion, merge, quick), searching (binary)',
          'Linked List: insertion, deletion, reversal, detect loop',
          'Stack & Queue: array/LL implementation, use cases',
          'Trees: BST insert/delete/search, inorder/preorder/postorder',
          'Hashing: collision resolution (chaining vs open addressing)',
          'Time & Space complexity analysis (Big O notation)',
          'Basic DP: Fibonacci, knapsack, longest common subsequence',
          'Graphs: BFS, DFS — know when to use each',
        ],
      },
      {
        area: 'Pseudocode (SE OA specific)',
        topics: [
          'Trace nested loops — compute output step by step',
          'Recursive pseudocode — build call stack manually',
          'Array traversal pseudocode — recognize pattern being computed',
          'While-loop termination conditions',
          'Function with return values — track return through calls',
        ],
      },
    ],
    coding: [
      // SE track: no dedicated coding section in OA. Technical interview has 1–2 easy problems.
      'SE coding (technical interview only): string reversal, palindrome, factorial, Fibonacci, array max/min, bubble sort',
      // DSE track: 3 problems in OA + 1–2 in technical interview
      'DSE OA Easy: array sum/sort, string reversal, pattern printing, frequency count',
      'DSE OA Medium: simulation problems, greedy scheduling, string compression, matrix rotation',
      'DSE OA Hard: DP (0-1 knapsack, LCS, coin change), graph BFS/DFS shortest path',
      // SP track via HackWithInfy
      'SP Easy: arrays/strings — confirmed pattern: array-based easy problem every year',
      'SP Medium: string advanced — confirmed 2024: string/simulation-based medium',
      'SP Hard: Graph (BFS/DFS) or DP — confirmed 2024 HackWithInfy: graph was hard problem',
    ],
    aptitude: [
      'Percentages: successive discounts, percentage change, compound percentage',
      'Time & Work: combined work, work equivalence, efficiency',
      'Time-Speed-Distance: trains, boats, relative speed',
      'Probability: basic events, conditional probability',
      'Permutations & Combinations: arrangements, selections',
      'Data Interpretation: read bar charts, compute ratios, percentage change',
      'Logical Reasoning: syllogisms — ALL/NO/SOME type statements, seating arrangements, blood relations',
      'Cryptarithmetic: SEND + MORE = MONEY type (appears in IRT)',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'HackWithInfy Round 1 — Easy Problem (confirmed pattern)',
      question: 'Given an array of N integers, find all elements that appear more than N/3 times. Return the list sorted in ascending order.',
      answer: 'Boyer-Moore Majority Vote algorithm extended for N/3 threshold. At most 2 elements can appear more than N/3 times. Use two candidate slots with counters; scan array to find candidates, then verify both by counting again.',
      explanation: 'LeetCode #229 (Majority Element II). Confirmed as an "easy" level problem type in HackWithInfy 2024. The O(n) time O(1) space solution using extended Boyer-Moore is expected. Interviewer in follow-up asked: "Can you do it without sorting the output?" (yes — just compare the two candidates).',
    },
    {
      year: '2024',
      round: 'HackWithInfy Round 1 — Medium Problem (confirmed pattern)',
      question: 'Given a string, compress it so that consecutive identical characters are replaced by the character followed by its count. E.g. "aaabbc" → "a3b2c1". If the compressed string is not smaller than the original, return the original.',
      answer: 'Linear scan. Track current character and count. When character changes, append char+count to result. Handle the last group after loop ends. If result length >= original length, return original.',
      explanation: 'String compression — LeetCode #443 variant. Confirmed medium-level HackWithInfy pattern across 2023–2024. Output format is critical: verify no trailing space/newline. Extension: "How would you do in-place compression?" (overwrite the array from the start).',
    },
    {
      year: '2024',
      round: 'HackWithInfy Round 1 — Hard Problem (confirmed 2024)',
      question: 'Graph problem: Given N cities connected by weighted roads, find the minimum cost to travel from city S to city D, but you can skip at most K toll booths (edges with weight > T). Return minimum cost.',
      answer: 'Modified Dijkstra. State = (city, tolls_skipped). Use a priority queue with (cost, city, skips_used). Expand neighbors: if toll > T and skips_used < K, try both paying and skipping. Track minimum cost to reach each (city, skips) state.',
      explanation: 'Confirmed graph hard problem from HackWithInfy 2024 (pattern: graph BFS/DFS/Dijkstra as hard). This is a constrained shortest path problem. Naively doing Dijkstra K+1 times also works but is slower. The state-space Dijkstra approach is O(N × K × log(N×K)).',
    },
    {
      year: '2024',
      round: 'SE Online Assessment — Mathematical Ability',
      question: 'Two containers have milk-water mixtures in ratios 5:4 and 7:9. In what ratio should they be mixed so that the resulting mixture has equal amounts of milk and water (1:1 ratio)?',
      answer: 'Container A: milk fraction = 5/9. Container B: milk fraction = 7/16. Target: milk fraction = 1/2. Using Alligation: (1/2 - 7/16) : (5/9 - 1/2) = 1/16 : 1/18 = 18:16 = 9:8.',
      explanation: 'Alligation method — confirmed Infosys IRT pattern from CampusMonk 2025-26 guide. This exact question appeared in multiple 2024 drives. The key is computing milk fractions from ratios, then applying alligation (cross-multiplication of differences from target).',
    },
    {
      year: '2024',
      round: 'SE Online Assessment — Mathematical Ability',
      question: 'Pipe A fills a tank in 10 hours. Pipe B empties it in 15 hours. If the tank is half-empty, how long will it take to fill it completely when both pipes are open?',
      answer: 'Net fill rate = 1/10 - 1/15 = 3/30 - 2/30 = 1/30 tank/hour. To fill the remaining 1/2 tank: time = (1/2) ÷ (1/30) = 15 hours.',
      explanation: 'Confirmed Infosys IRT sample question from CampusMonk 2025-26 guide. Pipes & Cisterns is a high-frequency topic. The net rate = fill rate - empty rate. Since tank is half-empty, only half needs to be filled — divide half the capacity by net rate.',
    },
    {
      year: '2024',
      round: 'SE Online Assessment — Pseudocode Section',
      question: 'Trace the output:\nfunction mystery(n):\n  if n <= 1: return n\n  return mystery(n-1) + mystery(n-2)\nprint mystery(6)',
      answer: '8',
      explanation: 'Fibonacci sequence: mystery(6) = mystery(5) + mystery(4) = 5 + 3 = 8. The Fibonacci pseudocode trace is the most commonly reported Infosys pseudocode question. Values: mystery(0)=0, mystery(1)=1, mystery(2)=1, mystery(3)=2, mystery(4)=3, mystery(5)=5, mystery(6)=8.',
    },
    {
      year: '2024',
      round: 'Technical Interview — SE/DSE (confirmed across multiple GFG experiences 2024)',
      question: 'Write a SQL query to find the second highest salary from an Employee table.',
      answer: 'Method 1 (subquery): SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);\nMethod 2 (LIMIT+OFFSET): SELECT DISTINCT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 1;\nMethod 3 (DENSE_RANK): SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM Employee) t WHERE rnk = 2;',
      explanation: 'Confirmed most-asked SQL question in Infosys technical interviews. Interviewer may ask follow-up: "What if there are only 1 unique salary? What does your query return?" Method 1 returns NULL, which is correct. DENSE_RANK handles duplicates correctly. Always verify your approach handles edge cases.',
    },
    {
      year: '2024',
      round: 'Technical Interview — SE/DSE (confirmed GFG + Glassdoor 2024)',
      question: 'Explain the 4 pillars of OOP with real-world examples. Then write code to demonstrate runtime polymorphism in Java.',
      answer: 'Encapsulation: Bank account (balance hidden, only deposit/withdraw exposed). Inheritance: Car extends Vehicle. Polymorphism: Animal makeSound() — Dog says "Woof", Cat says "Meow" at runtime. Abstraction: ATM machine (user sees buttons, not internals). Code: abstract class Animal { abstract void makeSound(); } class Dog extends Animal { void makeSound() { System.out.println("Woof"); } } class Cat extends Animal { void makeSound() { System.out.println("Meow"); } } Animal a = new Dog(); a.makeSound(); // Woof',
      explanation: 'Confirmed as the most common technical interview question across SE and DSE tracks (GFG experiences, Scribd documents). Interviewers also ask output-based OOP questions: "What is the output if a parent class method calls an overridden child method through a parent reference?"',
    },
    {
      year: '2024',
      round: 'Technical Interview — DSE (Glassdoor confirmed, Pune, Sep 2024)',
      question: 'Given a Binary Tree (not BST), find the maximum sum path between any two nodes in the tree.',
      answer: 'DFS/recursion. For each node, compute the maximum root-to-leaf path from left and right subtrees. The path through current node = left_max + right_max + node.val. Update global max. Return node.val + max(left_max, right_max) to parent.',
      explanation: 'Confirmed DSE technical interview question (Glassdoor Sep 2024: "DSA was standard DP and TREE question — from Striver sheet"). This is GFG "Max path sum between two leaves." Follow-up: "Also print the actual path." Note: different from BST — works on any binary tree.',
    },
    {
      year: '2024',
      round: 'Technical Interview — SE/DSE (confirmed multiple 2024 experiences)',
      question: 'What are the ACID properties of a database transaction? Explain each with an example.',
      answer: 'Atomicity: All operations succeed or all fail (bank transfer — debit + credit must both happen or neither). Consistency: DB moves from one valid state to another (account balance cannot go negative if constraint exists). Isolation: Concurrent transactions don\'t interfere (two users booking last seat — only one should succeed). Durability: Committed transactions survive crashes (written to disk, not just memory).',
      explanation: 'Confirmed as standard Infosys DBMS interview question (InterviewBit, GFG, multiple experiences). Interviewers often ask a specific follow-up: "Which property does a database violate if you can read uncommitted data from another transaction?" (Isolation — this is a "Dirty Read" problem).',
    },
    {
      year: '2024',
      round: 'HR Interview — All Tracks (confirmed pattern)',
      question: '"Why do you want to join Infosys specifically, given you have other options?"',
      answer: 'Strong answer: Mention specific Infosys initiatives — the Global Education Center in Mysore (world\'s largest corporate training facility), Infosys Cobalt (cloud solutions), Infosys Nia (AI platform), client diversity across 50+ countries, and the learning culture that Infosys is known for. For DSE/SP: mention cutting-edge digital transformation work and opportunity to work on niche tech from Day 1.',
      explanation: 'Confirmed as always asked in HR round (GFG, PrepInsta, InterviewBit). Generic answers like "it\'s a reputed company" are marked negatively. Research: NR Narayana Murthy founded Infosys in 1981 with ₹10,000 capital. Salil Parekh is CEO since 2018. Infosys has ~345,000 employees. Training at Mysore campus is 3–5 months for freshers.',
    },
    {
      year: '2023',
      round: 'SE Online Assessment — Logical Reasoning',
      question: 'Statements: All cats are dogs. Some dogs are rabbits. Conclusions: I. Some cats are rabbits. II. Some rabbits are cats. Which conclusion(s) follow?',
      answer: 'Neither I nor II necessarily follows. "All cats are dogs" + "Some dogs are rabbits" does NOT guarantee that any specific cat is also a rabbit. The rabbits could be among the non-cat dogs.',
      explanation: 'Syllogism — Infosys Logical Reasoning high-frequency topic. The trap here: even though all cats are dogs, and some dogs are rabbits, those "some dogs" that are rabbits need not be the cats. Use Venn diagram to verify: draw cats fully inside dogs; draw some overlap between dogs and rabbits; if the rabbit-dog overlap doesn\'t touch the cat circle, neither conclusion follows.',
    },
    {
      year: '2023',
      round: 'Technical Interview — SE (confirmed off-campus GFG experience)',
      question: 'Write a function in Java/C++ to check if a string is a palindrome, ignoring spaces and punctuation.',
      answer: 'Two-pointer approach. Left pointer at start, right at end. Skip non-alphanumeric characters on both sides. Compare characters (case-insensitive). If mismatch found, return false. If pointers meet/cross, return true.',
      explanation: 'LeetCode #125. Confirmed simple coding question in Infosys SE technical interviews. The interviewer specifically mentioned "ignoring spaces" — missing this constraint and writing a plain palindrome check is a common mistake. After solving, interviewer asked for time and space complexity: O(n) time, O(1) space.',
    },
  ],

  tips: [
    {
      category: 'Understanding the 3 Tracks — Pick Your Target',
      icon: '🗺️',
      points: [
        'SE (₹3.6–4.5L): Entry level, service projects. Aptitude-heavy OA. Easiest to clear. Most volume.',
        'DSE (₹6.25L + bonus): Digital projects (cloud, full stack, data). Coding-heavy OA. Mid difficulty.',
        'SP (₹10–21L): Top-tier coding role. ONLY through HackWithInfy competition. Requires strong CP skills.',
        'You can appear for SE via campus AND attempt HackWithInfy simultaneously — they are separate pipelines. Many students do both.',
        'InfyTQ certification is an alternative path to SE: clear Infosys\'s own certification course (free on infytq.infosys.com) → directly eligible for SE interview without OA.',
        'HackWithInfy applicants: register at infosys.com/hackwithinfy. Open to pre-final year students (graduating in the next year).',
      ],
    },
    {
      category: 'IRT (SE OA) — Section Strategy',
      icon: '📊',
      points: [
        'Sectional cutoff is the #1 trap. In 2024 drives, candidates who scored 28/30 overall but only 3/5 in Puzzle were eliminated. Guard all sections.',
        'Math: Do the first 6 easy questions (percentage, TSD, T&W) in under 15 min. Spend remaining 20 min on DI and Probability.',
        'Logical: Syllogisms are fastest to solve — do them first. Seating arrangements take longest — attempt last.',
        'Verbal: RC passages — read the question first, then find the answer in the passage. Do NOT read the full passage first.',
        'Pseudocode: The 5 questions are usually the most straightforward IF you practice tracing. Mentally simulate the code step by step.',
        'Puzzle: Work backwards from answer options. If stuck, use elimination.',
      ],
    },
    {
      category: 'InfyTQ — The Underused Shortcut',
      icon: '🎓',
      points: [
        'InfyTQ (infytq.infosys.com) is Infosys\'s free learning + certification platform. Passing the InfyTQ exam certifies you as an "Infosys Certified Software Programmer."',
        'With InfyTQ certification, you skip the OA entirely for SE track and go directly to the technical interview.',
        'The InfyTQ exam covers: Programming fundamentals, DBMS, Data Structures. Similar difficulty to the SE technical interview.',
        'InfyTQ can be retaken: 1 month after first attempt, then 3 months after second attempt.',
        'Many non-CSE students use InfyTQ as their primary entry point since campus drives may not visit their college.',
      ],
    },
    {
      category: 'Technical Interview — Resume-Driven Prep',
      icon: '💻',
      points: [
        'Before your interview: go through your resume line by line and ask "Can I answer 5 minutes of follow-up on this?" If no, remove it or study it.',
        'Project explanation: Practice a 2-minute pitch covering — what it does, why you built it, tech stack, your specific contribution, any challenge you solved.',
        'OOP: Know all 4 pillars with code-level examples. Write runtime polymorphism and abstract class examples cold.',
        'SQL: Practice 10 JOIN queries. The second-highest salary query is asked in almost every Infosys technical interview.',
        'Coding: SE track needs only basic problems. DSE needs medium LC level. Practice on GFG — the Infosys SDE sheet is well-curated for this.',
        'If asked "what is your favorite subject?" — pick CS subjects you genuinely know: OOP, DBMS, or DSA. Avoid networking unless you\'re very strong in it.',
      ],
    },
    {
      category: 'HackWithInfy — SP Track Specific',
      icon: '🏆',
      points: [
        'HackWithInfy is a national competition — your competition is all strong coders across India. Aim for LeetCode rating 1700+ before attempting SP.',
        'Practice on HackerEarth (same platform as HackWithInfy). Get familiar with the interface, submission format, and strict output rules.',
        'SP Cat-1 vs Cat-2: Category 1 candidates go to a live hackathon (team event), Category 2 go directly to interviews. Both can lead to SP offers.',
        'SP L1/L2/L3 is determined in the interview stage, not OA. Even if you solve only 2/3, a strong technical interview can push you to SP L2.',
        'Preparation: Striver\'s SDE sheet + Codeforces Div-3 contests minimum. Focus heavily on DP and Graph problems.',
      ],
    },
    {
      category: 'Post-Selection — Mysore Training Reality',
      icon: '🏫',
      points: [
        'All freshers join at Infosys\'s Global Education Center (GEC) in Mysore for 3–5 months of training. It is widely regarded as world-class.',
        'Training covers: full-stack development, Java/Python, DBMS, Agile methodology, soft skills, business communication.',
        'There are internal tests during training. Failing multiple tests can result in being asked to leave. Take Mysore seriously.',
        'After training, you get your first project allocation. You cannot choose your team — allocation is based on project requirements.',
        'Mysore has excellent facilities: free accommodation, cafeteria, gym, sports grounds, medical. The campus is a city within a city.',
        'The 12-month bond starts from your joining date (after Mysore training), not from offer date.',
      ],
    },
  ],

  resources: [
    { label: 'Infosys Careers Portal',               url: 'https://career.infosys.com', type: 'official' },
    { label: 'InfyTQ Certification (free)',           url: 'https://infytq.infosys.com', type: 'official' },
    { label: 'HackWithInfy Official',                 url: 'https://www.infosys.com/careers/hackwithinfy.html', type: 'official' },
    { label: 'GFG — Infosys SE Sheet',                url: 'https://www.geeksforgeeks.org/infosys-sde-sheet-interview-questions-and-answers/', type: 'practice' },
    { label: 'GFG — Infosys Interview Experiences',  url: 'https://www.geeksforgeeks.org/infosys-interview-experience-for-freshers/', type: 'experience' },
    { label: 'PrepInsta — Infosys Full Course',       url: 'https://prepinsta.com/infosys/', type: 'course' },
    { label: 'IndiaBIX — Infosys Aptitude Questions', url: 'https://www.indiabix.com/infosys/questions-and-answers/', type: 'practice' },
    { label: 'GFG — Infosys DSE HackWithInfy Experience', url: 'https://www.geeksforgeeks.org/infosys-dse-interview-experience-hackwithinfy/', type: 'experience' },
  ],

  timeline: [
    { month: 'Month 1', task: 'OOP mastery (Java or C++) — all 4 pillars with code. SQL basics — 20 queries including JOINs, GROUP BY, subqueries. OS concepts: scheduling, deadlock.' },
    { month: 'Month 2', task: 'IRT aptitude prep: T&W, TSD, probability, DI. Logical reasoning: syllogisms + arrangements. Pseudocode practice: trace 20+ functions. For DSE/SP: start LeetCode Easy.' },
    { month: 'Month 3', task: 'For SE: full mock IRT tests weekly. For DSE: LeetCode Medium (arrays, strings, greedy). For SP: LeetCode Hard + Codeforces Div-3 contests. Project prep for technical interview.' },
    { month: 'Month 4', task: 'For DSE/SP: DP (knapsack, LCS, coin change) + Graph (BFS/DFS). Mock technical interviews. Prepare project 2-minute pitch. InfyTQ certification if SE track.' },
    { month: 'Week before', task: 'Revise OOP code examples, SQL queries, OS/CN basics. Know Infosys company facts (founder, CEO, employee count, key products). Prepare "Why Infosys?" answer.' },
  ],
};

// Add to the registry in Companies.jsx:
// import { INFOSYS } from '../../data/companies/infosys';
// const COMPANY_DATA = { tcs: TCS, google: GOOGLE, microsoft: MICROSOFT, amazon: AMAZON, zoho: ZOHO, infosys: INFOSYS };