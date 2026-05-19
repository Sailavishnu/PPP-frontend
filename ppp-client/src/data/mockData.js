// ── XP / Rank system ──────────────────────────────────────────────────
export const RANKS = [
  { id: 'bronze',   label: 'Bronze',   minXP: 0,    maxXP: 499,  color: '#CD7F32', bg: 'from-amber-700 to-amber-600',   icon: '🥉', perks: 'Basic roadmap access' },
  { id: 'silver',   label: 'Silver',   minXP: 500,  maxXP: 1499, color: '#A8A9AD', bg: 'from-slate-400 to-slate-300',    icon: '🥈', perks: 'Peer comparisons unlocked' },
  { id: 'gold',     label: 'Gold',     minXP: 1500, maxXP: 2999, color: '#FFD700', bg: 'from-yellow-400 to-yellow-300',  icon: '🥇', perks: 'Senior mentor sessions' },
  { id: 'platinum', label: 'Platinum', minXP: 3000, maxXP: 4999, color: '#E5E4E2', bg: 'from-cyan-400 to-sky-300',       icon: '💎', perks: 'Priority mock interviews' },
  { id: 'diamond',  label: 'Diamond',  minXP: 5000, maxXP: 9999, color: '#B9F2FF', bg: 'from-sky-400 to-indigo-400',     icon: '♦️', perks: 'Alumni network access' },
  { id: 'legend',   label: 'Legend',   minXP: 10000,maxXP: Infinity, color: '#A855F7', bg: 'from-violet-500 to-purple-400', icon: '👑', perks: 'Verified badge + referrals' },
];

export const XP_ACTIONS = [
  { id: 'solve_easy',    label: 'Solve Easy problem',      xp: 10,  icon: '💻' },
  { id: 'solve_medium',  label: 'Solve Medium problem',    xp: 25,  icon: '💻' },
  { id: 'solve_hard',    label: 'Solve Hard problem',      xp: 50,  icon: '💻' },
  { id: 'streak_7',      label: '7-day streak',            xp: 100, icon: '🔥' },
  { id: 'streak_30',     label: '30-day streak',           xp: 500, icon: '🔥' },
  { id: 'aptitude_quiz', label: 'Complete aptitude quiz',  xp: 15,  icon: '🧮' },
  { id: 'mock_interview',label: 'Mock interview session',  xp: 80,  icon: '🎤' },
  { id: 'resume_upload', label: 'Upload & analyze resume', xp: 50,  icon: '📄' },
  { id: 'stage_complete',label: 'Complete a stage',        xp: 300, icon: '🗺️' },
  { id: 'daily_goal',    label: 'Hit daily goal',          xp: 20,  icon: '✅' },
];

export function getRank(xp) {
  return RANKS.slice().reverse().find(r => xp >= r.minXP) || RANKS[0];
}

export function getNextRank(xp) {
  return RANKS.find(r => r.minXP > xp) || null;
}

export function xpProgress(xp) {
  const rank = getRank(xp);
  const next = getNextRank(xp);
  if (!next) return 100;
  const range = next.minXP - rank.minXP;
  const done  = xp - rank.minXP;
  return Math.round((done / range) * 100);
}

// ── Mock User ─────────────────────────────────────────────────────────
export const MOCK_USER = {
  id: '1',
  name: 'Vishnu',
  email: 'vishnu@example.com',
  college: 'VIT Chennai',
  branch: 'CSE',
  currentYear: 3,
  targetGradYear: 2026,
  targetCompanies: ['TCS', 'Infosys', 'Amazon'],
  streak: 14,
  currentStage: 2,
  onboardingComplete: true,
  isEmailVerified: true,
  xp: 1840,
  skillVector: { dsa: 0.55, aptitude: 0.60, coreCS: 0.45, oops: 0.50, communication: 0.65 },
};

