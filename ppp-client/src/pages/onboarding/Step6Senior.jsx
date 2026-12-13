import { useState } from 'react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';

// Self-declare senior / mentor. Optional — students just click "I'm a student".
export default function Step6Senior({ data, onNext, onBack, saving }) {
  const [isSenior, setIsSenior] = useState(data.isSenior ?? null);
  const [company,  setCompany]  = useState(data.company  || '');
  const [jobRole,  setJobRole]  = useState(data.jobRole  || '');
  const [gradYear, setGradYear] = useState(data.gradYear || '');
  const [bio,      setBio]      = useState(data.bio      || '');

  const canFinish = isSenior === false
    || (isSenior === true && company.trim() && jobRole.trim() && gradYear);

  const handleSkip = () => {
    onNext({ isSenior: false });
  };

  function handleFinish() {
    if (isSenior === false) {
      onNext({ isSenior: false });
    } else {
      onNext({
        isSenior: true,
        company:  company.trim(),
        jobRole:  jobRole.trim(),
        gradYear: Number(gradYear),
        bio:      bio.trim(),
      });
    }
  }

  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Are you a student or a senior?</h2>
      <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">
        Seniors appear in the Community Members tab so juniors can ask them questions.
      </p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <button type="button" onClick={() => !saving && setIsSenior(false)}
          className={`p-4 rounded-xl border text-left transition-all ${isSenior === false ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0]'}`}>
          <div className="text-2xl mb-1">🎓</div>
          <div className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">I'm a student</div>
          <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">Still preparing for placements</div>
        </button>
        <button type="button" onClick={() => !saving && setIsSenior(true)}
          className={`p-4 rounded-xl border text-left transition-all ${isSenior === true ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-[#E2E6F0] dark:border-[#272A38] hover:border-[#C8D0E0]'}`}>
          <div className="text-2xl mb-1">💼</div>
          <div className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">I'm a senior</div>
          <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">Graduated / working — willing to mentor</div>
        </button>
      </div>

      {isSenior === true && (
        <div className="space-y-3 mb-6">
          <Input label="Company" placeholder="e.g. Amazon" value={company} onChange={e => setCompany(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Role" placeholder="e.g. SDE-1" value={jobRole} onChange={e => setJobRole(e.target.value)} />
            <Input label="Grad year" type="number" placeholder="2024" value={gradYear} onChange={e => setGradYear(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#3d4468] dark:text-[#8890A8] mb-1.5">Bio (optional)</label>
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              maxLength={280}
              rows={3}
              placeholder="What can you help juniors with?"
              className="w-full px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/40 dark:bg-white/06 text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      )}

      <div className="flex gap-3">
        {onBack && <Button variant="secondary" onClick={onBack} disabled={saving} className="flex-1">Back</Button>}
        <Button variant="secondary" onClick={handleSkip} disabled={saving} className="flex-1">
          Skip for Now
        </Button>
        <Button onClick={handleFinish} disabled={!canFinish || saving} className="flex-1">
          {saving ? 'Saving…' : "Let's Go 🚀"}
        </Button>
      </div>
    </Card>
  );
}
