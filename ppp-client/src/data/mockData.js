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