// ── Roadmap ───────────────────────────────────────────────────────────
export const MOCK_ROADMAP_STAGES = [
  {
    id: 1, label: 'Foundation', status: 'done',
    topics: ['Arrays', 'Strings', 'Basic Math', 'Complexity Analysis'],
    meta: '4 weeks · 42 problems solved',
    xpReward: 300,
    btn: 'View Stage',
  },
  {
    id: 2, label: 'Core Building', status: 'active',
    topics: ['Linked Lists', 'Stacks & Queues', 'Recursion', 'Sorting'],
    meta: 'Week 5–8 · 18/32 problems done',
    xpReward: 300,
    btn: 'Continue',
  },
  {
    id: 3, label: 'Advanced DSA', status: 'locked',
    topics: ['Trees', 'Graphs', 'DP', 'Heaps'],
    meta: 'Unlocks after Stage 2',
    xpReward: 300,
    btn: 'Locked',
  },
  {
    id: 4, label: 'Core CS', status: 'locked',
    topics: ['OS', 'DBMS', 'Computer Networks', 'OOPs'],
    meta: 'Unlocks after Stage 3',
    xpReward: 300,
    btn: 'Locked',
  },
  {
    id: 5, label: 'Aptitude + GD', status: 'locked',
    topics: ['Quant', 'Logical', 'Verbal', 'Group Discussion'],
    meta: 'Unlocks after Stage 4',
    xpReward: 300,
    btn: 'Locked',
  },
  {
    id: 6, label: 'Interview Ready', status: 'locked',
    topics: ['HR Questions', 'Tech Interview', 'Resume Polish', 'Mock Drives'],
    meta: 'Final Stage',
    xpReward: 300,
    btn: 'Locked',
  },
];

// ── DSA ───────────────────────────────────────────────────────────────
export const MOCK_DSA_PROBLEMS = [
  { id: 1, title: 'Two Sum', topic: 'Arrays', difficulty: 'Easy', status: 'solved', pattern: 'Hash Map', leetcode: '#1' },
  { id: 2, title: 'Best Time to Buy and Sell Stock', topic: 'Arrays', difficulty: 'Easy', status: 'solved', pattern: 'Sliding Window', leetcode: '#121' },
  { id: 3, title: 'Contains Duplicate', topic: 'Arrays', difficulty: 'Easy', status: 'solved', pattern: 'Hash Set', leetcode: '#217' },
  { id: 4, title: 'Product of Array Except Self', topic: 'Arrays', difficulty: 'Medium', status: 'attempted', pattern: 'Prefix Sum', leetcode: '#238' },
  { id: 5, title: 'Maximum Subarray', topic: 'Arrays', difficulty: 'Medium', status: 'todo', pattern: "Kadane's", leetcode: '#53' },
  { id: 6, title: 'Merge Intervals', topic: 'Arrays', difficulty: 'Medium', status: 'todo', pattern: 'Sorting', leetcode: '#56' },
  { id: 7, title: 'Valid Parentheses', topic: 'Stack', difficulty: 'Easy', status: 'solved', pattern: 'Stack', leetcode: '#20' },
  { id: 8, title: 'Longest Substring Without Repeating', topic: 'String', difficulty: 'Medium', status: 'attempted', pattern: 'Sliding Window', leetcode: '#3' },
];

// ── Aptitude ──────────────────────────────────────────────────────────
export const MOCK_APTITUDE_TOPICS = [
  { id: 1, name: 'Number System', icon: '🔢', total: 40, done: 28, difficulty: 'Medium' },
  { id: 2, name: 'Percentage', icon: '📊', total: 35, done: 35, difficulty: 'Easy' },
  { id: 3, name: 'Time & Work', icon: '⏱', total: 30, done: 12, difficulty: 'Medium' },
  { id: 4, name: 'Profit & Loss', icon: '💰', total: 25, done: 0, difficulty: 'Easy' },
  { id: 5, name: 'Logical Reasoning', icon: '🧩', total: 50, done: 8, difficulty: 'Hard' },
  { id: 6, name: 'Verbal Ability', icon: '📝', total: 40, done: 20, difficulty: 'Medium' },
];

