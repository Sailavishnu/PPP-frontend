import { useState } from 'react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const LANGS = [
  { id: 'python', name: 'Python', emoji: '🐍' },
  { id: 'java', name: 'Java', emoji: '☕' },
  { id: 'cpp', name: 'C++', emoji: '⚡' },
  { id: 'c', name: 'C', emoji: '🔧' },
  { id: 'js', name: 'JavaScript', emoji: '🌐' },
];

export default function Step3Language({ data, onNext, onBack }) {
  const [lang, setLang] = useState(data.learningLanguage || '');

  const handleSkip = () => {
    onNext({ learningLanguage: null });
  };

  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">What's your preferred coding language?</h2>
      <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">We'll show code examples in your language.</p>
      <div className="flex flex-col gap-3 mb-6">
        {LANGS.map(l => (
          <button key={l.id} type="button" onClick={() => setLang(l.id)}
            className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${lang === l.id ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0]'}`}>
            <span className="text-2xl">{l.emoji}</span>
            <span className="font-medium text-[#07090f] dark:text-[#F0F2FF]">{l.name}</span>
            {lang === l.id && <span className="ml-auto text-indigo-500">✓</span>}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        {onBack && <Button variant="secondary" onClick={onBack} className="flex-1">Back</Button>}
        <Button variant="secondary" onClick={handleSkip} className="flex-1">
          Skip for Now
        </Button>
        <Button onClick={() => onNext({ learningLanguage: lang })} disabled={!lang} className="flex-1">Continue →</Button>
      </div>
    </Card>
  );
}
