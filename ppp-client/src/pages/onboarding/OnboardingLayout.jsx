import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { saveOnboarding } from '../../services/authService';
import Step1Profile from './Step1Profile';
import Step2Companies from './Step1Companies'; // We'll keep the file names the same for now, just change imports
import Step3Date from './Step2Date';
import Step4Language from './Step3Language';
import Step5Comfort from './Step4Comfort';
import Step6Time from './Step5Time';
import Step7Senior from './Step6Senior';

const STEPS = [Step1Profile, Step2Companies, Step3Date, Step4Language, Step5Comfort, Step6Time, Step7Senior];
const LABELS = ['Personal Details', 'Target Companies', 'Target Date', 'Language', 'Comfort Level', 'Daily Time', 'Role'];

export default function OnboardingLayout() {
  const { step } = useParams();
  const current = Math.max(1, Math.min(parseInt(step) || 1, STEPS.length));
  const navigate = useNavigate();
  const { updateUser } = useAuthStore();
  const [data, setData] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const StepComponent = STEPS[current - 1];

  const next = async (stepData) => {
    const updated = { ...data, ...stepData };
    setData(updated);

    if (current < STEPS.length) {
      navigate(`/onboarding/${current + 1}`);
      return;
    }

    // Final step — persist everything to the backend
    setSaving(true);
    setSaveError('');
    try {
      const res = await saveOnboarding(updated);
      updateUser(res.data.user);
      navigate('/app/home');
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Failed to save. Please try again.');
      setSaving(false);
    }
  };

  const prev = () => { if (current > 1) navigate(`/onboarding/${current - 1}`); };

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        {/* Logo */}
        <div className="text-2xl font-bold gradient-text text-center mb-8">PPP</div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((_, i) => (
            <div key={i} className={`flex-1 h-1.5 rounded-full transition-all ${i < current ? 'bg-indigo-500' : 'bg-[#E2E6F0] dark:bg-[#272A38]'}`} />
          ))}
        </div>

        <div className="mb-2 text-xs font-medium text-indigo-500 uppercase tracking-wider">Step {current} of {STEPS.length}</div>
        <div className="mb-6 text-xs text-[#3d4468] dark:text-[#8890A8]">{LABELS[current - 1]}</div>

        {saveError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium">
            {saveError}
          </div>
        )}

        <StepComponent
          data={data}
          onNext={next}
          onBack={current > 1 ? prev : null}
          saving={saving}
        />
      </div>
    </div>
  );
}
