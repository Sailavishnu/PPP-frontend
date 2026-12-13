import { useState } from 'react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';

export default function Step2Date({ data, onNext, onBack }) {
  const [date, setDate] = useState(data.targetDate || '');

  const handleSkip = () => {
    onNext({ targetDate: null });
  };

  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">When is your target placement drive?</h2>
      <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">We'll build your roadmap around this deadline.</p>
      <div className="mb-6">
        <Input label="Target Date" type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
        <div className="flex gap-2 mt-3 flex-wrap">
          {['3 months', '6 months', '9 months', '12 months'].map(opt => {
            const d = new Date(); d.setMonth(d.getMonth() + parseInt(opt)); const val = d.toISOString().split('T')[0];
            return <button key={opt} type="button" onClick={() => setDate(val)} className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0] hover:border-indigo-400 hover:text-indigo-500 transition-all">{opt}</button>;
          })}
        </div>
      </div>
      <div className="flex gap-3">
        {onBack && <Button variant="secondary" onClick={onBack} className="flex-1">Back</Button>}
        <Button variant="secondary" onClick={handleSkip} className="flex-1">
          Skip for Now
        </Button>
        <Button onClick={() => onNext({ targetDate: date })} disabled={!date} className="flex-1">Continue →</Button>
      </div>
    </Card>
  );
}