// ── Companies ─────────────────────────────────────────────────────────
export const MOCK_COMPANIES = [
  { id: 'tcs',        name: 'TCS',              logo: 'T',   color: '#1a73e8', role: 'Systems Engineer',          ctc: '3.36 LPA',      rounds: ['TCS NQT', 'TR', 'HR'],             difficulty: 'Medium' },
  { id: 'infosys',    name: 'Infosys',          logo: 'I',   color: '#007CC3', role: 'Systems Engineer',          ctc: '3.6 LPA',       rounds: ['Aptitude', 'Pseudocode', 'TR', 'HR'], difficulty: 'Easy' },
  { id: 'wipro',      name: 'Wipro',            logo: 'W',   color: '#341F6B', role: 'Project Engineer',          ctc: '3.5 LPA',       rounds: ['NLET', 'TR', 'HR'],                difficulty: 'Easy' },
  { id: 'accenture',  name: 'Accenture',        logo: 'Ac',  color: '#A100FF', role: 'Associate Software Eng.',   ctc: '3.5–4.5 LPA',   rounds: ['Cognitive', 'Coding', 'TR', 'HR'],  difficulty: 'Easy' },
  { id: 'capgemini',  name: 'Capgemini',        logo: 'Cap', color: '#0070AD', role: 'Analyst',                   ctc: '4 LPA',         rounds: ['Aptitude', 'Pseudocode', 'TR', 'HR'], difficulty: 'Easy' },
  { id: 'cognizant',  name: 'Cognizant',        logo: 'CTS', color: '#0033A0', role: 'GenC / GenC Next',          ctc: '4–6.75 LPA',    rounds: ['CCAT', 'Coding', 'TR', 'HR'],      difficulty: 'Medium' },
  { id: 'zoho',       name: 'Zoho',             logo: 'Z',   color: '#E42527', role: 'Software Developer',        ctc: '4.6–9 LPA',     rounds: ['Aptitude', 'Coding x2', 'TR', 'HR'], difficulty: 'Medium' },
  { id: 'embedur',    name: 'embedUR Systems',  logo: 'eR',  color: '#0057A8', role: 'Software Engineer',         ctc: '6–8 LPA',       rounds: ['Aptitude', 'Coding', 'TR', 'HR'],  difficulty: 'Medium' },
  { id: 'amazon',     name: 'Amazon',           logo: 'A',   color: '#FF9900', role: 'SDE-1',                     ctc: '28–45 LPA',     rounds: ['OA', 'Tech x2', 'Bar Raiser'],     difficulty: 'Hard' },
  { id: 'microsoft',  name: 'Microsoft',        logo: 'M',   color: '#00A4EF', role: 'SDE-1',                     ctc: '27–45 LPA',     rounds: ['OA', 'Tech x4'],                   difficulty: 'Hard' },
  { id: 'google',     name: 'Google',           logo: 'G',   color: '#4285F4', role: 'Software Engineer (L3)',    ctc: '30–50L+ LPA',   rounds: ['OA', 'Phone Screen', 'Onsite x4'], difficulty: 'Hard' },
];

// ── Friends (with XP) ─────────────────────────────────────────────────
export const MOCK_FRIENDS = [
  { id: 1, name: 'Karthik S.', college: 'VIT Chennai', streak: 22, solved: 87, stage: 3, avatar: 'K', targetCompany: 'Amazon', xp: 3240 },
  { id: 2, name: 'Priya M.', college: 'Anna University', streak: 14, solved: 64, stage: 2, avatar: 'P', targetCompany: 'TCS', xp: 1840 },
  { id: 3, name: 'Rohit V.', college: 'SRM Institute', streak: 7, solved: 45, stage: 2, avatar: 'R', targetCompany: 'Wipro', xp: 980 },
  { id: 4, name: 'Anjali K.', college: 'NIT Trichy', streak: 31, solved: 112, stage: 4, avatar: 'A', targetCompany: 'Microsoft', xp: 5420 },
];

