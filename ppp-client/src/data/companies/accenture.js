export const ACCENTURE = {
  id: 'accenture',
  name: 'Accenture',
  logo: 'Ac',
  color: '#A100FF',
  tagline: "World's 3rd largest IT services company — bulk campus hire, friendly process, communication skills weigh heavily alongside coding",
  role: 'Associate Software Engineer (ASE) / Advanced Associate Software Engineer (AASE) / Packaged App Developer Associate (PADA)',
  ctc: 'ASE: ₹3.5–4.5 LPA | AASE: ₹6.5–8 LPA | No bond/service agreement',
  bond: 'No service bond — confirmed across multiple candidate experiences',
  difficulty: 'Easy–Medium',
  eligibility: {
    cgpa: '65% / 6.5 CGPA throughout (10th, 12th, UG). Some drives accept 60% / 6.0 CGPA — verify per drive. No active backlogs.',
    branches: ['CSE', 'IT', 'ECE', 'EEE', 'Mech', 'Civil', 'MCA', 'All branches — Accenture is non-discriminatory on branch'],
    gaps: 'Max 1 year education gap between 10th and graduation',
    attempts: 'Must wait 3 months before reapplying if you missed or failed an Accenture process',
  },

  // ── ROLE GUIDE ────────────────────────────────────────────────────────────────
  // ASE (Associate Software Engineer): ₹3.5–4.5 LPA
  //   Standard entry-level. Service, maintenance, support projects.
  //   Most candidates are placed here.
  //
  // AASE (Advanced Associate Software Engineer): ₹6.5–8 LPA
  //   Higher technical bar. Top OA performers get this. Same process as ASE.
  //   Final role allocation based on cumulative score across all rounds.
  //
  // PADA (Packaged App Developer Associate): SAP/Oracle/ServiceNow domain
  //   Sometimes offered as a separate track on campus.
  //
  // Note: Accenture changed the Cognitive Assessment for 2026 batch —
  // the traditional Verbal/Reasoning/Numerical sections are now replaced
  // with Game-Based Questions. Technical Assessment (Pseudocode, MS Office,
  // Networking+Cloud) and Coding remain unchanged.
  // ────────────────────────────────────────────────────────────────────────────

  rounds: [
    {
      name: 'Round 1 — Cognitive & Technical Assessment',
      type: 'online',
      duration: '90 min',
      platform: 'Accenture Secure Browser / HirePro (campus-specific)',
      sections: [
        {
          name: 'Cognitive Assessment — English Ability',
          questions: 17,
          time: '~15 min (shared 90 min pool)',
          topics: [
            'Reading Comprehension (1–2 passages)',
            'Sentence Correction / Error Identification',
            'Fill in the Blanks (grammar)',
            'Para-jumbles / Sentence Rearrangement',
            'Synonyms & Antonyms',
            'Prepositions, Articles, Tenses',
          ],
        },
        {
          name: 'Cognitive Assessment — Critical Reasoning & Problem Solving',
          questions: 18,
          time: '~20 min',
          topics: [
            'Logical deductions — statement & conclusions',
            'Seating arrangements (linear, circular)',
            'Blood relations',
            'Coding-Decoding',
            'Series completion (number, letter)',
            'Data sufficiency',
            'Puzzle solving',
          ],
        },
        {
          name: 'Cognitive Assessment — Abstract Reasoning',
          questions: 15,
          time: '~15 min',
          topics: [
            'Pattern recognition in image sequences',
            'Odd one out (visual patterns)',
            'Matrix completion (find missing piece)',
            'Figure rotation and mirror images',
            'Series of shapes — identify next',
          ],
        },
        {
          name: 'Technical Assessment — Common Applications & MS Office',
          questions: 12,
          time: '~12 min',
          topics: [
            'MS Word: shortcuts (Ctrl+Z, Ctrl+S, Ctrl+B, F7 for spellcheck)',
            'MS Excel: VLOOKUP, SUMIF, pivot table concepts, cell referencing ($A$1 vs A1)',
            'MS PowerPoint: slide transitions, slide master, presentation shortcuts',
            'MS Outlook: email management, rules, calendar basics',
            'Command Prompt basics: cd, dir, mkdir, ipconfig',
            'Basic file operations: copy/cut/paste shortcuts, properties',
          ],
        },
        {
          name: 'Technical Assessment — Pseudocode',
          questions: 18,
          time: '~18 min',
          topics: [
            'Trace output of pseudocode with loops (for, while, do-while)',
            'Pseudocode with arrays — find max, min, sum',
            'Nested loops — trace exact output step by step',
            'Bitwise operators — AND, OR, XOR, left/right shift in pseudocode',
            'Functions with return values — track return through calls',
            'Recursive pseudocode — factorial, Fibonacci trace',
            'Array manipulation — reversal, sorting traces',
            'String operations — length, substring, concatenation in pseudocode',
          ],
        },
        {
          name: 'Technical Assessment — Networking, Security & Cloud',
          questions: 10,
          time: '~10 min',
          topics: [
            'OSI model — layer names, protocols at each layer',
            'TCP vs UDP — key differences',
            'IP addressing — IPv4 classes (A: 0–127, B: 128–191, C: 192–223)',
            'DNS — purpose, how domain name resolves to IP',
            'Firewall — purpose, types (packet filtering, stateful, proxy)',
            'Encryption basics — symmetric vs asymmetric, SSL/TLS, HTTPS',
            'Cloud computing — IaaS/PaaS/SaaS definitions',
            'Public vs Private vs Hybrid cloud',
            'Cloud providers: AWS, Azure, GCP — key services',
            'Network security: DDoS, phishing, man-in-the-middle attacks',
          ],
        },
      ],
      tips: [
        'SECTIONAL CUTOFF applies to all 6 sections independently — confirmed by multiple GFG and PrepInsta sources. Failing one section = elimination regardless of total score.',
        'You CAN switch between sections (confirmed GFG on-campus experience 2024). Unlike TCS NQT, sections are not time-locked individually — use the shared 90-minute pool flexibly.',
        'No quantitative aptitude questions in current pattern (confirmed GFG 2024). No T&W, TSD, percentages — focus instead on English, Reasoning, and Abstract.',
        'Abstract Reasoning: the most visual section. Requires pattern recognition, NOT memorization. Practice with diagrammatic reasoning tests.',
        'MS Office section: most candidates underestimate this. It can be the difference between qualifying and not. Know keyboard shortcuts cold.',
        'Pseudocode section: language-independent logic tracing. Trace each line mentally like a computer. Bitwise operators (XOR especially) appear regularly.',
        'Networking+Cloud: basic conceptual questions. Not deep — know OSI layers, TCP vs UDP, IaaS/PaaS/SaaS, firewall definition.',
        'Results announced the same day (often within minutes of OA completion). 60–70% of students get eliminated in Round 1.',
        'PAN card is MANDATORY to register for the exam. Without it, you cannot attempt.',
      ],
    },
    {
      name: 'Round 2 — Coding Assessment',
      type: 'coding',
      duration: '45 min',
      platform: 'Accenture proprietary coding platform',
      sections: [
        {
          name: 'Coding Problems',
          questions: 2,
          time: '45 min',
          topics: [
            'Array manipulation (second largest, sum of even/odd, reverse, duplicates)',
            'String operations (reverse words, palindrome check, anagram)',
            'Mathematical (simple interest, leap year, reverse a number, count 1s in binary)',
            'Basic patterns (FizzBuzz, number patterns)',
            'Greedy or simple logic problems (easy-medium level)',
          ],
        },
      ],
      tips: [
        'Need at least 1 complete solution (all test cases passing) + 1 partial to clear this round.',
        'You write the ENTIRE program from scratch (including input/output) — not just a function. Practise writing full programs, not LeetCode-style function stubs.',
        'Languages: C, C++, Java, Python, .NET — choose what you know best.',
        'Confirmed 2024 coding questions: (1) Arun the bus conductor — print numbers in reverse order (basic number reversal). (2) Simple interest calculation for 3 years (given principal and rate). Both are Easy level.',
        'Coding platform has TWO panes: one for writing code, one for output. Test with custom inputs before final submission.',
        'Previous batch questions often REPEAT. Search "Accenture coding questions [current month] [year]" before your slot — many candidates share the exact questions.',
        'Time strategy: solve Easy question first in 10–12 min (complete AC), use remaining 33 min for Q2.',
        'Even a partially correct Q2 (some test cases passing) combined with a fully correct Q1 is enough to advance.',
        'If using Python: simple input/output handling matters. print() and input() must match the expected format exactly.',
      ],
    },
    {
      name: 'Round 3 — Communication Assessment',
      type: 'online',
      duration: '30 min (over 2–3 days after coding round)',
      platform: 'Accenture Communication Platform (AI-graded, microphone-based)',
      sections: [
        {
          name: 'Communication Evaluation',
          questions: 63,
          time: '30 min',
          topics: [
            'Reading (8 questions): Read sentences aloud with correct punctuation and intonation',
            'Repeat (16 questions): Hear a sentence, repeat it verbatim within 3 seconds',
            'Questions (24 questions): Hear a question, answer in 1–2 sentences (e.g. "Would you get water from a bottle or newspaper?")',
            'Sentence Builds (10 questions): Hear jumbled words, arrange into a grammatically correct sentence',
            'Story Retellings (3 questions): Hear a short story, retell it accurately within 30 seconds',
            'Open Questions (2 questions): Hear a topic, speak on it for 40 seconds',
          ],
        },
      ],
      tips: [
        'This round is NON-ELIMINATORY — it does not disqualify you. However, your score contributes to the final ASE vs AASE role allocation.',
        'Higher communication score → higher chance of AASE (₹6.5–8L). Lower score → ASE (₹3.5–4.5L).',
        'Must be completed within 2–3 days of receiving the link. Do NOT delay.',
        'Environment: quiet room, no background noise. AI-graded — background noise WILL lower your score.',
        'Microphone: test it beforehand. Use a headset with external mic for clearest recording.',
        'For "Reading" section: speak clearly, pause at commas, drop pitch at periods. Do NOT rush.',
        'For "Repeat" section: listen very carefully — you get only one attempt per sentence. Accuracy > Speed.',
        'For "Story Retellings": the key is capturing the main characters, what happened, and the outcome. You do NOT need to memorize word-for-word.',
        'For "Open Questions": structure your answer: opening statement → 1–2 supporting points → conclusion. 40 seconds is enough for 3–4 sentences.',
        'Watch YouTube videos specifically for "Accenture Versant test preparation" — the format is similar to Pearson Versant.',
      ],
    },
    {
      name: 'Round 4 — Interview (Technical + HR combined)',
      type: 'interview',
      duration: '7–20 min (confirmed across GFG 2024 experiences)',
      platform: 'Accenture HirePro interview platform (virtual)',
      sections: [],
      tips: [
        'Accenture interview is MUCH shorter than FAANG — confirmed 7 min to 20 min range from multiple 2024 GFG experiences. Do not be surprised.',
        'Most interviews: 1 interviewer (not 2 as some guides say). Panel of 2 occurs in some drives.',
        'PRIMARY FOCUS: project discussion + HR questions. Technical depth is LOW at ASE level.',
        'Confirmed question pattern (GFG 2024, repeated across multiple experiences): (1) Tell me about yourself, (2) Tell me about your best project, (3) Follow-up questions on project (tech stack, challenges, how you solved them, why MongoDB vs MySQL, etc.), (4) Why Accenture?, (5) Are you willing to relocate/work in shifts?',
        'Technical questions are asked ONLY if your resume mentions specific tech — "Why did you use MongoDB?" (confirmed GFG Oct 2024 for MERN stack project). Prepare to defend every technology on your resume.',
        'Some drives: NO technical questions at all (confirmed GFG Jun 2024: "no technical questions were asked"). Purely project + HR.',
        'Some drives: basic OOP questions (encapsulation, polymorphism, runtime polymorphism) + 1 simple coding problem (bubble sort, sum of series) — confirmed GFG 2023.',
        'Key interview tip: "Pay close attention to what you are saying as the next question can be asked based on what you have said" — confirmed GFG advice.',
        'Final role (ASE or AASE) is determined by CUMULATIVE score from all 4 rounds — not just the interview.',
        'Accenture uses HirePro for virtual interviews — test your camera, mic, and the platform the day before.',
      ],
    },
  ],

  syllabus: {
    technical: [
      {
        area: 'OOP Concepts (if asked in interview)',
        topics: [
          'All 4 pillars: Encapsulation, Inheritance, Polymorphism, Abstraction — with real-world examples',
          'Runtime polymorphism (method overriding) — write code example',
          'Compile-time polymorphism (method overloading)',
          'Abstract class vs Interface — when to use which',
          'Difference between C++ and Java (pointers, multiple inheritance, memory management)',
          'Constructor types: default, parameterized, copy',
        ],
      },
      {
        area: 'DBMS & SQL (if asked)',
        topics: [
          'Keys: Primary, Foreign, Candidate, Super, Composite, Unique — differences',
          'INNER JOIN vs LEFT/RIGHT/FULL OUTER JOIN — write queries',
          'Normalization: BCNF (confirmed GFG most-asked question)',
          'ACID properties',
          'GROUP BY + HAVING vs WHERE',
          'Second highest salary query (standard SQL)',
        ],
      },
      {
        area: 'Networking & Cloud (OA focus)',
        topics: [
          'OSI 7 layers — Physical, Data Link, Network, Transport, Session, Presentation, Application',
          'TCP vs UDP — connection-oriented vs connectionless, reliability, use cases',
          'IPv4 classes: A (1–127), B (128–191), C (192–223), D (multicast), E (research)',
          'IaaS vs PaaS vs SaaS — know 2–3 examples of each',
          'AWS key services: EC2 (compute), S3 (storage), RDS (managed database), Lambda (serverless)',
          'Encryption: symmetric (AES — same key), asymmetric (RSA — public/private key pair)',
          'SSL/TLS: purpose, HTTPS uses TLS, certificate authority',
          'Firewall: filters traffic based on rules — packet filter vs stateful',
        ],
      },
      {
        area: 'Pseudocode (OA — Technical section)',
        topics: [
          'For loops with increment/decrement — trace exact printed values',
          'While loops with compound conditions — when does it terminate?',
          'Nested loops — track outer and inner counter values',
          'Bitwise XOR (A XOR A = 0, A XOR 0 = A), AND, OR in loop expressions',
          'Array pseudocode — find max/min, sum, reverse',
          'Function calls with return values — track return through call chain',
          'Simple recursive pseudocode — factorial(n) = n * factorial(n-1) trace',
        ],
      },
      {
        area: 'MS Office (OA — Technical section)',
        topics: [
          'Excel: VLOOKUP syntax, SUMIF, COUNTIF, absolute vs relative reference ($A$1 vs A1)',
          'Excel: What is a pivot table? When to use it?',
          'Word: Track Changes, Spell Check shortcut (F7), word count, headers/footers',
          'PowerPoint: Slide Master, animations vs transitions, presenter view shortcut (F5)',
          'Outlook: Create rule to filter emails, out-of-office auto-reply',
          'General shortcuts: Ctrl+Z (undo), Ctrl+Y (redo), Ctrl+F (find), Ctrl+H (replace)',
          'CMD basics: ipconfig (show IP), ping, tracert, netstat',
        ],
      },
    ],
    coding: [
      'Reverse a number (digit-by-digit using % 10 and /= 10) — confirmed real OA 2024',
      'Simple interest calculation (SI = P×R×T/100) — confirmed real OA 2024',
      'Palindrome number/string check — very common across drives',
      'Second largest element in array (without sorting) — confirmed frequent question',
      'Reverse words in a string (split, reverse list, rejoin)',
      'Sum of even and odd elements in array separately',
      'FizzBuzz (1–N: Fizz for 3, Buzz for 5, FizzBuzz for both)',
      'Count number of 1s in binary representation (sum of binary digits)',
      'Leap year check (div by 4, not 100, or div by 400)',
      'Rats and chocolates/food problem — array distribution logic (PrepInsta confirmed)',
      'Chocolate distribution — minimize difference between max and min of K chocolates',
    ],
    aptitude: [
      // Updated for 2025-2026 pattern: Cognitive section now Game-Based for newer batches
      // Traditional pattern (still used in many campus drives 2024): verbal + reasoning + numerical
      'English: error spotting, sentence correction, fill-in-the-blanks, para-jumbles, RC',
      'Critical Reasoning: statement-conclusion, seating arrangements, blood relations, coding-decoding',
      'Abstract Reasoning: visual patterns, shape series, matrix completion, odd one out',
      'Note: No quantitative aptitude (no T&W, TSD, percentages) in current Accenture OA pattern',
      'Note for 2026 batch: Cognitive section may be Game-Based (interactive problem-solving) — check your specific drive notification',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'Coding Assessment (confirmed verbatim, GFG + OnlineStudy4U)',
      question: 'Arun is a bus conductor. His ticket machine is printing numbers in reverse order due to a glitch. Write a program to print the correct reverse of a given number. Input: 320 → Output: "Number in reverse order: 23"',
      answer: 'Extract digits using % 10 and build reversed number using reverse = reverse*10 + digit. Continue while num > 0. Print result.',
      explanation: 'Confirmed real Accenture coding question (OnlineStudy4U PYQ 2024). Note: leading zeros are dropped (320 → 023 → 23). Edge case: negative numbers — handle by taking abs value and re-adding sign. This is Q1 (easy level).',
    },
    {
      year: '2024',
      round: 'Coding Assessment (confirmed verbatim, OnlineStudy4U PYQ)',
      question: 'Nikhil borrowed some amount from his friend for 3 years at a given rate of interest. Write a program to find the Simple Interest. Input: 2000 50 → Output: "Simple interest for 3 years: 3000". Input: 10000 10 → Output: "Simple interest for 3 years: 3000"',
      answer: 'SI = (P × R × T) / 100 where T = 3 (fixed). Read P and R as inputs. Print formatted output string.',
      explanation: 'Confirmed real Accenture OA coding Q2 (OnlineStudy4U 2024 PYQ archive). Extremely basic math. The trick is the exact output format — "Simple interest for 3 years: [value]" including the colon and spacing. Wrong format = wrong output = 0 score.',
    },
    {
      year: '2024',
      round: 'Coding Assessment (confirmed PrepInsta + multiple drives)',
      question: 'Print all palindrome numbers between two given integers. Input: upper limit U, lower limit L → Output: all palindromes from U to L.',
      answer: 'Iterate from L to U. For each number, reverse it (digit extraction) and check if reversed == original. If yes, print.',
      explanation: 'Confirmed across PrepInsta and multiple Accenture drive reports. The same logic as the reverse-number problem. Note: single-digit numbers are always palindromes. Time: O(n × d) where d = number of digits.',
    },
    {
      year: '2024',
      round: 'Coding Assessment (confirmed multiple sources)',
      question: 'Given an array of N integers, find the second largest element without using sorting. Return -1 if it doesn\'t exist. Example: [5, 3, 1, 9, 8] → 8',
      answer: 'Track two variables: largest and second_largest. Initialize both to -infinity. On each element: if > largest, update second_largest = largest, largest = element. Else if < largest and > second_largest, update second_largest. Return second_largest (or -1 if still -infinity).',
      explanation: 'Confirmed frequent Accenture coding question. Edge case: [5, 5, 5] — all same → return -1 (no distinct second largest). [5] — single element → return -1. This is O(n) time O(1) space.',
    },
    {
      year: '2024',
      round: 'Technical Assessment — Pseudocode (confirmed pattern)',
      question: 'What is the output of this pseudocode?\nINTEGER i = 1\nWHILE i <= 5 DO\n  IF i MOD 2 == 0 THEN\n    PRINT i * i\n  ELSE\n    PRINT i + 1\n  END IF\n  i = i + 1\nEND WHILE',
      answer: '2\n4\n4\n16\n6',
      explanation: 'Trace: i=1 (odd) → print 2; i=2 (even) → print 4; i=3 (odd) → print 4; i=4 (even) → print 16; i=5 (odd) → print 6. Pseudocode tracing is the most common Technical Assessment question type. Always trace step by step — don\'t "estimate" output.',
    },
    {
      year: '2024',
      round: 'Technical Assessment — Pseudocode (Bitwise, confirmed PrepInsta)',
      question: 'What is the output?\nINTEGER x = 5, y = 3\nINTEGER z = x XOR y\nPRINT z',
      answer: '6',
      explanation: '5 in binary = 0101. 3 in binary = 0011. XOR: 0101 XOR 0011 = 0110 = 6. Bitwise XOR questions appear in ~30% of Accenture pseudocode sections. Key rules: A XOR A = 0, A XOR 0 = A, XOR is commutative.',
    },
    {
      year: '2024',
      round: 'Technical Assessment — MS Office (confirmed PrepInsta)',
      question: 'In MS Excel, if cell A1 contains the formula =VLOOKUP(B1, $D$1:$E$10, 2, FALSE), what does the FALSE argument mean?',
      answer: 'FALSE means exact match — VLOOKUP will only return a result if it finds a value in the lookup column that exactly matches B1. If TRUE (or omitted), it returns an approximate match (requires sorted data).',
      explanation: 'VLOOKUP is the most tested MS Office function in Accenture OA. Syntax: =VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup]). The $D$1:$E$10 is an absolute reference ($ signs prevent it from changing when copied). Common question: "What does column_index 2 mean?" = return value from 2nd column of the lookup range.',
    },
    {
      year: '2024',
      round: 'Interview Round (confirmed GFG Oct 2024, MERN stack project)',
      question: '"Why did you choose MongoDB over a relational database like MySQL for your project?"',
      answer: 'MongoDB is a NoSQL document database — it stores data as JSON-like documents. I chose it for my project because: (1) my data structure was hierarchical and varied (not fixed schema), (2) it integrates naturally with Node.js and JSON APIs (MERN stack), (3) horizontal scaling (sharding) is simpler than in MySQL for high-volume reads. If I needed complex joins or transactions, MySQL would be better.',
      explanation: 'Confirmed Accenture interview question (GFG Oct 2024: "Why did you choose to use MongoDB in your project?" for MERN stack project). This illustrates the key Accenture interview rule: every technology on your resume is a potential interview question. Prepare a 1-minute justification for every tool/language/DB you used.',
    },
    {
      year: '2024',
      round: 'Interview Round (confirmed GFG 2024 — across multiple candidates)',
      question: '"Tell me about your project. What challenges did you face and how did you overcome them?"',
      answer: 'Structured answer: (1) 30-second project summary — what it does, who it\'s for, tech stack. (2) 1 specific challenge — be specific (e.g. "handling concurrent API requests caused race conditions"). (3) How you resolved it — show initiative and problem-solving (e.g. "I implemented request queuing using async/await"). (4) Outcome — what improved (e.g. "response time dropped from 800ms to 120ms").',
      explanation: 'The SINGLE most-asked Accenture interview question in all 2024 GFG experiences. "Prepare questions from your project thoroughly — most questions come from there" appears in almost every GFG experience report. Practice your project pitch until it\'s natural and under 3 minutes.',
    },
    {
      year: '2024',
      round: 'Interview Round — HR (confirmed across all 2024 experiences)',
      question: '"Why do you want to join Accenture? Are you willing to relocate and work in rotational shifts?"',
      answer: '"Why Accenture?": mention scale (120+ countries, Fortune 500 clients), specific recent work (Accenture AI, Accenture Cloud First, Accenture SynOps), training (Accenture Learning), culture of innovation. Keep it genuine — avoid generic "it\'s a reputed company." "Relocation/shifts": say YES confidently. Any hesitation here is a red flag.',
      explanation: '"Why Accenture?" and shift/relocation willingness are confirmed standard HR questions (GFG most-asked list, PrepInsta). Accenture has confirmed work at night shifts especially for US client projects. Say yes; you can negotiate later but saying no in interview = rejection.',
    },
    {
      year: '2023',
      round: 'Interview Round — Technical OOP (confirmed GFG 2023)',
      question: 'Explain runtime polymorphism in Java. Write a simple code example.',
      answer: 'Runtime polymorphism = method overriding. A parent class reference variable can hold a child class object, and when a method is called, the child\'s overridden version executes at runtime. Example: abstract class Animal { void makeSound() {} } class Dog extends Animal { void makeSound() { System.out.println("Woof"); } } class Cat extends Animal { void makeSound() { System.out.println("Meow"); } } Animal a = new Dog(); a.makeSound(); // prints "Woof" — Dog\'s version runs at runtime.',
      explanation: 'Confirmed Accenture interview OOP question (GFG 2023: "he asked some basic OOPs questions like fundamentals of oops and then he gave me a code to solve — runtime polymorphism"). For ASE level, basic OOP code is enough. AASE may get more depth.',
    },
    {
      year: '2024',
      round: 'Technical Assessment — Networking (confirmed OA pattern)',
      question: 'What is the difference between IaaS, PaaS, and SaaS? Give one example of each.',
      answer: 'IaaS (Infrastructure as a Service): provides virtualized computing infrastructure — servers, storage, networking. You manage OS and above. Example: AWS EC2, Azure VMs. PaaS (Platform as a Service): provides platform + runtime environment for developing/deploying apps. You manage only your app and data. Example: AWS Elastic Beanstalk, Google App Engine, Heroku. SaaS (Software as a Service): fully managed software delivered over internet. You use the app, manage nothing. Example: Gmail, Salesforce, Microsoft Office 365.',
      explanation: 'Confirmed as standard Accenture Networking+Cloud OA question (PrepInsta, PlacementPreparation.io syllabus). Memory hook: "IaaS = rent hardware, PaaS = rent platform, SaaS = rent software." This appears in nearly every Accenture Technical Assessment drive.',
    },
  ],

  tips: [
    {
      category: 'OA Strategy — Accenture-Specific',
      icon: '📊',
      points: [
        'You CAN switch between all 6 sections in the 90-minute window — use this strategically. Start with your strongest sections to build confidence and secure marks.',
        'Abstract Reasoning is the most surprising section for engineering students — practice diagrammatic reasoning specifically (not just number/letter series).',
        'MS Office section: most students lose easy marks here. Spend 2 hours specifically on Excel (VLOOKUP, SUMIF, $ referencing) and Word shortcuts before the exam.',
        'Pseudocode: never guess. Trace every line with a table (variable: value) on rough paper.',
        'No negative marking — attempt every question. Never leave blank.',
        'Cutoff ~75% overall + each section — confirmed GFG. Aim for 80%+ to be safe and maximize AASE chances.',
      ],
    },
    {
      category: 'Coding Round — Smart Approach',
      icon: '💻',
      points: [
        'You must write a COMPLETE program (input + processing + output), not just a function. Practice writing full programs on HackerRank rather than LeetCode-style functions.',
        'Output format is graded by an automated checker — match the expected format EXACTLY including spaces, capitalization, and punctuation.',
        'Previous batch questions repeat frequently. In the days before your exam, search for "Accenture coding questions [current month] 2024" — many people post the actual questions online.',
        'Solve Q1 (easy) completely in the first 12–15 minutes. Spend the rest on Q2.',
        'Python is the easiest to write quickly for this format. C++ gives more control for edge cases. Choose based on comfort.',
        'Before final submission: test with the provided sample input AND 2–3 custom edge cases (empty array, single element, all same values).',
      ],
    },
    {
      category: 'Communication Assessment — Often Ignored, Costs AASE',
      icon: '🎙️',
      points: [
        'Many students treat this as a formality. It directly determines whether you get ASE (₹3.5–4.5L) or AASE (₹6.5–8L) — a difference of ₹2–4L per year.',
        'The "Repeat" section is the hardest — you hear a sentence ONCE and must repeat it verbatim. Practice by listening to English podcasts and repeating sentences.',
        'For "Story Retellings": write down 3–4 keywords as the story plays, then use those to structure your retelling.',
        'Environment matters: the AI scorer is sensitive to background noise. Use a dedicated quiet space.',
        'Speak at a measured pace — not too fast (sounds nervous) and not too slow (sounds uncertain). Normal conversational pace is ideal.',
        'Watch 2–3 YouTube videos specifically for "Accenture Versant Communication Test preparation" before attempting.',
      ],
    },
    {
      category: 'Interview — Project is Everything',
      icon: '🤝',
      points: [
        'The Accenture interview is NOT a DSA round. It\'s a project discussion + HR round. Prepare your project pitch MORE than algorithms.',
        'For every technology on your resume: prepare a 60-second answer to "Why did you choose X?" and "What was the hardest part of using X?"',
        'Interview is 7–20 minutes. Keep your self-introduction under 90 seconds. Leave most time for project discussion.',
        '"Are you willing to relocate?" and "Are you okay with shifts?" — always say yes. These are go/no-go filters.',
        '"Why Accenture?" — mention specific: Accenture AI (GenAI investments), Accenture Cloud First (cloud transformation), 360° Value framework, training through Accenture Learning.',
        'Accenture uses HirePro platform for virtual interviews. Test your camera, mic, internet connection, and the HirePro app the day before.',
      ],
    },
    {
      category: 'ASE vs AASE — How Role Allocation Works',
      icon: '⭐',
      points: [
        'Both ASE and AASE candidates go through the SAME 4 rounds. Final role is determined by CUMULATIVE score across all rounds.',
        'Scoring higher in Cognitive OA + Coding + Communication Assessment → higher probability of AASE.',
        'AASE (₹6.5–8L) is 1.5–2× the salary of ASE (₹3.5–4.5L). Worth the extra preparation effort.',
        'Top performers (~10–15% of selected) typically get AASE. You don\'t apply for AASE separately.',
        'In some drives: interview performance also factors in — stronger technical depth increases AASE chances.',
        'Some batch-specific drives explicitly offer only ASE. Verify what roles are offered for your specific drive before appearing.',
      ],
    },
  ],

  resources: [
    { label: 'Accenture Careers Portal',                    url: 'https://www.accenture.com/in-en/careers', type: 'official' },
    { label: 'GFG — Accenture ASE On-Campus 2024',          url: 'https://www.geeksforgeeks.org/accenture-interview-experience-on-campus-2024-1/', type: 'experience' },
    { label: 'GFG — Accenture Most-Asked Interview Qs',     url: 'https://www.geeksforgeeks.org/accentures-most-asked-technical-interview-questions/', type: 'practice' },
    { label: 'PrepInsta — Accenture Full Prep',             url: 'https://prepinsta.com/accenture/', type: 'course' },
    { label: 'PlacementPrep.io — Accenture OA Syllabus',    url: 'https://www.placementpreparation.io/accenture/syllabus-and-test-pattern/', type: 'practice' },
    { label: 'IndiaBIX — Accenture Placement Papers',       url: 'https://www.indiabix.com/placement-papers/accenture/', type: 'practice' },
    { label: 'Medium — ASE/AASE 2024 Campus Experience',    url: 'https://medium.com/@leelarohith10/accenture-ase-aase-on-campus-2024-batch-placement-drive-experience-93d9912db6cc', type: 'experience' },
  ],

  timeline: [
    { month: 'Month 1', task: 'English ability (grammar rules, RC strategies), Critical Reasoning (syllogisms, seating arrangements), Abstract Reasoning (diagrammatic pattern practice). 50 questions/day.' },
    { month: 'Month 2', task: 'MS Office deep dive: Excel (VLOOKUP, SUMIF, pivot tables), Word/PPT shortcuts. Networking + Cloud: OSI model, IaaS/PaaS/SaaS, TCP vs UDP, encryption basics.' },
    { month: 'Month 3', task: 'Pseudocode tracing: 30+ practice questions with nested loops and bitwise operators. Coding: 20 full-program problems (complete I/O) in your preferred language.' },
    { month: 'Month 4', task: 'Mock full OA tests under 90-min time constraint. Communication assessment prep (Versant-style practice). Project pitch rehearsal (2-minute version, challenge version).' },
    { month: 'Week before', task: 'Search for current month\'s Accenture coding questions online. Prepare "Why Accenture?" and project defense. Test HirePro platform and microphone.' },
  ],
};

// Add to the registry in Companies.jsx:
// import { ACCENTURE } from '../../data/companies/accenture';
// const COMPANY_DATA = { tcs: TCS, google: GOOGLE, microsoft: MICROSOFT, amazon: AMAZON, zoho: ZOHO, infosys: INFOSYS, wipro: WIPRO, embedur: EMBEDUR, accenture: ACCENTURE };