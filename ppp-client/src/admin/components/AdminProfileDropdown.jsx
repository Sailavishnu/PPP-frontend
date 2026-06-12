import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { Shield, LogOut, ChevronDown } from 'lucide-react';

export default function AdminProfileDropdown() {
  const [open, setOpen] = useState(false);
  const { adminEmail, logoutAdmin } = useAdminAuth();
  const navigate = useNavigate();
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    setOpen(false);
    await logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/40 dark:border-white/12 hover:bg-white/40 dark:hover:bg-white/08 transition-all cursor-pointer"
        aria-label="Admin profile menu"
        aria-expanded={open}
      >
        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
          <Shield size={14} className="text-white" />
        </div>
        <span className="hidden sm:block text-xs font-semibold text-[#07090f] dark:text-white max-w-[80px] truncate">
          {adminEmail || 'Admin'}
        </span>
        <ChevronDown
          size={13}
          className={`text-[#9096B0] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-44 glass rounded-2xl border border-white/30 dark:border-white/10 shadow-xl z-50 overflow-hidden py-1">
          <div className="px-4 py-2.5 border-b border-white/20 dark:border-white/08">
            <p className="text-[10px] text-[#9096B0] uppercase tracking-wider font-semibold">Signed in as</p>
            <p className="text-xs font-bold text-[#07090f] dark:text-white truncate">{adminEmail || 'Admin'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
