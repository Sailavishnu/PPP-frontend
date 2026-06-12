import { ShieldCheck, AlertCircle, Mail, LockKeyhole, LogIn, LoaderCircle } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../services/adminService';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await loginAdmin(form);
      window.dispatchEvent(new Event('admin:session-changed'));
      navigate('/admin/dashboard', { replace: true });
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Invalid credentials.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen px-4 py-6 md:px-6 md:py-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="glass rounded-[32px] border border-white/30 p-6 md:p-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5B6489] dark:border-white/10 dark:bg-white/5 dark:text-[#9096B0]">
            <ShieldCheck size={15} />
            Admin Console
          </div>
          <h1 className="mt-5 text-4xl font-black leading-tight text-[#0F1730] dark:text-white md:text-5xl">
            Secure access for PPP administrators.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[#4D597E] dark:text-[#B9C3F5]">
            Use your backend-configured admin credentials to sign in. This session is protected with a dedicated admin JWT and HTTP-only cookie.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ['Dedicated JWT', 'Admin token only'],
              ['Secure Session', 'HTTP-only cookie'],
              ['Role Guard', 'Admin role required'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-[24px] border border-white/25 bg-white/45 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489] dark:text-[#9096B0]">{title}</p>
                <p className="mt-2 text-sm font-semibold text-[#0F1730] dark:text-white">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-[#D7DCEF] bg-white/90 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0F1320]/80 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111C45] text-white">
              <LogIn size={18} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489] dark:text-[#9096B0]">
                Admin Sign In
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#0F1730] dark:text-white">Welcome back</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#162142] dark:text-[#E7EBFF]">Email</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6489] dark:text-[#9096B0]" size={16} />
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="w-full rounded-2xl border border-[#D7DCEF] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  placeholder="admin@ppp.com"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#162142] dark:text-[#E7EBFF]">Password</span>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6489] dark:text-[#9096B0]" size={16} />
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={form.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                  className="w-full rounded-2xl border border-[#D7DCEF] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#0F1730] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                  placeholder="Enter admin password"
                />
              </div>
            </label>

            {error ? (
              <div className="flex items-start gap-3 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-200">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#111C45] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#18265D] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? <LoaderCircle className="animate-spin" size={16} /> : <ShieldCheck size={16} />}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
