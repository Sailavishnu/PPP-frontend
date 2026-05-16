import { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Mic, Send, Star } from 'lucide-react';
import { useCardAnimate } from '../../hooks/useCardAnimate';

const CATEGORIES = [
  { id: 'hr', label: 'HR Questions', icon: '🤝', count: 50, desc: 'Tell me about yourself, strengths, weaknesses…' },
  { id: 'tech', label: 'Technical', icon: '💻', count: 80, desc: 'DSA, OOPs, system design concepts' },
  { id: 'behavioral', label: 'Behavioral', icon: '🎯', count: 40, desc: 'STAR method, situational questions' },
  { id: 'company', label: 'Company-Specific', icon: '🏢', count: 60, desc: 'TCS NQT, Infosys, Wipro patterns' },
];

const MOCK_EXCHANGE = [
  { role: 'ai', text: 'Tell me about yourself.' },
  { role: 'user', text: 'I am a third-year CSE student at VIT Chennai with a passion for software development. I have worked on 3 projects involving React and Node.js, and I have solved over 100 DSA problems on LeetCode.' },
  { role: 'ai', text: 'That\'s a good start! Can you elaborate on one specific project and the impact it had? What problem were you solving?' },
];

export default function InterviewPrep() {
  const [mode, setMode] = useState('select');
  const [category, setCategory] = useState(null);
  const [answer, setAnswer] = useState('');
  const animRef = useCardAnimate();

  return (
    <div className="space-y-6" ref={animRef}>
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Interview Prep</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">AI-powered mock interviews with real-time feedback</p>
      </div>

      {mode === 'select' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <Card key={cat.id} i={idx} hover className="p-6 cursor-pointer" onClick={() => { setCategory(cat); setMode('session'); }}>
              <div className="flex items-start gap-4">
                <div className="text-4xl">{cat.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-1">{cat.label}</h3>
                  <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-3">{cat.desc}</p>
                  <Badge variant="default">{cat.count} questions</Badge>
                </div>
              </div>
              <Button size="sm" className="w-full mt-4">Start Session</Button>
            </Card>
          ))}
        </div>
      )}

      {mode === 'session' && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="accent">{category?.label}</Badge>
            <div className="flex items-center gap-3 text-sm text-[#3d4468] dark:text-[#8890A8]">
              <span>⏱ 4:32</span>
              <Badge variant="info">Q2/8</Badge>
              <Button size="sm" variant="secondary" onClick={() => setMode('select')}>End Session</Button>
            </div>
          </div>

          {/* Chat */}
          <Card className="p-5 space-y-4 max-h-96 overflow-y-auto">
            {MOCK_EXCHANGE.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${msg.role === 'ai' ? 'bg-indigo-500 text-white' : 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white'}`}>
                  {msg.role === 'ai' ? '🤖' : 'Y'}
                </div>
                <div className={`max-w-sm px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'ai' ? 'bg-white/30 dark:bg-white/08 text-[#07090f] dark:text-[#F0F2FF]' : 'bg-indigo-500 text-white'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </Card>

          {/* Feedback scores */}
          <Card className="p-4">
            <div className="text-xs font-semibold text-[#1e2340] dark:text-[#9096B0] uppercase tracking-wider mb-3">Last response scores</div>
            <div className="grid grid-cols-4 gap-3">
              {[['Content', 7], ['Structure', 6], ['Specificity', 5], ['Confidence', 8]].map(([label, score]) => (
                <div key={label} className="text-center">
                  <div className="text-xl font-bold text-indigo-500">{score}<span className="text-xs text-[#3d4468] dark:text-[#8890A8]">/10</span></div>
                  <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{label}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Input */}
          <div className="flex gap-3">
            <textarea
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              placeholder="Type your answer… (or use voice)"
              className="flex-1 px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/40 dark:bg-white/06 text-sm text-[#07090f] dark:text-[#F0F2FF] placeholder-[#8890A8] outline-none focus:border-indigo-500 resize-none h-20"
            />
            <div className="flex flex-col gap-2">
              <Button size="sm" variant="secondary" className="h-9 w-9 p-0"><Mic size={16}/></Button>
              <Button size="sm" className="h-9 w-9 p-0"><Send size={16}/></Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
