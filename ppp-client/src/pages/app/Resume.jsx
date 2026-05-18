import { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Upload, CheckCircle, AlertCircle, Info } from 'lucide-react';
import ResumeGuide from '../../components/resume/ResumeGuide';

const ATS_CHECKS = [
  { label: 'No multi-column layout', pass: true },
  { label: 'Word count 300-650', pass: true, detail: '412 words' },
  { label: 'Quantified bullet points', pass: false, detail: '1/3 minimum' },
  { label: 'All standard sections found', pass: true, detail: 'Education, Experience, Projects, Skills' },
  { label: 'Action verbs used', pass: true, detail: '6 detected' },
  { label: 'No photos/graphics', pass: true },
];

const AI_SUGGESTIONS = [
  {
    original: 'Worked on a web app using React',
    rewrites: [
      'Built a React-based task management app serving 200+ users with 98% uptime',
      'Developed responsive React SPA reducing page load by 40% via lazy loading',
      'Engineered React front-end with Redux state management for 5-person startup',
    ],
  },
];

export default function Resume() {
  const [tab, setTab] = useState('guide');
  const [uploaded, setUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [done, setDone] = useState(false);

  const handleUpload = () => {
    setUploaded(true);
    setAnalyzing(true);
    setTimeout(() => { setAnalyzing(false); setDone(true); setTab('ats'); }, 1500);
  };

  const atsScore = 73;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">Resume Hub</h1>
        <p className="text-[#3d4468] dark:text-[#8890A8] text-sm mt-1">ATS check · AI bullet rewrites · JD matcher</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E6F0] dark:border-[#272A38] overflow-x-auto">
        {[['guide', '📖 Guide'], ['upload', '📤 Upload'], ['ats', '🎯 ATS Check'], ['ai', '✨ AI Rewrites'], ['jd', '🔗 JD Match']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-all -mb-px whitespace-nowrap ${tab === id ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-[#3d4468] dark:text-[#8890A8] hover:text-[#4B5168]'}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'guide' && <ResumeGuide />}

      {tab === 'upload' && (
        <div className="max-w-lg mx-auto">
          <Card className="p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mx-auto mb-4">
              <Upload size={32} className="text-indigo-500" />
            </div>
            <h2 className="font-bold text-[#07090f] dark:text-[#F0F2FF] mb-2">Upload your resume</h2>
            <p className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-6">PDF format · Max 5MB · We'll analyze it instantly</p>
            <div className="border-2 border-dashed border-[#E2E6F0] dark:border-[#272A38] rounded-xl p-8 mb-4 hover:border-indigo-400 transition-colors cursor-pointer" onClick={handleUpload}>
              <p className="text-sm text-[#3d4468] dark:text-[#8890A8]">Drop your PDF here or <span className="text-indigo-500 font-medium">click to browse</span></p>
            </div>
            {analyzing && (
              <div className="flex items-center justify-center gap-2 text-sm text-indigo-500">
                <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"/>
                Analyzing your resume…
              </div>
            )}
          </Card>
        </div>
      )}

      {tab === 'ats' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card className="p-6 text-center">
              <div className="text-6xl font-bold gradient-text mb-2">{atsScore}</div>
              <div className="text-sm text-[#3d4468] dark:text-[#8890A8] mb-4">ATS Score</div>
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg viewBox="0 0 36 36" className="w-full -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#E2E6F0" strokeWidth="3"/>
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#6366F1" strokeWidth="3"
                    strokeDasharray={`${atsScore} ${100 - atsScore}`} strokeLinecap="round"/>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-[#07090f] dark:text-[#F0F2FF]">{atsScore}%</span>
                </div>
              </div>
              <Badge variant="warning">Needs Improvement</Badge>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E2E6F0] dark:border-[#272A38]">
                <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF]">ATS Checks</h2>
              </div>
              <div className="divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
                {ATS_CHECKS.map((c, i) => (
                  <div key={i} className="flex items-center gap-3 px-5 py-3">
                    {c.pass ? <CheckCircle size={16} className="text-emerald-500 flex-shrink-0"/> : <AlertCircle size={16} className="text-red-500 flex-shrink-0"/>}
                    <span className={`text-sm flex-1 ${c.pass ? 'text-[#07090f] dark:text-[#F0F2FF]' : 'text-red-600 dark:text-red-400'}`}>{c.label}</span>
                    {c.detail && <span className="text-xs text-[#3d4468] dark:text-[#8890A8]">{c.detail}</span>}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'ai' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {AI_SUGGESTIONS.map((s, i) => (
            <Card key={i} className="p-5">
              <div className="flex items-start gap-2 mb-3">
                <AlertCircle size={16} className="text-amber-500 mt-0.5 flex-shrink-0"/>
                <div>
                  <div className="text-xs font-medium text-amber-600 dark:text-amber-400 mb-1">Weak bullet detected</div>
                  <p className="text-sm text-[#1e2340] dark:text-[#9096B0] italic">"{s.original}"</p>
                </div>
              </div>
              <div className="space-y-2">
                {s.rewrites.map((r, j) => (
                  <div key={j} className="flex items-start gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800">
                    <span className="text-emerald-500 text-xs font-bold flex-shrink-0 mt-0.5">✦</span>
                    <p className="text-sm text-emerald-800 dark:text-emerald-300 flex-1">{r}</p>
                    <button className="text-xs text-indigo-500 hover:text-indigo-600 font-medium flex-shrink-0">Copy</button>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'jd' && (
        <div className="max-w-2xl mx-auto">
          <Card className="p-6">
            <h2 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-4">Paste a Job Description</h2>
            <textarea className="w-full h-40 px-4 py-3 rounded-xl border border-[#E2E6F0] dark:border-[#272A38] bg-white/40 dark:bg-white/06 text-sm text-[#07090f] dark:text-[#F0F2FF] placeholder-[#8890A8] outline-none focus:border-indigo-500 resize-none"
              placeholder="Paste the job description here…"/>
            <Button className="w-full mt-3">Analyze Match</Button>
          </Card>
        </div>
      )}
    </div>
  );
}
