import { useState } from 'react';
import { User, Phone, School, BookOpen, GraduationCap } from 'lucide-react';

const BRANCH_OPTIONS = [
  'Computer Science and Engineering (CSE)',
  'Information Technology (IT)',
  'Electronics and Communication (ECE)',
  'Electrical and Electronics (EEE)',
  'Mechanical Engineering (MECH)',
  'Civil Engineering (CIVIL)',
  'Other'
];

export default function Step1Profile({ data, onNext }) {
  const [phone, setPhone] = useState(data.phone || '');
  const [college, setCollege] = useState(data.college || '');
  const [branch, setBranch] = useState(data.branch || '');
  const [targetGradYear, setTargetGradYear] = useState(data.targetGradYear || '');
  const [error, setError] = useState('');

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 6 }, (_, i) => currentYear + i);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // ── All fields required ──
    if (!phone.trim() || !college.trim() || !branch || !targetGradYear) {
      setError('Please fill in all fields to continue.');
      return;
    }

    // ── Phone: strip non-digits, must be exactly 10 digits starting with 6-9 ──
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError('Enter a valid 10-digit Indian mobile number (starting with 6-9).');
      return;
    }

    // ── College: only letters, numbers, basic punctuation; 2-120 chars ──
    const cleanCollege = college.trim();
    if (cleanCollege.length < 2 || cleanCollege.length > 120) {
      setError('College name must be between 2 and 120 characters.');
      return;
    }
    if (!/^[a-zA-Z0-9\s.,()'\-&/]+$/.test(cleanCollege)) {
      setError('College name contains invalid characters.');
      return;
    }

    // ── Branch: must be one of our allowed options ──
    if (!BRANCH_OPTIONS.includes(branch)) {
      setError('Please select a valid branch.');
      return;
    }

    // ── Graduation Year: must be in valid range ──
    const gradYearNum = parseInt(targetGradYear);
    if (isNaN(gradYearNum) || gradYearNum < currentYear || gradYearNum > currentYear + 5) {
      setError(`Graduation year must be between ${currentYear} and ${currentYear + 5}.`);
      return;
    }

    onNext({ phone: cleanPhone, college: cleanCollege, branch, targetGradYear: gradYearNum });
  };

  return (
    <div className="bg-white dark:bg-[#13151E] p-8 rounded-3xl border border-[#E2E6F0] dark:border-[#272A38] shadow-sm animate-fade-in">
      <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-6">
        <User className="w-6 h-6 text-indigo-500" />
      </div>
      
      <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Tell us about yourself</h2>
      <p className="text-[#3d4468] dark:text-[#8890A8] mb-6 leading-relaxed">
        We need a few details to customize your placement preparation experience.
      </p>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Mobile Number */}
        <div>
          <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
            Mobile Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-[#8890A8]" />
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                // Only allow digits and limit to 10 characters
                const value = e.target.value.replace(/\D/g, '');
                setPhone(value.slice(0, 10));
              }}
              maxLength={10}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
              placeholder="10-digit mobile number"
            />
          </div>
          <p className="mt-1.5 text-xs text-[#8890A8]">Used for sending OTP and notifications.</p>
        </div>

        {/* College Name */}
        <div>
          <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
            College Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <School className="h-5 w-5 text-[#8890A8]" />
            </div>
            <input
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              maxLength={120}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF]"
              placeholder="E.g., IIT Bombay, NIT Trichy"
            />
          </div>
        </div>

        {/* Branch Name */}
        <div>
          <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
            Branch / Specialization
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <BookOpen className="h-5 w-5 text-[#8890A8]" />
            </div>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF] appearance-none"
            >
              <option value="" disabled>Select your branch</option>
              {BRANCH_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Graduation Year */}
        <div>
          <label className="block text-sm font-semibold text-[#1e2340] dark:text-[#E2E6F0] mb-2">
            Graduation Year
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <GraduationCap className="h-5 w-5 text-[#8890A8]" />
            </div>
            <select
              value={targetGradYear}
              onChange={(e) => setTargetGradYear(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F8F9FC] dark:bg-[#0C0E14] border border-[#E2E6F0] dark:border-[#272A38] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-[#07090f] dark:text-[#F0F2FF] appearance-none"
            >
              <option value="" disabled>Select passing year</option>
              {yearOptions.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-4 bg-[#07090f] dark:bg-white text-white dark:text-[#07090f] font-semibold py-3.5 rounded-xl hover:scale-[1.02] hover:shadow-lg transition-all focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
