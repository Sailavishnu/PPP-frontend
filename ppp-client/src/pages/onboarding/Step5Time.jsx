import { useState } from 'react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const OPTIONS = [
  { id: 1, label: '1 hour/day', desc: 'Light pace, longer timeline', emoji: '🌿' },
  { id: 2, label: '2 hours/day', desc: 'Balanced — recommended', emoji: '⚖️' },
  { id: 3, label: '3 hours/day', desc: 'Intensive, faster progress', emoji: '🚀' },
  { id: 4, label: '4+ hours/day', desc: 'Full hustle mode', emoji: '🔥' },
];

export default function Step5Time({ data, onNext, onBack, saving }) {
  const [hours, setHours] = useState(data.dailyHours || null);

  const handleSkip = () => {
    onNext({ dailyHours: null });
  };

  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">How many hours can you dedicate daily?</h2>
      <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">We'll plan tasks that fit your schedule.</p>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {OPTIONS.map(o => (
          <button key={o.id} type="button" onClick={() => !saving && setHours(o.id)}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border text-center transition-all ${hours === o.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0]'}`}>
            <span className="text-3xl">{o.emoji}</span>
            <div className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{o.label}</div>
            <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{o.desc}</div>
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        {onBack && <Button variant="secondary" onClick={onBack} disabled={saving} className="flex-1">Back</Button>}
        <Button variant="secondary" onClick={handleSkip} disabled={saving} className="flex-1">
          Skip for Now
        </Button>
        <Button onClick={() => onNext({ dailyHours: hours })} disabled={!hours || saving} className="flex-1">
          Next →
        </Button>
      </div>
    </Card>
  );
}
