export const GOOGLE = {
  id: 'google',
  name: 'Google',
  logo: 'G',
  color: '#4285F4',
  tagline: 'FAANG benchmark — pure DSA, no aptitude fluff, extreme selectivity',
  role: 'Software Engineer (L3 — New Grad)',
  ctc: '₹30L–₹50L+ (Base ₹16–25L + RSUs + 15% bonus)',
  bond: 'None',
  difficulty: 'Hard',
  eligibility: {
    cgpa: '7.0+ CGPA preferred; no hard cutoff published, but resume screened strictly',
    branches: ['CSE', 'IT', 'ECE', 'EEE', 'MCA', 'M.Tech CS — any branch via referral/off-campus'],
    gaps: 'No explicit policy; strong profile compensates',
    attempts: 'Reapply after 6 months if rejected post-interviews',
  },

  rounds: [
    {
      name: 'Resume Shortlisting',
      type: 'screening',
      duration: 'Async — 2–6 weeks',
      platform: 'careers.google.com / campus portal',
      sections: [],
      tips: [
        'Approx. 90% of applicants are filtered here — this is the hardest gate.',
        'Quantify every project: "Reduced latency by 40%" beats "Worked on backend".',
        'List LeetCode rating, Codeforces rating, competitive programming achievements prominently.',
        'Open-source contributions and internships (especially Google STEP/SWE intern) drastically improve odds.',
        'On-campus: shortlisting is done from resumes submitted to placement cell — no NQT-style test.',
        'Off-campus: apply via Google Careers; referrals from Googlers accelerate visibility.',
      ],
    },
    {
      name: 'Online Assessment (OA)',
      type: 'online',
      duration: '60–70 min',
      platform: 'Google proprietary platform',
      sections: [
        {
          name: 'DSA Coding',
          questions: 2,
          time: '60 min',
          topics: [
            'Graphs (BFS/DFS, shortest path)',
            'Trees (BST, LCA, traversals)',
            'Arrays & prefix sums',
            'Sliding window / two pointers',
            'Dynamic Programming (medium)',
            'Topological sort',
          ],
        },
      ],
      tips: [
        'Questions are picked from a pool — PAN India candidates get 2 out of 8 available questions.',
        '6 of 8 are medium, 2 are hard — you will likely get at least one hard.',
        'No MCQs, no aptitude, no verbal — pure coding from the first round.',
        'No autocomplete: practice coding in plain Google Docs or a bare editor.',
        'Even partial solutions with clear comments on approach earn partial credit.',
        'Target: solve Q1 completely in 20 min, use remaining 40 min on Q2.',
      ],
    },
    {
      name: 'Technical Phone Screen',
      type: 'interview',
      duration: '45–60 min',
      platform: 'Google Meet + shared Google Doc',
      sections: [],
      tips: [
        'One medium-hard DSA problem, no autocomplete or syntax hints in the shared doc.',
        'Interviewer is a Google engineer or tech lead — they probe your thought process, not just the answer.',
        'Verbalize your approach before typing a single line — interviewers want to hear your reasoning.',
        'Ask clarifying questions upfront: constraints, input size, edge cases.',
        'After a working solution, be ready to optimize — they will ask for better time/space complexity.',
        'Graphs are the single most frequently reported topic in India phone screens (2023–2024).',
      ],
    },
    {
      name: 'Onsite / Virtual Onsite (4–5 rounds)',
      type: 'interview',
      duration: '45 min × 4–5 rounds (same day)',
      platform: 'Google Meet + shared Google Doc',
      sections: [
        { name: 'Coding Round 1', questions: 1, time: '45 min', topics: ['Medium-Hard DSA — follow-ups expected'] },
        { name: 'Coding Round 2', questions: 1, time: '45 min', topics: ['Medium-Hard DSA — different topic from R1'] },
        { name: 'Coding Round 3', questions: 1, time: '45 min', topics: ['Open-ended / matrix / DP / advanced graphs'] },
        { name: 'Coding Round 4', questions: 1, time: '45 min', topics: ['Prefix/suffix, range queries, hashing'] },
        { name: 'Googleyness / Behavioral', questions: 0, time: '45 min', topics: ['Leadership, courage, teamwork, inclusion, STAR stories'] },
      ],
      tips: [
        'For L3 (new grad): zero system design — all rounds are coding + Googleyness.',
        'System design appears only at L5+ (senior roles).',
        'Each interviewer gives an independent rating — one bad round can be offset by strong others.',
        'After onsite, a Hiring Committee reviews all feedback before any offer; this takes 1–2 weeks.',
        'Feedback is not directly shared with you, but recruiter will give a general sense.',
        'If HC passes you, Team Matching begins — you must find a team willing to take you before offer is finalized.',
      ],
    },
  ],

  syllabus: {
    technical: [
      {
        area: 'Graphs',
        topics: [
          'BFS & DFS (both iterative and recursive)',
          'Dijkstra\'s shortest path',
          'Topological sort (BFS Kahn\'s + DFS)',
          'Cycle detection (directed & undirected)',
          'Union-Find / DSU',
          'Number of Islands, Connected Components',
        ],
      },
      {
        area: 'Trees',
        topics: [
          'Inorder / Preorder / Postorder traversal',
          'LCA (Lowest Common Ancestor)',
          'BST operations + validation',
          'Height, diameter, path sum',
          'Serialize / Deserialize binary tree',
        ],
      },
      {
        area: 'Dynamic Programming',
        topics: [
          'Memoization vs tabulation',
          'Longest Increasing Subsequence',
          'Knapsack variants',
          'Matrix DP (min path sum, unique paths)',
          'Partition DP',
          'DP on strings (Edit Distance, LCS)',
        ],
      },
      {
        area: 'Arrays & Strings',
        topics: [
          'Sliding window (max sum, longest substring)',
          'Two pointers',
          'Prefix sums & range sum queries',
          'Sorting-based tricks (merge intervals, meeting rooms)',
          'Kadane\'s algorithm',
        ],
      },
      {
        area: 'Heaps & Priority Queues',
        topics: [
          'Min-heap / Max-heap operations',
          'Kth largest/smallest element',
          'Merge K sorted lists',
          'Top K frequent elements',
        ],
      },
      {
        area: 'Hashing',
        topics: [
          'HashMap / HashSet patterns',
          'Anagram grouping',
          'Two-sum variants',
          'Frequency counting',
          'Subarray sum equals K',
        ],
      },
    ],
    coding: [
      'Graphs: BFS/DFS, shortest paths, topological sort (highest frequency in India interviews)',
      'Trees: LCA, path problems, BST validation, serialization',
      'DP: subsequences, partitions, matrix problems',
      'Arrays: sliding window, prefix sums, interval merging',
      'Heaps: Kth largest, merge K sorted, median finder',
      'Strings: pattern matching, anagrams, palindrome substrings',
    ],
    aptitude: [
      // Google has no aptitude round — this section is intentionally minimal
      'No aptitude / verbal / reasoning section in Google\'s process.',
      'Mathematical reasoning appears indirectly: time/space complexity analysis (Big O) is mandatory in every round.',
      'Combinatorics and probability may appear within DSA problems (not standalone aptitude questions).',
    ],
  },

  pyqs: [
    {
      year: '2024',
      round: 'Online Assessment — On-Campus',
      question: 'Given N friends, each remembering some subsequence of an array, check if a valid array exists and find it. E.g. friend[0]={1,4,2}, friend[1]={2,5,3}, friend[2]={1,2,3} → one valid array: {1,4,2,5,3,6}.',
      answer: 'Topological Sort. Build a directed graph from consecutive elements in each friend\'s subsequence. Run Kahn\'s BFS; if a valid topological order exists with no cycle, that order is the array.',
      explanation: 'Interviewer accepted both BFS (Kahn\'s) and DFS-based topological sort. Solving this in 20–25 min with both approaches impressed the interviewer enough to skip the second question.',
    },
    {
      year: '2024',
      round: 'Onsite — Coding Round 2',
      question: 'Given an N×M field, find the minimum 3×3 subgrid where all 9 cells are non-zero.',
      answer: 'Prefix sum / sliding window. Precompute a 2D prefix sum of zero positions. Slide a 3×3 window across the grid; a valid window has zero-count = 0 in O(N×M) time.',
      explanation: 'Follow-up: optimize space to O(M). Interviewer also asked for all edge cases — empty grid, grid smaller than 3×3.',
    },
    {
      year: '2024',
      round: 'Technical Phone Screen — India',
      question: 'Given a stream of share market data with potential updates to older values, efficiently find the current maximum, minimum, and current (latest) values at any point.',
      answer: 'Use a max-heap + min-heap + variable for current. For updates to older values, use a lazy-deletion heap. Multiple solutions exist with different time-space tradeoffs; discuss all before coding.',
      explanation: 'Interviewer wanted exploration of multiple solutions and explicit tradeoff discussion. Jumping straight to code without discussing alternatives is a common failure mode in Google interviews.',
    },
    {
      year: '2023',
      round: 'Onsite — Coding Round',
      question: 'Given a class Flight with {source, arrivalTime, destination, departureTime}, find the shortest path from source S to destination D before a given deadline.',
      answer: 'Model as a graph: airports are nodes, flights are directed edges with weight = travel time. Use Dijkstra\'s / BFS with state = (airport, currentTime). Prune paths exceeding deadline.',
      explanation: 'Problem is a variant of "flight itinerary" + "time-constrained shortest path". Key insight: state includes current time, not just current node.',
    },
    {
      year: '2023',
      round: 'Googleyness Round',
      question: 'Share a time you demonstrated courage by challenging the status quo. What was the outcome?',
      answer: 'Use STAR format: Situation → Task → Action → Result. Google looks for intellectual honesty, not just a happy ending. Sharing genuine failures-and-learnings is valued over polished success stories.',
      explanation: 'Other common Googleyness prompts: "Describe your most cherished technical accomplishment", "Tell me about a time you fostered inclusion", "Recall the most challenging moment in a project".',
    },
  ],

  tips: [
    {
      category: 'Building the Profile',
      icon: '🏗️',
      points: [
        'LeetCode 200+ problems solved (target: 150 Medium, 30 Hard) before applying.',
        'Competitive programming rating (Codeforces Specialist / LeetCode 1800+) is a strong resume signal.',
        'Google STEP Internship (for 2nd year) and SWE Internship (3rd year) are the #1 on-ramp — PPO conversion is real.',
        'Open-source contributions on GitHub (especially to large projects) improve shortlisting odds significantly.',
        'Referrals work — cold-message Googlers on LinkedIn; many respond if your profile is strong.',
      ],
    },
    {
      category: 'Coding Interview Strategy',
      icon: '💻',
      points: [
        'Never code in silence: explain your approach out loud as you think — interviewers grade communication.',
        'Start with brute force + complexity, then optimize — don\'t jump to optimal silently.',
        'Practice in Google Docs (no autocomplete, no syntax highlighting) — this is the actual interview environment.',
        'After every solution, proactively mention edge cases: empty input, single element, negative numbers, overflow.',
        'Graphs are disproportionately frequent in India Google interviews — master BFS/DFS/Dijkstra deeply.',
        'If stuck, think aloud. Partial credit exists; silence does not.',
      ],
    },
    {
      category: 'Googleyness Prep',
      icon: '🤝',
      points: [
        'Prepare 5–6 STAR stories covering: leadership, disagreement, failure, innovation, inclusion.',
        'Google explicitly evaluates: "Does this person question assumptions?" — show intellectual courage.',
        'Avoid rehearsed-sounding answers; interviewers ask follow-up questions to test authenticity.',
        'Read Google\'s "How We Hire" page and their stated values — align your stories to them naturally.',
      ],
    },
    {
      category: 'Timeline & Patience',
      icon: '📅',
      points: [
        'Average time from OA to offer: 5–8 weeks; can stretch to 12+ weeks with HC review and team matching.',
        'Recruiter ghosting after onsite is common — follow up politely after 2 weeks.',
        'Team Matching after HC approval is a separate step: you must be accepted by a team, not just the HC.',
        'If rejected, the mandatory wait is 6 months before reapplying — use the time to level up LC rating.',
      ],
    },
  ],

  resources: [
    { label: 'Google Careers India',              url: 'https://careers.google.com/locations/india/', type: 'official' },
    { label: 'Google Interview Prep (official)',   url: 'https://techdevguide.withgoogle.com/paths/interview/', type: 'official' },
    { label: 'LeetCode — Google tagged problems',  url: 'https://leetcode.com/company/google/', type: 'practice' },
    { label: 'GFG — Google Interview Experiences', url: 'https://www.geeksforgeeks.org/google-interview-experience-for-swe-on-campus-2024/', type: 'experience' },
    { label: 'GFG — Google SDE Sheet',             url: 'https://www.geeksforgeeks.org/google-sde-sheet-interview-questions-and-answers/', type: 'practice' },
    { label: 'IGotAnOffer — Google SWE Guide',     url: 'https://igotanoffer.com/blogs/tech/google-software-engineer-interview', type: 'course' },
    { label: 'Levels.fyi — Google India Salaries', url: 'https://www.levels.fyi/companies/google/salaries/software-engineer/locations/india', type: 'official' },
  ],

  timeline: [
    { month: 'Month 1–2', task: 'LeetCode Easy mastery (80 problems) + Arrays, Strings, Hashing patterns.' },
    { month: 'Month 3–4', task: 'Trees + Graphs depth — BFS/DFS/Dijkstra/Topological Sort. 60 Medium problems.' },
    { month: 'Month 5', task: 'Dynamic Programming (50 problems). Heaps + Priority Queues. Start timed contests.' },
    { month: 'Month 6', task: '30 Hard problems. Mock interviews (Pramp / Interviewing.io). Practice in Google Docs.' },
    { month: 'Week before', task: 'Revise top 50 Google-tagged LeetCode problems. Rehearse 5 Googleyness STAR stories.' },
  ],
};

// Add to the registry in Companies.jsx:
// import { GOOGLE } from '../../data/companies/google';
// const COMPANY_DATA = { tcs: TCS, google: GOOGLE };