import { ShieldCheck, AlertCircle, Mail, LockKeyhole, LogIn, LoaderCircle } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../hooks/useAdminAuth';

export default function Login() {
  const navigate = useNavigate();
  const { loginAdmin } = useAdminAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await loginAdmin(form);
      navigate('/admin/dashboard', { replace: true });
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Invalid email or pass';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-shell min-h-screen bg-[#F5F7FB] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-center gap-6 lg:grid-cols-[1.02fr_0.98fr]">
        <section className="rounded-[32px] border border-[#D8E2F0] bg-white p-8 shadow-sm">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#D8E2F0] bg-[#F8FAFD] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5B6489]">
            <ShieldCheck size={15} />
            Admin Console
          </div>
          <h1 className="mt-5 text-4xl font-black leading-tight text-[#0F1730] md:text-5xl">
            Secure access for PPP administrators.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[#4D597E]">
            Use your backend-configured admin credentials to sign in. This session is protected with a dedicated admin JWT and HTTP-only cookie.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ['Dedicated JWT', 'Admin token only'],
              ['Secure Session', 'HTTP-only cookie'],
              ['Role Guard', 'Admin role required'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-[24px] border border-[#D8E2F0] bg-[#F8FAFD] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5B6489]">{title}</p>
                <p className="mt-2 text-sm font-semibold text-[#0F1730]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-[#D8E2F0] bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111C45] text-white">
              <LogIn size={18} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B6489]">
                Admin Sign In
              </p>
              <h2 className="mt-1 text-2xl font-black text-[#0F1730]">Welcome back</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#162142]">Email</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6489]" size={16} />
                <input
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  required
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="w-full rounded-2xl border border-[#D8E2F0] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#162142]">Password</span>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6489]" size={16} />
                <input
                  type="password"
                  autoComplete="current-password"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  required
                  value={form.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                  className="w-full rounded-2xl border border-[#D8E2F0] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#0F1730] outline-none transition focus:border-[#2E6CF6] focus:ring-2 focus:ring-[#2E6CF6]/15"
                />
              </div>
            </label>

            {error ? (
              <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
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
