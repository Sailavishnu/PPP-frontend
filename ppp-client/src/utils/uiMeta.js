export const RANKS = [
  { id: 'bronze',   label: 'Bronze',   minXP: 0,    maxXP: 499,  color: '#CD7F32', bg: 'from-amber-700 to-amber-600',   icon: '🥉', perks: 'Basic roadmap access' },
  { id: 'silver',   label: 'Silver',   minXP: 500,  maxXP: 1499, color: '#A8A9AD', bg: 'from-slate-400 to-slate-300',    icon: '🥈', perks: 'Peer comparisons unlocked' },
  { id: 'gold',     label: 'Gold',     minXP: 1500, maxXP: 2999, color: '#FFD700', bg: 'from-yellow-400 to-yellow-300',  icon: '🥇', perks: 'Senior mentor sessions' },
  { id: 'platinum', label: 'Platinum', minXP: 3000, maxXP: 4999, color: '#E5E4E2', bg: 'from-cyan-400 to-sky-300',       icon: '💎', perks: 'Priority mock interviews' },
  { id: 'diamond',  label: 'Diamond',  minXP: 5000, maxXP: 9999, color: '#B9F2FF', bg: 'from-sky-400 to-indigo-400',     icon: '♦️', perks: 'Alumni network access' },
  { id: 'legend',   label: 'Legend',   minXP: 10000,maxXP: Infinity, color: '#A855F7', bg: 'from-violet-500 to-purple-400', icon: '👑', perks: 'Verified badge + referrals' },
];

const COMPANY_COLORS = {
  accenture: '#A100FF',
  amazon: '#FF9900',
  capgemini: '#0070AD',
  cognizant: '#0033A0',
  google: '#4285F4',
  infosys: '#007CC3',
  microsoft: '#00A4EF',
  tcs: '#1A73E8',
  wipro: '#341F6B',
  zoho: '#E42527',
};

export function getRank(xp = 0) {
  return RANKS.slice().reverse().find((rank) => xp >= rank.minXP) || RANKS[0];
}

export function getCompanyColor(value) {
  const key = String(value || '').trim().toLowerCase();
  if (!key) return '#6366F1';
  if (COMPANY_COLORS[key]) return COMPANY_COLORS[key];

  let hash = 0;
  for (let index = 0; index < key.length; index += 1) {
    hash = key.charCodeAt(index) + ((hash << 5) - hash);
  }

  const hue = Math.abs(hash) % 360;
  return `hsl(${hue} 62% 52%)`;
}
