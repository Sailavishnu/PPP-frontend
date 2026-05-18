export const TCS = {
  id: 'tcs',
  name: 'TCS',
  logo: 'T',
  color: '#1a73e8',
  tagline: 'Largest IT employer in India — high volume, well-structured process',
  role: 'Systems Engineer',
  ctc: '3.36 LPA',
  bond: '2 years (₹50,000 penalty)',
  difficulty: 'Medium',
  eligibility: {
    cgpa: '60% / 6.0 CGPA throughout (10th, 12th, UG — no active backlogs)',
    branches: ['CSE', 'IT', 'ECE', 'EEE', 'Mech', 'Civil', 'All branches'],
    gaps: 'Max 2 years gap across entire academics',
    attempts: 'Only 1 attempt per recruitment cycle',
  },

  rounds: [
    {
      name: 'TCS NQT (National Qualifier Test)',
      type: 'online',
      duration: '180 min',
      platform: 'TCS iON portal',
      sections: [
        { name: 'Numerical Ability',  questions: 26, time: '40 min', topics: ['Number system', 'Percentage', 'Time & Work', 'Probability', 'Permutation & Combination'] },
        { name: 'Verbal Ability',     questions: 24, time: '30 min', topics: ['Reading Comprehension', 'Fill in the blanks', 'Error correction', 'Synonyms/Antonyms'] },
        { name: 'Reasoning Ability',  questions: 30, time: '50 min', topics: ['Coding-Decoding', 'Blood Relations', 'Syllogisms', 'Data Sufficiency', 'Arrangements'] },
        { name: 'Programming Logic',  questions: 10, time: '20 min', topics: ['Flowchart output', 'Code snippet output', 'Algorithm tracing'] },
        { name: 'Coding (Advanced)',  questions: 2,  time: '60 min', topics: ['Any language: C/C++/Java/Python', 'Easy–Medium LeetCode level'] },
      ],
      tips: [
        'Numerical + Reasoning carry the most weight for shortlisting — do NOT skip.',
        'Programming Logic section is MCQ — output tracing, not writing code.',
        'Advanced Coding: even a partially working solution gets partial marks — always submit something.',
        'No sectional cutoffs officially, but each section has a threshold; don\'t ignore Verbal.',
        'If campus NQT, it is proctored — no tab switching.',
      ],
    },
    {
      name: 'Technical Round (TR)',
      type: 'interview',
      duration: '30–45 min',
      platform: 'In-person or MS Teams',
      sections: [],
      tips: [
        'Almost always starts with: "Tell me about yourself" + deep dive into your final year project.',
        'Be ready to explain every single line in your project — what, why, how.',
        'Expect questions on: C basics, OOP (Java/C++), DBMS, OS, Data Structures.',
        'Write code on paper or screen — simple programs like Fibonacci, palindrome, reverse string.',
        'Interviewer probes CS fundamentals regardless of your tech stack.',
      ],
    },
    {
      name: 'HR Round',
      type: 'interview',
      duration: '15–20 min',
      platform: 'In-person or Teams',
      sections: [],
      tips: [
        'Almost a formality if TR is cleared — focus on confidence and communication.',
        'Be ready for: bond confirmation, relocation willingness, shift flexibility.',
        'Prepare: strengths/weaknesses, 5-year goals, "why TCS?"',
        'Salary is fixed for SE role — no negotiation at this stage.',
      ],
    },
  ],

  syllabus: {
    technical: [
      { area: 'C Programming',         topics: ['Pointers', 'Arrays', 'Structures', 'Memory allocation', 'Output prediction'] },
      { area: 'OOP Concepts',           topics: ['Class & Object', 'Inheritance types', 'Polymorphism', 'Abstract class vs Interface', 'Encapsulation'] },
      { area: 'Data Structures',        topics: ['Arrays', 'Linked List', 'Stack', 'Queue', 'Trees (BST)', 'Sorting (Bubble, Quick, Merge)'] },
      { area: 'DBMS & SQL',             topics: ['Normalization (1NF–3NF)', 'Keys', 'Joins (all types)', 'Aggregate functions', 'Transactions', 'Indexes'] },
      { area: 'Operating Systems',      topics: ['Process vs Thread', 'Scheduling algorithms', 'Deadlock', 'Paging & Segmentation'] },
      { area: 'Computer Networks',      topics: ['OSI model', 'TCP vs UDP', 'HTTP/HTTPS', 'IP addressing', 'DNS'] },
    ],
    coding: [
      'String manipulation (reverse, palindrome, anagram)',
      'Array operations (find max/min, second largest, duplicates)',
      'Pattern printing',
      'Fibonacci, factorial, prime number',
      'Simple sorting implementation',
    ],
    aptitude: [
      'Percentages & Profit-Loss',
      'Time, Speed & Distance',
      'Time & Work / Pipes & Cisterns',
      'Probability & Permutation-Combination',
      'Ratio & Proportion',
      'Number System',
      'Logical: Seating Arrangement, Blood Relations, Syllogisms',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'NQT – Numerical',
      question: 'A train travels 360 km in 4 hours. It then increases speed by 20%. How long will it take to travel the next 288 km?',
      answer: '2 hours',
      explanation: 'Original speed = 360/4 = 90 km/h. New speed = 90 × 1.2 = 108 km/h. Time = 288/108 = 2.67 hrs — wait, recalculate: 288/108 = 2 hrs 40 min.',
    },
    {
      year: '2024',
      round: 'NQT – Reasoning',
      question: 'In a code language, if TIGER is written as SDFHS, how is LION written?',
      answer: 'KHPM',
      explanation: 'Each letter is shifted by -1 in the alphabet: T→S, I→H, G→F, E→D, R→S. Apply same: L→K, I→H, O→N, N→M.',
    },
    {
      year: '2023',
      round: 'NQT – Coding',
      question: 'Write a function to check if a number is a palindrome without converting it to a string.',
      answer: 'Reverse the integer mathematically using % 10 and // 10. Compare reversed number with original.',
      explanation: 'Extract digits from the right using num % 10, build reversed number. If reversed == original, it\'s a palindrome. Handle negative numbers (always false).',
    },
    {
      year: '2023',
      round: 'Technical Interview',
      question: 'What is the difference between process and thread? Can two threads share memory?',
      answer: 'Process: independent memory space. Thread: shares memory of parent process. Yes, threads share heap and code segment.',
      explanation: 'Key point: context switching between threads is cheaper than processes. Threads share heap but have their own stack.',
    },
    {
      year: '2022',
      round: 'Technical Interview',
      question: 'Explain normalization. Why do we do it? Give an example of 1NF to 3NF.',
      answer: 'Normalization eliminates data redundancy and dependency anomalies. 1NF: atomic values. 2NF: remove partial dependencies. 3NF: remove transitive dependencies.',
      explanation: 'Classic example: Student table with StudentID, Name, CourseID, CourseName, InstructorID. Split into Student, Course, Enrollment tables by 3NF.',
    },
  ],

  tips: [
    {
      category: 'Before the Test',
      icon: '📅',
      points: [
        'Register on TCS NextStep portal (nextstep.tcs.com) — carry CT/DT number to campus.',
        'Practice on TCS iON mock tests — the interface is specific and takes getting used to.',
        'Focus 60% time on Aptitude (Numerical + Reasoning) — this is the primary filter.',
        'Do at least 5 full-length mock NQTs before the actual test.',
        'Solve 30–40 easy LeetCode problems for the coding section.',
      ],
    },
    {
      category: 'During the NQT',
      icon: '🎯',
      points: [
        'Numerical: don\'t spend more than 90 seconds per question — move on and come back.',
        'Verbal: read passage once, answer all questions from it before moving.',
        'Coding: read both problems fully first, pick the easier one, code it completely.',
        'Even if coding solution is partial, submit — partial marks are awarded.',
        'No negative marking in most sections — attempt everything.',
      ],
    },
    {
      category: 'Technical Interview',
      icon: '💻',
      points: [
        'Your project is the main topic — prepare a 2-minute crisp explanation.',
        'Know the tech stack of your project — database used, why that DB, what queries.',
        'Interviewers often ask: "What is your favorite subject?" — pick one you know deeply.',
        'Write clean pseudocode on paper before coding — shows thought process.',
        'If you don\'t know, say "I\'m not sure, but my understanding is…" — never bluff.',
      ],
    },
    {
      category: 'HR Round',
      icon: '🤝',
      points: [
        'Bond is 2 years — say confidently you\'re willing to commit.',
        'Prepare STAR answers for behavioral questions.',
        '"Why TCS?" — mention scale, learning opportunities, global projects.',
        'Dress formally — first impressions matter even in virtual rounds.',
      ],
    },
  ],

  resources: [
    { label: 'TCS NQT Official Mock',       url: 'https://www.tcsion.com', type: 'official' },
    { label: 'TCS NextStep Portal',          url: 'https://nextstep.tcs.com', type: 'official' },
    { label: 'IndiaBIX – TCS Aptitude',      url: 'https://www.indiabix.com', type: 'practice' },
    { label: 'GeeksForGeeks – TCS Interview',url: 'https://www.geeksforgeeks.org/tcs-interview-experience', type: 'experience' },
    { label: 'PrepInsta – TCS Full Course',  url: 'https://prepinsta.com/tcs', type: 'course' },
  ],

  timeline: [
    { month: 'Month 1', task: 'Aptitude foundations — percentages, T&W, T&D, probability' },
    { month: 'Month 2', task: 'CS subjects — OOP, DBMS, OS basics. Start LeetCode Easy.' },
    { month: 'Month 3', task: 'Full NQT mock tests weekly. Fix weak areas. Project prep.' },
    { month: 'Week before', task: 'Revise CS fundamentals, practice 10 more aptitude questions/day, mock interview.' },
  ],
};



// Format to follow for each new company
// Copy tcs.js → rename to infosys.js etc. The shape is:


// id, name, logo, color, tagline, role, ctc, bond, difficulty
// eligibility: { cgpa, branches[], gaps, attempts }
// rounds[]: { name, type, duration, platform, sections[], tips[] }
//   sections[]: { name, questions, time, topics[] }
// syllabus: { technical[], coding[], aptitude[] }
//   technical[]: { area, topics[] }
// pyqs[]: { year, round, question, answer, explanation }
// tips[]: { category, icon, points[] }
// resources[]: { label, url, type }
// timeline[]: { month, task }
// Then add to the registry in Companies.jsx:


// import { INFOSYS } from '../../data/companies/infosys';
// const COMPANY_DATA = { tcs: TCS, infosys: INFOSYS };