// ── Notifications ─────────────────────────────────────────────────────
export const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'streak', title: 'Streak milestone!', body: "You've maintained a 14-day streak 🔥", time: '2h ago', read: false },
  { id: 2, type: 'sr', title: '5 problems due for revision', body: 'Two Sum, Valid Parentheses and 3 more', time: '5h ago', read: false },
  { id: 3, type: 'rank', title: 'Rank up! You are now Gold 🥇', body: 'You crossed 1500 XP. New perks unlocked.', time: '6h ago', read: false },
  { id: 4, type: 'friend', title: 'Karthik solved 3 problems', body: 'Your friend is on a roll today!', time: '8h ago', read: false },
  { id: 5, type: 'tip', title: 'Senior tip on Binary Search', body: '"Always check if mid+1 causes overflow" — Arun, Infosys 24', time: '1d ago', read: true },
  { id: 6, type: 'drive', title: 'TCS drive at your college', body: 'Registration closes in 3 days', time: '2d ago', read: true },
];

// ── SR Queue ──────────────────────────────────────────────────────────
export const MOCK_SR_QUEUE = [
  { id: 1, title: 'Two Sum', topic: 'Arrays', difficulty: 'Easy', dueIn: 'Today' },
  { id: 2, title: 'Valid Parentheses', topic: 'Stack', difficulty: 'Easy', dueIn: 'Today' },
  { id: 3, title: 'Merge Sorted Array', topic: 'Arrays', difficulty: 'Easy', dueIn: 'Tomorrow' },
];

// ── Colleges ──────────────────────────────────────────────────────────
export const COLLEGES = [
  'VIT Chennai', 'VIT Vellore', 'SRM Institute', 'Anna University', 'NIT Trichy',
  'NIT Warangal', 'BITS Pilani', 'PSG College of Technology', 'Amrita University',
  'Sastra University', 'Manipal Institute of Technology', 'Thapar University',
];

export const SENIOR_COMMENTS = [
  { id: 1, name: 'Arun K.', company: 'Infosys', year: 2024, text: 'Two Sum is asked in almost every TCS drive. Know the HashMap approach cold.', helpful: 42 },
  { id: 2, name: 'Divya M.', company: 'TCS', year: 2024, text: "Practice sliding window pattern until it's second nature. Saved me in the OA.", helpful: 38 },
];

// ── Community: Senior Members ─────────────────────────────────────────────────
export const COMMUNITY_MEMBERS = [
  { id: 's1', name: 'Arun K.',       avatar: 'A', college: 'VIT Chennai',      gradYear: 2024, company: 'Infosys',   role: 'Systems Engineer', verified: true,  xp: 4200, bio: 'Cracked Infosys SP through HackWithInfy 2023. Happy to mentor on DSA + system thinking.' },
  { id: 's2', name: 'Divya M.',      avatar: 'D', college: 'Anna University',  gradYear: 2024, company: 'TCS',       role: 'Systems Engineer', verified: true,  xp: 3100, bio: 'TCS NQT topper — guide on aptitude + pseudocode.' },
  { id: 's3', name: 'Karthik S.',    avatar: 'K', college: 'NIT Trichy',       gradYear: 2023, company: 'Amazon',    role: 'SDE-1',            verified: true,  xp: 7800, bio: '5 SDE offers in final year. Ask me anything about Bar Raiser rounds.' },
  { id: 's4', name: 'Priya M.',      avatar: 'P', college: 'PSG Tech',         gradYear: 2024, company: 'Google',    role: 'SWE L3',           verified: true,  xp: 9400, bio: 'Off-campus Google offer through referral. Coaching juniors on Leetcode + behavioral rounds.' },
  { id: 's5', name: 'Rohit V.',      avatar: 'R', college: 'SRM Institute',    gradYear: 2024, company: 'Wipro',     role: 'Project Engineer', verified: false, xp: 2100, bio: 'Wipro Elite NTH 2024. DM for NLET tips.' },
  { id: 's6', name: 'Anjali K.',     avatar: 'A', college: 'BITS Pilani',      gradYear: 2023, company: 'Microsoft', role: 'SDE-1',            verified: true,  xp: 8200, bio: 'Microsoft Engage 2022 → PPO. Reach out for system design and OOP prep.' },
  { id: 's7', name: 'Sanjay R.',     avatar: 'S', college: 'VIT Vellore',      gradYear: 2024, company: 'Zoho',      role: 'Member Tech Staff', verified: true,  xp: 3700, bio: 'Zoho 5-round survivor. Will share full question bank if you DM.' },
  { id: 's8', name: 'Meera P.',      avatar: 'M', college: 'NIT Warangal',     gradYear: 2023, company: 'Accenture', role: 'AASE',             verified: false, xp: 1800, bio: 'Accenture AASE through campus. Open to DM for HR round prep.' },
];

