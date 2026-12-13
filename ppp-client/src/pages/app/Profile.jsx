import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import { useCardAnimate } from '../../hooks/useCardAnimate';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { useAuthStore } from '../../store/authStore';
import { getRank } from '../../utils/uiMeta';
import { getNextRank, xpProgress } from '../../data/mockData';
import { updateProfile } from '../../services/authService';
import { Flame, BookOpen, Target, Star, Save, X, AlertCircle, Settings } from 'lucide-react';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const navigate = useNavigate();
  const skills = user?.skillVector ?? { dsa: 0.55, aptitude: 0.60, coreCS: 0.45, oops: 0.50, communication: 0.65 };
  const xp = user?.xp ?? 0;
  const rank = getRank(xp);
  const next = getNextRank(xp);
  const pct = xpProgress(xp);

  // Check if profile is incomplete
  const isProfileIncomplete = !user?.targetCompanies?.length || 
                              !user?.learningLanguage || 
                              !user?.comfortLevel || 
                              !user?.dailyHours;

  const [editing, setEditing] = useState(false);
  const [saving, setSaving]   = useState(false);
  const [err, setErr]         = useState('');
  const [form, setForm] = useState({
    name:    user?.name    || '',
    bio:     user?.bio     || '',
    college: user?.college || '',
    branch:  user?.branch  || '',
    phone:   user?.phone   || '',
    company: user?.company || '',
    jobRole: user?.jobRole || '',
    gradYear: user?.gradYear || '',
  });

  const phoneOk = !form.phone || /^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, '').slice(-10));

  async function handleSave() {
    if (!phoneOk) { setErr('Phone must be a 10-digit Indian mobile.'); return; }
    setSaving(true); setErr('');
    try {
      const payload = { ...form };
      if (form.phone) payload.phone = form.phone.replace(/\D/g, '').slice(-10);
      if (form.gradYear) payload.gradYear = Number(form.gradYear);
      else delete payload.gradYear;
      const res = await updateProfile(payload);
      updateUser(res.data.user);
      setEditing(false);
    } catch (e) {
      const details = e.response?.data?.details;
      setErr(details?.map(d => d.message).join(' · ') || e.response?.data?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  function cancel() {
    setForm({
      name: user?.name || '', bio: user?.bio || '',
      college: user?.college || '', branch: user?.branch || '',
      phone: user?.phone || '',
      company: user?.company || '', jobRole: user?.jobRole || '',
      gradYear: user?.gradYear || '',
    });
    setErr('');
    setEditing(false);
  }

  const animRef = useCardAnimate();
  return (
    <div className="space-y-6 max-w-2xl" ref={animRef}>
      <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Profile</h1>

      <Card i={0} className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-3xl font-bold">
              {user?.name?.[0] ?? 'U'}
            </div>
            <div className="absolute -bottom-1 -right-1 text-2xl">{rank.icon}</div>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] truncate">{user?.name ?? 'Student'}</h2>
            <div className="text-sm text-[#3d4468] dark:text-[#8890A8] mt-0.5 truncate">{user?.email}</div>
            {user?.phone && <div className="text-sm text-[#3d4468] dark:text-[#8890A8] mt-0.5">+91 {user.phone}</div>}
            <div className="text-sm text-indigo-500 mt-0.5 truncate">{[user?.college, user?.branch].filter(Boolean).join(' · ')}</div>
            <div className="flex gap-3 mt-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-amber-600 text-sm font-semibold"><Flame size={15}/>{user?.streak ?? 0} day streak</div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-sm font-semibold"><Target size={15}/>Stage {user?.currentStage ?? 1}</div>
            </div>
          </div>
          {!editing && <Button variant="secondary" size="sm" onClick={() => setEditing(true)} className="sm:self-start">Edit Profile</Button>}
        </div>
      </Card>

      {/* Profile Incomplete Alert */}
      {isProfileIncomplete && !editing && (
        <Card className="p-5 bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-amber-900 dark:text-amber-200 mb-1">
                Complete Your Profile
              </h3>
              <p className="text-sm text-amber-800 dark:text-amber-300 mb-3">
                You skipped some onboarding steps. Complete your profile to get personalized recommendations and better study plans.
              </p>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => navigate('/onboarding/2')}
                className="bg-amber-600 hover:bg-amber-700"
              >
                <Settings size={14} className="inline mr-1" />
                Complete Profile Setup
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Bio + edit panel */}
      <Card i={0} className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">About you</h2>
          {!editing && !user?.bio && (
            <button onClick={() => setEditing(true)} className="text-sm text-indigo-500 hover:text-indigo-600">+ Add bio</button>
          )}
        </div>

        {editing ? (
          <div className="space-y-3">
            {err && <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs">{err}</div>}
            <div>
              <label className="block text-xs font-medium text-[#3d4468] dark:text-[#8890A8] mb-1">Bio (280 chars)</label>
              <textarea
                value={form.bio}
                onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                maxLength={280} rows={3}
                placeholder="A line about you — what you're preparing for, what you can help with."
                className="w-full px-3 py-2 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#0a0a14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500"
              />
              <div className="text-[11px] text-[#8890A8] text-right mt-0.5">{form.bio.length}/280</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Full name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} />
              <Field label="Mobile (+91)" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} placeholder="9876543210" />
              <Field label="College" value={form.college} onChange={v => setForm(f => ({ ...f, college: v }))} />
              <Field label="Branch" value={form.branch} onChange={v => setForm(f => ({ ...f, branch: v }))} />
            </div>

            {user?.isSenior && (
              <div className="pt-3 border-t border-[#E2E6F0] dark:border-[#272A38]">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8890A8] mb-2">Senior info</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Company" value={form.company} onChange={v => setForm(f => ({ ...f, company: v }))} />
                  <Field label="Role" value={form.jobRole} onChange={v => setForm(f => ({ ...f, jobRole: v }))} />
                  <Field label="Grad year" type="number" value={form.gradYear} onChange={v => setForm(f => ({ ...f, gradYear: v }))} />
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                <Save size={14} className="inline mr-1" /> {saving ? 'Saving…' : 'Save changes'}
              </Button>
              <Button variant="secondary" onClick={cancel} disabled={saving}>
                <X size={14} className="inline mr-1" /> Cancel
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">
            {user?.bio || <span className="italic text-[#8890A8]">No bio yet. Click "Edit Profile" to add one — it shows up on your member card.</span>}
          </p>
        )}
      </Card>

      <Card i={0} className="p-5 overflow-hidden relative">
        <div className="absolute inset-0 opacity-5" style={{ background: `radial-gradient(ellipse at 80% 50%, ${rank.color}, transparent 70%)` }}/>
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{rank.icon}</span>
              <div>
                <div className="font-bold" style={{ color: rank.color }}>{rank.label}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{rank.perks}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] flex items-center gap-1 justify-end">
                <Star size={14} fill="#FFD700" stroke="#FFD700"/> {xp}
              </div>
              <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">Total XP</div>
            </div>
          </div>
          <div className="h-2 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden mb-1">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: rank.color }}/>
          </div>
          {next
            ? <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">{pct}% · {next.minXP - xp} XP to {next.icon} {next.label}</p>
            : <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">Maximum rank achieved!</p>
          }
        </div>
      </Card>

      <Card i={0} className="p-6">
        <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Skill Profile</h2>
        <div className="space-y-4">
          {Object.entries(skills).map(([skill, val]) => (
            <div key={skill}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-[#1e2340] dark:text-[#9096B0] capitalize">{skill.replace('coreCS', 'Core CS')}</span>
                <span className="text-[#07090f] dark:text-[#F0F2FF] font-semibold">{Math.round(val * 100)}%</span>
              </div>
              <div className="h-2 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all" style={{ width: `${val * 100}%` }}/>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Learning Preferences */}
      <Card i={0} className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Learning Preferences</h2>
          {!editing && (
            <button 
              onClick={() => navigate('/onboarding/3')}
              className="text-xs text-indigo-500 hover:text-indigo-600 font-medium"
            >
              Update
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-[#8890A8] mb-1">Preferred Language</div>
            <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">
              {user?.learningLanguage ? (
                <span className="capitalize">{user.learningLanguage}</span>
              ) : (
                <span className="italic text-[#8890A8]">Not set</span>
              )}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#8890A8] mb-1">DSA Comfort Level</div>
            <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">
              {user?.comfortLevel ? (
                <span className="capitalize">{user.comfortLevel}</span>
              ) : (
                <span className="italic text-[#8890A8]">Not set</span>
              )}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#8890A8] mb-1">Daily Study Goal</div>
            <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">
              {user?.dailyHours ? (
                <span>{user.dailyHours} hour{user.dailyHours > 1 ? 's' : ''}/day</span>
              ) : (
                <span className="italic text-[#8890A8]">Not set</span>
              )}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#8890A8] mb-1">Target Date</div>
            <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF]">
              {user?.targetDate ? (
                <span>{new Date(user.targetDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              ) : (
                <span className="italic text-[#8890A8]">Not set</span>
              )}
            </div>
          </div>
        </div>
      </Card>

      <Card i={0} className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">Target Companies</h2>
          {!editing && (
            <button 
              onClick={() => navigate('/onboarding/2')}
              className="text-xs text-indigo-500 hover:text-indigo-600 font-medium"
            >
              Update
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {user?.targetCompanies?.length ? (
            user.targetCompanies.map(c => (
              <Badge key={c} variant="accent">{c}</Badge>
            ))
          ) : (
            <span className="text-sm italic text-[#8890A8]">No target companies set</span>
          )}
        </div>
      </Card>
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-[#3d4468] dark:text-[#8890A8] mb-1">{label}</label>
      <input type={type} value={value} placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#0a0a14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500" />
    </div>
  );
}
