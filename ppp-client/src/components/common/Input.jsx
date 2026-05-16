export default function Input({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-[#1e2340] dark:text-[#9096B0]">{label}</label>}
      <input
        className={`w-full px-3 py-2.5 rounded-xl border border-white/50 dark:border-white/12 bg-white/40 dark:bg-white/06 text-[#07090f] dark:text-[#F0F2FF] placeholder-[#8890A8] text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/25 transition-all ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
