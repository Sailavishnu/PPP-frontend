import { useState, useRef } from 'react';
import { useCardAnimate } from '../../hooks/useCardAnimate';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import RankBadge from '../../components/common/RankBadge';
import { MOCK_ROADMAP_STAGES } from '../../data/mockData';
import { Lock, CheckCircle, Play, Star } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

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

export default function Roadmap() {
  const [popup, setPopup] = useState(null);
  const [popupStyle, setPopupStyle] = useState({});
  const [popupDir, setPopupDir] = useState('up');
  const svgRef = useRef(null);
  const animRef = useCardAnimate();
  const { theme } = useUIStore();
  const roadLockedColor = theme === 'dark' ? '#1E2132' : '#DDE2EE';

  const showPopup = (stage, pinX, pinY) => {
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
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Your Roadmap</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">6 stages · Stage 2 active · 47 days to target drive</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="success">📚 7 mastered</Badge>
          <Badge variant="accent">💻 42 solved</Badge>
          <Badge variant="default">⏱ 18h logged</Badge>
        </div>
      </div>

      {/* Road map SVG */}
      <Card i={0} className="p-4 overflow-x-auto">
        <div className="relative" style={{ minWidth: 580 }}>
          <svg
            ref={svgRef}
            viewBox="0 0 860 260"
            className="w-full"
            style={{ maxWidth: 920, display: 'block', margin: '0 auto', overflow: 'visible' }}
          >
            <defs>
              <linearGradient id="roadFill" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#10B981"/>
                <stop offset="28%"  stopColor="#6366F1"/>
                <stop offset="28%"  stopColor={roadLockedColor}/>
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
            {MOCK_ROADMAP_STAGES.map((stage, i) => {
              const { x, y } = PIN_POSITIONS[i];
              const color = statusColor[stage.status];
              const isActive = stage.status === 'active';
              return (
                <g key={stage.id} className="cursor-pointer"
                  onMouseEnter={() => showPopup(stage, x, y - 45)}
                  onMouseLeave={hidePopup}
                  onClick={(e) => { e.stopPropagation(); showPopup(stage, x, y - 45); }}>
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
          <div className="flex items-center gap-6 mt-3 px-2">
            {[['done', '#10B981', 'Completed'], ['active', '#6366F1', 'Active'], ['locked', '#9CA3AF', 'Locked']].map(([s, c, l]) => (
              <div key={s} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: c }}/>
                <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">{l}</span>
              </div>
            ))}
            <span className="text-xs text-[#3d4468] dark:text-[#8890A8] italic ml-auto">Hover pin for details</span>
          </div>
        </div>
      </Card>

      {/* Stage cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_ROADMAP_STAGES.map((stage, idx) => (
          <Card key={stage.id} i={idx + 1} hover className={`p-5 ${stage.status === 'locked' ? 'opacity-60' : ''}`}>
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
            <Button size="sm" variant={stage.status === 'active' ? 'primary' : 'secondary'} className="w-full" disabled={stage.status === 'locked'}>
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
