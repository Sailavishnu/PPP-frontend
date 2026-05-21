import { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCardAnimate } from '../../hooks/useCardAnimate';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Lock, CheckCircle, Play, Star } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';

const PIN_POSITIONS = [
  { x: 60,  y: 200 },
  { x: 210, y: 140 },
  { x: 360, y: 90  },
  { x: 510, y: 80  },
  { x: 650, y: 65  },
  { x: 790, y: 50  },
];

const statusColor = { done: '#10B981', active: '#6366F1', locked: '#9CA3AF' };
const statusBadge = { done: 'success', active: 'accent', locked: 'default' };
const statusLabel = { done: '✓ Completed', active: '▶ Active', locked: '🔒 Locked' };

const COMPANY_GROUPS = {
  product: new Set(['amazon', 'microsoft', 'google']),
  service: new Set(['tcs', 'infosys', 'wipro', 'cognizant', 'accenture', 'capgemini']),
  mixed: new Set(['zoho']),
};

const STAGE_TEMPLATES = [
  {
    id: 1,
    label: 'DSA Foundation',
    topics: ['Arrays', 'Strings', 'Complexity', 'Basic Math'],
    focus: ['Build core DSA habits', 'Solve 20-30 easy problems', 'Learn time-space analysis'],
    links: [
      { label: 'DSA (start here)', to: '/subject/dsa' },
      { label: 'Arrays', to: '/app/subjects?topic=arrays' },
      { label: 'Strings', to: '/app/subjects?topic=strings' },
    ],
    split: { dsa: 0.70, aptitude: 0.15, core: 0.10, interview: 0.05 },
  },
  {
    id: 2,
    label: 'Problem Patterns',
    topics: ['Linked Lists', 'Stacks', 'Queues', 'Recursion', 'Sorting'],
    focus: ['Patterns over memorization', 'Practice 30-40 medium problems', 'Weekly timed test'],
    links: [
      { label: 'Linked Lists', to: '/app/subjects?topic=linked_list' },
      { label: 'Stacks', to: '/app/subjects?topic=stack' },
      { label: 'Sorting', to: '/app/subjects?topic=sorting' },
    ],
    split: { dsa: 0.65, aptitude: 0.15, core: 0.10, interview: 0.10 },
  },
  {
    id: 3,
    label: 'Core CS',
    topics: ['OOPs', 'DBMS', 'OS', 'Computer Networks'],
    focus: ['Cover interview fundamentals', 'Revise notes weekly', 'Short answer practice'],
    links: [
      { label: 'OOPs', to: '/subject/oops' },
      { label: 'DBMS', to: '/subject/dbms' },
      { label: 'OS', to: '/subject/os' },
      { label: 'Networks', to: '/subject/cn' },
    ],
    split: { dsa: 0.35, aptitude: 0.15, core: 0.40, interview: 0.10 },
  },
  {
    id: 4,
    label: 'Aptitude + Reasoning',
    topics: ['Quant', 'Logical', 'Verbal', 'Speed Tests'],
    focus: ['Daily mixed sets', 'Formula revision', 'Company-wise practice'],
    links: [
      { label: 'Quantitative', to: '/app/aptitude?area=quantitative' },
      { label: 'Logical', to: '/app/aptitude?area=logical' },
      { label: 'Verbal', to: '/app/aptitude?area=verbal' },
    ],
    split: { dsa: 0.25, aptitude: 0.50, core: 0.10, interview: 0.15 },
  },
  {
    id: 5,
    label: 'Interview Ready',
    topics: ['Projects', 'Resume', 'HR Prep', 'Mock Interviews'],
    focus: ['1 project story + metrics', 'Resume iteration', 'Weekly mock'],
    links: [
      { label: 'Interview Prep', to: '/app/interview' },
      { label: 'Resume Review', to: '/app/resume' },
      { label: 'AI Mock Interview', to: '/app/ai-interview' },
    ],
    split: { dsa: 0.25, aptitude: 0.10, core: 0.15, interview: 0.50 },
  },
  {
    id: 6,
    label: 'Company Focus',
    topics: ['Company Rounds', 'Mock Drives', 'Final Revision'],
    focus: ['Company-specific tests', 'Weak-area drilldowns', 'Full-length mocks'],
    links: [
      { label: 'Target Companies', to: '/app/companies' },
      { label: 'Mock Interviews', to: '/app/ai-interview' },
      { label: 'Resources', to: '/app/resources' },
    ],
    split: { dsa: 0.30, aptitude: 0.20, core: 0.20, interview: 0.30 },
  },
];

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

