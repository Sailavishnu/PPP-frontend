import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { resetPassword } from '../services/authService';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await resetPassword(token, form.password);
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <Link to="/" className="block text-2xl font-bold gradient-text mb-10 text-center">PPP</Link>

        {done ? (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center text-3xl mx-auto mb-4">✅</div>
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Password reset!</h2>
            <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">Your password has been updated. You can now log in.</p>
            <Button className="w-full" onClick={() => navigate('/login')}>Go to Login</Button>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Set new password</h1>
            <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-8">Choose a strong password for your account.</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}
              <div className="relative">
                <Input
                  label="New Password"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Min 8 characters"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  required
                />
                <button type="button" onClick={() => setShowPw(s => !s)}
                  className="absolute right-3 bottom-2.5 text-[#3d4468] dark:text-[#8890A8]">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <Input
                label="Confirm Password"
                type={showPw ? 'text' : 'password'}
                placeholder="Repeat password"
                value={form.confirm}
                onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                required
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Resetting…' : 'Reset Password'}
              </Button>
            </form>
            <p className="text-center text-sm text-[#3d4468] dark:text-[#8890A8] mt-4">
              <Link to="/login" className="text-indigo-500 hover:text-indigo-600">← Back to login</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
