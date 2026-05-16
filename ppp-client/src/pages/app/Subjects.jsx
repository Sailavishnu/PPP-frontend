import { useState } from 'react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { MOCK_DSA_PROBLEMS } from '../../data/mockData';

const SUBJECTS = [
  { id: 'dsa', name: 'Data Structures & Algorithms', icon: '🌳', total: 150, done: 42, color: 'from-indigo-500 to-violet-600' },
  { id: 'os', name: 'Operating Systems', icon: '💻', total: 60, done: 15, color: 'from-blue-500 to-cyan-500' },
  { id: 'dbms', name: 'DBMS', icon: '🗄️', total: 50, done: 8, color: 'from-emerald-500 to-teal-500' },
  { id: 'cn', name: 'Computer Networks', icon: '🌐', total: 45, done: 5, color: 'from-amber-500 to-orange-500' },
  { id: 'oops', name: 'OOPs', icon: '📦', total: 40, done: 22, color: 'from-pink-500 to-rose-500' },
];

const diffColor = { Easy: 'success', Medium: 'warning', Hard: 'danger' };
const statusColor = { solved: 'success', attempted: 'warning', todo: 'default' };

export default function Subjects() {
  const [active, setActive] = useState('dsa');
  const [filter, setFilter] = useState('all');
  const subject = SUBJECTS.find(s => s.id === active);
  const filtered = MOCK_DSA_PROBLEMS.filter(p => filter === 'all' ? true : p.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Subjects</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">Curated sheets with LeetCode, GFG, and HackerRank links</p>
      </div>

      {/* Subject tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {SUBJECTS.map(s => {
          const pct = Math.round(s.done / s.total * 100);
          return (
            <button key={s.id} onClick={() => setActive(s.id)}
              className={`p-4 rounded-2xl border text-left transition-all ${active === s.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-[#E2E6F0] dark:border-[#272A38] bg-white/40 dark:bg-white/06 hover:border-[#C8D0E0] dark:hover:border-[#363A50]'}`}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-xl mb-3`}>{s.icon}</div>
              <div className="text-xs font-semibold text-[#07090f] dark:text-[#F0F2FF] leading-tight mb-2">{s.name}</div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mb-1">{s.done}/{s.total}</div>
              <div className="h-1 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${s.color}`} style={{ width: `${pct}%` }}/>
              </div>
            </button>
          );
        })}
      </div>

      {/* Problem list */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E6F0] dark:border-[#272A38]">
          <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">{subject?.name}</h2>
          <div className="flex gap-2">
            {['all', 'todo', 'attempted', 'solved'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all capitalize ${filter === f ? 'bg-indigo-500 text-white' : 'text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168] hover:bg-[#F1F3F9] dark:hover:bg-[#1A1D28]'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
          {filtered.map(p => (
            <div key={p.id} className="flex items-center gap-4 px-5 py-3 hover:bg-[#F8F9FC] dark:hover:bg-[#0C0E14] transition-colors">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${p.status === 'solved' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : p.status === 'attempted' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600' : 'bg-white/30 dark:bg-white/08 text-[#3d4468] dark:text-[#8890A8]'}`}>
                {p.status === 'solved' ? '✓' : p.status === 'attempted' ? '~' : '○'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] truncate">{p.title}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{p.topic} · {p.pattern}</div>
              </div>
              <Badge variant={diffColor[p.difficulty]}>{p.difficulty}</Badge>
              <Badge variant={statusColor[p.status]}>{p.status}</Badge>
              <div className="flex gap-2">
                <a href="#" className="text-xs text-indigo-500 hover:text-indigo-600 font-medium">{p.leetcode}</a>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
