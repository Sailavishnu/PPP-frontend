// Interview question bank
// type: 'mcq'   → options[], correct = 0-indexed string
// type: 'fillup'→ options: [], correct = expected answer string (shown after submit)

const q = (id, topicId, areaId, difficulty, type, question, options, correct, explanation) =>
  ({ id, topicId, areaId, difficulty, type, question, options, correct, explanation });

export const INTERVIEW_QUESTION_BANK = [

  // ══════════════════════════════════════════════
  // GROUP DISCUSSION — gd_current_affairs
  // ══════════════════════════════════════════════

  q('gd01', 'gd_current_affairs', 'group_discussion', 'Easy', 'mcq',
    'What is the FIRST thing you should do when a GD topic is announced?',
    [
      'Start speaking immediately to grab attention',
      'Take 30 seconds to structure 2–3 points before speaking',
      'Wait for someone else to start and then disagree',
      'Ask the moderator to repeat the topic',
    ],
    '1',
    'Initiating without structure leads to rambling. 30 seconds of silent prep gives you 2–3 solid points to anchor on.'),

  q('gd02', 'gd_current_affairs', 'group_discussion', 'Easy', 'fillup',
    'A strong GD opening uses a __________, statistic, or definition — not a personal opinion.',
    [],
    'fact',
    'Facts and data give your opening authority. Personal opinions invite immediate counterattack.'),

  q('gd03', 'gd_current_affairs', 'group_discussion', 'Medium', 'mcq',
    'During a heated GD, two participants are shouting over each other. What should you do?',
    [
      'Join the louder side to be heard',
      'Stay silent and wait for the round to end',
      'Calmly intervene: "Let\'s hear both views — Rahul, you finish first"',
      'Complain to the moderator',
    ],
    '2',
    'Mediating shows leadership without aggression — evaluators specifically watch for this behavior.'),

  q('gd04', 'gd_current_affairs', 'group_discussion', 'Medium', 'fillup',
    'The ideal number of times to speak in a 15-minute GD is __________ substantive contributions.',
    [],
    '3-4',
    'Quality over quantity. 3–4 well-structured points beat 10 interruptions.'),

  q('gd05', 'gd_current_affairs', 'group_discussion', 'Hard', 'mcq',
    'You realize mid-GD that your stance is factually wrong. What is the BEST move?',
    [
      'Stick to your point to avoid looking weak',
      'Go silent for the rest of the round',
      'Acknowledge it: "Building on what Priya said, I want to refine my earlier point…"',
      'Blame your source for misleading you',
    ],
    '2',
    'Graceful course-correction shows maturity. Stubbornness on a wrong point sinks your evaluation.'),

  // ══════════════════════════════════════════════
  // GROUP DISCUSSION — gd_abstract
  // ══════════════════════════════════════════════

  q('gd06', 'gd_abstract', 'group_discussion', 'Easy', 'mcq',
    'For an abstract topic like "Black is the new White," the BEST approach is to:',
    [
      'Take it literally and discuss colors',
      'Interpret it metaphorically and link to current trends',
      'Refuse to participate as it makes no sense',
      'Joke about the topic to lighten the mood',
    ],
    '1',
    'Abstract topics test interpretation skills. Link the metaphor to business, society, or technology trends.'),

  q('gd07', 'gd_abstract', 'group_discussion', 'Medium', 'fillup',
    'In abstract GDs, the evaluator is testing your __________ ability — how you connect unrelated ideas.',
    [],
    'lateral thinking',
    'Lateral thinking (or creative reasoning) is the core skill abstract topics evaluate.'),

  q('gd08', 'gd_abstract', 'group_discussion', 'Hard', 'mcq',
    'Which of these is the STRONGEST way to summarize an abstract GD?',
    [
      'Repeat every point made by every participant',
      'Pick the 2–3 dominant themes and tie them back to the topic',
      'Declare a winner among the views discussed',
      'Add 5 new points you forgot to mention earlier',
    ],
    '1',
    'A good summary synthesizes themes, not points. Summarizing wins evaluator points for clarity.'),

  // ══════════════════════════════════════════════
  // GROUP DISCUSSION — gd_case_based
  // ══════════════════════════════════════════════

  q('gd09', 'gd_case_based', 'group_discussion', 'Medium', 'mcq',
    'In a case-based GD (e.g., "Should Company X enter market Y?"), the structured approach is:',
    [
      'Jump straight to the recommendation',
      'Frame the problem → list factors → analyze → recommend',
      'Discuss only the financial aspect',
      'Wait for others to frame it and then disagree',
    ],
    '1',
    'Case GDs reward structured thinking. Frame → factor → analyze → recommend is the consulting standard.'),

  q('gd10', 'gd_case_based', 'group_discussion', 'Hard', 'fillup',
    'A common framework for case GDs analyzing a business decision is __________ analysis (Strengths, Weaknesses, Opportunities, Threats).',
    [],
    'SWOT',
    'SWOT is the most cited framework for case-based discussions. PESTEL and Porter\'s 5 Forces also work.'),

  // ══════════════════════════════════════════════
  // GROUP DISCUSSION — gd_tech_trends
  // ══════════════════════════════════════════════

  q('gd11', 'gd_tech_trends', 'group_discussion', 'Easy', 'mcq',
    'For "Will AI replace software developers?", the BEST stance is:',
    [
      'AI will completely replace developers in 5 years',
      'AI is useless and will never affect developers',
      'A balanced view — AI augments routine work, humans focus on design and judgment',
      'Refuse to take a stance',
    ],
    '2',
    'Balanced, nuanced views show maturity. Extreme stances on tech topics get torn apart easily.'),

  q('gd12', 'gd_tech_trends', 'group_discussion', 'Medium', 'fillup',
    'When discussing tech trends in GD, you should back claims with at least one real-world __________ or company example.',
    [],
    'example',
    'Abstract claims about tech without examples sound shallow. "GitHub Copilot reduces boilerplate" beats "AI helps coders."'),

  // ══════════════════════════════════════════════
  // TECHNICAL — intro_questions
  // ══════════════════════════════════════════════

  q('iq01', 'intro_questions', 'technical', 'Easy', 'mcq',
    'What is the ideal length for a self-introduction in a technical interview?',
    ['30 seconds', '60–90 seconds', '3–4 minutes', '5 minutes'],
    '1',
    '60–90 seconds is ideal — long enough to cover key points, short enough to hold attention.'),

  q('iq02', 'intro_questions', 'technical', 'Easy', 'fillup',
    'The 4-part self-introduction formula is: WHO, WHAT, ___, WANT.',
    [],
    'DID',
    'WHO (name/college) → WHAT (skills) → DID (achievement/project) → WANT (goal/why this role).'),

  q('iq03', 'intro_questions', 'technical', 'Medium', 'mcq',
    'An interviewer asks "Walk me through your resume." What is the BEST approach?',
    [
      'Read every line of the resume from top to bottom',
      'Pick 3 highlights — one skill, one project, one achievement',
      'Only talk about your CGPA and marks',
      'Repeat your self-introduction word for word',
    ],
    '1',
    'Curate 3 strong highlights. Reading the resume line-by-line wastes time and bores the interviewer.'),

  q('iq04', 'intro_questions', 'technical', 'Medium', 'fillup',
    'In a technical intro, you should mention your tech stack and one specific ___ to show real experience.',
    [],
    'project',
    'Mentioning a specific project (with outcome) is far more convincing than listing skills alone.'),

  q('iq05', 'intro_questions', 'technical', 'Hard', 'mcq',
    'Which of these endings to a self-introduction is STRONGEST?',
    [
      '"…and that\'s about me."',
      '"…I\'m a hardworking and dedicated person."',
      '"…I\'m excited to bring that end-to-end thinking to this team."',
      '"…I have a CGPA of 8.7."',
    ],
    '2',
    'Forward-looking closings that connect your background to THIS role show motivation and preparation.'),

  q('iq06', 'intro_questions', 'technical', 'Hard', 'mcq',
    'The interviewer says "I have already read your resume — tell me something not on it." What should you do?',
    [
      'Repeat your resume highlights anyway',
      'Mention a hobby, side project, or learning outside academics',
      'Say there is nothing else',
      'Talk about your family in detail',
    ],
    '1',
    'This question tests personality and self-driven learning. A side project or genuine interest works best.'),

  // ══════════════════════════════════════════════
  // TECHNICAL — oop_concepts
  // ══════════════════════════════════════════════

  q('oop01', 'oop_concepts', 'technical', 'Easy', 'mcq',
    'Which OOP concept allows a subclass to provide a specific implementation of a method defined in its parent class?',
    ['Encapsulation', 'Abstraction', 'Overriding', 'Overloading'],
    '2',
    'Method Overriding — subclass redefines a method from the parent with the same name and signature.'),

  q('oop02', 'oop_concepts', 'technical', 'Easy', 'fillup',
    'The four pillars of OOP are Encapsulation, Inheritance, Polymorphism, and __________.',
    [],
    'Abstraction',
    'Abstraction hides implementation details and exposes only essential features.'),

  q('oop03', 'oop_concepts', 'technical', 'Medium', 'mcq',
    'What is the key difference between an abstract class and an interface in Java?',
    [
      'Abstract classes cannot have methods, interfaces can',
      'Abstract classes can have constructors and state; interfaces traditionally cannot',
      'Interfaces support inheritance, abstract classes do not',
      'There is no difference',
    ],
    '1',
    'Abstract classes can hold state (fields) and constructors; interfaces define contracts. A class can implement many interfaces but extend only one abstract class.'),

  q('oop04', 'oop_concepts', 'technical', 'Medium', 'fillup',
    'Compile-time polymorphism in Java is achieved through method __________.',
    [],
    'overloading',
    'Overloading (same name, different signatures) is resolved at compile time. Overriding is resolved at runtime.'),

  q('oop05', 'oop_concepts', 'technical', 'Hard', 'mcq',
    'Why is multiple inheritance with classes not allowed in Java?',
    [
      'To save memory',
      'To avoid the diamond problem of ambiguous method resolution',
      'Because Java is single-threaded',
      'It is allowed in Java',
    ],
    '1',
    'The diamond problem arises when two parent classes have the same method. Java avoids this by allowing multiple inheritance only via interfaces.'),

  q('oop06', 'oop_concepts', 'technical', 'Hard', 'fillup',
    'The OOP principle that bundles data and methods together while hiding internal state from outside is called __________.',
    [],
    'encapsulation',
    'Encapsulation uses access modifiers (private, protected, public) to control visibility of class members.'),

  // ══════════════════════════════════════════════
  // TECHNICAL — dsa_questions
  // ══════════════════════════════════════════════

  q('dsa01', 'dsa_questions', 'technical', 'Easy', 'mcq',
    'What is the time complexity of searching in a balanced Binary Search Tree?',
    ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
    '2',
    'A balanced BST has height O(log n), so search, insert, and delete are all O(log n).'),

  q('dsa02', 'dsa_questions', 'technical', 'Easy', 'fillup',
    'A data structure that follows Last-In-First-Out order is called a __________.',
    [],
    'stack',
    'Stack uses LIFO; Queue uses FIFO. Stacks are used in function calls, undo operations, expression parsing.'),

  q('dsa03', 'dsa_questions', 'technical', 'Medium', 'mcq',
    'Which sorting algorithm has the BEST average case time complexity?',
    ['Bubble Sort — O(n²)', 'Quick Sort — O(n log n)', 'Selection Sort — O(n²)', 'Insertion Sort — O(n²)'],
    '1',
    'Quick Sort averages O(n log n). Merge Sort guarantees O(n log n) worst case but uses more space.'),

  q('dsa04', 'dsa_questions', 'technical', 'Medium', 'fillup',
    'The worst-case time complexity of QuickSort is O(__________).',
    [],
    'n²',
    'Worst case happens when the pivot is always the smallest or largest element (already sorted input with bad pivot choice).'),

  q('dsa05', 'dsa_questions', 'technical', 'Medium', 'mcq',
    'Which data structure is BEST suited for implementing a LRU cache?',
    [
      'Array only',
      'HashMap + Doubly Linked List',
      'Stack',
      'Binary Search Tree',
    ],
    '1',
    'HashMap gives O(1) lookup; Doubly Linked List gives O(1) move-to-front. Together they achieve O(1) for all LRU operations.'),

  q('dsa06', 'dsa_questions', 'technical', 'Hard', 'mcq',
    'What is the space complexity of a recursive function that computes the nth Fibonacci number naively?',
    ['O(1)', 'O(log n)', 'O(n) — call stack depth', 'O(2^n)'],
    '2',
    'Time is O(2^n), but space is O(n) due to the maximum recursion depth on the call stack.'),

  q('dsa07', 'dsa_questions', 'technical', 'Hard', 'fillup',
    'A graph traversal algorithm that uses a queue and explores neighbors level by level is __________.',
    [],
    'BFS',
    'Breadth-First Search (BFS) uses a queue. DFS uses a stack (or recursion).'),

  // ══════════════════════════════════════════════
  // TECHNICAL — dbms_sql
  // ══════════════════════════════════════════════

  q('db01', 'dbms_sql', 'technical', 'Easy', 'mcq',
    'Which SQL clause is used to filter rows AFTER aggregation?',
    ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'],
    '1',
    'HAVING filters groups after GROUP BY aggregation. WHERE filters rows before aggregation.'),

  q('db02', 'dbms_sql', 'technical', 'Easy', 'fillup',
    'A __________ index physically sorts the table rows by the indexed column. Only one is allowed per table.',
    [],
    'clustered',
    'A clustered index reorders the actual data rows. A table can have only one clustered index.'),

  q('db03', 'dbms_sql', 'technical', 'Medium', 'mcq',
    'What does the ACID property "Isolation" guarantee?',
    [
      'Each transaction is atomic',
      'Concurrent transactions do not interfere with each other',
      'Once committed, changes persist',
      'The database stays consistent',
    ],
    '1',
    'Isolation ensures concurrent transactions produce the same result as if they ran sequentially.'),

  q('db04', 'dbms_sql', 'technical', 'Medium', 'fillup',
    'The four ACID properties of a database transaction are: Atomicity, Consistency, Isolation, and __________.',
    [],
    'Durability',
    'Durability ensures that once a transaction is committed, it remains so even after a system failure.'),

  q('db05', 'dbms_sql', 'technical', 'Medium', 'mcq',
    'Which JOIN returns all rows from the left table even if there are no matches in the right table?',
    ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'],
    '1',
    'LEFT JOIN preserves all rows from the left table; unmatched right-side columns are NULL.'),

  q('db06', 'dbms_sql', 'technical', 'Hard', 'mcq',
    'A table has redundant data causing update anomalies. Which normal form addresses this by removing partial dependencies?',
    ['1NF', '2NF', '3NF', 'BCNF'],
    '1',
    '2NF removes partial dependencies (where a non-key attribute depends on part of a composite key).'),

  q('db07', 'dbms_sql', 'technical', 'Hard', 'fillup',
    'In MongoDB, the aggregation stage equivalent to a SQL JOIN is __________.',
    [],
    '$lookup',
    '$lookup performs a left outer join with another collection in the same database.'),

  // ══════════════════════════════════════════════
  // TECHNICAL — os_concepts
  // ══════════════════════════════════════════════

  q('os01', 'os_concepts', 'technical', 'Easy', 'mcq',
    'Which OS condition requires a process to hold one resource while waiting for another?',
    ['Mutual Exclusion', 'Hold and Wait', 'No Preemption', 'Circular Wait'],
    '1',
    'Hold and Wait — process holds at least one resource and waits for more. One of the four deadlock conditions.'),

  q('os02', 'os_concepts', 'technical', 'Easy', 'fillup',
    'The smallest unit of execution within a process is called a __________.',
    [],
    'thread',
    'A process can have multiple threads sharing the same memory space but with independent execution.'),

  q('os03', 'os_concepts', 'technical', 'Medium', 'mcq',
    'Which scheduling algorithm gives the SHORTEST average waiting time?',
    [
      'First Come First Served (FCFS)',
      'Round Robin',
      'Shortest Job First (SJF)',
      'Priority Scheduling',
    ],
    '2',
    'SJF (Shortest Job First) provably minimizes average waiting time, but requires knowing burst times in advance.'),

  q('os04', 'os_concepts', 'technical', 'Medium', 'fillup',
    'The technique that allows a process to access more memory than physically available using disk space is called __________ memory.',
    [],
    'virtual',
    'Virtual memory uses paging/swapping to give each process the illusion of a large contiguous address space.'),

  q('os05', 'os_concepts', 'technical', 'Hard', 'mcq',
    'What causes "thrashing" in an operating system?',
    [
      'Too many CPU cores',
      'Excessive page faults due to insufficient physical memory',
      'A disk controller failure',
      'Network packet loss',
    ],
    '1',
    'Thrashing happens when the OS spends more time swapping pages than executing — CPU utilization collapses.'),

  q('os06', 'os_concepts', 'technical', 'Hard', 'fillup',
    'The synchronization primitive that allows only N processes to access a resource at once is called a __________.',
    [],
    'semaphore',
    'A counting semaphore allows N concurrent accesses. A binary semaphore (mutex) allows only 1.'),

  // ══════════════════════════════════════════════
  // TECHNICAL — networking
  // ══════════════════════════════════════════════

  q('net01', 'networking', 'technical', 'Easy', 'mcq',
    'How many layers are there in the OSI model?',
    ['4', '5', '7', '9'],
    '2',
    'OSI has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.'),

  q('net02', 'networking', 'technical', 'Easy', 'fillup',
    'The protocol that provides reliable, ordered, connection-oriented communication is __________.',
    [],
    'TCP',
    'TCP guarantees delivery and order via handshakes and ACKs. UDP is faster but unreliable.'),

  q('net03', 'networking', 'technical', 'Medium', 'mcq',
    'What is the main difference between HTTP and HTTPS?',
    [
      'HTTPS is faster',
      'HTTPS uses TLS/SSL to encrypt data in transit',
      'HTTP supports more methods',
      'There is no difference',
    ],
    '1',
    'HTTPS = HTTP + TLS encryption. It protects against eavesdropping and man-in-the-middle attacks.'),

  q('net04', 'networking', 'technical', 'Medium', 'fillup',
    'The system that translates human-readable domain names into IP addresses is called __________.',
    [],
    'DNS',
    'DNS (Domain Name System) resolves names like google.com to IP addresses like 142.250.x.x.'),

  q('net05', 'networking', 'technical', 'Hard', 'mcq',
    'What happens during the TCP three-way handshake?',
    [
      'Client sends data, server sends ACK, client closes',
      'SYN → SYN-ACK → ACK to establish a reliable connection',
      'Only one packet is exchanged',
      'It is used to close a connection, not open one',
    ],
    '1',
    'TCP three-way handshake: Client SYN → Server SYN-ACK → Client ACK. This establishes seq/ack numbers reliably.'),

  q('net06', 'networking', 'technical', 'Hard', 'fillup',
    'The HTTP status code 404 means "Not Found"; the code __________ means "Internal Server Error".',
    [],
    '500',
    '4xx codes are client errors; 5xx codes are server errors. 500 is the generic server error.'),

  // ══════════════════════════════════════════════
  // TECHNICAL — coding_questions
  // ══════════════════════════════════════════════

  q('cq01', 'coding_questions', 'technical', 'Easy', 'mcq',
    'What does this code print?\n```\nint x = 5;\nint y = x++;\nSystem.out.println(x + " " + y);\n```',
    ['5 5', '6 5', '5 6', '6 6'],
    '1',
    'Post-increment: y gets the old value (5), then x increments to 6.'),

  q('cq02', 'coding_questions', 'technical', 'Easy', 'fillup',
    'In a for loop `for(int i=0; i<5; i++)`, the loop executes __________ times.',
    [],
    '5',
    'Loop runs for i = 0, 1, 2, 3, 4 — exactly 5 iterations.'),

  q('cq03', 'coding_questions', 'technical', 'Medium', 'mcq',
    'What is the output?\n```\nString a = "hello";\nString b = "hello";\nSystem.out.println(a == b);\n```',
    ['true', 'false', 'compile error', 'null'],
    '0',
    'String literals are interned in Java — both a and b reference the same object in the string pool.'),

  q('cq04', 'coding_questions', 'technical', 'Medium', 'fillup',
    'In recursion, the condition that stops further recursive calls is called the __________ case.',
    [],
    'base',
    'Without a base case, recursion never terminates and causes a StackOverflowError.'),

  q('cq05', 'coding_questions', 'technical', 'Hard', 'mcq',
    'Trace: what does `arr[arr.length - 1]` return for `int[] arr = {3, 7, 2, 9, 5}`?',
    ['3', '5', '9', 'ArrayIndexOutOfBoundsException'],
    '1',
    'arr.length = 5, so arr.length - 1 = 4, which is the last index. arr[4] = 5.'),

  q('cq06', 'coding_questions', 'technical', 'Hard', 'mcq',
    'What does this print?\n```\nList<Integer> list = new ArrayList<>(Arrays.asList(1,2,3,4));\nlist.removeIf(n -> n % 2 == 0);\nSystem.out.println(list);\n```',
    ['[1,2,3,4]', '[2,4]', '[1,3]', 'ConcurrentModificationException'],
    '2',
    'removeIf removes even numbers (2 and 4), leaving the odd numbers [1, 3].'),

  // ══════════════════════════════════════════════
  // TECHNICAL — project_questions
  // ══════════════════════════════════════════════

  q('pq01', 'project_questions', 'technical', 'Easy', 'mcq',
    'When asked "Tell me about your project," what is the BEST structure to use?',
    [
      'List every feature you built',
      'Problem → Approach → My role → Outcome/learning',
      'Talk only about technologies used',
      'Start with how difficult it was',
    ],
    '1',
    'Problem-Approach-Role-Outcome is the gold standard. It shows business understanding, not just tech.'),

  q('pq02', 'project_questions', 'technical', 'Easy', 'fillup',
    'When describing a team project, you must clearly state YOUR specific __________ to avoid confusion.',
    [],
    'contribution',
    'Vague "we did this" answers fail. Interviewers want to know exactly what YOU built or decided.'),

  q('pq03', 'project_questions', 'technical', 'Medium', 'mcq',
    'The interviewer asks "Why did you choose React over Angular for this project?" The BEST answer:',
    [
      '"Because React is more popular"',
      '"We needed lightweight, component-driven UI with a low learning curve for the team — React fit that"',
      '"Because the tutorial used React"',
      '"Angular is too complex"',
    ],
    '1',
    'Justify tech choices with project-specific reasoning. Show you made an INFORMED decision, not a default one.'),

  q('pq04', 'project_questions', 'technical', 'Medium', 'fillup',
    'When asked about challenges in your project, always pair the challenge with the __________ you took.',
    [],
    'solution',
    'Stating a problem without resolution sounds like complaint. "X was hard, so I did Y" shows ownership.'),

  q('pq05', 'project_questions', 'technical', 'Hard', 'mcq',
    'The interviewer asks "How would you scale your project to 1 million users?" You have never scaled anything. Best response?',
    [
      'Lie and claim you have scaled it',
      'Say "I don\'t know" and stop',
      'Think aloud: "I would consider caching, DB indexing, load balancing, and CDN — let me reason through which matters most here"',
      'Refuse to answer hypotheticals',
    ],
    '2',
    'Scaling questions test reasoning, not experience. Thinking aloud with real concepts wins even without hands-on scale experience.'),

  q('pq06', 'project_questions', 'technical', 'Hard', 'fillup',
    'A common follow-up: "What would you do __________ if you could rebuild this project today?" — shows reflective learning.',
    [],
    'differently',
    'This question tests self-awareness. Have one honest answer ready (better testing, cleaner architecture, different DB choice, etc).'),

  // ══════════════════════════════════════════════
  // TECHNICAL — puzzles_logic
  // ══════════════════════════════════════════════

  q('pz01', 'puzzles_logic', 'technical', 'Easy', 'mcq',
    'You have 8 balls, one is heavier. Using a balance scale, what is the MINIMUM number of weighings to find it?',
    ['1', '2', '3', '4'],
    '1',
    'Split into 3-3-2. First weigh 3 vs 3. If equal, weigh remaining 2. If unequal, weigh 1 vs 1 from heavier side. 2 weighings.'),

  q('pz02', 'puzzles_logic', 'technical', 'Medium', 'mcq',
    'A rope burns for exactly 60 minutes but unevenly. Using two such ropes, how do you measure 45 minutes?',
    [
      'Light one end of rope A and both ends of rope B simultaneously',
      'Light both ends of both ropes',
      'It is impossible',
      'Light one end of each rope',
    ],
    '0',
    'Rope B (both ends) finishes in 30 min — then light the other end of A. A now burns in 15 min more. Total 30+15 = 45 min.'),

  q('pz03', 'puzzles_logic', 'technical', 'Medium', 'fillup',
    'In puzzles, the interviewer cares MORE about your __________ process than the final numerical answer.',
    [],
    'thought',
    'Always think aloud. A wrong answer with clear reasoning beats a right answer with no explanation.'),

  q('pz04', 'puzzles_logic', 'technical', 'Hard', 'mcq',
    'You have 25 horses and 5 race tracks. Each race holds 5 horses. What is the minimum number of races to find the top 3 fastest?',
    ['5', '6', '7', '10'],
    '1',
    'Classic puzzle: 5 races to rank groups, 1 race of group winners, then 1 final race of candidates for 2nd/3rd. Total = 7 races.'),

  // ══════════════════════════════════════════════
  // MANAGERIAL — leadership
  // ══════════════════════════════════════════════

  q('ld01', 'leadership', 'managerial', 'Easy', 'mcq',
    'You are a fresher leading a project team for the first time. A senior member resists your direction. Best approach?',
    [
      'Order them to comply because you are the lead',
      'Complain to the manager immediately',
      'Have a 1-on-1: understand their concern, align on shared goal, adjust if their input is valid',
      'Avoid them and do their work yourself',
    ],
    '2',
    'Leadership = influence, not authority. Listening first and adjusting based on merit shows real maturity.'),

  q('ld02', 'leadership', 'managerial', 'Easy', 'fillup',
    'A good leader gives credit to the __________ and takes responsibility for failures personally.',
    [],
    'team',
    'This principle is universally cited as the marker of strong leadership in interviews.'),

  q('ld03', 'leadership', 'managerial', 'Medium', 'mcq',
    'In a team project, two members are not contributing. What do you do FIRST?',
    [
      'Report them to the professor or manager',
      'Talk to them privately to understand why',
      'Do their work yourself silently',
      'Ignore the issue till the deadline',
    ],
    '1',
    'Always understand the cause first. They might be stuck, demotivated, or have personal issues — escalation is a last resort.'),

  q('ld04', 'leadership', 'managerial', 'Hard', 'mcq',
    'You disagree with a decision your manager made, but the team is moving ahead. Best action?',
    [
      'Publicly object in the next team meeting',
      'Refuse to participate in the work',
      'Voice the disagreement privately with reasoning; once decided, commit fully ("disagree and commit")',
      'Quietly do the opposite of what was decided',
    ],
    '2',
    '"Disagree and commit" is an Amazon/Microsoft leadership principle. Push back privately, then execute fully once decided.'),

  // ══════════════════════════════════════════════
  // MANAGERIAL — conflict_resolution
  // ══════════════════════════════════════════════

  q('cr01', 'conflict_resolution', 'managerial', 'Easy', 'mcq',
    'Two of your teammates have an open conflict over coding style. As a peer, what do you do?',
    [
      'Pick a side and support them',
      'Stay out of it completely',
      'Suggest using a shared linter/style guide — depersonalize the issue with a rule',
      'Tell the manager and walk away',
    ],
    '2',
    'Best conflict resolution depersonalizes — switch from "who is right" to "what rule do we follow."'),

  q('cr02', 'conflict_resolution', 'managerial', 'Medium', 'fillup',
    'The first rule of conflict resolution is to attack the __________, not the person.',
    [],
    'problem',
    'Separating people from the issue is core to negotiation theory (Harvard Method).'),

  q('cr03', 'conflict_resolution', 'managerial', 'Medium', 'mcq',
    'A teammate takes credit for your work in front of the manager. Best response?',
    [
      'Confront them angrily in the meeting',
      'Stay silent to avoid drama',
      'Privately raise it with them; if it repeats, document and escalate calmly',
      'Sabotage their next contribution',
    ],
    '2',
    'Start with a private, direct conversation. Escalation comes only if the pattern continues.'),

  // ══════════════════════════════════════════════
  // MANAGERIAL — decision_making
  // ══════════════════════════════════════════════

  q('dm01', 'decision_making', 'managerial', 'Easy', 'mcq',
    'You have to choose between two project ideas with limited time. How do you decide?',
    [
      'Pick the one that sounds cooler',
      'Pick based on impact, feasibility, and learning value — score and compare',
      'Ask a friend to choose for you',
      'Try to do both half-heartedly',
    ],
    '1',
    'Structured decisions use objective criteria (impact × feasibility × learning). Show you do not rely on gut alone.'),

  q('dm02', 'decision_making', 'managerial', 'Medium', 'fillup',
    'When facing a decision with incomplete information, a good approach is to identify the __________ risk move and act, then iterate.',
    [],
    'lowest',
    'Lowest-risk reversible decisions let you start moving and gather more data — better than analysis paralysis.'),

  q('dm03', 'decision_making', 'managerial', 'Hard', 'mcq',
    'A reversible decision should be made:',
    [
      'After weeks of analysis to be safe',
      'Quickly, since it can be undone if wrong',
      'Only by the senior person',
      'By avoiding it as long as possible',
    ],
    '1',
    'Jeff Bezos\' "one-way vs two-way doors" principle: reversible decisions should be made fast; only irreversible ones need deep analysis.'),

  // ══════════════════════════════════════════════
  // MANAGERIAL — time_management
  // ══════════════════════════════════════════════

  q('tm01', 'time_management', 'managerial', 'Easy', 'mcq',
    'You have 5 tasks all "urgent" before EOD. What is the BEST first step?',
    [
      'Start with the easiest one',
      'Apply Eisenhower matrix — sort by urgency × importance',
      'Do them in random order',
      'Skip the hardest one',
    ],
    '1',
    'Eisenhower matrix (urgent/important grid) is the most cited prioritization framework in interviews.'),

  q('tm02', 'time_management', 'managerial', 'Medium', 'fillup',
    'The 80-20 rule, or __________ principle, states that 80% of results come from 20% of effort.',
    [],
    'Pareto',
    'Pareto principle. Identifying the high-leverage 20% is a common time management strategy.'),

  q('tm03', 'time_management', 'managerial', 'Medium', 'mcq',
    'You are going to miss a deadline. What is the BEST action?',
    [
      'Stay silent and hope it gets unnoticed',
      'Inform stakeholders early with revised ETA and reason',
      'Blame the team for the delay',
      'Submit unfinished work and pretend it is complete',
    ],
    '1',
    'Early, transparent communication is the only acceptable answer. Hidden delays destroy trust permanently.'),

  // ══════════════════════════════════════════════
  // MANAGERIAL — failure_learning
  // ══════════════════════════════════════════════

  q('fl01', 'failure_learning', 'managerial', 'Easy', 'mcq',
    'Asked "Tell me about a time you failed" — the BEST structure is:',
    [
      'Deny ever failing',
      'Blame teammates for the failure',
      'Situation → what went wrong → what YOU learned → how you applied that learning later',
      'List only minor failures',
    ],
    '2',
    'Failure questions test growth mindset. The "what I learned and applied" part is the most important — that is the actual answer.'),

  q('fl02', 'failure_learning', 'managerial', 'Medium', 'fillup',
    'When discussing a failure, never blame circumstances or others — always take __________.',
    [],
    'ownership',
    'Taking ownership signals maturity. Blaming external factors is the most common red flag in this question.'),

  q('fl03', 'failure_learning', 'managerial', 'Hard', 'mcq',
    'Which is the WORST example of a "failure" answer?',
    [
      '"I once committed to a project I underestimated; I now break tasks down and timebox earlier"',
      '"I failed an exam because I prioritized a hackathon — I learned to plan months in advance"',
      '"I have never really failed at anything important"',
      '"My team launch had bugs; I built a regression checklist that I still use today"',
    ],
    '2',
    '"I have never failed" signals lack of self-awareness or reflection — an instant red flag.'),

  // ══════════════════════════════════════════════
  // HR — self_intro
  // ══════════════════════════════════════════════

  q('si01', 'self_intro', 'hr', 'Easy', 'mcq',
    'In an HR self-introduction, what should you emphasise MOST?',
    [
      'Your CGPA and academic scores',
      'Every technology you have ever learned',
      'Personality, values, and one real achievement',
      'Your family background and hometown',
    ],
    '2',
    'HR cares about culture fit, communication, and motivation — not your tech stack details.'),

  q('si02', 'self_intro', 'hr', 'Easy', 'fillup',
    'In an HR intro, every soft trait you mention must be backed by one concrete __________ to sound credible.',
    [],
    'example',
    'Saying "I am a team player" means nothing. Saying "I led a team of 4 for our final year project" is proof.'),

  q('si03', 'self_intro', 'hr', 'Medium', 'mcq',
    'Which of the following is the WORST way to end a self-introduction in HR?',
    [
      '"I look forward to contributing to this team."',
      '"That\'s all about me."',
      '"I\'m excited to grow here and take on real responsibility."',
      '"I believe my background aligns well with what this role needs."',
    ],
    '1',
    '"That\'s all about me" is a dead ending — it signals you have nothing more to offer. Always close forward.'),

  q('si04', 'self_intro', 'hr', 'Medium', 'fillup',
    'The forbidden buzzwords in HR interviews are: hardworking, passionate, team player, and __________.',
    [],
    'perfectionist',
    'These words are overused and meaningless without proof. Replace them with specific stories.'),

  q('si05', 'self_intro', 'hr', 'Hard', 'mcq',
    'The HR asks: "Why should we hire you?" The STRONGEST opener is:',
    [
      '"Because I really need this job."',
      '"Because I have skills X and Y that map directly to what this role needs, plus a track record of Z."',
      '"Because I am very hardworking."',
      '"Because I have nothing else lined up."',
    ],
    '1',
    'Match your specific skills to their needs and back with proof. Generic enthusiasm or desperation both fail.'),

  // ══════════════════════════════════════════════
  // HR — strengths_weaknesses
  // ══════════════════════════════════════════════

  q('sw01', 'strengths_weaknesses', 'hr', 'Easy', 'mcq',
    'When asked "What is your weakness?", which answer is MOST effective?',
    [
      '"I am a perfectionist and I work too hard."',
      '"I don\'t have any weaknesses."',
      '"I used to avoid asking for help. Now I timebox 30 min then ask — it\'s made me faster."',
      '"I am not good at anything technical."',
    ],
    '2',
    'A real weakness + what you actively do to fix it shows self-awareness and a growth mindset.'),

  q('sw02', 'strengths_weaknesses', 'hr', 'Easy', 'fillup',
    'When answering strengths, you should mention __________ strength(s) with a specific proof example.',
    [],
    'one',
    'One strong, proven answer beats a list of five vague ones. Quality over quantity.'),

  q('sw03', 'strengths_weaknesses', 'hr', 'Medium', 'mcq',
    'What is the PURPOSE of the weakness question in an HR interview?',
    [
      'To find reasons to reject you',
      'To check if you are self-aware and have a growth mindset',
      'To compare you with other candidates',
      'To test your honesty about technical skills',
    ],
    '1',
    'Interviewers use the weakness question to gauge self-awareness and how you handle challenges — not to find flaws.'),

  q('sw04', 'strengths_weaknesses', 'hr', 'Medium', 'fillup',
    'A weakness that should NEVER be mentioned is one that directly contradicts a __________ requirement of the job.',
    [],
    'core',
    'For a developer role, don\'t say "I am bad at coding." Pick a weakness peripheral to the core skills required.'),

  q('sw05', 'strengths_weaknesses', 'hr', 'Hard', 'mcq',
    'The STRONGEST strength answer follows which structure?',
    [
      'Trait → claim → another claim',
      'Trait → specific situation → action taken → measurable result',
      'List of 5 traits without examples',
      'Trait → why others say it about you',
    ],
    '1',
    'Trait + STAR-style proof is the gold standard. Quantifiable results ("reduced time by 30%") are even better.'),

  // ══════════════════════════════════════════════
  // HR — situational
  // ══════════════════════════════════════════════

  q('st01', 'situational', 'hr', 'Easy', 'mcq',
    'The STAR framework for situational questions stands for:',
    [
      'Story, Theme, Action, Result',
      'Situation, Task, Action, Result',
      'Skill, Training, Achievement, Reward',
      'Strength, Talent, Aim, Reach',
    ],
    '1',
    'Situation (context) → Task (your role) → Action (what YOU did) → Result (outcome, ideally quantified).'),

  q('st02', 'situational', 'hr', 'Easy', 'fillup',
    'In the STAR method, the "A" stands for __________ — the specific steps YOU personally took.',
    [],
    'Action',
    'Action is the most important part. Spend the most time here, in first person, with specific verbs.'),

  q('st03', 'situational', 'hr', 'Medium', 'mcq',
    'When telling a STAR story, the "R" (Result) is strongest when:',
    [
      'It is described as "the team did well"',
      'It includes specific metrics or outcomes',
      'It exaggerates the impact',
      'It is left vague',
    ],
    '1',
    'Quantified results ("improved by 20%", "saved 5 hours/week", "got an A") give your story credibility.'),

  q('st04', 'situational', 'hr', 'Medium', 'fillup',
    'In STAR stories, always use "__________" not "we" to clarify your personal contribution.',
    [],
    'I',
    'HR can\'t distinguish your contribution from the team\'s if you only say "we." First person makes ownership clear.'),

  q('st05', 'situational', 'hr', 'Hard', 'mcq',
    '"Tell me about a time you handled an angry stakeholder." A strong opening to your STAR:',
    [
      '"There was this one time something happened."',
      '"In my final-year project, our client rejected our prototype 2 weeks before submission."',
      '"I have never had angry stakeholders."',
      '"Stakeholders are usually difficult to deal with."',
    ],
    '1',
    'Specific context with stakes (timing, who, why it mattered) immediately makes the story credible and interesting.'),

  // ══════════════════════════════════════════════
  // HR — company_fit
  // ══════════════════════════════════════════════

  q('cf01', 'company_fit', 'hr', 'Easy', 'mcq',
    '"Why do you want to join our company?" The BEST answer:',
    [
      '"Because of the salary and brand name."',
      '"Because I want a job."',
      '"Your work on X aligns with my interest in Y, and your culture of Z fits how I work."',
      '"My friend works here."',
    ],
    '2',
    'Show you researched the company. Connect their specific work/culture to your specific interests.'),

  q('cf02', 'company_fit', 'hr', 'Easy', 'fillup',
    'Before any HR interview, you should research the company\'s products, recent news, and __________.',
    [],
    'values',
    'Knowing values lets you frame your answers in their language — instantly signals fit.'),

  q('cf03', 'company_fit', 'hr', 'Medium', 'mcq',
    '"Why this role?" — the BEST answer connects:',
    [
      'Salary expectations to the role',
      'Your skills + interests + career goal to the role\'s actual responsibilities',
      'Your friend\'s opinion of the company',
      'How easy you think the role will be',
    ],
    '1',
    'Connect three things: what you bring, what you want to grow, and what this role specifically offers.'),

  q('cf04', 'company_fit', 'hr', 'Medium', 'fillup',
    'A red flag in "why this company" answers is mentioning only __________ as the reason.',
    [],
    'salary',
    'Salary-only motivation suggests low loyalty and easy poaching. Lead with growth, work, mission.'),

  q('cf05', 'company_fit', 'hr', 'Hard', 'mcq',
    'You have offers from this company and a competitor. HR asks why you would pick THIS one. Best response?',
    [
      '"Whichever pays more."',
      '"I have not decided yet."',
      '"Your team works on X which is exactly the area I want to specialize in; the competitor focuses elsewhere."',
      '"They are basically the same to me."',
    ],
    '2',
    'Show informed comparison. A specific differentiator that matches your goal beats generic praise.'),

  // ══════════════════════════════════════════════
  // HR — career_goals
  // ══════════════════════════════════════════════

  q('cg01', 'career_goals', 'hr', 'Easy', 'mcq',
    '"Where do you see yourself in 5 years?" The BEST response avoids:',
    [
      'Mentioning skill growth in this domain',
      'Saying "in your CEO\'s chair" or "in another company"',
      'Connecting goals to a role within the company',
      'Mentioning leadership or specialization paths',
    ],
    '1',
    'Joking about replacing leadership or planning to leave both kill your candidacy. Show growth WITHIN their org.'),

  q('cg02', 'career_goals', 'hr', 'Easy', 'fillup',
    'Long-term career goal answers should align with a realistic growth path inside the __________.',
    [],
    'company',
    'Tying your 5-year vision to roles that exist in their org shows commitment and self-awareness.'),

  q('cg03', 'career_goals', 'hr', 'Medium', 'mcq',
    'A good short-term goal (1–2 year) answer for a fresher is:',
    [
      '"Become CEO."',
      '"Master the core stack, deliver on real projects, and earn ownership of a small module."',
      '"Get promoted in 6 months."',
      '"I don\'t have short-term goals."',
    ],
    '1',
    'Realistic, growth-focused, ownership-oriented short-term goals always work. Avoid promotion timelines.'),

  q('cg04', 'career_goals', 'hr', 'Hard', 'fillup',
    'When discussing long-term goals, never mention plans for higher studies or a startup unless you\'ve confirmed company\'s __________ policy.',
    [],
    'sponsorship',
    'Bringing up MS/MBA plans signals you may leave in 2 years. Only mention if their policy supports it (some companies sponsor).'),

  // ══════════════════════════════════════════════
  // HR — relocation_flexibility
  // ══════════════════════════════════════════════

  q('rf01', 'relocation_flexibility', 'hr', 'Easy', 'mcq',
    '"Are you willing to relocate?" — the BEST answer (assuming you are) is:',
    [
      '"Only if the location is good."',
      '"Yes, I am open to relocating wherever the role takes me."',
      '"Let me think and get back to you."',
      '"Depends on the salary."',
    ],
    '1',
    'A clear, confident yes signals flexibility. Conditions or hesitation hurt at this stage.'),

  q('rf02', 'relocation_flexibility', 'hr', 'Easy', 'fillup',
    '"Are you flexible with night shifts?" — if true, answer with a clear "__________" and add reasoning.',
    [],
    'yes',
    'Clear, confident yes works. If you genuinely cannot, explain briefly without sounding rigid.'),

  q('rf03', 'relocation_flexibility', 'hr', 'Medium', 'mcq',
    'You genuinely cannot relocate due to a family situation. What do you say?',
    [
      'Lie and say yes, plan to refuse later',
      'Refuse rudely',
      'Be honest: "Due to a family responsibility I cannot relocate right now, but I am open to it in 2 years"',
      'Stay silent',
    ],
    '2',
    'Honesty + a forward-looking note + reason is the right balance. Lying creates bigger problems at offer stage.'),

  // ══════════════════════════════════════════════
  // HR — salary_closing
  // ══════════════════════════════════════════════

  q('sc01', 'salary_closing', 'hr', 'Easy', 'mcq',
    '"What are your salary expectations?" The SAFEST response for a fresher is:',
    [
      'Throw out a very high number',
      'Say "I will accept anything"',
      'Quote the company\'s standard range or ask "What is the budgeted range for this role?"',
      'Refuse to answer',
    ],
    '2',
    'For freshers, the offer is usually fixed. Asking for their range or quoting the standard band shows market awareness without overshooting.'),

  q('sc02', 'salary_closing', 'hr', 'Easy', 'fillup',
    'Before quoting a number, research the __________ for similar roles in your city.',
    [],
    'market',
    'Glassdoor, AmbitionBox, LinkedIn Salary give honest market data. Going in blind is the worst move.'),

  q('sc03', 'salary_closing', 'hr', 'Medium', 'mcq',
    '"Do you have any questions for us?" — the WORST response is:',
    [
      '"What does success look like in this role in the first 6 months?"',
      '"Can you tell me more about the team I will work with?"',
      '"No, I have no questions."',
      '"What learning support does the team offer?"',
    ],
    '2',
    '"No questions" signals low interest. Always have 2–3 thoughtful questions ready.'),

  q('sc04', 'salary_closing', 'hr', 'Medium', 'fillup',
    'A strong closing question to ask the interviewer is about __________ success metrics or growth path.',
    [],
    'role',
    'Asking about success metrics or growth shows you are thinking about contribution, not just compensation.'),

  q('sc05', 'salary_closing', 'hr', 'Hard', 'mcq',
    'You receive a verbal offer below your expected range. The BEST response is:',
    [
      'Accept immediately to avoid losing it',
      'Reject angrily',
      'Thank them, share your researched expectation calmly with reasoning, and ask if there is flexibility',
      'Threaten to take another offer',
    ],
    '2',
    'Negotiate calmly with data. Never accept on the spot or reject emotionally — both close doors.'),

];

// ── Helpers ──────────────────────────────────────────────────────────

export function getInterviewQuestionsByTopic(topicId) {
  return INTERVIEW_QUESTION_BANK.filter(q => q.topicId === topicId);
}

export function getInterviewQuestionsByArea(areaId) {
  return INTERVIEW_QUESTION_BANK.filter(q => q.areaId === areaId);
}

export function getInterviewQuestionsByTopicsAndDifficulty(topicIds, difficulty) {
  let qs = INTERVIEW_QUESTION_BANK.filter(q => topicIds.includes(q.topicId));
  if (difficulty !== 'All') qs = qs.filter(q => q.difficulty === difficulty);
  return qs;
}

export function shuffleInterviewQuestions(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}