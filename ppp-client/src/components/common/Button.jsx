const variants = {
  primary: 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white hover:from-indigo-600 hover:to-violet-700 shadow-sm hover:shadow-md',
  secondary: 'bg-white/30 dark:bg-white/08 border border-white/60 dark:border-white/12 text-[#07090f] dark:text-[#F0F2FF] hover:bg-white/50 dark:hover:bg-white/12',
  ghost: 'text-[#1e2340] dark:text-[#9096B0] hover:text-[#0F1117] dark:hover:text-[#F0F2FF] hover:bg-white/30 dark:hover:bg-white/08',
  danger: 'bg-red-500 text-white hover:bg-red-600',
  success: 'bg-emerald-500 text-white hover:bg-emerald-600',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
};

export default function Button({ variant = 'primary', size = 'md', className = '', disabled, children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
