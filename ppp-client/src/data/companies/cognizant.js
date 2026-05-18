export const COGNIZANT = {
  id: 'cognizant',
  name: 'Cognizant',
  logo: 'CTS',
  color: '#0033A0',
  tagline: 'American MNC, India\'s top-5 IT employer — cluster-based hiring, Communication Assessment is the hidden filter, NO service bond',
  role: 'GenC (₹4.01 LPA) / GenC Elevate (₹5.4 LPA) / GenC Next (₹6.75 LPA)',
  ctc: 'GenC: ₹4.01 LPA | GenC Elevate/Pro: ₹5.4 LPA | GenC Next: ₹6.75 LPA | No service bond',
  bond: 'NO service bond — Cognizant explicitly states "We flourish on trust." Confirmed across all official drives.',
  difficulty: 'Medium',
  eligibility: {
    cgpa: '60% throughout (10th, 12th, Diploma, UG, PG). No rounding off — 59.9% is explicitly NOT accepted. No standing arrears at time of joining.',
    branches: ['CSE', 'IT', 'ECE', 'EEE', 'EIE', 'Mech', 'Civil', 'MCA', 'All branches — EXCEPT Leather Technology, Food Technology, Fashion Technology'],
    gaps: 'Max 2-year education gap allowed',
    attempts: 'Must use personal email ID unchanged throughout the entire process (from registration to FTE onboarding)',
  },

  // ── ROLE & CLUSTER GUIDE ──────────────────────────────────────────────────────
  // Cognizant GenC has 3–4 roles (name varies slightly by drive/year):
  //
  // GenC (₹4.01 LPA): Foundational skills. Basic aptitude + communication OA.
  //   Interview: 10–20 min, very basic CS questions.
  //
  // GenC Elevate / GenC Pro (₹5.4 LPA): Intermediate technical proficiency.
  //   Interview: 30–45 min, moderate technical + scenario-based.
  //
  // GenC Next (₹6.75 LPA): Most advanced. Full-stack coding + in-depth technical.
  //   Interview: ~1 hour, live coding on IDE, deep OOP/SQL/Cloud.
  //
  // Role is NOT chosen post-OA — you REGISTER for a skill cluster at signup:
  //   Cluster 1: Java, ANSI SQL, HTML, CSS, JavaScript (85% Java & SQL questions)
  //   Cluster 2: Python, ANSI SQL, Cloud Fundamentals (85% Python & SQL questions)
  //   Cluster 3: C#, SQL, HTML, CSS, JavaScript (for Digital Experience lead)
  // Final role (GenC / Elevate / Next) depends on OA + interview performance.
  //
  // Platform: Superset (registration) → MSB/HackerRank/AMCAT (OA) → Superset (interview)
  // ────────────────────────────────────────────────────────────────────────────

  rounds: [
    {
      name: 'Round 1A — Communication Assessment',
      type: 'online',
      duration: '~30 min',
      platform: 'AI-based communication platform (Mettl / AMCAT Versant-style)',
      sections: [
        {
          name: 'English Communication (AI-graded)',
          questions: 3,
          time: '30 min',
          topics: [
            'Section 1 — Reading & Grammar: Read AI-presented passages; answer comprehension questions. Focus on grammar clarity.',
            'Section 2 — Comprehension & Listening: AI reads a passage/story; answer related questions. Tests listening accuracy.',
            'Section 3 — Speaking: Speak on a given topic for 30–60 seconds. AI evaluates pronunciation, vocabulary, fluency, absence of fillers.',
          ],
        },
      ],
      tips: [
        'Communication Assessment is an ELIMINATION round — confirmed across multiple Cognizant drives. Many candidates skip preparing for this and get eliminated here.',
        'The AI scorer is sensitive to fillers ("umm", "like", "you know") — practice speaking without them.',
        'For speaking section: structure your answer as intro → 2 points → conclusion in 40–50 seconds.',
        'Use a noise-cancelling headset in a silent room. Background noise = lower score.',
        'Clarity > vocabulary. Speak at a measured pace. Mispronounced words with good clarity score better than fast mumbling.',
        'Practice using tools like ELSA Speak (pronunciation), or record yourself and listen back.',
        'Some drives: Communication round comes BEFORE aptitude (elimination filter). Others: after aptitude. Verify with your drive notification.',
      ],
    },
    {
      name: 'Round 1B — Aptitude & Technical Assessment',
      type: 'online',
      duration: '90–100 min (GenC) | 3 hours (GenC Next)',
      platform: 'AMCAT (GenC basic) / MSB / HackerRank (GenC Next)',
      sections: [
        {
          name: 'Numerical Ability',
          questions: 25,
          time: '35 min',
          topics: [
            'Percentages, Profit & Loss',
            'Time, Speed & Distance',
            'Time & Work / Pipes & Cisterns',
            'Simple & Compound Interest',
            'Data Interpretation (tables, bar graphs)',
            'Ratio & Proportion',
            'Probability',
            'Number Series',
          ],
        },
        {
          name: 'Verbal Ability',
          questions: 20,
          time: '20 min',
          topics: [
            'Reading Comprehension (1–2 passages)',
            'Sentence Completion / Word Completion',
            'Error Identification',
            'Synonyms & Antonyms',
            'Para-jumbles',
          ],
        },
        {
          name: 'Reasoning Ability',
          questions: 35,
          time: '45 min',
          topics: [
            'Word patterns & Letter Series',
            'Seating Arrangements (linear, circular)',
            'Blood Relations',
            'Coding-Decoding',
            'Logical Deductions',
            'Data Sufficiency',
            'Non-verbal: pattern recognition',
          ],
        },
        {
          name: 'Technical MCQ (GenC Next — cluster-specific)',
          questions: 20,
          time: '25 min',
          topics: [
            'Cluster 1: Java output prediction, HTML/CSS behavior, JavaScript syntax, OOP concepts',
            'Cluster 2: Python output, data types, list/dict operations, Cloud IaaS/PaaS/SaaS',
            'Common: DBMS (normalization, keys, joins), OS basics, DSA time complexity',
            'SQL: join types, GROUP BY, HAVING, subqueries',
          ],
        },
        {
          name: 'Coding Section (GenC Next)',
          questions: 4,
          time: '~60 min',
          topics: [
            'Easy: Array/String basics (count even integers, reverse, palindrome)',
            'Medium: DSA — sorting implementation, linked list operations, tree traversal',
            'Hard: DP or graph problem (1 question)',
            'SQL: 2 queries on an ER-diagram — JOIN queries, nested queries, aggregation',
          ],
        },
      ],
      tips: [
        'GenC basic: 3 sections (Numerical 25Q/35min, Verbal 20Q/20min, Reasoning 35Q/45min) = 80 questions / ~100 min. AMCAT platform.',
        'GenC Next: 3-hour exhaustive test — MCQs + 4 coding + SQL queries + sometimes debugging. MSB/HackerRank platform.',
        'Each section has HIDDEN internal cutoffs — confirmed GFG on-campus experience. Failing one section = eliminated even with high overall score.',
        'Reasoning section (35 questions, 45 min) is most time-pressured — 1.3 min/question. Do seating arrangements last.',
        'For GenC Next: complete AT LEAST 1 coding question fully + 1 SQL query to have a safe shot at interview shortlisting (confirmed GFG advice).',
        'No negative marking across all sections — attempt everything.',
        'English section tip: complete RC passages within 5 minutes total — read question first, scan passage for answer.',
        'SQL tip: for the ER-diagram section, understand the schema fully before writing queries. A wrong JOIN fails all dependent questions.',
      ],
    },
    {
      name: 'Round 2 — Technical Interview',
      type: 'interview',
      duration: 'GenC: 10–20 min | GenC Elevate: 30–45 min | GenC Next: ~1 hour',
      platform: 'Superset platform (built-in IDE for live coding) — virtual interview',
      sections: [],
      tips: [
        'Interview depth scales directly with role: GenC is basic CS questions, GenC Next is intense live coding + deep OOP/SQL/Cloud.',
        'Superset platform has a BUILT-IN IDE for coding + SQL. You can run and execute code live during the interview.',
        'Confirmed GenC Next interview format (GFG 2024, selected): 2 interviewers (1 in-person, 1 online). Live coding (sorting, array problems). OOP all pillars with code. SQL — JOINs, constraints, all key types, group by, truncate vs delete. Python — datatypes, operators (all 6 types), file handling modes, list vs tuple, list comprehension, swapcase().',
        'Confirmed interview questions (GFG GenC category 2024): Why is Java widely used vs Python/C++/JS? strictfp keyword. Exception handling in Java. Object class purpose. Why interfaces over abstract classes. SQL: SQL vs MySQL, inner join query, platforms using SQL.',
        'Confirmed GenC Next (GFG Dec 2024, C# cluster): Count even integers in array (live code). OOP: Polymorphism + Inheritance with types. APIs and front-end technologies. SQL tasks in IDE. Cloud: IaaS/PaaS/SaaS with examples.',
        'Confirmed GenC Next (GFG Jan 2025, Python+Cloud): Rate yourself on Python, SQL, Cloud 1-5. Python built-in data structures. list vs tuple. list comprehension. Polymorphism: overriding vs overloading. SQL: table vs view, primary vs foreign key, WHERE vs GROUP BY. Cloud: types of virtualization, containers, scale-up vs scale-out. Cloud model examples.',
        'Code sorting with no algorithm specified — interviewer wants you to write and explain any working sort live (confirmed GFG on-campus).',
        'Write code inheritance example — "write a program using class and inheritance" (confirmed GFG GenC Next interview).',
        'Resume = interview script. Every technology listed will be questioned in depth. "Avoid mentioning unnecessary details — even a single tech stack you\'re unfamiliar with can lead to rejection" (confirmed GFG Digital Nurture experience).',
        'No service bond to confirm in this round — unlike TCS/Wipro/Infosys.',
      ],
    },
    {
      name: 'Round 3 — HR Round',
      type: 'interview',
      duration: '10–15 min',
      platform: 'Superset platform (virtual)',
      sections: [],
      tips: [
        'HR round primarily does DOCUMENT VERIFICATION (Aadhaar card, PAN card screenshots — confirmed GFG experience).',
        'Standard questions: introduce yourself, strengths/weaknesses, why Cognizant, relocation willingness, foreign language knowledge.',
        'Some campus drives: NO separate HR round (confirmed GFG on-campus). TR and HR combined or HR skipped for some profiles.',
        '"Which technology you don\'t want as role?" — answer with confidence that you\'re open to any technology (confirmed GFG 2024 exact question).',
        '"Are you able to relocate?" — say YES. Cognizant offices: Chennai, Bengaluru, Hyderabad, Pune, Kolkata, Coimbatore, Kochi, Bhubaneswar, Indore.',
        'Cognizant DOES NOT have a service bond — say this confidently if asked: "Yes, I appreciate that Cognizant operates without a service bond."',
      ],
    },
    {
      name: 'Round 4 — Profile Upgradation Test (Optional)',
      type: 'online',
      duration: '30–45 min',
      platform: 'Superset',
      sections: [],
      tips: [
        'Optional — only offered to top performers who scored well across all rounds.',
        'Allows upgrade from GenC → GenC Elevate or GenC Elevate → GenC Next (higher salary).',
        'Tests additional technical depth on your chosen skill cluster.',
        'If you receive this link, take it seriously — it\'s a free salary upgrade opportunity.',
      ],
    },
  ],

  syllabus: {
    technical: [
      {
        area: 'Java (Cluster 1 — primary)',
        topics: [
          'OOP all 4 pillars: Encapsulation, Inheritance (single/multilevel/multiple via interface), Polymorphism (overloading vs overriding), Abstraction (abstract class vs interface)',
          'Why interfaces preferred over abstract classes — confirmed interview question',
          'Access modifiers: public, private, protected, default — what each allows',
          'Method overloading: same name, different parameters (compile-time polymorphism)',
          'Multithreading: Thread class vs Runnable interface, lifecycle states, synchronized keyword',
          'strictfp keyword: ensures floating-point calculations are platform-independent — confirmed interview',
          'Exception handling: try-catch-finally, checked vs unchecked exceptions, throw vs throws',
          'Object class: root of Java class hierarchy. Methods: equals(), hashCode(), toString(), getClass()',
          'Why Java over C++/Python: platform independence (JVM), garbage collection, no pointers, OOP-first',
          'Java output prediction: instanceof, string pool, == vs equals() for strings, static blocks',
        ],
      },
      {
        area: 'Python (Cluster 2 — primary)',
        topics: [
          'Built-in data structures: list, tuple, set, dict — differences, mutability, use cases',
          'List vs Tuple: list is mutable (can change), tuple is immutable (faster, hashable)',
          'List comprehension: [expr for item in iterable if condition] — write examples',
          'All 6 operator types in Python: arithmetic, relational, logical, bitwise, assignment, membership/identity',
          'File handling: open() modes — r (read), w (write), a (append), rb, wb. Functions: read(), readline(), readlines()',
          'swapcase(): converts uppercase to lowercase and vice versa — confirmed interview question',
          'Polymorphism in Python: duck typing + method overriding (Python has no method overloading natively)',
          'Dictionary operations: get(), keys(), values(), items(), update()',
          'Print unique values from a list: use set() or manual check — confirmed interview coding task',
          'Count occurrences of strings: use Counter from collections or manual dict — confirmed interview',
        ],
      },
      {
        area: 'SQL (Both clusters — high weight)',
        topics: [
          'JOINs: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, SELF JOIN — write all from memory',
          'Self-join use case: employee table — find employees with same manager',
          'UNION vs UNION ALL — difference (duplicates), performance',
          'Primary key vs Foreign key — confirmed multiple interviews',
          'All constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT',
          'TRUNCATE vs DELETE: TRUNCATE removes all rows (DDL, faster, no WHERE), DELETE removes specific rows (DML, can rollback)',
          'GROUP BY vs HAVING vs WHERE — execution order: WHERE → GROUP BY → HAVING',
          'Indexes: clustered vs non-clustered — confirmed GFG interview',
          'Table vs View — confirmed interview. View: virtual table from SELECT query. No physical storage.',
          'Normalization: 1NF/2NF/3NF — confirmed OA topic',
          'SQL vs MySQL: SQL is language, MySQL is RDBMS using SQL — confirmed GFG interview',
          'ER-diagram queries: read a schema, write JOIN + nested queries from it — key GenC Next OA skill',
          'Write: count students from India in foreign universities, employees per department, second highest salary',
        ],
      },
      {
        area: 'Cloud Computing (Cluster 2 / GenC Next)',
        topics: [
          'Cloud models: IaaS (EC2, VMs), PaaS (Heroku, App Engine), SaaS (Gmail, Salesforce)',
          'Virtualization types: server virtualization (VMs), container virtualization (Docker), storage, network',
          'Containers vs VMs: containers share OS kernel (lightweight, faster), VMs have full OS (heavier)',
          'Scale-up (vertical): add more power to existing machine (CPU/RAM). Scale-out (horizontal): add more machines',
          'Cloud benefits: on-demand, scalability, pay-as-you-go, disaster recovery, global reach',
          'Public vs Private vs Hybrid vs Multi-cloud',
        ],
      },
      {
        area: 'DSA & CS Fundamentals (OA + Interview)',
        topics: [
          'Time complexity: O(n), O(log n), O(n log n), O(n²) — identify for common algorithms',
          'Array operations: reverse, find max/min/second-largest, count even integers',
          'Sorting: bubble, selection, insertion (O(n²)), merge, quick (O(n log n))',
          'Linked list: traversal, reversal, find middle',
          'Trees: BST insert/search, inorder/preorder/postorder traversal',
          'OS: deadlock conditions, process vs thread, scheduling',
          'DBMS: normalization, ACID properties',
        ],
      },
      {
        area: 'HTML/CSS/JavaScript (Cluster 1/3)',
        topics: [
          'HTML: semantic tags (header, nav, article, footer), form elements, DOCTYPE',
          'CSS: box model (margin/border/padding/content), selectors, flexbox basics',
          'JavaScript: var vs let vs const, arrow functions, closures, promises',
          'DOM manipulation: getElementById, querySelector, addEventListener',
          'APIs: what is REST API, JSON format, HTTP methods (GET/POST/PUT/DELETE)',
        ],
      },
    ],
    coding: [
      'Count even integers in an array — confirmed GenC Next interview live coding (C# cluster)',
      'Sort an array (any algorithm, explain logic) — confirmed GenC Next interview live coding',
      'Write a class with inheritance (specify multilevel) — confirmed GenC Next interview',
      'Print unique values from a list of strings — confirmed Python interview coding task',
      'Create dictionary with count of each string — confirmed Python interview coding task',
      'Write RIGHT JOIN on two tables live in SQL IDE — confirmed on-campus interview',
      'Find number of students from India in foreign universities — confirmed SQL query interview',
      'Reverse a number, palindrome check, FizzBuzz — standard GenC OA easy problems',
      '4 DSA problems (easy→hard) in OA: arrays, strings, DP, graphs — GenC Next 3-hour assessment',
    ],
    aptitude: [
      'Numerical (25Q/35min): Percentages, T&W, TSD, SI/CI, Data Interpretation, Ratio, Probability',
      'Verbal (20Q/20min): RC passages (read question first), sentence completion, error identification',
      'Reasoning (35Q/45min): letter series, seating arrangements, blood relations, coding-decoding',
      'No negative marking — attempt all questions.',
      'Coding-decoding example (confirmed CodeQuotient): PARIS in code language → QBSJT (each letter shifted +1). Apply same rule to decode/encode other words.',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'GenC Next OA — Aptitude (confirmed CodeQuotient + PrepInsta)',
      question: 'In a certain code language, PARIS is written as QBSJT. How would DELHI be written?',
      answer: 'EFMIJ',
      explanation: 'Each letter is shifted +1 in the alphabet: P→Q, A→B, R→S, I→J, S→T. Apply same rule: D→E, E→F, L→M, H→I, I→J → EFMIJ. Coding-decoding is a standard Cognizant reasoning question type. Always identify the rule first (shift, reverse alphabet, mirror) before applying.',
    },
    {
      year: '2024',
      round: 'GenC Next OA — Technical MCQ (confirmed GFG on-campus)',
      question: 'What is the time complexity of binary search? And what is the condition for it to work?',
      answer: 'O(log n) time, O(1) space (iterative). Condition: the array must be SORTED. Binary search halves the search space at each step — hence logarithmic. For an unsorted array, use linear search O(n).',
      explanation: 'Time complexity is the most asked Technical MCQ topic in Cognizant OA. Confirmed from GFG on-campus GenC Next experience. Common follow-up: "What is binary search\'s worst case?" — still O(log n) because even in worst case (element not found), log n steps are needed.',
    },
    {
      year: '2024',
      round: 'GenC Next OA — SQL Section (confirmed GFG on-campus)',
      question: 'Given an ER-diagram with Student(student_id, name, country) and University(uni_id, name, location), write a SQL query to find the number of students from India enrolled in foreign (non-India) universities.',
      answer: "SELECT COUNT(s.student_id) FROM Student s INNER JOIN Enrollment e ON s.student_id = e.student_id INNER JOIN University u ON e.uni_id = u.uni_id WHERE s.country = 'India' AND u.location != 'India';",
      explanation: 'Confirmed GFG GenC Next on-campus interview: "Write a query to find the number of students from India enrolled in foreign universities." The key: multi-table JOIN + two WHERE conditions. Always understand the schema from the ER-diagram before writing — identify the bridge table (Enrollment) that connects Student and University.',
    },
    {
      year: '2024',
      round: 'GenC Next Technical Interview — Java Cluster (confirmed GFG 2024)',
      question: 'Explain multithreading in Java. What is method overloading? How does it work? Explain access modifiers.',
      answer: 'Multithreading: Java supports concurrent execution of multiple threads. Implement via Thread class (extend Thread, override run()) or Runnable interface (implement run(), pass to Thread constructor). Method overloading: same method name, different parameter types/count — resolved at compile time (static polymorphism). Access modifiers: public (accessible everywhere), private (class only), protected (class + subclasses + same package), default (same package only).',
      explanation: 'Confirmed verbatim from GFG Cognizant GenC Next Interview 2024 Java Cluster: "They asked about OOPS concepts with example, Multithreading, What is method overloading? How does it work? Explain access modifiers." Interviewers often give Java code snippets with errors — know common Java pitfalls.',
    },
    {
      year: '2024',
      round: 'GenC Next Technical Interview — Java Cluster (confirmed GFG 2024)',
      question: 'Why are interfaces preferred over abstract classes in Java? What is the purpose of the Object class? What is strictfp?',
      answer: 'Interfaces preferred: Java doesn\'t support multiple inheritance with classes, but a class CAN implement multiple interfaces → more flexible design. Also, interfaces force complete contract adherence. Object class: root of ALL Java class hierarchy. Every class implicitly extends Object. Key methods: equals(), hashCode(), toString(), getClass(), wait(), notify(). strictfp: keyword that ensures floating-point operations follow IEEE 754 standard consistently across all platforms, making results portable.',
      explanation: 'Confirmed GFG Cognizant GenC category interview 2024: "Why interfaces are preferred over abstract classes. The purpose of the Object class. strictfp keyword." These are deeper Java questions — asked only in GenC Next/GenC Java cluster interviews, not in basic GenC.',
    },
    {
      year: '2024',
      round: 'GenC Next Technical Interview — Python+Cloud Cluster (confirmed GFG Jan 2025)',
      question: 'What is the difference between a list and a tuple? Define list comprehension. What are all 6 operator types in Python?',
      answer: 'List vs Tuple: List is mutable (can add/remove/change elements), tuple is immutable (fixed after creation). Tuple is faster and hashable (can be dict key). List comprehension: concise way to create lists — [x*2 for x in range(5) if x%2==0] creates [0, 4, 8]. 6 operator types: (1) Arithmetic (+,-,*,/,%,**,//), (2) Relational/Comparison (==,!=,>,<,>=,<=), (3) Logical (and, or, not), (4) Bitwise (&,|,^,~,<<,>>), (5) Assignment (=,+=,-=,*=,/=), (6) Membership/Identity (in, not in, is, is not).',
      explanation: 'Confirmed verbatim GFG Cognizant GenC Next Jan 2025 (Python cluster): "list vs tuple, list comprehension, operators in py (relational, bitwise, logical, assignment... total 6 types)." The "total 6" phrasing matches exactly what was asked. Also asked: file handling modes (r/w/a/rb/wb), swapcase() function.',
    },
    {
      year: '2024',
      round: 'GenC Next Technical Interview — SQL (confirmed GFG on-campus 2024)',
      question: 'What is the difference between TRUNCATE and DELETE? What is clustered vs non-clustered index? Perform a RIGHT JOIN live in the IDE.',
      answer: 'TRUNCATE: DDL command, removes ALL rows, auto-commits (cannot rollback), resets identity/auto-increment, faster. DELETE: DML command, removes specific rows (with WHERE), can rollback in transaction, does not reset auto-increment, slower for full table. Clustered index: physically sorts data rows by index key — only ONE per table (usually primary key). Non-clustered index: separate structure with pointers to data rows — multiple allowed, slower read but faster for specific queries.',
      explanation: 'Confirmed GFG Cognizant GenC Next on-campus: "Truncate vs delete, Clustered vs non-clustered indexing... I was asked to perform Right Join on video conferencing platform with IDE provided." The live SQL IDE aspect is unique to Cognizant — practice writing SQL queries without autocomplete.',
    },
    {
      year: '2024',
      round: 'GenC Next Technical Interview — Cloud (confirmed GFG Jan 2025)',
      question: 'Explain scale-up vs scale-out. Explain containers in server virtualization. What is the difference between scale-up and scale-out?',
      answer: 'Scale-up (Vertical scaling): add more resources to an EXISTING machine (more CPU, RAM, storage). Limited by hardware ceiling. Simpler but expensive. Scale-out (Horizontal scaling): add MORE machines/instances to distribute load. More resilient (no single point of failure). Used by cloud at massive scale. Containers: lightweight virtualization that shares the HOST OS kernel (unlike VMs which have their own OS). Docker containers are isolated environments for apps — faster startup, smaller size, more portable.',
      explanation: 'Confirmed GFG Cognizant GenC Next interview Jan 2025 (Python+Cloud cluster): "Differentiate between scale-up and scale-out. Explain containers in server virtualization." Cloud questions appear only in Cloud cluster interviews — if you choose Cluster 2, prepare cloud topics as thoroughly as Python.',
    },
    {
      year: '2024',
      round: 'Technical Interview — GenC category (confirmed GFG 2024)',
      question: '"Which technology do you not want to work with at Cognizant?" and "What new technology are you currently learning?"',
      answer: '"Technology I don\'t want": Answer confidently that you\'re open to any technology — "As an IT professional, I believe adapting to new technologies is essential for growth. I\'m confident I can learn any technology Cognizant requires." "New technology": cite something SPECIFIC you actually know or are learning (cybersecurity, cloud, AI/ML) — whatever is on your resume. Do not bluff.',
      explanation: 'Confirmed verbatim GFG Cognizant GenC 2024 interview: "Which technology you don\'t want as role in the Company?" and follow-up "What new technology are you learning?" If you say cybersecurity, expect follow-up questions on it. Only mention technologies you can actually discuss.',
    },
    {
      year: '2024',
      round: 'OA — Coding Section GenC Next (confirmed multiple GFG experiences)',
      question: 'Count the even integers in an array. Input: array of N integers. Output: count of even numbers.',
      answer: 'Simple loop: count = 0; for each element, if element % 2 == 0, increment count. Return count. Java: int count = 0; for(int i=0; i<arr.length; i++) { if(arr[i]%2 == 0) count++; } Python: count = sum(1 for x in arr if x%2 == 0)',
      explanation: 'Confirmed as live interview coding question (GFG GenC Next C# cluster 2024: "I was given a simple problem: Count the even integers in an array"). Also appears in OA as the easy-level coding problem. Interviewers assess code readability and explanation — explain your logic while writing.',
    },
    {
      year: '2024',
      round: 'Technical Interview — GenC Next (confirmed GFG on-campus)',
      question: 'Write a program using class and inheritance. Interviewer asks: which type of inheritance did you use?',
      answer: 'Example of multilevel inheritance: class Animal { void eat() { print("eating"); } } class Dog extends Animal { void bark() { print("barking"); } } class Puppy extends Dog { void weep() { print("weeping"); } } Puppy p = new Puppy(); p.eat(); p.bark(); p.weep(); This is MULTILEVEL inheritance (Puppy → Dog → Animal). Each class inherits from the one above it.',
      explanation: 'Confirmed GFG Cognizant GenC Next interview: "He given one situation to write program using class and inheritance and he asked which inheritance u used? (multilevel)." Prepare all inheritance types: single (A→B), multilevel (A→B→C), hierarchical (A→B, A→C), multiple (via interfaces in Java).',
    },
  ],

  tips: [
    {
      category: 'Understanding the GenC Ecosystem',
      icon: '🗺️',
      points: [
        'The skill CLUSTER you choose during Superset registration determines your entire interview — questions, language, and role eligibility. Choose wisely.',
        'Cluster 1 (Java, SQL, HTML/CSS/JS) is the most popular and has the most resources available for preparation.',
        'Cluster 2 (Python, SQL, Cloud) is ideal if you\'re strong in Python and have done any cloud coursework.',
        'GenC vs GenC Next is NOT about registering separately — it\'s about PERFORMANCE. High OA + strong interview = GenC Next offer.',
        'Shortlisting ratio for interview: 1:3 for GenC Next, 3:1 for GenC Elevate (confirmed GFG). For every 1 GenC Next interview slot, 3 GenC Elevate slots are given.',
        'No service bond = Cognizant is rare among service companies. You can leave after joining without penalty.',
      ],
    },
    {
      category: 'Communication Assessment — The Silent Killer',
      icon: '🎙️',
      points: [
        'Most students prepare only for aptitude and coding and walk into the Communication round unprepared. It\'s an elimination round.',
        'AI scoring is unforgiving about fillers. Record yourself answering questions and count how many times you say "umm", "like", "basically".',
        'The speaking section topic is random and general — practice a template: "Introduction → Point 1 with example → Point 2 → Conclusion" in 40–50 seconds.',
        'The listening/comprehension section requires focused attention. In the 5 seconds before a passage plays, clear your mind completely.',
        'Practice before exam day — don\'t do it for the first time during the actual assessment.',
      ],
    },
    {
      category: 'OA Strategy',
      icon: '📊',
      points: [
        'Reasoning section has the most questions (35) in the least proportional time. Do seating arrangements LAST — they take 3–5 min each.',
        'GenC Next 3-hour OA: pace yourself strictly. Time exhaustion is the main difficulty (confirmed GFG). Set a per-section limit and stick to it.',
        'For coding in OA: attempt the easy problem completely (10 min), then one SQL query. Even partial completion of harder problems adds score.',
        'SQL ER-diagram section: always read the entire schema before writing a single line. Understand table relationships, foreign keys, and data types.',
        'GenC Next OA has hidden internal cutoffs per section. Score well in ALL sections — a 0 in any section can eliminate you.',
      ],
    },
    {
      category: 'Interview — Depth vs Breadth',
      icon: '💻',
      points: [
        'GenC Next interview is a REAL technical deep-dive (~1 hour). Not project-focused like Accenture — be ready for concept + live coding.',
        'The Superset IDE lets you run code live. Practice coding in an unfamiliar browser-based IDE without autocomplete.',
        'SQL is asked in almost EVERY GenC Next interview — write all JOIN types on paper until they\'re automatic.',
        'Python cluster: ALL 6 operator types are asked. Memorize: arithmetic, relational, logical, bitwise, assignment, membership/identity.',
        '"Rate yourself 1-5 on Python/SQL/Cloud" — whatever you say, the interviewer will ask depth proportional to your rating. Say 3-4, not 5 (overconfidence trap), not 1-2 (low credibility).',
        'Keep resume honest. "Avoid mentioning unnecessary details — even a single unfamiliar tech stack can lead to rejection" (confirmed GFG Digital Nurture 2024).',
      ],
    },
    {
      category: 'Company Profile for HR Round',
      icon: '🏢',
      points: [
        'Cognizant facts: Founded 1994 (as Dun & Bradstreet Satyam Software), HQ Teaneck, NJ, USA. CEO: Ravi Kumar S (since 2023). ~350,000 employees. Revenue ~$19B. Fortune 200 company.',
        '"Why Cognizant?": mention the no-service-bond culture (trust-based), co-sponsored higher education (Cognizant offers M.Tech sponsorship), Digital Honors program (accelerated career path), training in cutting-edge tech (GenC training is 3–6 months).',
        'GenC training: ~3-month internship with stipend (₹15,000/month typically) before full-time offer. If you don\'t meet performance bar during training, offer can be revoked — take training seriously.',
        'Cognizant locations for freshers: Chennai (largest), Bengaluru, Hyderabad, Pune, Kolkata, Coimbatore, Kochi, Bhubaneswar, Indore. You cannot choose your location — assigned based on business need.',
      ],
    },
  ],

  resources: [
    { label: 'Cognizant Careers (Superset)',                  url: 'https://app.joinsuperset.com', type: 'official' },
    { label: 'GFG — GenC Next Java Cluster 2024',            url: 'https://www.geeksforgeeks.org/cognizant-genc-next-interview-experience-2024-java-cluster/', type: 'experience' },
    { label: 'GFG — GenC Next Selected 2024-25',             url: 'https://www.geeksforgeeks.org/cognizant-genc-next-interview-experience-selected-2024-25/', type: 'experience' },
    { label: 'GFG — GenC category Interview 2024',           url: 'https://www.geeksforgeeks.org/cognizant-genc-2024-interview-experience/', type: 'experience' },
    { label: 'PrepInsta — Cognizant GenC Full Course',        url: 'https://prepinsta.com/cognizant-genc-next/', type: 'course' },
    { label: 'PlacementPrep.io — Cognizant OA Syllabus',     url: 'https://www.placementpreparation.io/cognizant-genc-next/aptitude-assessment/', type: 'practice' },
    { label: 'TalentBattle — Cognizant Syllabus & Pattern',  url: 'https://talentbattle.in/cognizant/Gen-C-syllabus-pattern', type: 'practice' },
    { label: 'InterviewBit — GenC Interview Questions',       url: 'https://www.interviewbit.com/genc-interview-questions/', type: 'practice' },
  ],

  timeline: [
    { month: 'Month 1', task: 'Communication skills: daily 10-min speaking practice (ELSA Speak / record yourself). Aptitude: 80 questions/day — Numerical, Verbal, Reasoning. Focus on reasoning patterns.' },
    { month: 'Month 2', task: 'Cluster prep: Java (OOP all 4 pillars + multithreading + exceptions) OR Python (data structures, operators, file handling, list comprehension). SQL: all JOIN types, write 10 queries daily.' },
    { month: 'Month 3', task: 'GenC Next OA prep: practice 3-hour timed mock test. ER-diagram SQL practice. DSA coding (arrays, sorting, linked list). Cloud: IaaS/PaaS/SaaS, containers, scaling.' },
    { month: 'Month 4', task: 'Mock interviews: live code in browser IDE (no autocomplete). Practice explaining code while writing. Superset platform orientation. Resume cleanup — remove anything you can\'t explain.' },
    { month: 'Week before', task: 'Revise all SQL query types on paper. Practice "rate yourself 1-5" responses with depth. Prepare "Why Cognizant?", relocation answer, "which tech you don\'t want" response.' },
  ],
};

// Add to the registry in Companies.jsx:
// import { COGNIZANT } from '../../data/companies/cognizant';
// const COMPANY_DATA = { tcs: TCS, google: GOOGLE, microsoft: MICROSOFT, amazon: AMAZON, zoho: ZOHO, infosys: INFOSYS, wipro: WIPRO, embedur: EMBEDUR, accenture: ACCENTURE, capgemini: CAPGEMINI, cognizant: COGNIZANT };