// ── Community: Interview Experience Posts ─────────────────────────────────────
export const EXPERIENCE_POSTS = [
  {
    id: 'e1', authorId: 's3', company: 'Amazon', role: 'SDE-1', round: 'Bar Raiser', year: 2024,
    title: 'Amazon Bar Raiser — what they actually look for',
    body: "The Bar Raiser isn't about the answer — it's about clarity of thought. I was asked about a project failure (Leadership Principle: Are Right A Lot + Earn Trust). I went STAR format, owned the mistake, explained the learning. Got the offer next week. Tip: prepare 12 Leadership Principle stories cold, with metrics.",
    likes: 89, repliesCount: 14, createdAt: '2024-03-12T08:30:00Z',
  },
  {
    id: 'e2', authorId: 's4', company: 'Google', role: 'SWE L3', round: 'Phone Screen', year: 2024,
    title: 'Google phone screen — graphs every time',
    body: "Got asked Shortest Path with constraints. They want you to talk through brute force first, then DFS, then Dijkstra with explanations. I coded in plain Google Doc — no IDE, no autocomplete. Practiced this for 2 weeks beforehand. The interviewer values verbal reasoning more than perfect code.",
    likes: 142, repliesCount: 23, createdAt: '2024-04-05T10:15:00Z',
  },
  {
    id: 'e3', authorId: 's1', company: 'Infosys', role: 'Specialist Programmer', round: 'HackWithInfy Final', year: 2023,
    title: 'How I cleared HackWithInfy and got SP role (21 LPA)',
    body: "Round 1: 3 hours, 3 problems — solved 2.5. Round 2: 4 hours, 2 hard problems. Round 3 was a video interview — they asked about my Round 2 approach and a system design Q (URL shortener). My advice: Codeforces Specialist+ rating is the real benchmark. Pure DSA grind.",
    likes: 76, repliesCount: 9, createdAt: '2024-02-20T14:00:00Z',
  },
  {
    id: 'e4', authorId: 's2', company: 'TCS', role: 'Systems Engineer', round: 'TCS NQT', year: 2024,
    title: 'TCS NQT — finished it in 90 min with full score',
    body: "Aptitude: 30 questions, focus on time-distance and percentage. Verbal: simple grammar, don't overthink. Coding: 2 questions — string reverse and prime check. Section-wise timing matters more than overall. Don't waste time on one section.",
    likes: 54, repliesCount: 11, createdAt: '2024-03-28T09:00:00Z',
  },
  {
    id: 'e5', authorId: 's6', company: 'Microsoft', role: 'SDE-1', round: 'System Design', year: 2023,
    title: 'Microsoft system design round (new grad) — yes it exists',
    body: "Was told no system design for new grad — that was wrong. Got asked to design a notification service. They expected: API design, database schema, scaling considerations. I drew on shared whiteboard. Prep tip: read Designing Data-Intensive Apps even as a fresher.",
    likes: 98, repliesCount: 17, createdAt: '2024-01-15T16:45:00Z',
  },
  {
    id: 'e6', authorId: 's7', company: 'Zoho', role: 'Member Technical Staff', round: 'Round 4 (Tech)', year: 2024,
    title: 'Zoho 5-round breakdown — they test depth, not breadth',
    body: "R1 Aptitude (eliminate 70%), R2 Programming basics, R3 Advanced coding (2 hard), R4 Tech interview with project deep-dive, R5 HR. The Round 4 is where they break you — be ready to explain every line of code in your projects. They asked me about a function I wrote 2 years ago.",
    likes: 67, repliesCount: 12, createdAt: '2024-05-02T11:20:00Z',
  },
];

