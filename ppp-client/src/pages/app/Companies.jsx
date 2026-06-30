import { useState } from 'react';
import { MOCK_COMPANIES } from '../../data/mockData';
import { COMPANY_DATA } from '../../data/companies/index.js';
import CompanyDetail from '../../components/companies/CompanyDetail';

const diffColor = {
  Easy:   'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
  Medium: 'text-amber-500 bg-amber-500/10 border-amber-500/30',
  Hard:   'text-red-500 bg-red-500/10 border-red-500/30',
};

export default function Companies() {
  const [selected, setSelected] = useState(null);
  const [filterDiff, setFilterDiff] = useState('All');

  const filtered = filterDiff === 'All'
    ? MOCK_COMPANIES
    : MOCK_COMPANIES.filter(c => c.difficulty === filterDiff);

  // If a company with full data is selected, show detail page
  if (selected && COMPANY_DATA[selected.id]) {
    return <CompanyDetail company={COMPANY_DATA[selected.id]} onBack={() => setSelected(null)} />;
  }

  // Fallback: company clicked but no data yet
  if (selected) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelected(null)}
            className="p-2 rounded-xl hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
            <svg className="w-5 h-5 text-[#3d4468] dark:text-[#8890A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{selected.name}</h1>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 sm:p-10 text-center space-y-3">
          <div className="text-4xl">🚧</div>
          <div className="text-base font-semibold text-[#07090f] dark:text-[#F0F2FF]">Prep Guide Coming Soon</div>
          <p className="text-sm text-[#3d4468] dark:text-[#8890A8] max-w-sm mx-auto">
            Full preparation guide for {selected.name} is being prepared. Check back soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Company Hub</h1>
        <p className="text-[#3d4468] dark:text-white text-xs sm:text-sm mt-1">
          Research top companies, interview rounds, and prepare with AI insights.
        </p>
      </div>

      <div className="flex items-start gap-2 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/30 text-blue-700 dark:text-blue-300">
        <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xs">
          <strong>Disclaimer:</strong> The information provided here is based on research and AI-generated insights. Please verify company details independently before making any decisions. Do not rely solely on this information.
        </p>
      </div>

      {/* Difficulty filter */}
      <div className="flex gap-2 flex-wrap">
        {['All', 'Easy', 'Medium', 'Hard'].map(d => (
          <button key={d} onClick={() => setFilterDiff(d)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              filterDiff === d
                ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/25'
                : 'border-[#E2E6F0] dark:border-[#272A38] text-[#3d4468] dark:text-[#8890A8] hover:border-indigo-400'
            }`}>
            {d}
          </button>
        ))}
      </div>

      {/* Company cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(company => {
          const hasData = !!COMPANY_DATA[company.id];
          return (
            <div
              key={company.id}
              onClick={() => setSelected(company)}
              className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38]
                         bg-white dark:bg-[#13131f]
                         hover:shadow-md hover:-translate-y-0.5
                         transition-all duration-200 cursor-pointer
                         overflow-hidden group">

              {/* Color accent top bar */}
              <div className="h-1" style={{ background: company.color }} />

              <div className="p-5 space-y-4">
                {/* Logo + name */}
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl font-black flex-shrink-0"
                       style={{ background: company.color }}>
                    {company.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-[#07090f] dark:text-[#F0F2FF]">{company.name}</h3>
                      {hasData && (
                        <span className="px-1.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                          Guide Ready
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8] mt-0.5">{company.role}</div>
                    <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">{company.ctc}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border flex-shrink-0 ${diffColor[company.difficulty]}`}>
                    {company.difficulty}
                  </span>
                </div>

                {/* Rounds */}
                <div>
                  <div className="text-xs font-medium text-[#3d4468] dark:text-[#6b7080] mb-2">Interview Rounds</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(company.rounds)
                      ? company.rounds.map(r => typeof r === 'string' ? r : r.name)
                      : []
                    ).map(r => (
                      <span key={r}
                        className="px-2 py-0.5 rounded-full text-xs
                                   bg-[#F0F2FF] dark:bg-[#1a1a2e]
                                   border border-[#E2E6F0] dark:border-[#272A38]
                                   text-[#3d4468] dark:text-[#8890A8]">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className={`w-full py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                  hasData
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white group-hover:opacity-90'
                    : 'bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#8890A8] dark:text-[#6b7080]'
                }`}>
                  {hasData ? 'View Full Prep Guide →' : 'Coming Soon'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
