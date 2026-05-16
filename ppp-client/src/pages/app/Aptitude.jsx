import { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { MOCK_APTITUDE_TOPICS } from '../../data/mockData';
import { useCardAnimate } from '../../hooks/useCardAnimate';

const MOCK_QUESTION = {
  text: 'A train 125 m long passes a man running at 5 km/hr in the same direction in 10 seconds. Find the speed of the train.',
  options: ['45 km/hr', '50 km/hr', '54 km/hr', '55 km/hr'],
  correct: 1,
  explanation: 'Relative speed = 125/(10) m/s = 12.5 m/s = 45 km/hr. Train speed = 45 + 5 = 50 km/hr.',
};

export default function Aptitude() {
  const [mode, setMode] = useState('topics');
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const animRef = useCardAnimate();

  const diffColor = { Easy: 'success', Medium: 'warning', Hard: 'danger' };

  return (
    <div className="space-y-6" ref={animRef}>
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Aptitude</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">Quant, Logical & Verbal — company-tagged questions</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setMode('topics')} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${mode === 'topics' ? 'bg-indigo-500 text-white border-indigo-500' : 'border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0]'}`}>Topics</button>
          <button onClick={() => setMode('practice')} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${mode === 'practice' ? 'bg-indigo-500 text-white border-indigo-500' : 'border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0]'}`}>Practice Mode</button>
        </div>
      </div>

      {mode === 'topics' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_APTITUDE_TOPICS.map((topic, idx) => {
            const pct = Math.round(topic.done / topic.total * 100);
            return (
              <Card key={topic.id} i={idx} hover className="p-5 cursor-pointer" onClick={() => setMode('practice')}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{topic.icon}</span>
                  <Badge variant={diffColor[topic.difficulty]}>{topic.difficulty}</Badge>
                </div>
                <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-1">{topic.name}</h3>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mb-3">{topic.done}/{topic.total} done · {pct}%</div>
                <div className="h-1.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden mb-3">
                  <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all" style={{ width: `${pct}%` }}/>
                </div>
                <Button size="sm" variant={topic.done === topic.total ? 'secondary' : 'primary'} className="w-full">
                  {topic.done === 0 ? 'Start' : topic.done === topic.total ? 'Review' : 'Continue'}
                </Button>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <Badge variant="info">Time & Work</Badge>
              <div className="flex items-center gap-2 text-sm text-[#3d4468] dark:text-[#8890A8]">
                <span>⏱ 1:23</span>
                <Badge variant="warning">Q3/10</Badge>
              </div>
            </div>
            <p className="text-[#07090f] dark:text-[#F0F2FF] font-medium leading-relaxed mb-6">{MOCK_QUESTION.text}</p>
            <div className="flex flex-col gap-3 mb-6">
              {MOCK_QUESTION.options.map((opt, i) => {
                let cls = 'border-[#E2E6F0] dark:border-[#272A38] hover:border-indigo-400';
                if (revealed) {
                  if (i === MOCK_QUESTION.correct) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20';
                  else if (selected === i) cls = 'border-red-500 bg-red-50 dark:bg-red-900/20';
                } else if (selected === i) {
                  cls = 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20';
                }
                return (
                  <button key={i} onClick={() => !revealed && setSelected(i)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${cls}`}>
                    <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 border-current">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm text-[#07090f] dark:text-[#F0F2FF]">{opt}</span>
                  </button>
                );
              })}
            </div>
            {revealed && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 mb-4">
                <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">Explanation</div>
                <p className="text-sm text-emerald-700 dark:text-emerald-300">{MOCK_QUESTION.explanation}</p>
              </div>
            )}
            <div className="flex gap-3">
              {!revealed ? (
                <Button onClick={() => setRevealed(true)} disabled={selected === null} className="flex-1">Submit Answer</Button>
              ) : (
                <Button onClick={() => { setRevealed(false); setSelected(null); }} className="flex-1">Next Question →</Button>
              )}
              <Button variant="secondary" onClick={() => setMode('topics')}>Exit</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