// ── Community: Tips Feed (free-form) ──────────────────────────────────────────
export const TIPS_POSTS = [
  { id: 't1', authorId: 's3', body: "Hot take: solving 500 LC problems with no pattern recognition is worse than solving 150 with deep understanding. Quality > quantity.", likes: 156, repliesCount: 18, createdAt: '2024-05-10T07:00:00Z' },
  { id: 't2', authorId: 's4', body: "For Google: spend the first 5 min asking clarifying questions before writing a single line. They grade communication more than code.", likes: 124, repliesCount: 9,  createdAt: '2024-05-08T19:30:00Z' },
  { id: 't3', authorId: 's6', body: "If your resume has 'Familiar with X' anywhere — delete it. They WILL grill you on it expecting expert-level answers.", likes: 87,  repliesCount: 6,  createdAt: '2024-05-06T13:15:00Z' },
  { id: 't4', authorId: 's1', body: "Mock interviews with strangers on Pramp helped me more than any course. Real anxiety simulation > comfortable practice.", likes: 64,  repliesCount: 4,  createdAt: '2024-05-04T20:00:00Z' },
  { id: 't5', authorId: 's7', body: "Zoho-bound folks: practice writing code on paper. Their 3rd round is on paper, no compiler. Most people fail because they're rusty without IDE.", likes: 51, repliesCount: 7,  createdAt: '2024-05-02T08:45:00Z' },
  { id: 't6', authorId: 's2', body: "TCS NQT: don't memorize aptitude shortcuts you don't understand. They modify the question slightly and you'll blank out.", likes: 43,  repliesCount: 3,  createdAt: '2024-04-29T11:00:00Z' },
];

// ── Community: Replies (for posts) ────────────────────────────────────────────
export const POST_REPLIES = {
  e1: [
    { id: 'r1', authorId: 's1', body: 'Confirming this — 12 LP stories is the sweet spot. I prepared 6 and ran out by round 3.', createdAt: '2024-03-12T10:00:00Z' },
    { id: 'r2', authorId: 's6', body: 'Same experience at Microsoft. They explicitly look for the failure + learning combo.', createdAt: '2024-03-13T14:00:00Z' },
  ],
  e2: [
    { id: 'r3', authorId: 's3', body: 'Practicing in Docs is underrated. I lost 15 min in my first phone screen because of muscle memory for IDE shortcuts.', createdAt: '2024-04-06T08:00:00Z' },
  ],
  t1: [
    { id: 'r4', authorId: 's2', body: 'This. I rushed through 300 problems before TCS — bombed it because I couldn\'t recognize the pattern under pressure.', createdAt: '2024-05-10T09:00:00Z' },
  ],
};

