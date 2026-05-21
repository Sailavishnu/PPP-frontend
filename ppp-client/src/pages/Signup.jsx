import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useAuthStore } from '../store/authStore';
import { signup } from '../services/authService';
import { COLLEGES } from '../data/mockData';

function strengthLabel(pw) {
  if (!pw) return { label: '', color: 'bg-[#E2E6F0]', width: 0 };
  const s = (pw.length >= 8 ? 1 : 0) + (/[A-Z]/.test(pw) ? 1 : 0) + (/[0-9]/.test(pw) ? 1 : 0) + (/[^a-zA-Z0-9]/.test(pw) ? 1 : 0);
  if (s <= 1) return { label: 'Weak', color: 'bg-red-500', width: 25 };
  if (s === 2) return { label: 'Fair', color: 'bg-amber-500', width: 50 };
  if (s === 3) return { label: 'Good', color: 'bg-emerald-400', width: 75 };
  return { label: 'Strong', color: 'bg-emerald-500', width: 100 };
}

export default function Signup() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', college: '', branch: '', gradYear: '', year: '3rd Year' });
  const [phoneError, setPhoneError] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [collegeQuery, setCollegeQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const strength = strengthLabel(form.password);
  const filtered = COLLEGES.filter(c => c.toLowerCase().includes(collegeQuery.toLowerCase()) && collegeQuery);

  // Phone is optional. If provided it must be a 10-digit Indian mobile.
  function validatePhone(p) {
    if (!p) return '';
    const digits = p.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) return 'Enter a valid 10-digit Indian mobile';
    return '';
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const pErr = validatePhone(form.phone);
    if (pErr) { setPhoneError(pErr); return; }
    setLoading(true);
    setError('');
    try {
      // Map UI "3rd Year" → server "3rd"
      const yearMap = { '1st Year': '1st', '2nd Year': '2nd', '3rd Year': '3rd', 'Final Year': 'Final' };
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        college: form.college,
        branch: form.branch,
        currentYear: yearMap[form.year] || '3rd',
        targetGradYear: form.gradYear ? Number(form.gradYear) : undefined,
      };
      if (form.phone) payload.phone = form.phone.replace(/\D/g, '').slice(-10);

      const res = await signup(payload);
      if (!res.data.user) {
        setError(res.data.message || 'Please verify your email to continue.');
        return;
      }
      setAuth(res.data.user);
      navigate('/onboarding/1');
    } catch (err) {
      const details = err.response?.data?.details;
      setError(details?.map(d => d.message).join(' · ') || err.response?.data?.message || 'Signup failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex">
      <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto">
        <Link to="/" className="text-2xl font-bold gradient-text mb-8">PPP</Link>
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-1">Create your account</h1>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">Start your placement journey today. Free forever.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">{error}</div>}
            <Input label="Full Name" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            <Input label="Email Address" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />

            <div>
              <Input label="Mobile Number (optional)" type="tel" inputMode="numeric" placeholder="9876543210"
                value={form.phone}
                onChange={e => { setForm(f => ({ ...f, phone: e.target.value })); setPhoneError(''); }}
                onBlur={e => setPhoneError(validatePhone(e.target.value))} />
              {phoneError && <p className="text-xs text-red-500 mt-1">{phoneError}</p>}
              <p className="text-[11px] text-[#8890A8] mt-1">Used for placement drive alerts. India only.</p>
            </div>

            <div>
              <div className="relative">
                <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Min 8 characters" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
                <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 bottom-2.5 text-[#3d4468] dark:text-[#8890A8]">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[#E2E6F0] dark:bg-[#272A38] overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${strength.color}`} style={{ width: `${strength.width}%` }} />
                  </div>
                  <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">{strength.label}</span>
                </div>
              )}
            </div>

            <div className="relative">
              <Input label="College Name" placeholder="Search your college…" value={collegeQuery} onChange={e => { setCollegeQuery(e.target.value); setForm(f => ({ ...f, college: e.target.value })); }} />
              {filtered.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white dark:bg-[#13151E] border border-[#E2E6F0] dark:border-[#272A38] rounded-xl shadow-lg z-10 max-h-40 overflow-y-auto mt-1">
                  {filtered.map(c => (
                    <button key={c} type="button" className="w-full text-left px-3 py-2 text-sm hover:bg-[#F1F3F9] dark:hover:bg-[#1A1D28] text-[#07090f] dark:text-[#F0F2FF] transition-colors" onClick={() => { setCollegeQuery(c); setForm(f => ({ ...f, college: c })); }}>
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#1e2340] dark:text-[#9096B0]">Branch</label>
                <select className="px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13151E] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500" value={form.branch} onChange={e => setForm(f => ({ ...f, branch: e.target.value }))}>
                  <option value="">Branch</option>
                  {['CSE', 'IT', 'ECE', 'EEE', 'AI/ML', 'Other'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[#1e2340] dark:text-[#9096B0]">Grad Year</label>
                <select className="px-3 py-2.5 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13151E] text-sm text-[#07090f] dark:text-[#F0F2FF] outline-none focus:border-indigo-500" value={form.gradYear} onChange={e => setForm(f => ({ ...f, gradYear: e.target.value }))}>
                  <option value="">Year</option>
                  {['2026', '2027', '2028', '2029'].map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-[#1e2340] dark:text-[#9096B0] mb-2">Current Year</p>
              <div className="flex gap-2 flex-wrap">
                {['1st Year', '2nd Year', '3rd Year', 'Final Year'].map(y => (
                  <button key={y} type="button" onClick={() => setForm(f => ({ ...f, year: y }))}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${form.year === y ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-400 text-indigo-600 dark:text-indigo-400' : 'border-[#E2E6F0] dark:border-[#272A38] text-[#1e2340] dark:text-[#9096B0] hover:border-[#C8D0E0]'}`}>
                    {y}
                  </button>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full mt-2" disabled={loading}>
              {loading ? 'Creating account…' : 'Create Free Account'}
            </Button>
          </form>

          <p className="text-center text-sm text-[#3d4468] dark:text-[#8890A8] mt-4">
            Already have an account? <Link to="/login" className="text-indigo-500 hover:text-indigo-600 font-medium">Log in</Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-indigo-600 to-violet-700 items-center justify-center p-12">
        <div className="max-w-sm text-white">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-bold mb-6">P</div>
          <blockquote className="text-lg leading-relaxed mb-6 opacity-90">"Senior comments saved me hours of guessing. Every topic had real context from people who sat in the exact same room."</blockquote>
          <div>
            <div className="font-semibold">Priya M.</div>
            <div className="text-sm opacity-75">TCS Digital Engineer · Anna University</div>
          </div>
        </div>
      </div>
    </div>
  );
}
