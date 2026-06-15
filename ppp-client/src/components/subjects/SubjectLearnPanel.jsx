import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SUBJECT_CONTENT } from '../../data/subjects/content';
import MermaidDiagram from '../common/MermaidDiagram';

export default function SubjectLearnPanel({ topicId }) {
  const content = SUBJECT_CONTENT[topicId];
  const [openExample, setOpenExample] = useState(null);

  if (!content) {
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-10 text-center space-y-3">
        <div className="text-4xl">🚧</div>
        <div className="text-base font-semibold text-[#07090f] dark:text-[#F0F2FF]">Content Coming Soon</div>
        <p className="text-sm text-[#3d4468] dark:text-[#8890A8] max-w-sm mx-auto">
          Deep explanations, diagrams, and examples for this topic are being prepared.
        </p>
        <Link to="/app/tests?category=subject"
          className="inline-flex items-center gap-2 px-5 py-2.5 mt-2 rounded-xl text-sm font-semibold
                     bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 transition-opacity">
          Go to Take Test Menu →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{content.title}</h2>
          <p className="mt-1 text-sm text-[#3d4468] dark:text-[#8890A8] max-w-2xl">{content.why}</p>
        </div>
        <Link to="/app/tests?category=subject"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                     border border-emerald-500/50 text-emerald-500
                     hover:bg-emerald-500/10 transition-colors flex-shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
          </svg>
          Practice this Topic
        </Link>
      </div>

      {/* Concepts */}
      {content.concepts?.length > 0 && (
        <section>
          <SectionHeading icon="📖" label="Core Concepts" />
          <div className="space-y-5">
            {content.concepts.map((c, i) => (
              <ConceptBlock key={i} concept={c} />
            ))}
          </div>
        </section>
      )}

      {/* Formulas / Key Rules table */}
      {content.formulas?.length > 0 && (
        <section>
          <SectionHeading icon="📐" label="Key Formulas & Complexity" />
          <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0F2FF] dark:bg-[#1a1a2e]">
                  <th className="text-left px-5 py-3 text-[#3d4468] dark:text-[#6b7080] font-medium w-1/2">Operation / Rule</th>
                  <th className="text-left px-5 py-3 text-[#3d4468] dark:text-[#6b7080] font-medium">Complexity / Value</th>
                </tr>
              </thead>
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

      {/* Freq asked types */}
      {content.freqTypes?.length > 0 && (
        <section>
          <SectionHeading icon="🎯" label="Frequently Asked Interview Types" />
          <div className="space-y-4">
            {content.freqTypes.map((ft, i) => (
              <FreqTypeCard key={i} ft={ft} index={i}
                open={openExample === i}
                onToggle={() => setOpenExample(openExample === i ? null : i)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ── Concept block: text + optional mermaid diagram ── */
function ConceptBlock({ concept: c }) {
  return (
    <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FF] dark:bg-[#13131f] p-5 space-y-4">
      <div className="text-sm font-semibold text-indigo-500">{c.name}</div>

      <pre className="text-sm text-[#1e2340] dark:text-[#c8cce0] whitespace-pre-wrap font-sans leading-relaxed">{c.body}</pre>

      {/* ASCII diagram */}
      {c.ascii && (
        <pre className="text-xs font-mono text-[#1e2340] dark:text-[#c8cce0]
                        bg-[#0d0d1a]/5 dark:bg-black/40 rounded-xl p-4
                        overflow-x-auto border border-[#E2E6F0] dark:border-[#272A38] leading-relaxed">
          {c.ascii}
        </pre>
      )}

      {/* Mermaid diagram */}
      {c.mermaid && <MermaidDiagram code={c.mermaid} />}

      {/* Code snippet */}
      {c.code && (
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#3d4468] dark:text-[#6b7080] uppercase tracking-wide">Code</div>
          <pre className="text-xs font-mono text-emerald-700 dark:text-emerald-300
                          bg-emerald-50 dark:bg-[#0a1a0f] rounded-xl p-4
                          overflow-x-auto border border-emerald-200 dark:border-emerald-900/40 leading-relaxed">
            {c.code}
          </pre>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ icon, label }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-lg">{icon}</span>
      <h3 className="text-base font-semibold text-[#07090f] dark:text-[#F0F2FF]">{label}</h3>
      <div className="flex-1 h-px bg-[#E2E6F0] dark:bg-[#272A38] ml-2" />
    </div>
  );
}

function FreqTypeCard({ ft, index, open, onToggle }) {
  return (
    <div className="rounded-2xl border border-[#E2E6F0] dark:border-[#272A38] overflow-hidden">
      <div onClick={onToggle}
        className="flex items-center justify-between p-4 cursor-pointer
                   bg-[#F8F9FF] dark:bg-[#13131f] hover:bg-[#F0F2FF] dark:hover:bg-[#1a1a2e] transition-colors">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900/40
                           text-indigo-600 dark:text-indigo-400 text-xs font-bold
                           flex items-center justify-center flex-shrink-0">
            {index + 1}
          </span>
          <span className="text-sm font-semibold text-[#07090f] dark:text-[#F0F2FF]">{ft.type}</span>
        </div>
        <svg className={`w-4 h-4 text-[#3d4468] dark:text-[#8890A8] transition-transform ${open ? 'rotate-90' : ''}`}
             fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
        </svg>
      </div>

      {open && (
        <div className="border-t border-[#E2E6F0] dark:border-[#272A38] p-5 space-y-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-indigo-500 mb-2">How to Approach</div>
            <p className="text-sm text-[#1e2340] dark:text-[#c8cce0] leading-relaxed">{ft.approach}</p>
          </div>

          {ft.mermaid && <MermaidDiagram code={ft.mermaid} />}
          {ft.ascii && (
            <pre className="text-xs font-mono text-[#1e2340] dark:text-[#c8cce0]
                            bg-[#0d0d1a]/5 dark:bg-black/40 rounded-xl p-4
                            overflow-x-auto border border-[#E2E6F0] dark:border-[#272A38] leading-relaxed">
              {ft.ascii}
            </pre>
          )}

          <div className="rounded-xl bg-indigo-50 dark:bg-[#0d1520] border border-indigo-200 dark:border-indigo-500/20 p-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">Solved Example</div>
            <p className="text-sm text-[#1e2340] dark:text-[#e0e4f0] font-medium">Q: {ft.example.q}</p>

            <div className="space-y-1">
              <div className="text-xs text-[#3d4468] dark:text-[#6b7080] font-semibold uppercase tracking-wide">Step-by-Step</div>
              {ft.example.steps.map((step, si) => (
                <div key={si} className="flex items-start gap-2">
                  <span className="text-indigo-500 dark:text-indigo-400 font-mono text-xs mt-0.5 flex-shrink-0">→</span>
                  <span className="text-sm text-[#1e2340] dark:text-[#c8cce0]">{step}</span>
                </div>
              ))}
            </div>

            {ft.example.mermaid && <MermaidDiagram code={ft.example.mermaid} />}
            {ft.example.ascii && (
              <pre className="text-xs font-mono text-[#1e2340] dark:text-[#c8cce0]
                              bg-[#0d0d1a]/5 dark:bg-black/30 rounded-xl p-3
                              overflow-x-auto border border-indigo-200 dark:border-indigo-800/30 leading-relaxed">
                {ft.example.ascii}
              </pre>
            )}
            {ft.example.code && (
              <pre className="text-xs font-mono text-emerald-700 dark:text-emerald-300
                              bg-emerald-50 dark:bg-[#0a1a0f] rounded-lg p-3
                              overflow-x-auto border border-emerald-200 dark:border-emerald-900/40 leading-relaxed">
                {ft.example.code}
              </pre>
            )}

            <div className="flex items-center gap-2 pt-1 border-t border-indigo-200 dark:border-indigo-500/20">
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">Answer:</span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{ft.example.answer}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