function normalizeCompany(c) {
  return (c || '').toString().toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getFocusProfile(targetCompanies = []) {
  const normalized = targetCompanies.map(normalizeCompany);
  let product = 0;
  let service = 0;
  normalized.forEach(c => {
    if (COMPANY_GROUPS.product.has(c)) product += 1;
    if (COMPANY_GROUPS.service.has(c)) service += 1;
  });

  if (product > service) return 'product';
  if (service > product) return 'service';
  return 'balanced';
}

function getWeeksLeft(targetDate) {
  if (!targetDate) return 12;
  const today = new Date();
  const t = new Date(targetDate);
  if (Number.isNaN(t.getTime())) return 12;
  const days = Math.ceil((t - today) / (1000 * 60 * 60 * 24));
  if (days <= 0) return 8;
  return clamp(Math.ceil(days / 7), 4, 36);
}

function adjustSplit(split, focusProfile) {
  const out = { ...split };
  if (focusProfile === 'product') {
    out.dsa += 0.10;
    out.aptitude = Math.max(0.05, out.aptitude - 0.10);
  } else if (focusProfile === 'service') {
    out.aptitude += 0.10;
    out.dsa = Math.max(0.10, out.dsa - 0.10);
  }

  const total = out.dsa + out.aptitude + out.core + out.interview;
  return {
    dsa: out.dsa / total,
    aptitude: out.aptitude / total,
    core: out.core / total,
    interview: out.interview / total,
  };
}

function buildRoadmapPlan({ targetCompanies, targetDate, dailyHours, comfortLevel, currentStage }) {
  const focusProfile = getFocusProfile(targetCompanies);
  const weeks = getWeeksLeft(targetDate);
  const hoursPerDay = clamp(dailyHours || 2, 1, 5);
  const weeklyHours = hoursPerDay * 7;

  let foundationBoost = 0;
  if (comfortLevel === 'beginner') foundationBoost = 1;
  if (comfortLevel === 'advanced') foundationBoost = -1;

  const baseWeeks = [2, 2, 2, 2, 2, 2];
  baseWeeks[0] = Math.max(1, baseWeeks[0] + foundationBoost);

  const totalBase = baseWeeks.reduce((a, b) => a + b, 0);
  const scaledWeeks = baseWeeks.map(w => Math.max(1, Math.round((w / totalBase) * weeks)));
  let allocated = scaledWeeks.reduce((a, b) => a + b, 0);
  while (allocated < weeks) { scaledWeeks[scaledWeeks.length - 1] += 1; allocated += 1; }
  while (allocated > weeks && scaledWeeks[scaledWeeks.length - 1] > 1) { scaledWeeks[scaledWeeks.length - 1] -= 1; allocated -= 1; }

  let startWeek = 1;
  const stages = STAGE_TEMPLATES.map((stage, idx) => {
    const duration = scaledWeeks[idx];
    const endWeek = startWeek + duration - 1;
    const split = adjustSplit(stage.split, focusProfile);
    const dsaPct = Math.round(split.dsa * 100);
    const aptPct = Math.round(split.aptitude * 100);
    const corePct = Math.round(split.core * 100);
    const intPct = Math.round(split.interview * 100);
    const meta = `Week ${startWeek}-${endWeek} · ${hoursPerDay}h/day · DSA ${dsaPct}%, Apt ${aptPct}%, Core ${corePct}%, Interview ${intPct}%`;

    startWeek = endWeek + 1;

    return {
      ...stage,
      weeks: duration,
      meta,
      weeklyHours,
      split,
    };
  });

  const clampedStage = clamp(currentStage || 1, 1, stages.length);
  const withStatus = stages.map((s, idx) => {
    const status = idx + 1 < clampedStage ? 'done' : idx + 1 === clampedStage ? 'active' : 'locked';
    return {
      ...s,
      status,
      xpReward: 300,
      btn: status === 'active' ? 'Continue' : status === 'done' ? 'View Stage' : 'Locked',
    };
  });

  return { stages: withStatus, weeks, focusProfile, weeklyHours, hoursPerDay };
}

export default function Roadmap() {
  const [popup, setPopup] = useState(null);
  const [popupStyle, setPopupStyle] = useState({});
  const [popupDir, setPopupDir] = useState('up');
  const [selectedStage, setSelectedStage] = useState(null);
  const svgRef = useRef(null);
  const animRef = useCardAnimate();
  const { theme } = useUIStore();
  const { user } = useAuthStore();
  const roadLockedColor = theme === 'dark' ? '#1E2132' : '#DDE2EE';

  const { stages, weeks, focusProfile, weeklyHours, hoursPerDay } = useMemo(() =>
    buildRoadmapPlan({
      targetCompanies: user?.targetCompanies || [],
      targetDate: user?.targetDate,
      dailyHours: user?.dailyHours,
      comfortLevel: user?.comfortLevel,
      currentStage: user?.currentStage || 1,
    }), [user]
  );

  const currentStage = clamp(user?.currentStage || 1, 1, stages.length);
  const donePct = Math.round(((currentStage - 1) / stages.length) * 100);
  const activePct = Math.round((currentStage / stages.length) * 100);

  const showPopup = (stage, pinX, pinY) => {
    if (window.innerWidth < 640) {
      setSelectedStage(stage);
      setPopup(null);
      return;
    }
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    // Convert SVG coords → pixel coords relative to the SVG element
    const svgW = 860; const svgH = 260;
    const scaleX = rect.width  / svgW;
    const scaleY = rect.height / svgH;
    const pxX = pinX * scaleX;
    const pxY = pinY * scaleY;

    // Popup height ~175px. If less than 195px above, show below
    const spaceAbove = rect.top + pxY;
    const dir = spaceAbove < 195 ? 'down' : 'up';

    setPopup(stage);
    setPopupDir(dir);
    setPopupStyle({
      position: 'fixed',
      left: Math.min(Math.max(rect.left + pxX - 145, 8), window.innerWidth - 298),
      top: dir === 'up'
        ? rect.top + pxY - 20
        : rect.top + pxY + 20,
      width: 290,
      zIndex: 9999,
      transform: dir === 'up' ? 'translateY(-100%)' : 'translateY(0)',
    });
  };

  const hidePopup = () => setPopup(null);

  return (
    <div className="space-y-6" ref={animRef}>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Your Roadmap</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">
            {stages.length} stages · Stage {currentStage} active · {weeks} weeks to target drive · {hoursPerDay}h/day plan
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="success">📚 Focus: {focusProfile}</Badge>
          <Badge variant="accent">💻 {weeklyHours}h/week</Badge>
          <Badge variant="default">🎯 Company-fit plan</Badge>
        </div>
      </div>

      {/* Road map SVG */}
      <Card i={0} className="p-3 sm:p-4 overflow-x-auto">
        <div className="relative" style={{ minWidth: 860 }}>
          <svg
            ref={svgRef}
            viewBox="0 0 860 260"
            className="w-full"
            style={{ maxWidth: 920, display: 'block', margin: '0 auto', overflow: 'visible' }}
          >
            <defs>
              <linearGradient id="roadFill" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10B981"/>
                <stop offset={`${donePct}%`} stopColor="#10B981"/>
                <stop offset={`${donePct}%`} stopColor="#6366F1"/>
                <stop offset={`${activePct}%`} stopColor="#6366F1"/>
                <stop offset={`${activePct}%`} stopColor={roadLockedColor}/>
                <stop offset="100%" stopColor={roadLockedColor}/>
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur"/>
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>

            {/* Road shadow */}
            <path d="M 60 200 C 100 160,160 180,210 140 C 255 103,215 65,270 60 C 315 48,385 65,440 58 C 500 50,560 42,620 48 C 670 54,730 42,790 30"
              fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="22" strokeLinecap="round"/>
            {/* Road */}
            <path d="M 60 200 C 100 160,160 180,210 140 C 255 103,215 65,270 60 C 315 48,385 65,440 58 C 500 50,560 42,620 48 C 670 54,730 42,790 30"
              fill="none" stroke="url(#roadFill)" strokeWidth="18" strokeLinecap="round"/>
            {/* Dashes */}
            <path d="M 60 200 C 100 160,160 180,210 140 C 255 103,215 65,270 60 C 315 48,385 65,440 58 C 500 50,560 42,620 48 C 670 54,730 42,790 30"
              fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="10 8" strokeLinecap="round"/>

            {/* Pins */}
            {stages.map((stage, i) => {
              const { x, y } = PIN_POSITIONS[i];
              const color = statusColor[stage.status];
              const isActive = stage.status === 'active';
              return (
                <g key={stage.id} className="cursor-pointer"
                  onMouseEnter={() => showPopup(stage, x, y - 45)}
                  onMouseLeave={hidePopup}
                  onClick={(e) => { e.stopPropagation(); showPopup(stage, x, y - 45); setSelectedStage(stage); }}>
                  <ellipse cx={x} cy={y + 8} rx={8} ry={3} fill="rgba(0,0,0,0.2)"/>
                  {isActive && <circle cx={x} cy={y - 18} r={22} fill={`${color}22`} className="animate-ping" style={{ animationDuration: '2s' }}/>}
                  <path d={`M${x} ${y} C${x} ${y-12},${x-13} ${y-18},${x-13} ${y-26} C${x-13} ${y-35},${x-7} ${y-40},${x} ${y-40} C${x+7} ${y-40},${x+13} ${y-35},${x+13} ${y-26} C${x+13} ${y-18},${x} ${y-12},${x} ${y}Z`}
                    fill={color} filter="url(#glow)"/>
                  <circle cx={x} cy={y - 27} r={7} fill="white" fillOpacity={0.9}/>
                  <text x={x} y={y - 24} textAnchor="middle" fontSize="8" fontWeight="800" fill={color}>
                    {stage.status === 'done' ? '✓' : stage.status === 'locked' ? '🔒' : '▶'}
                  </text>
                  <text x={x} y={y + 18} textAnchor="middle" fill={color} fontSize="8.5" fontWeight="700">{stage.label}</text>
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="flex items-center gap-6 mt-3 px-2 flex-wrap">
            {[['done', '#10B981', 'Completed'], ['active', '#6366F1', 'Active'], ['locked', '#9CA3AF', 'Locked']].map(([s, c, l]) => (
              <div key={s} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: c }}/>
                <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">{l}</span>
              </div>
            ))}
            <span className="text-xs text-[#3d4468] dark:text-[#8890A8] italic sm:ml-auto">Tap pin for details</span>
          </div>
        </div>
      </Card>

      {/* Selected stage details */}
      {selectedStage && (
        <Card className="p-5">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#3d4468] dark:text-[#8890A8]">Stage {selectedStage.id}</div>
              <h3 className="text-lg font-semibold text-[#07090f] dark:text-[#F0F2FF]">{selectedStage.label}</h3>
              <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-1">{selectedStage.meta}</p>
            </div>
            <Badge variant={statusBadge[selectedStage.status]}>{statusLabel[selectedStage.status]}</Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
            <div>
              <div className="text-xs font-semibold text-[#1e2340] dark:text-[#9096B0] uppercase tracking-wider mb-2">Focus</div>
              <ul className="text-sm text-[#07090f] dark:text-[#F0F2FF] space-y-1">
                {selectedStage.focus.map(item => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#1e2340] dark:text-[#9096B0] uppercase tracking-wider mb-2">Topics</div>
              <div className="flex flex-wrap gap-2">
                {selectedStage.topics.map(t => (
                  <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-white/30 dark:bg-white/08 border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0]">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#1e2340] dark:text-[#9096B0] uppercase tracking-wider mb-2">Links</div>
              <div className="flex flex-col gap-2 text-sm">
                {selectedStage.links.map(l => (
                  <Link key={l.to} to={l.to} className="text-indigo-600 dark:text-indigo-400 hover:underline break-words">
                    {l.label} → {l.to}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Stage cards */}
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory">
        {stages.map((stage, idx) => (
          <Card key={stage.id} i={idx + 1} hover className={`p-5 min-w-[260px] sm:min-w-[280px] max-w-[320px] snap-start ${stage.status === 'locked' ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <Badge variant={statusBadge[stage.status]}>{statusLabel[stage.status]}</Badge>
                <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mt-2">Stage {stage.id}: {stage.label}</h3>
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm" style={{ background: statusColor[stage.status] }}>
                {stage.status === 'done' ? <CheckCircle size={16}/> : stage.status === 'active' ? <Play size={16}/> : <Lock size={16}/>}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {stage.topics.map(t => (
                <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-white/30 dark:bg-white/08 border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0]">{t}</span>
              ))}
            </div>
            <p className="text-xs text-[#3d4468] dark:text-[#8890A8] mb-2">{stage.meta}</p>
            <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold mb-3">
              <Star size={11} fill="currentColor"/> +{stage.xpReward} XP on completion
            </div>
            <Button size="sm" variant={stage.status === 'active' ? 'primary' : 'secondary'} className="w-full" disabled={stage.status === 'locked'} onClick={() => setSelectedStage(stage)}>
              {stage.btn}
            </Button>
          </Card>
        ))}
      </div>

      {/* Popup rendered via portal into body (fixed position) */}
      {popup && (
        <div
          style={popupStyle}
          className="bg-white/95 dark:bg-[#13151E]/95 border border-[#E2E6F0] dark:border-[#272A38] rounded-2xl shadow-2xl backdrop-blur-xl pointer-events-none"
          onMouseEnter={() => setPopup(popup)}
          onMouseLeave={hidePopup}
        >
          {/* Caret up */}
          {popupDir === 'up' && (
            <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-white/40 dark:bg-white/06 border-r border-b border-[#E2E6F0] dark:border-[#272A38]"/>
          )}
          {/* Caret down */}
          {popupDir === 'down' && (
            <div className="absolute top-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-white/40 dark:bg-white/06 border-l border-t border-[#E2E6F0] dark:border-[#272A38]"/>
          )}

          <div className="p-4">
            <div className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: statusColor[popup.status] }}>
              {statusLabel[popup.status]}
            </div>
            <div className="font-bold text-[#07090f] dark:text-[#F0F2FF] text-sm mb-2">{popup.label}</div>
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {popup.topics.map(t => (
                <span key={t} className="px-2 py-0.5 rounded-full text-[10px] bg-white/30 dark:bg-white/08 border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0]">{t}</span>
              ))}
            </div>
            <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mb-2">{popup.meta}</div>
            <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold pt-2 border-t border-[#E2E6F0] dark:border-[#272A38]">
              <Star size={11} fill="currentColor"/> +{popup.xpReward} XP reward
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
