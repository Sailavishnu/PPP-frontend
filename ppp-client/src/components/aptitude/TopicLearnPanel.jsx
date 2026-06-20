import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TOPIC_CONTENT } from '../../data/aptitude/content';
import { downloadFormulaPdf } from '../../utils/formulaPdf';

export default function TopicLearnPanel({ topicId }) {
  const content = TOPIC_CONTENT[topicId];
  const [openPattern, setOpenPattern] = useState(null);
  const [openExample, setOpenExample] = useState(null);
  const [openCompany, setOpenCompany] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');

  if (!content) {
    return (
      <div className="p-8 text-center text-[#3d4468] dark:text-[#8890A8]">
        Content coming soon for this topic.
      </div>
    );
  }

  // Support both old schema (concepts/formulas/freqTypes) and new schema
  const isNewSchema = !!content.overview;

  if (!isNewSchema) return <LegacyPanel content={content} />;

  const sections = [
    { id: 'overview',   label: 'Overview',    icon: '📖' },
    { id: 'formulas',   label: 'Formulas',    icon: '📐' },
    { id: 'shortcuts',  label: 'Shortcuts',   icon: '⚡' },
    { id: 'patterns',   label: 'Patterns',    icon: '🎯' },
    { id: 'solved',     label: 'Solved',      icon: '✅' },
    { id: 'company',    label: 'Company Qs',  icon: '🏢' },
    { id: 'practice',   label: 'Practice',    icon: '💪' },
    { id: 'revision',   label: 'Quick Rev',   icon: '🔁' },
  ].filter(s => {
    if (s.id === 'formulas')  return content.formulaSheet?.length > 0;
    if (s.id === 'shortcuts') return content.shortcuts?.length > 0;
    if (s.id === 'patterns')  return content.patternLibrary?.length > 0;
    if (s.id === 'solved')    return content.patternSolvedExamples?.length > 0;
    if (s.id === 'company')   return content.companyQuestions && Object.keys(content.companyQuestions).length > 0;
    if (s.id === 'practice')  return content.practiceQuestions?.length > 0;
    if (s.id === 'revision')  return content.quickRevision;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{content.title}</h2>
          <p className="mt-1 text-sm text-[#3d4468] dark:text-[#8890A8] max-w-2xl">
            {content.overview?.placement}
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          {content.formulaSheet?.length > 0 && (
            <button
              onClick={() => downloadFormulaPdf(content.title, content.formulaSheet, [])}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                         bg-gradient-to-r from-indigo-500 to-purple-600 text-white
                         hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/25"
            >
              ↓ Formula PDF
            </button>
          )}
          <Link
            to="/app/tests?category=aptitude"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                       border border-emerald-500/50 text-emerald-500
                       hover:bg-emerald-500/10 transition-colors"
          >
            Practice →
          </Link>
        </div>
      </div>

      {/* Section tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-[#E2E6F0] dark:border-[#272A38] pb-3">
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSection === s.id
                ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/30'
                : 'text-[#3d4468] dark:text-[#8890A8] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e]'
            }`}
          >
            <span>{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {activeSection === 'overview' && content.overview && (
        <div className="space-y-4">
          <InfoCard label="What is this topic?" value={content.overview.what} />
          <InfoCard label="Why it matters" value={content.overview.why} />
          <InfoCard label="Placement relevance" value={content.overview.placement} />
          {content.overview.keyConcepts?.length > 0 && (
            <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4 bg-[#F8F9FF] dark:bg-[#13131f]">
              <div className="text-xs font-semibold text-indigo-500 uppercase tracking-wide mb-2">Key Concepts</div>
              <div className="flex flex-wrap gap-2">
                {content.overview.keyConcepts.map((k, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-xs bg-indigo-50 dark:bg-indigo-900/20
                                            text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/40">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}
          {content.overview.prerequisites?.length > 0 && (
            <div className="rounded-2xl border border-amber-200 dark:border-amber-800/30 p-4 bg-amber-50 dark:bg-amber-900/10">
              <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wide mb-2">Prerequisites</div>
              <div className="flex flex-wrap gap-2">
                {content.overview.prerequisites.map((p, i) => (
                  <span key={i} className="text-xs text-amber-700 dark:text-amber-300">{p}</span>
                ))}
              </div>
            </div>
          )}
          {/* Diagram */}
          {content.diagram && (
            <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
              <div className="bg-[#F0F2FF] dark:bg-[#1a1a2e] px-4 py-2.5 text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide">
                Visual Reference
              </div>
              <pre className="p-4 text-xs text-[#1e2340] dark:text-[#a5b4fc] font-mono overflow-x-auto bg-[#F8F9FF] dark:bg-[#0f0f1a] whitespace-pre-wrap leading-relaxed">
                {content.diagram.replace(/```/g, '').trim()}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* ── FORMULAS ── */}
      {activeSection === 'formulas' && content.formulaSheet?.length > 0 && (
        <div>
          <SectionHeading icon="📐" label="Complete Formula Sheet" />
          <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0F2FF] dark:bg-[#1a1a2e]">
                  <th className="text-left px-5 py-3 text-[#3d4468] dark:text-[#6b7080] font-medium w-1/2">Formula Name</th>
                  <th className="text-left px-5 py-3 text-[#3d4468] dark:text-[#6b7080] font-medium">Formula</th>
                </tr>
              </thead>
              <tbody>
                {content.formulaSheet.map((f, i) => (
                  <tr key={i} className={`border-t border-[#E2E6F0] dark:border-[#272A38] ${i % 2 === 0 ? '' : 'bg-[#F8F9FF] dark:bg-[#0f0f1a]'}`}>
                    <td className="px-5 py-3 text-[#1e2340] dark:text-[#a5b4fc]">{f.label}</td>
                    <td className="px-5 py-3 font-mono text-emerald-600 dark:text-emerald-400">{f.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── SHORTCUTS ── */}
      {activeSection === 'shortcuts' && content.shortcuts?.length > 0 && (
        <div>
          <SectionHeading icon="⚡" label="Shortcuts & Tricks" />
          <div className="space-y-3">
            {content.shortcuts.map((s, i) => (
              <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4 bg-[#F8F9FF] dark:bg-[#13131f]">
                <div className="text-sm font-semibold text-indigo-500 mb-1.5">{s.title}</div>
                <pre className="text-sm text-[#1e2340] dark:text-[#c8cce0] whitespace-pre-wrap font-sans leading-relaxed">{s.body}</pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PATTERNS ── */}
      {activeSection === 'patterns' && content.patternLibrary?.length > 0 && (
        <div>
          <SectionHeading icon="🎯" label="Pattern Recognition Library" />
          <div className="space-y-3">
            {content.patternLibrary.map((p, i) => (
              <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
                <div
                  className="flex items-center justify-between p-4 cursor-pointer bg-[#F8F9FF] dark:bg-[#13131f] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors"
                  onClick={() => setOpenPattern(openPattern === i ? null : i)}
                >
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      p.difficulty === 'Easy'   ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' :
                      p.difficulty === 'Medium' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' :
                                                  'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    }`}>{p.difficulty}</span>
                    <span className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{p.name}</span>
                    {p.frequency && (
                      <span className="text-xs text-[#8890A8] dark:text-[#6b7080]">· {p.frequency}</span>
                    )}
                  </div>
                  <svg className={`w-4 h-4 text-[#8890A8] transition-transform ${openPattern === i ? 'rotate-90' : ''}`}
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                  </svg>
                </div>
                {openPattern === i && (
                  <div className="border-t border-[#E2E6F0] dark:border-[#272A38] p-5 space-y-3">
                    <InfoRow label="Description" value={p.description} />
                    <InfoRow label="How to identify" value={p.identify} />
                    <InfoRow label="Approach" value={p.approach} />
                    {p.example && <InfoRow label="Example" value={p.example} mono />}
                    {p.commonTraps?.length > 0 && (
                      <div>
                        <span className="text-xs font-semibold text-red-500 uppercase tracking-wide">Common Traps</span>
                        <ul className="mt-1 space-y-0.5">
                          {p.commonTraps.map((t, ti) => (
                            <li key={ti} className="text-sm text-[#1e2340] dark:text-[#c8cce0] flex gap-2">
                              <span className="text-red-400 flex-shrink-0">⚠</span>{t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SOLVED EXAMPLES ── */}
      {activeSection === 'solved' && content.patternSolvedExamples?.length > 0 && (
        <div>
          <SectionHeading icon="✅" label="Pattern-Wise Solved Examples" />
          <div className="space-y-4">
            {content.patternSolvedExamples.map((ex, i) => (
              <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
                <div
                  className="flex items-center justify-between p-4 cursor-pointer bg-[#F8F9FF] dark:bg-[#13131f] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e]"
                  onClick={() => setOpenExample(openExample === i ? null : i)}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    <div>
                      <div className="text-xs text-indigo-500 font-medium">{ex.pattern}</div>
                      <div className="text-sm font-medium text-[#07090f] dark:text-[#F0F2FF] mt-0.5 line-clamp-1">{ex.problem}</div>
                    </div>
                  </div>
                  <svg className={`w-4 h-4 text-[#8890A8] transition-transform flex-shrink-0 ${openExample === i ? 'rotate-90' : ''}`}
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                  </svg>
                </div>
                {openExample === i && ex.solution && (
                  <div className="border-t border-[#E2E6F0] dark:border-[#272A38] p-5 space-y-4">
                    <div className="text-sm text-[#1e2340] dark:text-[#e0e4f0] font-medium">{ex.problem}</div>
                    <div className="rounded-xl bg-indigo-50 dark:bg-[#0d1520] border border-indigo-200 dark:border-indigo-500/20 p-4 space-y-3">
                      <div className="text-xs font-semibold uppercase tracking-wide text-indigo-500">Step-by-Step</div>
                      {ex.solution.steps?.map((s, si) => (
                        <div key={si} className="flex items-start gap-2">
                          <span className="text-indigo-400 font-mono text-xs mt-0.5 flex-shrink-0">→</span>
                          <span className="text-sm text-[#1e2340] dark:text-[#c8cce0]">{s}</span>
                        </div>
                      ))}
                      <div className="flex items-center gap-2 pt-2 border-t border-indigo-200 dark:border-indigo-500/20">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">Answer:</span>
                        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{ex.solution.answer}</span>
                      </div>
                    </div>
                    {ex.solution.explanation && <InfoRow label="Explanation" value={ex.solution.explanation} />}
                    {ex.solution.commonMistake && (
                      <div className="flex gap-2 text-sm text-red-500 dark:text-red-400">
                        <span className="flex-shrink-0">⚠</span>
                        <span><strong>Common mistake:</strong> {ex.solution.commonMistake}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── COMPANY QUESTIONS ── */}
      {activeSection === 'company' && content.companyQuestions && (
        <div>
          <SectionHeading icon="🏢" label="Company-Wise Interview Questions" />
          <div className="space-y-3">
            {Object.entries(content.companyQuestions).map(([company, qs], ci) => (
              <div key={ci} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
                <div
                  className="flex items-center justify-between p-4 cursor-pointer bg-[#F8F9FF] dark:bg-[#13131f] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e]"
                  onClick={() => setOpenCompany(openCompany === ci ? null : ci)}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {company.substring(0, 2).toUpperCase()}
                    </span>
                    <span className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{company}</span>
                    <span className="text-xs text-[#8890A8]">{qs.length} question{qs.length !== 1 ? 's' : ''}</span>
                  </div>
                  <svg className={`w-4 h-4 text-[#8890A8] transition-transform ${openCompany === ci ? 'rotate-90' : ''}`}
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                  </svg>
                </div>
                {openCompany === ci && (
                  <div className="border-t border-[#E2E6F0] dark:border-[#272A38] divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
                    {qs.map((q, qi) => (
                      <CompanyQCard key={qi} q={q} index={qi} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── PRACTICE QUESTIONS ── */}
      {activeSection === 'practice' && content.practiceQuestions?.length > 0 && (
        <div>
          <SectionHeading icon="💪" label="Practice Questions" />
          <div className="space-y-3">
            {content.practiceQuestions.map((pq, i) => (
              <PracticeCard
                key={i}
                pq={pq}
                hint={content.hints?.find(h => h.id === pq.id)}
              />
            ))}
          </div>
          {content.commonMistakes?.length > 0 && (
            <div className="mt-6">
              <SectionHeading icon="⚠️" label="Common Mistakes to Avoid" />
              <div className="rounded-2xl border border-red-200 dark:border-red-800/30 p-4 bg-red-50 dark:bg-red-900/10 space-y-2">
                {content.commonMistakes.map((m, i) => (
                  <div key={i} className="flex gap-2 text-sm text-red-700 dark:text-red-300">
                    <span className="flex-shrink-0 text-red-400">✗</span>{m}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── QUICK REVISION ── */}
      {activeSection === 'revision' && content.quickRevision && (
        <div className="space-y-4">
          <SectionHeading icon="🔁" label="Quick Revision" />
          {content.quickRevision.topFormulas?.length > 0 && (
            <RevCard title="Most Important Formulas" items={content.quickRevision.topFormulas} color="indigo" />
          )}
          {content.quickRevision.topShortcuts?.length > 0 && (
            <RevCard title="Most Important Shortcuts" items={content.quickRevision.topShortcuts} color="purple" />
          )}
          {content.quickRevision.topPatterns?.length > 0 && (
            <RevCard title="Most Important Patterns" items={content.quickRevision.topPatterns} color="emerald" />
          )}
          {content.quickRevision.examTips?.length > 0 && (
            <RevCard title="Exam Day Tips" items={content.quickRevision.examTips} color="amber" />
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────── sub-components ─────────── */

function SectionHeading({ icon, label }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-lg">{icon}</span>
      <h3 className="text-base font-semibold text-[#07090f] dark:text-[#F0F2FF]">{label}</h3>
      <div className="flex-1 h-px bg-[#E2E6F0] dark:bg-[#272A38] ml-2" />
    </div>
  );
}

function InfoCard({ label, value }) {
  if (!value) return null;
  return (
    <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4 bg-[#F8F9FF] dark:bg-[#13131f]">
      <div className="text-xs font-semibold text-indigo-500 uppercase tracking-wide mb-1.5">{label}</div>
      <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{value}</p>
    </div>
  );
}

function InfoRow({ label, value, mono }) {
  if (!value) return null;
  return (
    <div>
      <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide mb-1">{label}</div>
      <p className={`text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed ${mono ? 'font-mono' : ''}`}>{value}</p>
    </div>
  );
}

function CompanyQCard({ q, index }) {
  const [showSolution, setShowSolution] = useState(false);
  return (
    <div className="p-4 space-y-2">
      <div className="text-sm font-medium text-[#1e2340] dark:text-[#e0e4f0]">Q{index + 1}: {q.q}</div>
      {q.hint && (
        <div className="text-xs text-amber-600 dark:text-amber-400 flex gap-1.5">
          <span>💡 Hint:</span><span>{q.hint}</span>
        </div>
      )}
      <button
        onClick={() => setShowSolution(s => !s)}
        className="text-xs font-medium text-indigo-500 hover:text-indigo-600 transition-colors"
      >
        {showSolution ? 'Hide Solution ▲' : 'Show Solution ▼'}
      </button>
      {showSolution && (
        <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium pl-3 border-l-2 border-emerald-400">
          {q.solution}
        </div>
      )}
    </div>
  );
}

function PracticeCard({ pq, hint }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const diffColor = pq.difficulty === 'Easy'
    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
    : pq.difficulty === 'Medium'
    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
    : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400';

  return (
    <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] p-4 bg-[#F8F9FF] dark:bg-[#13131f] space-y-3">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-[#1e2340] dark:text-[#e0e4f0] leading-relaxed flex-1">{pq.q}</p>
        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold flex-shrink-0 ${diffColor}`}>
          {pq.difficulty}
        </span>
      </div>
      <div className="flex gap-2">
        {hint && (
          <button onClick={() => setShowHint(s => !s)}
            className="text-xs font-medium text-amber-500 hover:text-amber-600 transition-colors">
            {showHint ? 'Hide Hint' : '💡 Hint'}
          </button>
        )}
        <button onClick={() => setShowAnswer(s => !s)}
          className="text-xs font-medium text-indigo-500 hover:text-indigo-600 transition-colors">
          {showAnswer ? 'Hide Answer ▲' : 'Show Answer ▼'}
        </button>
      </div>
      {showHint && hint && (
        <div className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/10 rounded-lg px-3 py-2">
          {hint.hint}
        </div>
      )}
      {showAnswer && (
        <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/10 rounded-lg px-3 py-2">
          {pq.answer}
        </div>
      )}
    </div>
  );
}

function RevCard({ title, items, color }) {
  const cls = {
    indigo: 'border-indigo-200 dark:border-indigo-800/30 bg-indigo-50 dark:bg-indigo-900/10 text-indigo-600 dark:text-indigo-400',
    purple: 'border-purple-200 dark:border-purple-800/30 bg-purple-50 dark:bg-purple-900/10 text-purple-600 dark:text-purple-400',
    emerald:'border-emerald-200 dark:border-emerald-800/30 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400',
    amber:  'border-amber-200 dark:border-amber-800/30 bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400',
  }[color] || '';

  return (
    <div className={`rounded-2xl border p-4 ${cls}`}>
      <div className="text-xs font-bold uppercase tracking-wide mb-2">{title}</div>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-sm flex gap-2">
            <span className="flex-shrink-0 opacity-60">•</span>{item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── Legacy panel for old schema (concepts/formulas/freqTypes) ─── */
function LegacyPanel({ content }) {
  const [openExample, setOpenExample] = useState(null);
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{content.title}</h2>
        <p className="mt-1 text-sm text-[#3d4468] dark:text-[#8890A8] max-w-2xl">{content.why}</p>
      </div>
      {content.concepts?.length > 0 && (
        <section>
          <SectionHeading icon="📖" label="Core Concepts" />
          <div className="space-y-4">
            {content.concepts.map((c, i) => (
              <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-5">
                <div className="text-sm font-semibold text-indigo-500 mb-3">{c.name}</div>
                <pre className="text-sm text-[#1e2340] dark:text-[#c8cce0] whitespace-pre-wrap font-sans leading-relaxed">{c.body}</pre>
              </div>
            ))}
          </div>
        </section>
      )}
      {content.formulas?.length > 0 && (
        <section>
          <SectionHeading icon="📐" label="Formulas" />
          <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
            <table className="w-full text-sm">
              <thead><tr className="bg-[#F0F2FF] dark:bg-[#1a1a2e]">
                <th className="text-left px-5 py-3 text-[#3d4468] font-medium w-1/2">Formula Name</th>
                <th className="text-left px-5 py-3 text-[#3d4468] font-medium">Formula</th>
              </tr></thead>
              <tbody>
                {content.formulas.map((f, i) => (
                  <tr key={i} className={`border-t border-[#E2E6F0] dark:border-[#272A38] ${i % 2 === 0 ? '' : 'bg-[#F8F9FF] dark:bg-[#0f0f1a]'}`}>
                    <td className="px-5 py-3 text-[#1e2340] dark:text-[#a5b4fc]">{f.label}</td>
                    <td className="px-5 py-3 font-mono text-emerald-600 dark:text-emerald-400">{f.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {content.freqTypes?.length > 0 && (
        <section>
          <SectionHeading icon="🎯" label="Frequently Asked Types" />
          <div className="space-y-4">
            {content.freqTypes.map((ft, i) => (
              <div key={i} className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
                <div className="flex items-center justify-between p-4 cursor-pointer bg-[#F8F9FF] dark:bg-[#13131f]"
                     onClick={() => setOpenExample(openExample === i ? null : i)}>
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                    <span className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{ft.type}</span>
                  </div>
                  <svg className={`w-4 h-4 text-[#8890A8] transition-transform ${openExample === i ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                  </svg>
                </div>
                {openExample === i && (
                  <div className="border-t border-[#E2E6F0] dark:border-[#272A38] p-5 space-y-4">
                    <p className="text-sm text-[#1e2340] dark:text-[#c8cce0]">{ft.approach}</p>
                    <div className="rounded-xl bg-indigo-50 dark:bg-[#0d1520] border border-indigo-200 dark:border-indigo-500/20 p-4 space-y-3">
                      <p className="text-sm text-[#1e2340] dark:text-[#e0e4f0] font-medium">Q: {ft.example?.q}</p>
                      {ft.example?.steps?.map((s, si) => (
                        <div key={si} className="flex items-start gap-2">
                          <span className="text-indigo-400 font-mono text-xs mt-0.5">→</span>
                          <span className="text-sm text-[#1e2340] dark:text-[#c8cce0]">{s}</span>
                        </div>
                      ))}
                      <div className="flex items-center gap-2 pt-1 border-t border-indigo-200 dark:border-indigo-500/20">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">Answer:</span>
                        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{ft.example?.answer}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
