export default function AIInterview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">AI Interview</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">
          Speak with an AI interviewer — real-time feedback on your answers
        </p>
      </div>

      <div className="max-w-lg mx-auto">
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30
                        bg-gradient-to-br from-indigo-50 to-purple-50
                        dark:from-indigo-900/10 dark:to-purple-900/10
                        p-12 text-center space-y-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600
                          flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/30">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1"/>
            </svg>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Coming Soon</h2>
            <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mt-2 leading-relaxed max-w-sm mx-auto">
              Practice mock interviews with an AI that listens, responds, and scores your answers
              on content, clarity, and confidence — just like a real interviewer.
            </p>
          </div>

          <div className="space-y-2 text-left max-w-xs mx-auto">
            {[
              'HR, Technical & Managerial modes',
              'Voice + text input support',
              'Real-time scoring per answer',
              'Full session transcript & feedback',
              'Weak-area follow-up questions',
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 text-sm text-[#3d4468] dark:text-[#8890A8]">
                <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/30
                                 text-indigo-500 flex items-center justify-center flex-shrink-0 text-xs">✓</span>
                {f}
              </div>
            ))}
          </div>

          <div className="pt-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold
                             bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400
                             border border-indigo-200 dark:border-indigo-800/50">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              In Development
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
