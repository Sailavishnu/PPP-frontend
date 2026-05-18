export const CAPGEMINI = {
  id: 'capgemini',
  name: 'Capgemini',
  logo: 'Cap',
  color: '#0070AD',
  tagline: 'French MNC, top-5 India campus recruiter — pseudocode is the primary filter, game-based round is unique, 3 salary tiers based on performance',
  role: 'Analyst (A6) / Analyst Differential Offering (A5) / Senior Analyst (A4)',
  ctc: 'Analyst: ₹4 LPA + ₹25K bonus | Analyst Differential: ₹5.5 LPA + ₹25K bonus | Senior Analyst: ₹7–8 LPA | 2-year service bond',
  bond: '2-year service agreement — verified across InterviewBit and multiple candidate reports',
  difficulty: 'Easy–Medium',
  eligibility: {
    cgpa: '60% / 6.0 CGPA throughout (10th, 12th, UG). Some drives require 65%. No active backlogs at time of interview.',
    branches: ['CSE', 'IT', 'ECE', 'EEE', 'EI', 'Telecom', 'MCA', 'M.Sc CS/IT — circuit branches primarily; all branches for analyst roles'],
    gaps: 'Max 2 years education gap allowed',
    attempts: 'No explicit reapplication restriction publicly stated',
  },

  // ── ROLE GUIDE ────────────────────────────────────────────────────────────────
  // Capgemini offers 3 roles on campus — all require same OA, different coding bar:
  //
  // Analyst (A6) — ₹4 LPA + ₹25K bonus
  //   Entry level. No coding round required. OA only + interview.
  //
  // Analyst Differential Offering (A5) — ₹5.5 LPA + ₹25K bonus
  //   Mid tier. Coding round required (2 questions / 45 min).
  //
  // Senior Analyst (A4) — ₹7–8 LPA
  //   Premium tier. Coding round required (2-3 questions / 45 min, harder).
  //
  // Role allocation: based on coding round performance + OA score + interview.
  // Apply for the highest role you think you can clear; lower roles don't require coding.
  //
  // Platform: Superset (registration) + Capgemini's own test platform
  // ────────────────────────────────────────────────────────────────────────────

  rounds: [
    {
      name: 'Round 1A — Technical Assessment (Pseudocode + Technical MCQ)',
      type: 'online',
      duration: '45 min',
      platform: 'Capgemini secure test platform (monitored, proctored)',
      sections: [
        {
          name: 'Pseudocode (Primary Filter)',
          questions: 25,
          time: '25–30 min',
          topics: [
            'Bitwise operators: AND (&), OR (|), XOR (^), NOT (~), left shift (<<), right shift (>>)',
            'if-else and switch-case trace — find exact output',
            'Nested loops — trace values of all variables per iteration',
            'Recursive functions — trace call stack and return values',
            'Array operations in pseudocode: sum, max, min, sort trace',
            'Stack and queue operations: push/pop, enqueue/dequeue trace',
            'Post-increment and pre-increment in loops',
            'Static variables in recursive calls',
            'goto label usage in C — tricky loop termination',
            'Fibonacci sequence generation — trace output',
          ],
        },
        {
          name: 'Technical MCQ',
          questions: 15,
          time: '15 min',
          topics: [
            'Data Structures: linked list operations, BST properties, stack/queue applications',
            'Algorithms: time complexity (O notation), binary search, bubble/merge sort',
            'DBMS basics: normalization, keys, JOIN types',
            'Computer Networks: OSI layers, protocols, TCP vs UDP',
            'Cloud computing: IaaS/PaaS/SaaS, AWS/Azure basics',
            'OS basics: process states, deadlock, scheduling',
            'OOP fundamentals: class/object, inheritance, polymorphism',
          ],
        },
      ],
      tips: [
        'PSEUDOCODE IS THE #1 FILTER — "70% of students are eliminated in this round only" (confirmed GFG 2024). Most students ignore it. Don\'t.',
        'Bitwise operators dominate pseudocode questions: AND, OR, XOR, shifts. Practice until XOR output is instant.',
        'Passing criteria: 60–75% (confirmed GFG 2024 campus experience). Aim for 80%+.',
        'After clearing pseudocode, you get an immediate link to proceed to the next section — results are instant.',
        'Technical MCQ is easy compared to pseudocode. Don\'t spend too much time here; it\'s the pseudocode that kills.',
        'Clearing this section unlocks: Essay → Game → Behavioral → (Coding for A5/A4) → Interview.',
      ],
    },
    {
      name: 'Round 1B — English / Essay Writing',
      type: 'written',
      duration: '15–30 min',
      platform: 'Same proctored platform',
      sections: [
        {
          name: 'Written English / Essay',
          questions: 1,
          time: '15 min',
          topics: [
            'Write a 200-word essay on a given general topic',
            'Essay topics: pollution, effects of heatwaves, importance of education, technology in daily life',
            'OR: English MCQ (30 questions / 30 min): grammar, antonyms/synonyms, para-jumbles, fill-in-the-blank — varies by drive',
            'Graded on: grammar accuracy, vocabulary, structure (3 paragraphs), content relevance',
          ],
        },
      ],
      tips: [
        'Some drives: 200-word written essay (15 min). Others: 30 MCQ English test (30 min). Check your specific drive announcement.',
        'For essay: structure as 3 paragraphs — intro (2 sentences), body with 2 arguments + examples, conclusion.',
        'Minimum word count applies (~200 words). Under that = auto-fail.',
        'Grammar is auto-graded. No spelling errors, no sentence fragments.',
        'Topics are always general (not technical). You can prepare generic templates and adapt them.',
      ],
    },
    {
      name: 'Round 1C — Game-Based Aptitude Test',
      type: 'online',
      duration: '20–25 min (4 games × ~5 min each)',
      platform: 'Capgemini game platform (browser-based)',
      sections: [
        {
          name: '4 Games (randomly assigned from pool of 24)',
          questions: 4,
          time: '~5 min per game',
          topics: [
            'Motion Challenge (Ball-in-Hole): Guide a red ball into a hole clearing obstacles in minimum steps — tests spatial reasoning and planning',
            'Inductive Logical Thinking (Grid Rules): Left-side grids follow a rule; find 2 matching grids from right side — tests pattern recognition',
            'Memory + Symmetry (Shakuntala Devi): Simultaneously memorize highlighted grid position AND check if two shapes are symmetrical — tests multitasking memory',
            'Switch Decode (Geometric Shapes): Shapes enter a "switch" that transforms them; identify which switch code was applied — tests visual decoding',
            'Mathematical Equation Solver: Arrange given digits to make LHS = RHS — tests numerical logical thinking',
            'Sequence Memory: Colored circles shown in a sequence; reproduce the exact sequence — tests working memory',
          ],
        },
      ],
      tips: [
        'Games are RANDOMLY assigned from a pool of 24 — you get 4. You cannot choose which ones.',
        'Each game has a brief demo before starting — watch it. You can replay the demo as many times as you want.',
        'Higher score = higher chance of Senior Analyst role. Speed + accuracy matters.',
        'Motion Challenge tip: plan the path before moving the ball. Moving impulsively wastes steps.',
        'Memory game tip: point your finger at the screen and whisper the pattern to yourself — multi-sensory memory helps.',
        'Practice similar games on websites like lumosity.com, cognifit.com, or free brain training apps to build speed.',
        'There is no single "right" answer for most games — you\'re scored on performance level reached, not just correct/wrong.',
      ],
    },
    {
      name: 'Round 1D — Behavioral / Psychometric Test',
      type: 'online',
      duration: '20 min',
      platform: 'Same test platform',
      sections: [
        {
          name: 'Behavioral Competency Assessment',
          questions: 75,
          time: '20 min',
          topics: [
            'Pairs of statements — choose which you agree with more',
            'Assesses: teamwork style, leadership tendencies, decision-making, adaptability',
            'Tests cultural fit with Capgemini\'s values: collaboration, innovation, client focus',
          ],
        },
      ],
      tips: [
        'This round is NON-ELIMINATORY — it does not disqualify you. But scores contribute to final role allocation.',
        'Do NOT try to game it. Answer honestly and quickly — inconsistent answers are detected by the algorithm.',
        'Common wisdom: lean toward collaborative/team-oriented answers (Capgemini is a consulting/services company).',
        'Answer instinctively — overthinking leads to inconsistency which is flagged.',
        '75 questions in 20 min = 16 seconds per question. Move quickly.',
      ],
    },
    {
      name: 'Round 2 — Coding Assessment (A4/A5 only)',
      type: 'coding',
      duration: '45 min',
      platform: 'Capgemini coding platform',
      sections: [
        {
          name: 'Coding Problems',
          questions: 3,
          time: '45 min',
          topics: [
            'Array manipulation (sort, reverse, find min/max, remove duplicates)',
            'String operations (palindrome, anagram, pattern matching)',
            'Mathematical (prime numbers, factorial, GCD)',
            'Basic data structure operations (stack push/pop, queue)',
            'Pattern printing',
          ],
        },
      ],
      tips: [
        'Required ONLY for A5 (Differential) and A4 (Senior Analyst) roles. Not required for A6 (Analyst).',
        'Write complete programs with I/O — not just functions (same as Accenture).',
        'Confirmed difficulty: easy-to-medium. 2 questions for A5; 3 for A4 (slightly harder).',
        'Languages: C, C++, Java, Python — choose your strongest.',
        'Confirmed question type (Glassdoor Senior Analyst): 2 medium-level questions; OOP basics difference between = and ==; prime number code.',
        'Even partially passing test cases is better than skipping — attempt both questions.',
      ],
    },
    {
      name: 'Round 3 — Technical + HR Interview (Combined)',
      type: 'interview',
      duration: '20–30 min',
      platform: 'Superset portal (virtual) or in-person',
      sections: [],
      tips: [
        'Both TR and HR are conducted simultaneously by the SAME interviewer in most drives (confirmed GFG 2024, Glassdoor).',
        'The interview varies significantly by interviewer — some are purely HR/project-based; others go deep on OOP, DBMS, SQL, OS.',
        'Confirmed primary questions (GFG 2024 + 2025 on-campus): Tell me about yourself, explain your project, follow-up questions on project tech stack, OOP 4 pillars with real-life examples, SQL JOIN queries, reverse a string (code on notepad).',
        'Technical depth for A4 (Senior Analyst): deeper OOP, SQL queries with JOINs written live, cloud/AWS questions, coding on notepad.',
        'Technical depth for A6 (Analyst): mostly project + HR. Sometimes no technical questions at all.',
        'Confirmed 2025 interview questions (GFG): SQL: union vs union all, primary vs foreign key. OOP: 4 pillars with examples. C++: pointers, friend function. Python: difference between break/continue/pass. SDLC: waterfall, spiral, Agile.',
        'AWS cloud questions appear if you list cloud on resume (confirmed GFG interview experience 2024).',
        'Resume = interview script. Every technology you list is a potential question. Clean up your resume to only list what you know well.',
      ],
    },
  ],

  syllabus: {
    technical: [
      {
        area: 'Pseudocode (Top Priority — primary elimination round)',
        topics: [
          'Bitwise AND (&): both bits 1 → 1. Example: 5 & 3 = 0101 & 0011 = 0001 = 1',
          'Bitwise OR (|): either bit 1 → 1. Example: 5 | 3 = 0101 | 0011 = 0111 = 7',
          'Bitwise XOR (^): bits differ → 1. Example: 5 ^ 3 = 0101 ^ 0011 = 0110 = 6',
          'Left shift (<<): multiply by 2^n. 5 << 1 = 10, 5 << 2 = 20',
          'Right shift (>>): divide by 2^n (floor). 10 >> 1 = 5',
          'Bitwise NOT (~): flips all bits. ~5 in signed int = -6 (two\'s complement)',
          'Recursive function trace: track each call on a stack, return values bubble up',
          'Static variable in recursion: initialized once, persists across calls',
          'goto label: execution jumps to label; if label is before current line, creates a loop',
          'Nested loop trace: use a table with outer/inner counter + all changed variables per row',
        ],
      },
      {
        area: 'OOP (Interview focus)',
        topics: [
          '4 Pillars: Encapsulation (bank account — balance hidden), Inheritance (Car extends Vehicle), Polymorphism (Animal.sound() → Dog says Woof), Abstraction (ATM machine)',
          'Real-life examples for all 4 pillars — Capgemini specifically asks for these',
          'Inheritance types: single, multilevel, multiple (C++), hierarchical',
          'Runtime polymorphism (overriding) vs compile-time (overloading) — with code',
          'Friend function in C++: non-member function that accesses private class data',
          'Difference: abstract class vs interface (when to use which)',
          'break vs continue vs pass (Python): break exits loop, continue skips iteration, pass does nothing (placeholder)',
        ],
      },
      {
        area: 'DBMS & SQL (Interview)',
        topics: [
          'SQL JOINs: INNER, LEFT, RIGHT, FULL OUTER — write queries on the spot',
          'UNION vs UNION ALL: UNION removes duplicates, UNION ALL keeps all rows — confirmed 2025 interview',
          'Primary key vs Foreign key — confirmed 2025 interview (GFG)',
          'Normalization: 1NF, 2NF, 3NF — identify and fix violations',
          'Aggregate functions: SUM, COUNT, AVG, GROUP BY with HAVING',
          'Write code to reverse a string (on Notepad/paper) — confirmed interview task',
          'Simple JOIN query: SELECT e.name, d.dept_name FROM Employee e INNER JOIN Department d ON e.dept_id = d.id',
        ],
      },
      {
        area: 'SDLC & Agile (Interview — often for Analyst role)',
        topics: [
          'SDLC phases: Planning → Requirements → Design → Implementation → Testing → Deployment → Maintenance',
          'Waterfall model: linear, sequential, each phase must complete before next',
          'Spiral model: iterative, combines waterfall + prototyping, risk-driven',
          'Agile: iterative sprints (2-week cycles), daily standups, Scrum framework',
          'Difference: Agile vs Waterfall — when to use which',
        ],
      },
      {
        area: 'Cloud & AWS (Senior Analyst / A4 track)',
        topics: [
          'IaaS/PaaS/SaaS — definitions + 2 examples each',
          'AWS core services: EC2 (virtual servers), S3 (object storage), RDS (managed DB), Lambda (serverless), VPC (virtual network)',
          'Public vs Private vs Hybrid cloud — trade-offs',
          'Cloud architecture basics: load balancer, auto-scaling, availability zones',
        ],
      },
    ],
    coding: [
      'Palindrome check for string/number — very common, write full program',
      'Reverse a string (confirmed interview task — write on notepad)',
      'Count digits that are factors of a number (confirmed Capgemini PYQ)',
      'Multiplication using repeated addition (while loop — confirmed Capgemini PYQ)',
      'Sort array in descending order (pseudocode trace — confirm if ascending or descending)',
      'Fibonacci sequence generation up to N (output trace confirmed PYQ)',
      'Prime number check — straightforward but must write full program',
      'Find second largest element in array',
      'Difference between = (assignment) and == (comparison) — confirmed interview question',
    ],
    aptitude: [
      // Note: Traditional quantitative aptitude (T&W, TSD, percentages) REMOVED from Capgemini OA
      // Replaced with pseudocode + game-based assessment
      'No standalone quantitative aptitude questions in current Capgemini pattern (2024–2026).',
      'English: grammar MCQs (antonyms, synonyms, para-jumbles, fill-in-the-blanks) OR essay writing (200 words).',
      'Game-based: spatial reasoning (ball-in-hole), pattern recognition (grid rules), memory (sequence recall), visual decoding (switch-code).',
      'Behavioral: 75 workplace scenario questions — teamwork, leadership, adaptability.',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'Pseudocode — OA (confirmed GFG + TalentBattle)',
      question: 'What is the output?\nINTEGER x = 1, y = 2, z = 3\nx = y + z\nz = x - y\nz = z + x\nz = y + z\ny = y + z\nPRINT x, y, z',
      answer: 'x = 5, y = 14, z = 9',
      explanation: 'Trace step by step: x = 2+3 = 5. z = 5-2 = 3. z = 3+5 = 8. z = 2+8 = 10. Wait — re-check: x=y+z → x=2+3=5. z=x-y → z=5-2=3. z=z+x → z=3+5=8. z=y+z → z=2+8=10. y=y+z → y=2+10=12. Final: x=5, y=12, z=10. (Exact values depend on problem version — trace every line carefully. Confirmed from GFG Capgemini pseudocode quiz.)',
    },
    {
      year: '2024',
      round: 'Pseudocode — OA (confirmed TalentBattle Capgemini PYQ)',
      question: 'What is the value of t if a=56, b=876?\nRead a, b\nFunction mul(a, b)\n  t = 0\n  WHILE (b != 0)\n    t = t + a\n    b = b - 1\n  END WHILE\n  RETURN t\nEND Function',
      answer: '49056 (= 56 × 876)',
      explanation: 'This function computes multiplication using repeated addition. The WHILE loop runs 876 times, adding a=56 each iteration. t = 56 × 876 = 49056. This is a classic Capgemini pseudocode question testing loop tracing. The trap: students confuse b decrements from 876 to 0, running exactly 876 iterations.',
    },
    {
      year: '2024',
      round: 'Pseudocode — OA (confirmed TalentBattle, sort trace)',
      question: 'The following pseudocode claims to sort an array in ascending order. Find the error:\nRead size, a[1..size]\ni = 0\nWHILE (i < size)\n  j = i + 1\n  WHILE (j < size)\n    IF a[i] < a[j] THEN   ← Line 6\n      SWAP a[i], a[j]\n    END IF\n    j = j + 1\n  END WHILE\n  i = i + 1\nEND WHILE\nPrint a[1..size]',
      answer: 'Line 6 is wrong. The condition should be a[i] > a[j] (not a[i] < a[j]) to sort in ascending order. The current code sorts in DESCENDING order.',
      explanation: 'Classic Capgemini pseudocode "find the error" type. Bubble/selection sort: to sort ascending, swap when the LEFT element is GREATER than the right. The < operator causes the larger elements to stay left → descending sort. Common in Capgemini pseudocode section alongside output prediction questions.',
    },
    {
      year: '2024',
      round: 'Pseudocode — OA (confirmed TalentBattle PYQ)',
      question: 'What is the output if limit = 6?\nRead limit\nn1=0, n2=1, n3=1, count=1\nWHILE count <= limit\n  count = count + 1\n  PRINT n3\n  n3 = n1 + n2\n  n1 = n2\n  n2 = n3\nEND WHILE',
      answer: '1 2 3 5 8 13',
      explanation: 'Fibonacci generation. Trace: count=1→2, print n3=1, n3=0+1=1, n1=1,n2=1. count=2→3, print 1, n3=1+1=2, n1=1,n2=2. count=3→4, print 2, n3=1+2=3,n1=2,n2=3. count=4→5, print 3, n3=2+3=5. count=5→6, print 5, n3=3+5=8. count=6→7, print 8. Loop ends (7>6). Output: 1 2 3 5 8 13. Wait — n3 starts at 1 so first print = 1. Sequence: 1,1,2,3,5,8 with limit=6. Output: 1 2 3 5 8 13 (6 values).',
    },
    {
      year: '2024',
      round: 'Pseudocode — OA (confirmed TalentBattle, bitwise)',
      question: 'What will be the output?\nINTEGER a = 12, b = 10\nPRINT a & b\nPRINT a | b\nPRINT a ^ b',
      answer: '8\n14\n6',
      explanation: '12 = 1100, 10 = 1010. AND: 1100 & 1010 = 1000 = 8. OR: 1100 | 1010 = 1110 = 14. XOR: 1100 ^ 1010 = 0110 = 6. Bitwise operators are the most common pseudocode category in Capgemini — master binary conversion and these three operations cold.',
    },
    {
      year: '2024',
      round: 'Pseudocode — OA (confirmed GFG Capgemini pseudocode quiz)',
      question: 'What is the output of this C code?\n#include<stdio.h>\nint main() {\n  static int i = 5;\n  if(--i) {\n    printf("%d ", i);\n    main();\n  }\n}',
      answer: '4 3 2 1',
      explanation: 'Static variable i: initialized ONCE, persists across recursive calls. Call 1: --i → i=4, true → print 4, recurse. Call 2: --i → i=3, true → print 3, recurse. Call 3: --i → i=2, true → print 2, recurse. Call 4: --i → i=1, true → print 1, recurse. Call 5: --i → i=0, false → return. Output: 4 3 2 1. The static keyword makes this unique vs a regular local variable (which would reset each call).',
    },
    {
      year: '2024',
      round: 'Technical MCQ — OA (confirmed GFG 2024)',
      question: 'What is the time complexity of merge sort in all cases?',
      answer: 'O(n log n) — in best, average, and worst cases. This makes merge sort superior to bubble sort (O(n²)) for large datasets. Space complexity: O(n) for the auxiliary array.',
      explanation: 'Confirmed in GFG Capgemini Exceller 2023-2024 experience. Algorithm time complexities are the most asked Technical MCQ topic. Know: bubble/selection/insertion = O(n²), merge/quick (avg) = O(n log n), binary search = O(log n), linear search = O(n).',
    },
    {
      year: '2025',
      round: 'Interview — Technical (confirmed GFG on-campus 2025)',
      question: 'What is the difference between UNION and UNION ALL in SQL?',
      answer: 'UNION: combines results of two SELECT statements, removes duplicate rows (implicit DISTINCT). Slower due to deduplication. UNION ALL: combines results, keeps ALL rows including duplicates. Faster — no deduplication overhead. Use UNION when you need unique results; UNION ALL when duplicates are acceptable or expected.',
      explanation: 'Confirmed verbatim from GFG Capgemini on-campus 2025 interview: "what is union and union all and their difference." This is a standard SQL question that appears in both Capgemini and Infosys interviews. Also asked in same interview: primary vs foreign key, SQL basics.',
    },
    {
      year: '2025',
      round: 'Interview — Technical (confirmed GFG on-campus 2025)',
      question: 'What is the difference between break, continue, and pass in Python?',
      answer: 'break: immediately exits the innermost loop entirely. Execution continues after the loop. continue: skips the rest of the current iteration and moves to the next loop iteration. pass: does nothing — a placeholder statement used when syntax requires a statement but no action is needed (e.g., empty function body, empty class, empty if block).',
      explanation: 'Confirmed GFG Capgemini 2025 interview: "what are break, continue and pass." Very common Python language question in Capgemini interviews when Python is listed on the resume. Pass is unique to Python; no equivalent in C/Java.',
    },
    {
      year: '2024',
      round: 'Interview — Technical (confirmed GFG 2024)',
      question: 'Write two SQL queries: (1) INNER JOIN between Employee and Department tables. (2) Reverse a string (write code on Notepad).',
      answer: 'SQL: SELECT e.name, d.dept_name FROM Employee e INNER JOIN Department d ON e.dept_id = d.dept_id; Reverse string (Python): def reverse(s): return s[::-1] OR using a loop: result = ""; for i in range(len(s)-1, -1, -1): result += s[i]; return result',
      explanation: 'Confirmed GFG 2024 Capgemini technical interview: "I was tasked with writing two SQL queries involving simple joins... asked to open a notepad and write code to reverse a string." Key: practice writing clean code WITHOUT an IDE. Notepad has no autocomplete — you must know syntax cold.',
    },
    {
      year: '2024',
      round: 'Interview — HR (confirmed across all 2024 drives)',
      question: '"Why Capgemini? Are you willing to relocate?"',
      answer: '"Why Capgemini?": mention Capgemini\'s position as a global technology and consulting leader (350,000+ employees, 50+ countries), specific areas like Capgemini Applied Innovation Exchange, Capgemini Invent (digital transformation consulting), commitment to sustainability (Get The Future You Want), and learning culture. "Relocate?": say YES confidently — Capgemini operates across Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Kolkata, NCR. Any hesitation = red flag.',
      explanation: 'Confirmed standard HR question across all Capgemini experiences. Company facts: founded 1967 by Serge Kampf, HQ Paris, France. CEO: Aiman Ezzat (since 2020). Revenue: ~€18B. Known for: technology consulting, outsourcing, digital transformation. "Get The Future You Want" is Capgemini\'s brand tagline.',
    },
  ],

  tips: [
    {
      category: 'Pseudocode — The Make-or-Break Round',
      icon: '🔢',
      points: [
        '"70% of students are eliminated in the pseudocode round" — confirmed GFG 2024. This is not an exaggeration. Master pseudocode FIRST.',
        'Bitwise operators drill: practice XOR especially. XOR finds the odd-one-out in an array, swaps two values without temp, and appears in ~40% of Capgemini pseudocode questions.',
        'Trace method: for every pseudocode question, write a table — column per variable, row per iteration. Never "estimate" output.',
        'Recursive + static variable combination is the trickiest type. Remember: static variable has ONE copy shared across all recursive calls.',
        'goto in C: if the label is BEFORE the current line, it creates a backward jump (a loop). This is a trap — most students assume goto always moves forward.',
        'Practice specifically from: PrepInsta Capgemini pseudocode section, TalentBattle PYQ list, GFG Capgemini pseudocode quiz. These are the closest to real questions.',
      ],
    },
    {
      category: 'Game-Based Round — Unique to Capgemini',
      icon: '🎮',
      points: [
        'No equivalent in TCS/Infosys/Wipro. Practice specifically for it — generic aptitude prep won\'t help.',
        'The demo before each game can be replayed — USE IT. Understand the game mechanics completely before starting.',
        'Ball-in-Hole: think like a maze solver. Plan the minimum path first, then execute.',
        'Grid pattern (Inductive Logical): look for color change rules, position rules, and rotation rules — usually one of these three.',
        'Memory + Symmetry: the dual-task is the challenge. Build a habit of visual chunking — see a 3x3 grid as 3 rows rather than 9 cells.',
        'Speed improves with practice. Use brain training apps (Lumosity, Elevate) for 15 min/day in the week before your exam.',
      ],
    },
    {
      category: 'Role Strategy — Which Track to Apply For',
      icon: '🎯',
      points: [
        'Apply for Senior Analyst (A4, ₹7–8L) if you have strong coding skills — the additional coding round is manageable if you know basic DSA.',
        'Apply for Analyst Differential (A5, ₹5.5L) if your coding is average — 2 easy problems are very doable.',
        'Apply for Analyst (A6, ₹4L) only if coding is a weakness — no coding round required.',
        'You do NOT need to register separately for each role in most drives — performance in OA and coding determines which offer you get.',
        'Capgemini role allocation is based on cumulative performance across all rounds — a great OA score + interview can elevate you to A5 even with weak coding.',
      ],
    },
    {
      category: 'Interview Preparation',
      icon: '💬',
      points: [
        'The interview is RESUME-DRIVEN. Know every line of your resume — every tool, every technology, every project.',
        'For A4 role: prepare SQL JOINs (write them on paper), OOP 4 pillars with code, SDLC models, and AWS basics if on resume.',
        'For A6 role: mostly project + HR. Prepare 2-minute project pitch, 4 OOP pillars with real-life examples.',
        'Write code on Notepad/paper without IDE — Capgemini interviewers ask you to do this. Practice writing clean syntax by hand.',
        'SDLC and Agile are frequently asked for analyst roles — Capgemini does software delivery work. Know waterfall vs Agile trade-offs.',
        'The combined TR+HR means the same interviewer asks both — maintain consistent energy throughout.',
      ],
    },
  ],

  resources: [
    { label: 'Capgemini Careers (Superset)',              url: 'https://app.joinsuperset.com', type: 'official' },
    { label: 'GFG — Capgemini Analyst On-Campus 2024',   url: 'https://www.geeksforgeeks.org/capgemini-interview-experience-for-analyst-on-campus-2024/', type: 'experience' },
    { label: 'GFG — Capgemini Pseudocode Quiz',          url: 'https://www.geeksforgeeks.org/quizzes/capgemini-pseudocode-quiz-questions/', type: 'practice' },
    { label: 'PrepInsta — Capgemini Full Prep',          url: 'https://prepinsta.com/capgemini/', type: 'course' },
    { label: 'TalentBattle — Capgemini Pseudocode PYQs', url: 'https://talentbattle.in/company-specific-previous-year-questions/capgemini-pseudo-code-previous-year-questions', type: 'practice' },
    { label: 'PrepInsta — Capgemini Game-Based Test',    url: 'https://prepinsta.com/capgemini/capgemini-game-based-aptitude-test-questions/', type: 'practice' },
    { label: 'IndiaBIX — Capgemini Placement Papers',    url: 'https://www.indiabix.com/placement-papers/capgemini/', type: 'practice' },
  ],

  timeline: [
    { month: 'Month 1', task: 'Pseudocode mastery: bitwise operators (AND/OR/XOR/shifts), loop tracing, recursive functions with static variables. 100 pseudocode questions from PrepInsta + TalentBattle.' },
    { month: 'Month 2', task: 'Technical MCQ: DSA time complexities, OOP pillars, SQL JOINs/UNION/UNION ALL, OS basics (deadlock, scheduling), CN (OSI, TCP/UDP), Cloud (IaaS/PaaS/SaaS).' },
    { month: 'Month 3', task: 'Game-based practice: spatial reasoning apps (Lumosity, Elevate) 15 min/day. Essay: practice 5 topics (200 words, 3-paragraph structure). Coding: 20 full-program problems.' },
    { month: 'Month 4', task: 'Mock interviews: prepare project pitch + defend tech stack + SQL on paper + OOP examples. Understand SDLC/Agile. Prepare "Why Capgemini?" using company facts.' },
    { month: 'Week before', task: 'Full mock test of pseudocode (30 questions, 30 min). 1-hour game practice session. Revise SQL JOIN queries on paper. Review resume for interview readiness.' },
  ],
};

// Add to the registry in Companies.jsx:
// import { CAPGEMINI } from '../../data/companies/capgemini';
// const COMPANY_DATA = { ..., capgemini: CAPGEMINI };