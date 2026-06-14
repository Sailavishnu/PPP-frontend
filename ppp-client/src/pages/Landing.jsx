import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const FEATURES = [
  { icon: '🗺️', color: 'from-indigo-500 to-violet-600', title: 'Personalized Roadmap', desc: 'AI-generated stage-by-stage plan based on your target companies and timeline.' },
  { icon: '📚', color: 'from-emerald-500 to-teal-600', title: 'Subject Sheets', desc: 'Curated DSA, DBMS, OS, CN sheets with LeetCode, GFG, HackerRank links.' },
  { icon: '🧠', color: 'from-amber-500 to-orange-600', title: 'Aptitude Practice', desc: 'Company-specific aptitude, quant, verbal, and logical reasoning test banks.' },
  { icon: '📄', color: 'from-blue-500 to-indigo-600', title: 'AI Resume Builder', desc: 'ATS-optimized resume with AI-generated bullet points from your PPP progress.' },
  { icon: '🎤', color: 'from-red-500 to-pink-600', title: 'AI Interview Bot', desc: 'Dynamic mock interviews with real-time feedback on content, structure, and confidence.' },
  { icon: '👥', color: 'from-violet-500 to-purple-600', title: 'Community & Networking', desc: 'Learn from placed seniors, share interview experiences, and chat with peers.' },
];

const COMPARE_ROWS = [
  ['Personalized Roadmap',     true,  false,    false,    false  ],
  ['Community & Peer Network', true,  false,    false,    false  ],
  ['Learn → Practice → Test',  true,  false,    'partial','partial'],
  ['AI Resume Builder',        true,  false,    false,    false  ],
  ['AI Mock Interview',        true,  false,    false,    false  ],
  ['Company-Specific Prep',    true,  false,    'partial',true   ],
  ['Aptitude Practice Bank',   true,  false,    'partial','partial'],
  ['Friend Circle & DMs',      true,  false,    false,    false  ],
];

const TESTIMONIALS = [
  { avatar: 'K', name: 'Karthik S.', meta: 'Infosys Systems Engineer \'25 · VIT Chennai', badge: 'Infosys', quote: '"PPP\'s roadmap was the only thing that gave me clarity. I stopped jumping between random YouTube videos and actually followed a plan."' },
  { avatar: 'P', name: 'Priya M.', meta: 'TCS Digital \'25 · Anna University', badge: 'TCS', quote: '"The senior comments on each DSA topic literally saved me. I knew exactly what TCS asks and what to skip."' },
  { avatar: 'R', name: 'Rohit V.', meta: 'Wipro Turbo \'25 · SRM Institute', badge: 'Wipro', quote: '"The AI resume builder helped me get an ATS score of 91. I got shortlisted from 3 out of 4 companies I applied to."' },
];