// ── Community: Chat Conversations ─────────────────────────────────────────────
// Group channels (one per major company) + sample DMs
export const INITIAL_CONVERSATIONS = [
  // Group channels
  { id: 'g_tcs',       type: 'group', name: 'tcs-prep',       company: 'tcs',       members: ['s1','s2','s5','me'], unread: 2 },
  { id: 'g_google',    type: 'group', name: 'google-prep',    company: 'google',    members: ['s3','s4','s6','me'], unread: 0 },
  { id: 'g_amazon',    type: 'group', name: 'amazon-prep',    company: 'amazon',    members: ['s3','s6','me'],      unread: 5 },
  { id: 'g_infosys',   type: 'group', name: 'infosys-prep',   company: 'infosys',   members: ['s1','s2','me'],      unread: 0 },
  { id: 'g_zoho',      type: 'group', name: 'zoho-prep',      company: 'zoho',      members: ['s7','me'],           unread: 1 },
  // DMs
  { id: 'd_s3',        type: 'dm',    peerId: 's3',                                                                 unread: 1 },
  { id: 'd_s4',        type: 'dm',    peerId: 's4',                                                                 unread: 0 },
];

export const INITIAL_MESSAGES = {
  g_tcs: [
    { id: 'm1', authorId: 's2', body: 'Just gave the NQT yesterday — Verbal section was easier than mock papers.', createdAt: '2024-05-11T09:00:00Z' },
    { id: 'm2', authorId: 's1', body: 'For coding, did they keep the same difficulty?', createdAt: '2024-05-11T09:05:00Z' },
    { id: 'm3', authorId: 's2', body: 'Pretty much. Both questions were string-based. One was anagram check.', createdAt: '2024-05-11T09:08:00Z' },
    { id: 'm4', authorId: 's5', body: 'When does the result come?', createdAt: '2024-05-11T10:00:00Z' },
  ],
  g_google: [
    { id: 'm5', authorId: 's4', body: 'Anyone preparing for Google off-campus? Phone screens have been heavy on graphs.', createdAt: '2024-05-10T18:00:00Z' },
    { id: 'm6', authorId: 's3', body: 'Confirming. Last 3 candidates I mock-interviewed all got Dijkstra variants.', createdAt: '2024-05-10T18:30:00Z' },
  ],
  g_amazon: [
    { id: 'm7',  authorId: 's3', body: 'New cohort starting prep — drop your weak areas, I\'ll share resources.', createdAt: '2024-05-12T08:00:00Z' },
    { id: 'm8',  authorId: 's6', body: 'I can take system design questions for L4+ folks.', createdAt: '2024-05-12T08:30:00Z' },
    { id: 'm9',  authorId: 'me', body: 'I\'m weak on DP — any structured resource?', createdAt: '2024-05-12T09:00:00Z' },
    { id: 'm10', authorId: 's3', body: 'Striver\'s DP playlist is the best. 50 problems, all patterns covered.', createdAt: '2024-05-12T09:15:00Z' },
    { id: 'm11', authorId: 's6', body: 'And solve them in 2 passes — memoization first, then tabulation.', createdAt: '2024-05-12T09:18:00Z' },
  ],
  g_infosys: [
    { id: 'm12', authorId: 's1', body: 'HackWithInfy 2024 dates were announced. Check careers page.', createdAt: '2024-05-11T07:00:00Z' },
  ],
  g_zoho: [
    { id: 'm13', authorId: 's7', body: 'PSA: Zoho 2024 batch is recruiting. Round 1 starts next week.', createdAt: '2024-05-13T08:00:00Z' },
  ],
  d_s3: [
    { id: 'd1', authorId: 's3', body: 'Hey! Saw you in the Amazon prep group. Need help with anything specific?', createdAt: '2024-05-12T11:00:00Z' },
  ],
  d_s4: [
    { id: 'd2', authorId: 'me', body: 'Hi Priya, would love to know how you balanced LeetCode with college coursework.', createdAt: '2024-05-09T15:00:00Z' },
    { id: 'd3', authorId: 's4', body: 'Hey! I treated LC as a daily habit — 2 problems before classes, no exceptions. Took me a year to build that consistency though.', createdAt: '2024-05-09T16:00:00Z' },
  ],
};
