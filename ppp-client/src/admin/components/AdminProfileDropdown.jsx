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
        className="flex items-center gap-2 rounded-[18px] border border-[#D8E2F0] bg-white px-4 py-2.5 transition-all hover:bg-[#F7F9FC] cursor-pointer"
        aria-label="Admin profile menu"
        aria-expanded={open}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2E6CF6] text-white shadow-sm">
          <Shield size={14} className="text-white" />
        </div>
        <span className="hidden max-w-[120px] truncate text-sm font-semibold text-[#0F1730] sm:block">
          {adminEmail || 'Admin'}
        </span>
        <ChevronDown
          size={13}
          className={`text-[#6E7D97] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-[#D8E2F0] bg-white shadow-[0_18px_40px_rgba(15,23,48,0.08)]">
          <div className="border-b border-[#E8EEF6] px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6E7D97]">Signed in as</p>
            <p className="truncate text-sm font-bold text-[#0F1730]">{adminEmail || 'Admin'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 px-4 py-3 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 cursor-pointer"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
