import { useState } from 'react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const COMPANIES = [
  { id: 'tcs',        name: 'TCS',        emoji: '🔵', ctc: '3.36 LPA' },
  { id: 'infosys',    name: 'Infosys',    emoji: '🟢', ctc: '3.6 LPA'  },
  { id: 'wipro',      name: 'Wipro',      emoji: '🟣', ctc: '3.5 LPA'  },
  { id: 'cognizant',  name: 'Cognizant',  emoji: '🔷', ctc: '4 LPA'    },
  { id: 'accenture',  name: 'Accenture',  emoji: '🟪', ctc: '4.5 LPA'  },
  { id: 'capgemini',  name: 'Capgemini',  emoji: '🟡', ctc: '3.8 LPA'  },
  { id: 'embedur',    name: 'embedUR',    emoji: '⚙️',  ctc: '5 LPA'    },
  { id: 'amazon',     name: 'Amazon',     emoji: '🟠', ctc: '26 LPA'   },
  { id: 'microsoft',  name: 'Microsoft',  emoji: '🔷', ctc: '40 LPA'   },
  { id: 'google',     name: 'Google',     emoji: '🌈', ctc: '50+ LPA'  },
  { id: 'zoho',       name: 'Zoho',       emoji: '🔴', ctc: '4.5 LPA'  },
];

export default function Step1Companies({ data, onNext, onBack }) {
  const [selected, setSelected] = useState(data.targetCompanies || []);

  const toggle = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const handleSkip = () => {
    onNext({ targetCompanies: [] });
  };

  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Which companies are you targeting?</h2>
      <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">Select all that apply. We'll personalize your roadmap.</p>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {COMPANIES.map(c => (
          <button key={c.id} type="button" onClick={() => toggle(c.id)}
            className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${selected.includes(c.id) ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0] dark:hover:border-[#363A50]'}`}>
            <span className="text-xl">{c.emoji}</span>
            <div>
              <div className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{c.name}</div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{c.ctc}</div>
            </div>
            {selected.includes(c.id) && <span className="ml-auto text-indigo-500 text-sm">✓</span>}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        {onBack && <Button variant="secondary" onClick={onBack} className="flex-1">Back</Button>}
        <Button variant="secondary" onClick={handleSkip} className="flex-1">
          Skip for Now
        </Button>
        <Button onClick={() => onNext({ targetCompanies: selected })} disabled={selected.length === 0} className="flex-1">
          Continue →
        </Button>
      </div>
    </Card>
  );
}