function Cell({ val }) {
  if (val === true) return <td className="py-3 px-4 text-center text-emerald-600 font-bold">✓</td>;
  if (val === false) return <td className="py-3 px-4 text-center text-[#C8D0E0] dark:text-[#363A50]">✗</td>;
  return <td className="py-3 px-4 text-center text-amber-500">~</td>;
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] text-[#07090f] dark:text-[#F0F2FF]">
      {/* Nav */}
      <nav className="sticky top-0 z-20 bg-white/90 dark:bg-[#0C0E14]/90 backdrop-blur-md border-b border-[#E2E6F0] dark:border-[#272A38]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center gap-6">
          <div className="text-xl font-bold gradient-text">PPP</div>
          <div className="hidden md:flex items-center gap-6 ml-6">
            <a href="#features" className="text-sm text-[#1e2340] dark:text-[#9096B0] hover:text-[#0F1117] dark:hover:text-white transition-colors">Features</a>
            <a href="#compare" className="text-sm text-[#1e2340] dark:text-[#9096B0] hover:text-[#0F1117] dark:hover:text-white transition-colors">Compare</a>
            <a href="#testimonials" className="text-sm text-[#1e2340] dark:text-[#9096B0] hover:text-[#0F1117] dark:hover:text-white transition-colors">Stories</a>
          </div>
          <div className="flex-1" />
          <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
          <Link to="/signup"><Button size="sm">Sign Up Free</Button></Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-indigo-950/20 dark:via-[#0C0E14] dark:to-violet-950/20" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
            🎓 Designed for Indian Engineering Students
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-[#07090f] dark:text-[#F0F2FF]">
            Crack your placement,<br />
            <span className="gradient-text">one focused day at a time.</span>
          </h1>
          <p className="text-lg text-[#1e2340] dark:text-[#9096B0] max-w-2xl mx-auto mb-10">
            Learn first. Practice second. Test third. With senior wisdom at every step — built for TCS, Infosys, Wipro, Amazon & more.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/signup"><Button size="lg">Start Free</Button></Link>
            <Button variant="secondary" size="lg">▶ Watch Demo</Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3 flex-wrap text-sm text-[#3d4468] dark:text-[#8890A8]">
            <span>Trusted by <strong className="text-[#1e2340] dark:text-[#9096B0]">500+ students</strong> across <strong className="text-[#1e2340] dark:text-[#9096B0]">30+ colleges</strong></span>
            <div className="flex gap-2 flex-wrap justify-center">
              {['VIT', 'SRM', 'Anna Univ', 'NIT', 'BITS', '+25 more'].map(c => (
                <span key={c} className="px-3 py-1 rounded-full bg-white dark:bg-[#13151E] border border-[#E2E6F0] dark:border-[#272A38] text-xs font-medium text-[#1e2340] dark:text-[#9096B0]">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">Everything you need to crack placements</h2>
          <p className="text-center text-[#3d4468] dark:text-[#8890A8] mb-12">One platform. Zero overwhelm.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <Card key={f.title} hover className="p-6">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-2xl mb-4`}>{f.icon}</div>
                <h3 className="font-semibold text-[#07090f] dark:text-[#F0F2FF] mb-2">{f.title}</h3>
                <p className="text-sm text-[#1e2340] dark:text-[#9096B0] leading-relaxed">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className="py-20 px-6 bg-white dark:bg-[#13151E]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">How PPP compares</h2>
          <p className="text-center text-[#3d4468] dark:text-[#8890A8] mb-10">See why students choose PPP over other platforms.</p>
          <div className="overflow-x-auto rounded-2xl border border-[#E2E6F0] dark:border-[#272A38]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E6F0] dark:border-[#272A38] bg-[#F8F9FC] dark:bg-[#0C0E14]">
                  <th className="text-left py-3 px-4 font-semibold text-[#1e2340] dark:text-[#9096B0]">Feature</th>
                  <th className="py-3 px-4 text-indigo-600 dark:text-indigo-400 font-bold">PPP ✦</th>
                  <th className="py-3 px-4 text-[#1e2340] dark:text-[#9096B0] font-medium">LeetCode</th>
                  <th className="py-3 px-4 text-[#1e2340] dark:text-[#9096B0] font-medium">GFG</th>
                  <th className="py-3 px-4 text-[#1e2340] dark:text-[#9096B0] font-medium">PrepInsta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6F0] dark:divide-[#272A38]">
                {COMPARE_ROWS.map(([feat, ...vals]) => (
                  <tr key={feat} className="hover:bg-[#F8F9FC] dark:hover:bg-[#0C0E14] transition-colors">
                    <td className="py-3 px-4 text-[#07090f] dark:text-[#F0F2FF]">{feat}</td>
                    {vals.map((v, i) => <Cell key={i} val={v} />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">From students who got placed</h2>
          <p className="text-center text-[#3d4468] dark:text-[#8890A8] mb-12">Real stories from real students.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <Card key={t.name} hover className="p-6 flex flex-col gap-4">
                <p className="text-[#1e2340] dark:text-[#9096B0] text-sm leading-relaxed italic flex-1">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold">{t.avatar}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-[#07090f] dark:text-[#F0F2FF]">{t.name}</div>
                    <div className="text-xs text-[#3d4468] dark:text-[#8890A8]">{t.meta}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-xs font-medium border border-indigo-200 dark:border-indigo-800">{t.badge}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E6F0] dark:border-[#272A38] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xl font-bold gradient-text">PPP</div>
          <div className="flex gap-6 text-sm text-[#3d4468] dark:text-[#8890A8]">
            {['GitHub', 'About', 'Privacy', 'Terms', 'Contact'].map(l => (
              <a key={l} href="#" className="hover:text-[#4B5168] dark:hover:text-[#9096B0] transition-colors">{l}</a>
            ))}
          </div>
          <p className="text-xs text-[#3d4468] dark:text-[#8890A8]">© 2026 PPP. Built for Indian engineering students.</p>
        </div>
      </footer>
    </div>
  );
}
