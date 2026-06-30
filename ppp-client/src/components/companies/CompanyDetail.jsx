import { useState } from 'react';

export default function CompanyDetail({ company, onBack }) {
  const [tab, setTab] = useState('overview');

  const tabs = [
    { id: 'overview',  label: 'Overview',   icon: '🏢' },
    { id: 'rounds',    label: 'Rounds',     icon: '🔄' },
    { id: 'syllabus',  label: 'Syllabus',   icon: '📚' },
    { id: 'pyqs',      label: 'Prev. Questions', icon: '📝' },
    { id: 'tips',      label: 'Tips',       icon: '💡' },
    { id: 'resources', label: 'Resources',  icon: '🔗' },
  ];

  return (
    <div className="space-y-6 pb-12">

      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={onBack}
          className="p-2 rounded-xl hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors flex-shrink-0">
          <svg className="w-5 h-5 text-[#3d4468] dark:text-[#8890A8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white text-xl sm:text-2xl font-black flex-shrink-0"
               style={{ background: company.color }}>
            {company.logo}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF] truncate">{company.name}</h1>
            <p className="text-xs sm:text-sm text-[#3d4468] dark:text-[#8890A8]">{company.tagline}</p>
          </div>
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            <span className="hidden sm:inline px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
              {company.ctc}
            </span>
            <DiffBadge diff={company.difficulty} />
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/30 text-blue-700 dark:text-blue-300">
        <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xs">
          <strong>Disclaimer:</strong> The information provided here is based on research and AI-generated insights. Please verify company details independently before making any decisions. Do not rely solely on this information.
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 flex-wrap p-1 rounded-2xl bg-[#F0F2FF] dark:bg-[#1a1a2e]">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              tab === t.id
                ? 'bg-white dark:bg-[#272A38] text-[#07090f] dark:text-[#F0F2FF] shadow-sm'
                : 'text-[#3d4468] dark:text-[#8890A8] hover:text-[#07090f] dark:hover:text-[#F0F2FF]'
            }`}>
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'overview'  && <OverviewTab  company={company} />}
      {tab === 'rounds'    && <RoundsTab    rounds={company.rounds} />}
      {tab === 'syllabus'  && <SyllabusTab  syllabus={company.syllabus} />}
      {tab === 'pyqs'      && <PYQsTab      pyqs={company.pyqs} />}
      {tab === 'tips'      && <TipsTab      tips={company.tips} />}
      {tab === 'resources' && <ResourcesTab resources={company.resources} timeline={company.timeline} />}
    </div>
  );
}

/* ── Overview ── */
function OverviewTab({ company }) {
  return (
    <div className="space-y-5">

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Role',        value: company.role,       icon: '💼' },
          { label: 'CTC',         value: company.ctc,        icon: '💰' },
          { label: 'Bond',        value: company.bond ?? 'None', icon: '📜' },
          { label: 'Difficulty',  value: company.difficulty, icon: '📊' },
        ].map(s => (
          <div key={s.label}
            className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] p-4 text-center space-y-1">
            <div className="text-2xl">{s.icon}</div>
            <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{s.label}</div>
            <div className="text-sm font-bold text-[#07090f] dark:text-[#F0F2FF]">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Eligibility */}
      <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-5 space-y-4">
        <SectionHead icon="✅" label="Eligibility Criteria" />
        <div className="space-y-2.5">
          <EligRow label="CGPA / Percentage"  value={company.eligibility.cgpa} />
          <EligRow label="Branches"           value={company.eligibility.branches.join(', ')} />
          <EligRow label="Year Gap Allowed"   value={company.eligibility.gaps} />
          <EligRow label="Attempts"           value={company.eligibility.attempts} />
        </div>
      </div>

      {/* Round snapshot */}
      <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] p-5 space-y-4">
        <SectionHead icon="🔄" label="Interview Process" />
        <div className="flex flex-wrap gap-2 items-center">
          {company.rounds.map((r, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                r.type === 'online'
                  ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800/50 text-indigo-600 dark:text-indigo-400'
                  : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400'
              }`}>
                {r.name}
              </span>
              {i < company.rounds.length - 1 && (
                <svg className="w-4 h-4 text-[#8890A8] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Rounds ── */
function RoundsTab({ rounds }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {rounds.map((r, i) => (
        <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
          <div
            onClick={() => setOpen(open === i ? null : i)}
            className="flex items-center justify-between p-5 cursor-pointer
                       bg-[#F8F9FF] dark:bg-[#13131f] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
            <div className="flex items-center gap-3">
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black text-white ${
                r.type === 'online' ? 'bg-indigo-500' : 'bg-emerald-500'
              }`}>{i + 1}</span>
              <div>
                <div className="font-semibold text-[#07090f] dark:text-[#F0F2FF] text-sm">{r.name}</div>
                <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{r.duration} · {r.platform}</div>
              </div>
            </div>
            <svg className={`w-4 h-4 text-[#8890A8] transition-transform ${open === i ? 'rotate-90' : ''}`}
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </div>

          {open === i && (
            <div className="border-t border-[#E2E6F0] dark:border-[#272A38] p-5 space-y-5">

              {/* Sections table */}
              {r.sections?.length > 0 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-[#3d4468] dark:text-[#6b7080] mb-3">Sections Breakdown</div>
                  <div className="rounded-xl overflow-hidden border border-[#E2E6F0] dark:border-[#272A38]">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-[#F0F2FF] dark:bg-[#1a1a2e]">
                          <th className="text-left px-4 py-2.5 text-xs font-medium text-[#3d4468] dark:text-[#6b7080]">Section</th>
                          <th className="text-center px-4 py-2.5 text-xs font-medium text-[#3d4468] dark:text-[#6b7080]">Questions</th>
                          <th className="text-center px-4 py-2.5 text-xs font-medium text-[#3d4468] dark:text-[#6b7080]">Time</th>
                          <th className="text-left px-4 py-2.5 text-xs font-medium text-[#3d4468] dark:text-[#6b7080]">Key Topics</th>
                        </tr>
                      </thead>
                      <tbody>
                        {r.sections.map((s, si) => (
                          <tr key={si} className="border-t border-[#E2E6F0] dark:border-[#272A38]">
                            <td className="px-4 py-2.5 font-medium text-[#1e2340] dark:text-[#c8cce0]">{s.name}</td>
                            <td className="px-4 py-2.5 text-center text-indigo-500 font-bold">{s.questions}</td>
                            <td className="px-4 py-2.5 text-center text-[#3d4468] dark:text-[#8890A8]">{s.time}</td>
                            <td className="px-4 py-2.5 text-xs text-[#3d4468] dark:text-[#8890A8]">{s.topics.join(' · ')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tips for this round */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-[#3d4468] dark:text-[#6b7080] mb-3">Tips for this Round</div>
                <div className="space-y-2">
                  {r.tips.map((tip, ti) => (
                    <div key={ti} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400
                                       text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">{ti + 1}</span>
                      <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Syllabus ── */
function SyllabusTab({ syllabus }) {
  return (
    <div className="space-y-6">
      {syllabus?.technical?.length > 0 && (
        <div>
          <SectionHead icon="💻" label="Technical Syllabus" />
          <div className="space-y-3">
            {syllabus.technical.map((area, i) => (
              <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] p-4">
                <div className="text-sm font-semibold text-indigo-500 mb-2">{area.area}</div>
                <div className="flex flex-wrap gap-1.5">
                  {area.topics.map((t, ti) => (
                    <span key={ti}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium
                                 bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#3d4468] dark:text-[#8890A8]
                                 border border-[#E2E6F0] dark:border-[#272A38]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {syllabus?.coding?.length > 0 && (
        <div>
          <SectionHead icon="🖥️" label="Coding Topics" />
          <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] p-4 space-y-2">
            {syllabus.coding.map((c, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-emerald-500 font-mono text-xs mt-1 flex-shrink-0">→</span>
                <span className="text-sm text-[#1e2340] dark:text-[#c8cce0]">{c}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {syllabus?.aptitude?.length > 0 && (
        <div>
          <SectionHead icon="🧮" label="Aptitude Topics" />
          <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] p-4 space-y-2">
            {syllabus.aptitude.map((a, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-indigo-500 font-mono text-xs mt-1 flex-shrink-0">→</span>
                <span className="text-sm text-[#1e2340] dark:text-[#c8cce0]">{a}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── PYQs ── */
function PYQsTab({ pyqs }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-3">
      <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">
        Click any question to reveal the answer and explanation.
      </p>
      {pyqs.map((q, i) => (
        <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
          <div
            onClick={() => setOpen(open === i ? null : i)}
            className="p-4 cursor-pointer bg-[#F8F9FF] dark:bg-[#13131f]
                       hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                    {q.year}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#F0F2FF] dark:bg-[#1a1a2e] text-[#3d4468] dark:text-[#8890A8]">
                    {q.round}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] leading-relaxed">{q.question}</p>
              </div>
              <svg className={`w-4 h-4 text-[#8890A8] flex-shrink-0 mt-1 transition-transform ${open === i ? 'rotate-90' : ''}`}
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          {open === i && (
            <div className="border-t border-[#E2E6F0] dark:border-[#272A38] p-4 space-y-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/40">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">Answer:</span>
                <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{q.answer}</span>
              </div>
              <div className="rounded-xl bg-indigo-50 dark:bg-[#0d1520] border border-indigo-200 dark:border-indigo-500/20 p-3">
                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1">Explanation</div>
                <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{q.explanation}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Tips ── */
function TipsTab({ tips }) {
  return (
    <div className="space-y-4">
      {tips.map((group, i) => (
        <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-white dark:bg-[#13131f] overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 bg-[#F8F9FF] dark:bg-[#1a1a2e]">
            <span className="text-lg">{group.icon}</span>
            <span className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{group.category}</span>
          </div>
          <div className="p-4 space-y-2.5">
            {group.points.map((pt, pi) => (
              <div key={pi} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400
                                 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">{pi + 1}</span>
                <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{pt}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Resources ── */
function ResourcesTab({ resources, timeline }) {
  const typeColor = {
    official:   'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
    practice:   'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
    experience: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
    course:     'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  };

  return (
    <div className="space-y-6">

      {/* Prep Timeline */}
      {timeline?.length > 0 && (
        <div>
          <SectionHead icon="📅" label="Preparation Timeline" />
          <div className="space-y-2">
            {timeline.map((t, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  {i < timeline.length - 1 && <div className="w-0.5 h-5 bg-indigo-200 dark:bg-indigo-800/50 mt-1" />}
                </div>
                <div className="pb-4">
                  <div className="text-xs font-bold text-indigo-500">{t.month}</div>
                  <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] mt-0.5">{t.task}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      <div>
        <SectionHead icon="🔗" label="Useful Links" />
        <div className="space-y-2">
          {resources.map((r, i) => (
            <a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl
                         border border-[#E2E6F0] dark:border-[#272A38]
                         bg-white dark:bg-[#13131f]
                         hover:border-indigo-400 transition-colors group">
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${typeColor[r.type]}`}>
                  {r.type}
                </span>
                <span className="text-sm font-medium text-[#1e2340] dark:text-[#c8cce0] group-hover:text-indigo-500 transition-colors">
                  {r.label}
                </span>
              </div>
              <svg className="w-4 h-4 text-[#8890A8] group-hover:text-indigo-500 transition-colors flex-shrink-0"
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Shared helpers ── */
function SectionHead({ icon, label }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-lg">{icon}</span>
      <h3 className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{label}</h3>
      <div className="flex-1 h-px bg-[#E2E6F0] dark:bg-[#272A38] ml-1" />
    </div>
  );
}

function EligRow({ label, value }) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <span className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] w-36 flex-shrink-0 pt-0.5">{label}</span>
      <span className="text-[#1e2340] dark:text-[#c8cce0]">{value}</span>
    </div>
  );
}

function DiffBadge({ diff }) {
  const cls =
    diff === 'Easy'   ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30' :
    diff === 'Hard'   ? 'text-red-500 bg-red-500/10 border-red-500/30' :
                        'text-amber-500 bg-amber-500/10 border-amber-500/30';
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${cls}`}>{diff}</span>;
}
