import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { forgotPassword } from '../services/authService';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <Link to="/" className="block text-2xl font-bold gradient-text mb-10 text-center">PPP</Link>
        {sent ? (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center text-3xl mx-auto mb-4">✉️</div>
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Check your inbox</h2>
            <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-6">We've sent a password reset email to <strong>{email}</strong></p>
            <Link to="/login"><Button variant="secondary" className="w-full">Back to Login</Button></Link>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Forgot password?</h1>
            <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mb-8">Enter your email and we'll send you a password reset email.</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">{error}</div>}
              <Input label="Email Address" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
              <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Sending…' : 'Send Reset Link'}</Button>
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
