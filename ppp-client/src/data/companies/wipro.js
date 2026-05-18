export const WIPRO = {
  id: 'wipro',
  name: 'Wipro',
  logo: 'W',
  color: '#341F6B',
  tagline: "India's #3 IT firm — beginner-friendly process, essay writing is the hidden filter, 30,000+ freshers hired annually",
  role: 'Project Engineer (Elite NTH) / Turbo Engineer / WILP Scholar Trainee',
  ctc: 'Project Engineer: ₹3.5–4.5 LPA | Turbo: ₹6–8 LPA | Service agreement: ₹75,000 penalty if you leave within 15 months',
  bond: '15 months service agreement — ₹75,000 penalty for early exit (confirmed in GFG interview experiences)',
  difficulty: 'Easy–Medium',
  eligibility: {
    cgpa: '60% / 6.0 CGPA throughout (10th, 12th, UG). One backlog allowed at assessment stage — must be cleared before joining. Max 3-year education gap.',
    branches: ['CSE', 'IT', 'ECE', 'EEE', 'Mech', 'Civil', 'All branches except Fashion Technology, Textile Engineering, Agriculture, Food Technology'],
    gaps: 'Max 3 years gap across entire academics. Open school/distance education allowed for 10th & 12th only.',
    attempts: 'Cannot reapply if participated in any Wipro process in the last 6 months',
  },

  // ── TRACK OVERVIEW ───────────────────────────────────────────────────────────
  // Wipro has 3 fresher hiring programs:
  //
  // 1. Elite NTH (National Talent Hunt) — ₹3.5–4.5 LPA — Project Engineer
  //    Most common track. All BE/BTech eligible.
  //    OA: 128 min — aptitude + essay + 2 coding questions on AMCAT
  //
  // 2. Turbo Hiring — ₹6–8 LPA — Turbo Engineer
  //    Premium track. Same OA as Elite but higher performance bar.
  //    Covers digital, data analytics, product engineering, architecture domains.
  //    Applied via campus drive or separately; same AMCAT platform.
  //
  // 3. WILP (Work Integrated Learning Program) — ₹3.4 LPA + M.Tech sponsorship
  //    For BCA/B.Sc graduates. Includes 5-year bond with M.Tech from BITS Pilani.
  //    Not covered in detail here — separate application.
  // ────────────────────────────────────────────────────────────────────────────

  rounds: [
    {
      name: 'Online Assessment — Wipro Elite NTH (AMCAT platform)',
      type: 'online',
      duration: '128 min total',
      platform: 'AMCAT (Aspiring Minds) — same platform for campus and off-campus',
      sections: [
        {
          name: 'Quantitative Aptitude',
          questions: 16,
          time: '16 min',
          topics: [
            'Percentages, Profit & Loss, Discount',
            'Time, Speed & Distance',
            'Time & Work / Pipes & Cisterns',
            'Simple & Compound Interest',
            'Ratio & Proportion / Averages',
            'Permutations & Combinations',
            'Probability',
            'Number Series',
            'HCF & LCM',
          ],
        },
        {
          name: 'Logical Reasoning',
          questions: 14,
          time: '14 min',
          topics: [
            'Coding-Decoding',
            'Series (Numeric & Pattern)',
            'Analogy & Visual Reasoning',
            'Data Sufficiency',
            'Data Interpretation',
            'Seating Arrangements',
            'Statements & Inferences',
            'Inequalities',
            'Blood Relations',
          ],
        },
        {
          name: 'Verbal Ability',
          questions: 22,
          time: '18 min',
          topics: [
            'Reading Comprehension (1–2 passages)',
            'Error Spotting / Sentence Correction',
            'Sentence Improvement',
            'Para-jumbles',
            'Fill in the Blanks (grammar)',
            'Synonyms & Antonyms',
            'Sentence Completion',
          ],
        },
        {
          name: 'Written Communication Test (Essay)',
          questions: 1,
          time: '20 min',
          topics: [
            'Current affairs / socio-economic topics',
            'Technology & society (AI impact, digital transformation)',
            'Personal scenarios ("describe a challenge you overcame")',
            'Opinion essays ("Is personal-professional balance important?")',
            '200–400 words required; grammar & vocabulary graded',
          ],
        },
        {
          name: 'Online Programming Test',
          questions: 2,
          time: '60 min',
          topics: [
            'Pattern printing (number/character patterns)',
            'Array operations (sum, search, reversal, distinct elements)',
            'String manipulation (palindrome, anagram, GCD string)',
            'Mathematical operations (GCD of array, HCF)',
            'Basic sorting (bubble sort implementation)',
            'Simple recursive problems',
          ],
        },
      ],
      tips: [
        'AMCAT has sectional time limits with NO ability to switch between sections. Once a section\'s timer ends, you move to the next automatically — even if you didn\'t finish.',
        'Each section also has an individual cutoff — scoring well overall but failing one section = elimination. The Verbal section catches many engineering students.',
        'Approximately 15–20% of candidates advance to interviews from the OA.',
        'Quantitative section: 1 min per question exactly. Solve T&W and Percentages first (easiest), leave Number Series for last.',
        'Logical section: 1 min per question. Coding-Decoding and Series are fastest. Data Arrangements (seating) take longest — do last.',
        'Essay section: the hidden filter. Many technically strong candidates get eliminated here. Write 250–300 words minimum. Structure: intro → 2–3 arguments → conclusion. No grammatical errors.',
        'Coding section: 2 problems in 60 min. Problems are EASY level — pattern printing and basic array operations are the most common. Language choice: Java, C, C++, or Python.',
        'AMCAT does not allow reviewing/changing answers after confirming them. Read carefully before clicking "Confirm".',
        'The Turbo track uses the same OA but requires a higher performance band. Top scorers are automatically considered for Turbo.',
      ],
    },
    {
      name: 'Business Discussion / Technical Interview',
      type: 'interview',
      duration: '30–45 min',
      platform: 'In-person (campus) / Video call (off-campus)',
      sections: [],
      tips: [
        'Wipro calls this "Business Discussion" instead of technical interview — it is both technical and HR combined for most freshers.',
        'Resume-driven: 60% of questions come from your resume. Know every line, every project, every technology you\'ve listed.',
        'Standard opening: "Tell me about yourself" → project explanation → follow-up technical questions on that project.',
        'OOP concepts are ALWAYS asked — explain all 4 pillars with real-world examples. Interviewers specifically ask for code examples.',
        'DBMS questions: Joins (INNER, LEFT, RIGHT) — be ready to write SQL queries. "What is a candidate key?", "Write a SELECT query with conditions."',
        'OS questions confirmed in 2024: "What is deadlock?", "What are the 4 conditions for deadlock?", "What is a semaphore? Difference between binary and counting semaphore."',
        'Coding may appear: level is easy — sorting algorithms (merge sort confirmed), string frequency count (which character appears most in a string — linked list approach was asked), basic array operations.',
        'Non-CSE branches: fewer technical questions, more focus on projects and basic concepts. Wipro explicitly hires all branches.',
        'Be frank if you don\'t know something. Wipro interviewers appreciate honesty over bluffing.',
        'Interviewers share insights about Wipro work culture at the end — ask about team culture or technology stacks to show genuine interest.',
      ],
    },
    {
      name: 'HR Round',
      type: 'interview',
      duration: '15–20 min',
      platform: 'In-person or video call (sometimes conducted via Skype/Teams with Bengaluru HQ)',
      sections: [],
      tips: [
        'HR round is mostly a formality if technical round went well — focus on communication and confidence.',
        'Standard questions: introduce yourself (keep it under 2 min, focus on technical background not family), why Wipro, strengths/weaknesses, 5-year plan, relocation willingness.',
        '"Why Wipro?" — mention: Spirit of Wipro values (integrity, respect, excellence), Wipro\'s digital transformation journey (Wipro FullStride Cloud), global client base, structured fresher training program.',
        'Service agreement question is ALWAYS asked: "Are you aware of the 15-month service agreement and ₹75,000 penalty?" — say yes confidently. Do not hesitate.',
        'HR may ask about hobbies: link them back to skills (reading → learning ability, sports → teamwork). Wipro noted in GFG 2024 experience: interviewer asked why hobbies aren\'t a career path — stay clear and confident.',
        'Salary: ₹3.5 LPA for Project Engineer is fixed. Turbo is ₹6 LPA. No negotiation for freshers.',
        'Results: Some drives announce results on-site, others via email within 1–2 weeks.',
      ],
    },
  ],

  syllabus: {
    technical: [
      {
        area: 'OOP Concepts (mandatory in every technical round)',
        topics: [
          'Class & Object with real-world examples (Car, Animal, BankAccount)',
          'Encapsulation — private data + public methods, why it\'s important',
          'Inheritance — types (single, multi-level, multiple in C++), "is-a" relationship',
          'Polymorphism — method overloading (compile-time) vs overriding (runtime) with code output',
          'Abstraction — abstract class vs interface, when to use each',
          'Constructor types: default, parameterized, copy',
          'Access specifiers: public, private, protected',
          'Static vs instance methods',
        ],
      },
      {
        area: 'DBMS & SQL',
        topics: [
          'INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN — write queries for each',
          'Keys: Primary, Foreign, Candidate, Composite',
          'Normalization: 1NF, 2NF, 3NF — identify violations and fix them',
          'SELECT with WHERE, GROUP BY, HAVING, ORDER BY — execution order matters',
          'Aggregate functions: SUM, COUNT, AVG, MAX, MIN',
          'Common interview queries: second highest salary, employees per department, find duplicates',
          'ACID properties: Atomicity, Consistency, Isolation, Durability',
          'Difference: DELETE vs TRUNCATE vs DROP',
        ],
      },
      {
        area: 'Operating Systems',
        topics: [
          'Deadlock: 4 necessary conditions (mutual exclusion, hold & wait, no preemption, circular wait)',
          'Deadlock prevention vs avoidance (Banker\'s algorithm concept)',
          'Semaphores: binary vs counting semaphore, use in process synchronization',
          'Process vs Thread — memory sharing differences',
          'CPU scheduling: FCFS, SJF, Round Robin — compute average waiting time',
          'Virtual memory, paging, page fault',
          'Context switching overhead',
        ],
      },
      {
        area: 'Computer Networks (basic)',
        topics: [
          'OSI model: all 7 layers and their function',
          'TCP vs UDP — key differences, use cases',
          'HTTP vs HTTPS',
          'IP addressing basics, DNS',
          'What is a socket (IP + Port)',
        ],
      },
      {
        area: 'Data Structures & Algorithms (OA + Interview)',
        topics: [
          'Arrays: reversal, find max/min, duplicates, rotation',
          'Strings: palindrome, anagram, frequency count, GCD of strings',
          'Linked List: traversal, reversal, find max frequency element',
          'Sorting: bubble sort (know implementation), merge sort (know concept)',
          'Pattern printing: all standard patterns (triangles, diamonds, number patterns)',
          'Mathematical: GCD/HCF of two numbers, GCD of array, prime number check',
        ],
      },
      {
        area: 'Essay Writing (OA — Written Communication Test)',
        topics: [
          'Technology topics: AI in healthcare, impact of social media, digital India',
          'Socio-economic: climate change, work from home culture, women in STEM',
          'Personal: describe a challenge you overcame, importance of work-life balance',
          'Opinion: "Is personal-professional balance important to be happy?"',
          'Structure: clear intro (1 para), 2 arguments with examples (2 paras), conclusion (1 para)',
          'Length: 250–350 words is the sweet spot. Below 200 words = automatic penalty.',
          'Grammar: no more than 3–5 errors. Spell-check mentally before submitting.',
        ],
      },
    ],
    coding: [
      'Pattern printing: all standard number/star/character patterns — most common Wipro OA problem type',
      'GCD of array of numbers — confirmed real OA question (AMCAT automata)',
      'Find distinct elements in an array — confirmed real OA question',
      'Palindrome check for a number/string — confirmed across multiple drives',
      'Reverse the second half of an array — confirmed OA question',
      'Print elements greater than previous element in array — confirmed multiple drives',
      'Mirror image of N×N matrix — confirmed real coding question',
      'Frequency count of characters in a string (which character appears most) — confirmed technical interview',
      'Simple sorting: bubble sort implementation — clean code with proper function',
    ],
    aptitude: [
      'Percentages: selling price from cost + profit%, profit = loss at two price points',
      'HCF/LCM: greatest number dividing multiple values leaving same remainder (HCF of differences)',
      'Time & Work: combined work rate, fraction of work per day',
      'Pipes & Cisterns: fill/empty rates, net rate calculation',
      'Six bells LCM problem type — confirmed GFG placement paper',
      'Time-Speed-Distance: trains crossing, relative speed',
      'Simple & Compound Interest: difference between SI and CI for 2 years',
      'Probability: basic events, dice and card problems',
      'Series: next number in arithmetic/geometric/mixed series',
      'Logical: seating arrangements (5–6 people in a row/circle), syllogisms',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'Online Assessment — Quantitative Aptitude (confirmed pattern)',
      question: 'Find the greatest number that will divide 355, 54, and 103 so as to leave the same remainder in each case.',
      answer: '7',
      explanation: 'Required number = HCF of |355–54|, |54–103|, |103–355| = HCF(301, 49, 252). 301 = 7×43; 49 = 7²; 252 = 7×36. HCF = 7. This is a classic "same remainder" problem — always take pairwise differences and find their HCF. Confirmed from GFG Wipro Placement Paper Set 1.',
    },
    {
      year: '2024',
      round: 'Online Assessment — Quantitative Aptitude (confirmed pattern)',
      question: 'Six bells commence tolling together and toll at intervals of 3, 6, 9, 12, 15, and 18 seconds respectively. In 60 minutes, how many times do they toll together (excluding the start)?',
      answer: '19',
      explanation: 'LCM of 3, 6, 9, 12, 15, 18 = 180 seconds = 3 minutes. In 60 minutes, they toll together 60/3 = 20 times. Excluding the initial toll at time 0: 20 – 1 = 19 times. Confirmed from GFG Wipro Placement Paper Set 1.',
    },
    {
      year: '2024',
      round: 'Online Assessment — Quantitative Aptitude (confirmed NTH PYQ)',
      question: 'The selling price of an item is ₹480. If the profit percent equals the cost price, what is the cost price?',
      answer: '₹200',
      explanation: 'Let CP = x. Profit% = x (given). So SP = CP × (1 + profit%/100) = x(1 + x/100) = 480. x + x²/100 = 480 → x² + 100x – 48000 = 0. Solving: x = (−100 + √(10000 + 192000))/2 = (−100 + 460)/2 = 200. Confirmed from Scribd Wipro NTH aptitude paper. Standard Wipro profit-loss variant.',
    },
    {
      year: '2024',
      round: 'Online Assessment — Coding (confirmed AMCAT automata pattern)',
      question: 'Find the distinct (unique) elements in a given array. Print all elements that appear exactly once, in order of first appearance. Input: size n, then n integers.',
      answer: 'Use a HashMap (or frequency array). First pass: count frequency of each element. Second pass: print elements with frequency = 1 in order.',
      explanation: 'Confirmed as a real Wipro AMCAT automata coding question (Studocu archive, multiple sources). O(n) time, O(n) space. Important: preserve insertion order for output. In C: use a parallel frequency array. In Java: use LinkedHashMap. Edge case: if all elements are duplicates, print nothing.',
    },
    {
      year: '2024',
      round: 'Online Assessment — Coding (confirmed AMCAT automata, multiple drives)',
      question: 'Given N and a starting number S, print the following diamond-like pattern:\nFor N=3, S=3:\n  3\n 44\n555\n 44\n  3',
      answer: 'Two nested loops. Upper half (i = 0 to N-1): print (N-1-i) spaces, then (i+1) copies of (S+i). Lower half (i = N-2 to 0): mirror of upper half. Track current number with a counter starting at S.',
      explanation: 'Pattern printing is the most common Wipro coding question category. This specific pattern (decreasing width up and down, incrementing number per row) appeared in confirmed AMCAT coding sessions. Always handle the space padding carefully — wrong spacing = wrong output = 0 score.',
    },
    {
      year: '2024',
      round: 'Online Assessment — Coding (confirmed across multiple 2024 drives)',
      question: 'Given an array of N integers, reverse only the second half of the array. Print the result. E.g. Input: [1, 2, 3, 4, 5, 6] → Output: [1, 2, 3, 6, 5, 4]',
      answer: 'Find mid = N/2. Use two pointers: left = mid, right = N-1. Swap arr[left] and arr[right], move pointers inward until they cross. Print the array.',
      explanation: 'Confirmed Wipro OA coding question from Studocu AMCAT solutions repository. Simple two-pointer in-place reversal. Edge case: handle odd-length arrays (mid = N/2 rounds down, leaving middle element unchanged).',
    },
    {
      year: '2024',
      round: 'Technical Interview — On-Campus (confirmed GFG experience Nov 2024)',
      question: 'What is an array? What is a structure? What is the difference between them?',
      answer: 'Array: a collection of elements of the SAME data type stored in contiguous memory, accessed by index. Structure: a collection of elements of DIFFERENT data types grouped under one name. Array: int arr[5]. Structure: struct Person { char name[20]; int age; float salary; }.',
      explanation: 'Confirmed question from Wipro off-campus GFG experience. Interviewer followed up: "Can a structure contain an array?" (Yes) and "Can a structure contain another structure?" (Yes — nested structs). These are depth-testing follow-ups to a simple opening question.',
    },
    {
      year: '2024',
      round: 'Technical Interview — On-Campus (confirmed GFG experience Nov 2024)',
      question: 'What is a candidate key? Write a SELECT query to find all employees earning more than the average salary.',
      answer: 'Candidate key: a minimal set of attributes that can uniquely identify a tuple in a relation. A table can have multiple candidate keys; one is chosen as the primary key. SQL: SELECT name, salary FROM Employee WHERE salary > (SELECT AVG(salary) FROM Employee);',
      explanation: 'Both questions confirmed from the same GFG Wipro off-campus interview experience. "Write 3 different queries" was the follow-up — prepare: JOIN query (e.g. employee + department), aggregate query (total salary by department), and a subquery.',
    },
    {
      year: '2024',
      round: 'Technical Interview — On-Campus (confirmed GFG set 7)',
      question: 'Find which character has the maximum frequency in a given string. Use a linked list approach.',
      answer: 'Create a linked list where each node stores a character and its count. Traverse the string; for each character, search the list — if found, increment count; else, add a new node. After full traversal, traverse the list to find the node with max count. Return that character.',
      explanation: 'Confirmed Wipro technical interview question (GFG set 7: "find which char repeated most in a string using linked list"). While a HashMap is more efficient O(n), the interviewer specifically wanted a linked list to test data structure implementation skills.',
    },
    {
      year: '2024',
      round: 'Technical Interview — On-Campus (confirmed GFG set 10)',
      question: 'What is a deadlock? What are the 4 necessary conditions for a deadlock? How can you prevent it?',
      answer: 'Deadlock: a situation where 2+ processes are stuck, each waiting for a resource held by another. 4 conditions (all must hold simultaneously): 1. Mutual Exclusion (resource non-shareable), 2. Hold & Wait (process holds and waits for more), 3. No Preemption (resource cannot be forcibly taken), 4. Circular Wait (P1 waits for P2, P2 waits for P1). Prevention: deny any one condition (e.g. impose a total order on resource acquisition to prevent circular wait).',
      explanation: 'Confirmed Wipro technical interview question from GFG set 10 (pooled campus, West Bengal colleges). Interviewer then asked about semaphores: "What is the difference between binary and counting semaphores?" Binary = 0 or 1 (mutex), Counting = non-negative integer (controls access to N resources).',
    },
    {
      year: '2023',
      round: 'Online Assessment — Coding (confirmed multiple drives)',
      question: 'Given an array of N integers, print all elements that are greater than their immediately preceding element. E.g. Input: [2, -3, -4, 5, 9, 7, 8] → Output: 2 5 9 8',
      answer: 'Single O(n) pass. Always print arr[0]. For i > 0, print arr[i] if arr[i] > arr[i-1].',
      explanation: 'Confirmed Wipro coding round question (same as Zoho Round 2 pattern). First element is always included since it has no predecessor. Clean implementation expected — interviewer looks for correct handling of the first element edge case.',
    },
    {
      year: '2023',
      round: 'Online Assessment — Coding (confirmed AMCAT)',
      question: 'Compute GCD of all elements in an array. E.g. Input: [12, 8, 4] → Output: 4',
      answer: 'Use Euclidean algorithm. result = arr[0]. For each remaining element: result = GCD(result, arr[i]). GCD(a, b) = GCD(b, a%b) until b == 0, then return a.',
      explanation: 'Confirmed Wipro AMCAT coding question (GFG set 13 on-campus + Quora: "GCD of an array" was Q2 in the coding round). The Euclidean algorithm is O(log(min(a,b))). Total: O(n × log(max_element)). Interviewers sometimes ask to code recursive vs iterative GCD.',
    },
    {
      year: '2023',
      round: 'HR Interview — All Drives (confirmed pattern)',
      question: '"Are you aware of the 15-month service agreement? If you leave before 15 months, you would have to pay ₹75,000. Are you okay with this?"',
      answer: 'Yes, I\'m fully aware of the service agreement and I\'m comfortable committing to it. I\'m looking for a stable long-term opportunity, and Wipro\'s training and project exposure make the 15-month commitment a worthwhile investment in my career.',
      explanation: 'Confirmed asked in every Wipro HR round (GFG set 10, off-campus experiences). This is NOT optional to answer — HR will not move forward until you explicitly confirm. Any hesitation is a red flag. Some drives mention 12 months in the offer letter — the 15-month verbal statement in HR may differ; always verify your actual offer letter.',
    },
  ],

  tips: [
    {
      category: 'Choosing Your Track',
      icon: '🗺️',
      points: [
        'Project Engineer (Elite NTH, ₹3.5L): standard entry-level role. Service projects, maintenance, support. Volume track — Wipro hires 30,000+ freshers this way annually.',
        'Turbo Engineer (₹6–8L): same OA, higher cutoff. Focuses on digital transformation, data analytics, cloud, product engineering. Top scorers in the OA are automatically considered. Mention "Turbo" when registering if the option is available.',
        'WILP (₹3.4L + M.Tech): for BCA/B.Sc graduates. 5-year bond includes M.Tech from BITS Pilani or similar. Strong career path but long commitment.',
        'If your target is Turbo, prepare the OA at 90th percentile standard — the same 128-minute test but with a much higher cutoff score.',
        'Both tracks have the same interview process (Business Discussion + HR) — only the OA score differentiates at shortlisting stage.',
      ],
    },
    {
      category: 'OA Strategy — Section by Section',
      icon: '📊',
      points: [
        'Quantitative (16 questions, 16 min): exactly 1 min/question. Start with Percentages, T&W, Ratios (quickest). End with Number Series (slowest).',
        'Logical (14 questions, 14 min): 1 min/question. Coding-Decoding and Series are fastest. Do Data Arrangements last — they take 3–4 min each.',
        'Verbal (22 questions, 18 min): ~50 sec/question. RC passages — scan questions first, find answers in passage without reading the full text. Grammar questions are usually fast.',
        'Essay (1 topic, 20 min): DO NOT rush this. Write at least 250 words. Structure is everything. Avoid slang, contractions, and spelling errors. The essay is an elimination round — many technically strong candidates fail here.',
        'Coding (2 questions, 60 min): 30 min each. Problems are EASY. If you see a pattern printing question: handle spacing carefully, compile mentally before typing. If you see an array problem: confirm input format by checking sample I/O.',
        'NO ability to skip between sections or review answers after confirming — AMCAT is linear. Never confirm an answer unless you\'re certain.',
      ],
    },
    {
      category: 'Essay Writing — The Underestimated Filter',
      icon: '✍️',
      points: [
        'Essay is graded on: vocabulary (varied word choice), structure (clear paragraphs), grammar accuracy (fewer than 5 errors), and content relevance.',
        'Template structure: Paragraph 1 — introduce the topic and your stance (2–3 sentences). Paragraph 2 — first argument with example. Paragraph 3 — second argument or counterpoint. Paragraph 4 — conclusion with forward-looking statement.',
        'Practice 10+ essay topics before the exam. Common topics from 2023–2024: "Impact of AI on jobs", "Work from home culture: pros and cons", "Importance of work-life balance", "Is technology making us less social?"',
        'Avoid: bullet points, starting sentences with "I", word repetition, informal language like "gonna" or "stuff".',
        'Safe openers: "In today\'s rapidly evolving world...", "The advent of [topic] has brought significant changes...", "It is widely acknowledged that..."',
        'Wipro uses automated essay scoring software (AI-graded). Short essays (<150 words) auto-fail. Grammatically correct writing scores higher even if arguments are simpler.',
      ],
    },
    {
      category: 'Technical Interview Prep',
      icon: '💻',
      points: [
        'Wipro technical interviews are the EASIEST of all service companies — but students still fail by not knowing their OWN resume projects.',
        'Rule: if it\'s on your resume, you must answer 5 min of follow-up on it. Remove anything you cannot defend.',
        'OOP: prepare to write Java/C++ code for runtime polymorphism on paper. Method overloading vs overriding is always asked.',
        'SQL: write JOIN queries on a whiteboard/paper confidently. Practice: employee-department JOIN, find employees with salary above average, GROUP BY with HAVING.',
        'OS: deadlock conditions are asked in nearly every Wipro technical interview. Know all 4, with prevention strategy.',
        'For non-CSE candidates: Wipro interviewers reduce technical depth. Prepare 1 OOP concept, 2–3 SQL queries, and your project tech stack.',
        'Wipro values communication over raw technical depth at the fresher level. Speak confidently and clearly — "I don\'t know X, but I do know Y which is related" is acceptable.',
      ],
    },
    {
      category: 'Company Context & HR',
      icon: '🏢',
      points: [
        'Know Wipro basics for HR round: Founded 1945 as Western India Vegetable Products Limited by M.H. Hasham Premji. Current CEO: Thierry Delaporte (since 2020). HQ: Bengaluru. ~240,000+ employees globally.',
        '"Spirit of Wipro" = Wipro\'s core values: be passionate about clients\' success, treat every person with respect, be globally responsible, unyielding integrity.',
        'Key Wipro products/initiatives to mention: Wipro FullStride Cloud (cloud transformation), Wipro HOLMES (AI & automation), Capco (financial services arm), Wipro Lab45 (innovation hub).',
        '"Why Wipro?" strong answer: mention the structured Wipro ProSkill training (internal upskilling platform), working across diverse domains from Day 1, and the Spirit of Wipro culture.',
        'Service agreement: ₹75,000 if you leave within 15 months of joining. Some drives mention 12 months — verify your actual offer letter. Confirm confidently in HR round.',
      ],
    },
  ],

  resources: [
    { label: 'Wipro Careers Portal',                    url: 'https://careers.wipro.com/careers-home', type: 'official' },
    { label: 'Wipro Elite NTH Registration',            url: 'https://careers.wipro.com/elite', type: 'official' },
    { label: 'GFG — Wipro SDE Sheet',                   url: 'https://www.geeksforgeeks.org/wipro-sde-sheet-interview-questions-and-answers/', type: 'practice' },
    { label: 'GFG — Wipro Placement Paper Set 1',       url: 'https://www.geeksforgeeks.org/wipro-placement-paper-1-written-test/', type: 'practice' },
    { label: 'GFG — Wipro Interview Experiences',       url: 'https://www.geeksforgeeks.org/wipro-interview-experience-elite-exclusive-hiring-2024/', type: 'experience' },
    { label: 'PrepInsta — Wipro Full Prep Course',      url: 'https://prepinsta.com/wipro/', type: 'course' },
    { label: 'IndiaBIX — Wipro Placement Papers',       url: 'https://www.indiabix.com/placement-papers/wipro/', type: 'practice' },
    { label: 'AMCAT Sample Tests (practice OA format)', url: 'https://www.myamcat.com/', type: 'practice' },
  ],

  timeline: [
    { month: 'Month 1', task: 'Quantitative aptitude basics: percentages, T&W, TSD, HCF/LCM, SI/CI. 100 practice questions from IndiaBIX Wipro papers. Essay writing: practice 5 topics, 250 words each.' },
    { month: 'Month 2', task: 'Logical reasoning: series, seating arrangements, syllogisms, coding-decoding. Verbal: grammar rules, RC strategies, para-jumbles. 2 full AMCAT mock tests.' },
    { month: 'Month 3', task: 'Coding prep: pattern printing (10+ patterns), array problems (distinct, reversal, GCD), string manipulation (palindrome, frequency). OOP in Java/C++ — 4 pillars with code.' },
    { month: 'Month 4', task: 'DBMS: write 15 SQL queries from scratch (JOIN, GROUP BY, subqueries). OS: deadlock, semaphore, scheduling. Resume project deep-dive — prepare 2-min pitch and follow-up answers.' },
    { month: 'Week before', task: '3 full AMCAT mock tests under strict time conditions. Practice essay on 2 random topics. Revise OOP code examples and SQL queries. Read Wipro company overview for HR.' },
  ],
};

// Add to the registry in Companies.jsx:
// import { WIPRO } from '../../data/companies/wipro';
// const COMPANY_DATA = { tcs: TCS, google: GOOGLE, microsoft: MICROSOFT, amazon: AMAZON, zoho: ZOHO, infosys: INFOSYS, wipro: WIPRO };