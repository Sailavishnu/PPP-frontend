import { useState } from 'react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const LEVELS = [
  { id: 'beginner', label: 'Beginner', desc: 'I barely know arrays', emoji: '🌱' },
  { id: 'basic', label: 'Basic', desc: 'Can solve easy problems slowly', emoji: '📚' },
  { id: 'intermediate', label: 'Intermediate', desc: 'Comfortable with medium problems', emoji: '⚡' },
  { id: 'advanced', label: 'Advanced', desc: 'Can tackle hard problems', emoji: '🔥' },
];

export default function Step4Comfort({ data, onNext, onBack }) {
  const [level, setLevel] = useState(data.comfortLevel || '');

  const handleSkip = () => {
    onNext({ comfortLevel: null });
  };

  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">How comfortable are you with DSA right now?</h2>
      <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">Be honest — we'll calibrate your starting point.</p>
      <div className="flex flex-col gap-3 mb-6">
        {LEVELS.map(l => (
          <button key={l.id} type="button" onClick={() => setLevel(l.id)}
            className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${level === l.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0]'}`}>
            <span className="text-2xl">{l.emoji}</span>
            <div>
              <div className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{l.label}</div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{l.desc}</div>
            </div>
            {level === l.id && <span className="ml-auto text-indigo-500">✓</span>}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        {onBack && <Button variant="secondary" onClick={onBack} className="flex-1">Back</Button>}
        <Button variant="secondary" onClick={handleSkip} className="flex-1">
          Skip for Now
        </Button>
        <Button onClick={() => onNext({ comfortLevel: level })} disabled={!level} className="flex-1">Continue →</Button>
      </div>
    </Card>
  );
}
