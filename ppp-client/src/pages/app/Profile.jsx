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
import { Flame, BookOpen, Target, Star, Save, X, AlertCircle, Settings, ChevronRight } from 'lucide-react';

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
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] pb-20" ref={animRef}>
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-10 bg-white dark:bg-[#13151E] border-b border-[#E2E6F0] dark:border-[#272A38]">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Profile</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
        {/* Desktop Header */}
        <div className="hidden lg:block">
          <h1 className="text-4xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Profile</h1>
          <p className="text-sm text-[#8890A8] mt-2">Manage your personal information and preferences</p>
        </div>

        {/* Profile Incomplete Alert */}
        {isProfileIncomplete && !editing && (
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-5 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-1">
                  Complete Your Profile
                </h3>
                <p className="text-sm text-white/90 mb-4 leading-relaxed">
                  Finish setting up to unlock personalized features
                </p>
                <button
                  onClick={() => navigate('/onboarding/2')}
                  className="bg-white text-orange-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-orange-50 transition-all shadow-md inline-flex items-center gap-2"
                >
                  Complete Now
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="p-6">
              <div className="flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative mb-4">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-600 flex items-center justify-center text-white text-5xl font-bold shadow-2xl">
                    {user?.name?.[0]?.toUpperCase() ?? 'U'}
                  </div>
                  <div className="absolute -bottom-2 -right-2 text-4xl filter drop-shadow-2xl">{rank.icon}</div>
                </div>

                {/* Name & Email */}
                <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-1">
                  {user?.name ?? 'Student'}
                </h2>
                <p className="text-sm text-[#8890A8] mb-1">{user?.email}</p>
                {user?.phone && (
                  <p className="text-sm text-[#8890A8] mb-3">📱 +91 {user.phone}</p>
                )}

                {/* Rank Badge */}
                <div 
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
                  style={{ backgroundColor: `${rank.color}20`, color: rank.color }}
                >
                  <span className="text-lg">{rank.icon}</span>
                  <span className="font-bold text-sm">{rank.label}</span>
                </div>

                {/* College Info */}
                {(user?.college || user?.branch) && (
                  <div className="w-full bg-[#F8F9FC] dark:bg-[#0C0E14] rounded-xl p-3 mb-4">
                    <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                      🎓 {[user?.college, user?.branch].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                )}

                {/* Edit Button */}
                {!editing && (
                  <Button 
                    variant="secondary" 
                    onClick={() => setEditing(true)}
                    className="w-full"
                  >
                    Edit Profile
                  </Button>
                )}
              </div>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-4 border border-amber-200 dark:border-amber-800 text-center">
                <Flame className="w-6 h-6 text-amber-600 dark:text-amber-400 mx-auto mb-2"/>
                <div className="text-2xl font-bold text-amber-700 dark:text-amber-300">{user?.streak ?? 0}</div>
                <div className="text-xs text-amber-600 dark:text-amber-500">days</div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-4 border border-indigo-200 dark:border-indigo-800 text-center">
                <Target className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mx-auto mb-2"/>
                <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">{user?.currentStage ?? 1}</div>
                <div className="text-xs text-indigo-600 dark:text-indigo-500">stage</div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-2xl p-4 border border-yellow-200 dark:border-yellow-800 text-center">
                <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mx-auto mb-2" fill="currentColor"/>
                <div className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">{xp}</div>
                <div className="text-xs text-yellow-600 dark:text-yellow-500">XP</div>
              </div>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Bio Section */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">About</h2>
                {!editing && !user?.bio && (
                  <button onClick={() => setEditing(true)} className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium">
                    + Add bio
                  </button>
                )}
              </div>

              {editing ? (
                <div className="space-y-5">
                  {err && (
                    <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                      {err}
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                      Bio
                    </label>
                    <textarea
                      value={form.bio}
                      onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                      maxLength={280} 
                      rows={4}
                      placeholder="Tell us about yourself — what you're preparing for, your goals, what you can help others with..."
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                    />
                    <div className="text-xs text-[#8890A8] text-right mt-1.5">
                      {form.bio.length}/280 characters
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="Full Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} />
                    <Field label="Mobile (+91)" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} placeholder="10-digit number" />
                    <Field label="College" value={form.college} onChange={v => setForm(f => ({ ...f, college: v }))} />
                    <Field label="Branch" value={form.branch} onChange={v => setForm(f => ({ ...f, branch: v }))} />
                  </div>

                  {user?.isSenior && (
                    <div className="pt-4 border-t border-[#E2E6F0] dark:border-[#272A38]">
                      <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
                        Senior Information
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Field label="Company" value={form.company} onChange={v => setForm(f => ({ ...f, company: v }))} />
                        <Field label="Role" value={form.jobRole} onChange={v => setForm(f => ({ ...f, jobRole: v }))} />
                        <Field label="Grad Year" type="number" value={form.gradYear} onChange={v => setForm(f => ({ ...f, gradYear: v }))} />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <Button onClick={handleSave} disabled={saving} className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                      <Save size={16} className="mr-2" /> 
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button variant="secondary" onClick={cancel} disabled={saving} className="flex-1">
                      <X size={16} className="mr-2" /> 
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  {user?.bio ? (
                    <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">
                      {user.bio}
                    </p>
                  ) : (
                    <p className="text-sm italic text-[#8890A8] bg-[#F8F9FC] dark:bg-[#0C0E14] rounded-xl p-4 border border-dashed border-[#E2E6F0] dark:border-[#272A38]">
                      No bio yet. Click "Edit Profile" to add information about yourself.
                    </p>
                  )}
                </div>
              )}
            </Card>
      <Card i={0} className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF]">About</h2>
          {!editing && !user?.bio && (
            <button onClick={() => setEditing(true)} className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">
              + Add bio
            </button>
          )}
        </div>

        {editing ? (
          <div className="space-y-5">
            {err && (
              <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                {err}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                Bio
              </label>
              <textarea
                value={form.bio}
                onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                maxLength={280} 
                rows={4}
                placeholder="Tell us about yourself — what you're preparing for, your goals, what you can help others with..."
                className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
              />
              <div className="text-xs text-[#8890A8] text-right mt-1.5">
                {form.bio.length}/280 characters
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  placeholder="10-digit mobile number"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                  College
                </label>
                <input
                  type="text"
                  value={form.college}
                  onChange={e => setForm(f => ({ ...f, college: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  placeholder="Your college name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                  Branch
                </label>
                <input
                  type="text"
                  value={form.branch}
                  onChange={e => setForm(f => ({ ...f, branch: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  placeholder="Your branch"
                />
              </div>
            </div>

            {user?.isSenior && (
              <div className="pt-4 border-t border-[#E2E6F0] dark:border-[#272A38]">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
                  Senior Information
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                      Role
                    </label>
                    <input
                      type="text"
                      value={form.jobRole}
                      onChange={e => setForm(f => ({ ...f, jobRole: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      placeholder="Job role"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
                      Graduation Year
                    </label>
                    <input
                      type="number"
                      value={form.gradYear}
                      onChange={e => setForm(f => ({ ...f, gradYear: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      placeholder="2024"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} disabled={saving} className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                <Save size={16} className="mr-2" /> 
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button variant="secondary" onClick={cancel} disabled={saving} className="flex-1">
                <X size={16} className="mr-2" /> 
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div>
            {user?.bio ? (
              <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">
                {user.bio}
              </p>
            ) : (
              <p className="text-sm italic text-[#8890A8] bg-[#F8F9FC] dark:bg-[#0C0E14] rounded-xl p-4 border border-dashed border-[#E2E6F0] dark:border-[#272A38]">
                No bio yet. Click "Edit Profile" to add information about yourself — it shows up on your member card and helps others know what you can help with.
              </p>
            )}
          </div>
        )}
      </Card>

      {/* Rank Progress */}
      <Card i={0} className="p-6 overflow-hidden relative bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
        <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(ellipse at 80% 50%, ${rank.color}, transparent 70%)` }}/>
        <div className="relative">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#1a1a2e] shadow-lg flex items-center justify-center text-3xl">
                {rank.icon}
              </div>
              <div>
                <div className="text-xl font-bold" style={{ color: rank.color }}>
                  {rank.label}
                </div>
                <div className="text-xs text-[#8890A8] mt-0.5">
                  {rank.perks}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#07090f] dark:text-[#F0F2FF] flex items-center gap-2 justify-end">
                <Star size={20} fill="#FFD700" stroke="#FFD700"/> 
                <span>{xp}</span>
              </div>
              <div className="text-xs text-[#8890A8]">Total XP</div>
            </div>
          </div>
          <div className="h-3 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden mb-2 shadow-inner">
            <div 
              className="h-full rounded-full transition-all duration-700 shadow-lg" 
              style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${rank.color}, ${rank.color}dd)` }}
            />
          </div>
          {next ? (
            <p className="text-sm text-[#3d4468] dark:text-[#8890A8] font-medium">
              {pct}% complete · <span className="text-indigo-600 dark:text-indigo-400 font-bold">{next.minXP - xp} XP</span> to reach {next.icon} {next.label}
            </p>
          ) : (
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-bold">
              🎉 Maximum rank achieved!
            </p>
          )}
        </div>
      </Card>

      {/* Skills */}
      <Card i={0} className="p-6">
        <h2 className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF] mb-5">Skill Profile</h2>
        <div className="space-y-5">
          {Object.entries(skills).map(([skill, val]) => (
            <div key={skill}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-[#1e2340] dark:text-[#9096B0] capitalize">
                  {skill.replace('coreCS', 'Core CS')}
                </span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                  {Math.round(val * 100)}%
                </span>
              </div>
              <div className="h-3 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden shadow-inner">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 transition-all duration-700 shadow-lg relative overflow-hidden"
                  style={{ width: `${val * 100}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Learning Preferences */}
      <Card i={0} className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF]">Learning Preferences</h2>
          {!editing && (
            <button 
              onClick={() => navigate('/onboarding/3')}
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              <Settings size={14} />
              Update
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
              Preferred Language
            </div>
            <div className="text-base font-bold text-blue-900 dark:text-blue-100">
              {user?.learningLanguage ? (
                <span className="capitalize">{user.learningLanguage}</span>
              ) : (
                <span className="italic text-[#8890A8] font-normal">Not set</span>
              )}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
            <div className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2">
              DSA Comfort Level
            </div>
            <div className="text-base font-bold text-purple-900 dark:text-purple-100">
              {user?.comfortLevel ? (
                <span className="capitalize">{user.comfortLevel}</span>
              ) : (
                <span className="italic text-[#8890A8] font-normal">Not set</span>
              )}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 rounded-xl p-4 border border-green-200 dark:border-green-800">
            <div className="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-400 mb-2">
              Daily Study Goal
            </div>
            <div className="text-base font-bold text-green-900 dark:text-green-100">
              {user?.dailyHours ? (
                <span>{user.dailyHours} hour{user.dailyHours > 1 ? 's' : ''}/day</span>
              ) : (
                <span className="italic text-[#8890A8] font-normal">Not set</span>
              )}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 rounded-xl p-4 border border-orange-200 dark:border-orange-800">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-2">
              Target Date
            </div>
            <div className="text-base font-bold text-orange-900 dark:text-orange-100">
              {user?.targetDate ? (
                <span>{new Date(user.targetDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              ) : (
                <span className="italic text-[#8890A8] font-normal">Not set</span>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Target Companies */}
      <Card i={0} className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#07090f] dark:text-[#F0F2FF]">Target Companies</h2>
          {!editing && (
            <button 
              onClick={() => navigate('/onboarding/2')}
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              <Settings size={14} />
              Update
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {user?.targetCompanies?.length ? (
            user.targetCompanies.map(c => (
              <Badge key={c} variant="accent" className="px-4 py-2 text-sm font-semibold">
                {c}
              </Badge>
            ))
          ) : (
            <div className="w-full text-center py-8 bg-[#F8F9FC] dark:bg-[#0C0E14] rounded-xl border border-dashed border-[#E2E6F0] dark:border-[#272A38]">
              <p className="text-sm italic text-[#8890A8]">No target companies set yet</p>
              <button 
                onClick={() => navigate('/onboarding/2')}
                className="mt-3 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium"
              >
                Add Companies →
              </button>
            </div>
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
