import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  House,
  Map,
  BookOpen,
  Calculator,
  FileText,
  Mic,
  Bot,
  Building2,
  Users,
  Sparkles,
  ArrowRight,
  Quote,
} from 'lucide-react';

const ORBIT_ITEMS = [
  { to: '/app/roadmap', label: 'Roadmap', Icon: Map, color: 'from-indigo-500 to-blue-500', emoji: '🗺️' },
  { to: '/app/subjects', label: 'Subjects', Icon: BookOpen, color: 'from-cyan-500 to-sky-500', emoji: '📘' },
  { to: '/app/aptitude', label: 'Aptitude', Icon: Calculator, color: 'from-emerald-500 to-teal-500', emoji: '🧠' },
  { to: '/app/resume', label: 'Resume', Icon: FileText, color: 'from-amber-500 to-orange-500', emoji: '📄' },
  { to: '/app/interview', label: 'Interview', Icon: Mic, color: 'from-pink-500 to-rose-500', emoji: '🎤' },
  { to: '/app/ai-interview', label: 'AI Interview', Icon: Bot, color: 'from-violet-500 to-fuchsia-500', emoji: '🤖' },
  { to: '/app/companies', label: 'Companies', Icon: Building2, color: 'from-blue-500 to-indigo-500', emoji: '🏢' },
  { to: '/app/community', label: 'Community', Icon: Users, color: 'from-green-500 to-emerald-500', emoji: '👥' },
];

const MENU_NOTES = [
  { to: '/app/roadmap', title: 'Roadmap', note: 'Get a step-by-step plan based on your target and time.' },
  { to: '/app/dashboard', title: 'Analytics', note: 'See your progress, XP, streak and daily completion.' },
  { to: '/app/subjects', title: 'Subjects', note: 'Learn each topic clearly with diagrams, then take tests to check your skill.' },
  { to: '/app/aptitude', title: 'Aptitude', note: 'Practice quant, logical and verbal sections with topic-wise tests.' },
  { to: '/app/resume', title: 'Resume', note: 'Run ATS checks, improve bullet points and create a better resume.' },
  { to: '/app/interview', title: 'Interview Prep', note: 'Prepare HR and technical questions with guided practice.' },
  { to: '/app/ai-interview', title: 'AI Interview', note: 'Get a real-time AI interview experience with score and feedback.' },
  { to: '/app/companies', title: 'Companies', note: 'Read company-specific patterns, rounds and expected questions.' },
  { to: '/app/community', title: 'Community', note: 'Connect with seniors and friends, ask doubts and share experiences.' },
  { to: '/app/messages', title: 'Messages', note: 'Chat directly with members and continue your prep together.' },
  { to: '/app/resources', title: 'Resources', note: 'Open useful links, references and quick revision material.' },
];

const ORBIT_LAYOUT = [
  'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2',
  'right-[16%] top-[18%] translate-x-1/2 -translate-y-1/2',
  'right-0 top-1/2 translate-x-1/2 -translate-y-1/2',
  'right-[16%] bottom-[18%] translate-x-1/2 translate-y-1/2',
  'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2',
  'left-[16%] bottom-[18%] -translate-x-1/2 translate-y-1/2',
  'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2',
  'left-[16%] top-[18%] -translate-x-1/2 -translate-y-1/2',
];

const QUICK_ACTIONS = [
  { to: '/app/resume', label: 'Improve Resume', emoji: '🚀' },
  { to: '/app/ai-interview', label: 'Start AI Interview', emoji: '🔥' },
  { to: '/app/subjects', label: 'Learn Subjects', emoji: '📚' },
  { to: '/app/roadmap', label: 'Open Roadmap', emoji: '🎯' },
];

const QUOTES = [
  'Small daily progress builds big placement success. 🌱',
  'Do not compare. Prepare. Your time will come. ✨',
  'Learn, practice, revise, repeat. That is the winning loop. 🔁',
  'Every mock test today is confidence in the real round tomorrow. 💪',
];

export default function Home() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-[#DCE3F2] dark:border-[#2A2F47] bg-gradient-to-br from-[#EFF5FF] via-[#EEF1FF] to-[#F4EEFF] dark:from-[#12172A] dark:via-[#101A33] dark:to-[#1F1738] p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider">
          <House size={14} />
          Home
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#090E1A] dark:text-[#EEF2FF]">Welcome to PPP Platform ✨</h1>
        <p className="text-sm sm:text-base text-[#334264] dark:text-[#97A4CC] mt-2 max-w-3xl">
          PPP helps you prepare for placements in one place. Learn topics, practice tests, improve resume, and train for interviews with AI.
        </p>

        <div className="mt-5 rounded-2xl border border-[#D7E2F8] dark:border-[#2B3656] bg-white/65 dark:bg-[#121A31]/65 px-4 py-3 flex items-center gap-2">
          <Quote size={15} className="text-indigo-500 dark:text-indigo-300 flex-shrink-0" />
          <p className="text-sm text-[#2E3D63] dark:text-[#A9B7DE] transition-all duration-300">{QUOTES[quoteIndex]}</p>
        </div>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 items-center">
          <div className="hidden lg:block space-y-3">
            <div className="rounded-2xl border border-[#D9E3FA] dark:border-[#2D3658] bg-white/65 dark:bg-[#121A31]/70 p-4">
              <div className="text-xs uppercase tracking-wider text-indigo-500 dark:text-indigo-300 font-semibold">Today Utility</div>
              <div className="text-sm font-semibold text-[#142043] dark:text-[#E6ECFF] mt-1">Pick one thing and finish it ✅</div>
              <div className="text-xs text-[#42507A] dark:text-[#97A5CF] mt-1">Even 45 focused minutes gives real growth.</div>
            </div>
            <div className="rounded-2xl border border-[#D9E3FA] dark:border-[#2D3658] bg-white/65 dark:bg-[#121A31]/70 p-4">
              <div className="text-sm font-semibold text-[#142043] dark:text-[#E6ECFF]">Placement Mindset 💙</div>
              <div className="text-xs text-[#42507A] dark:text-[#97A5CF] mt-1">Consistency beats intensity. Show up daily.</div>
            </div>
          </div>

          <div className="mt-0">
            <div className="hidden md:block">
              <div className="relative mx-auto h-[360px] w-[360px]">
              <div className="absolute inset-0 rounded-full border border-[#C9D6F8] dark:border-[#33406A]" />
              <div className="absolute inset-[18px] rounded-full border border-dashed border-[#D4DDF6] dark:border-[#3A4464]" />

              <div className="absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/25 flex flex-col items-center justify-center text-center p-4">
                <div className="text-xs uppercase tracking-wider opacity-90">PPP Provides</div>
                <div className="text-sm font-semibold mt-1">Complete Placement Prep</div>
                <Sparkles size={14} className="mt-1.5 opacity-85" />
              </div>

              {ORBIT_ITEMS.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <Link key={item.label} to={item.to} className={`absolute ${ORBIT_LAYOUT[idx]} group`}>
                    <div className={`h-16 w-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <div className="text-[11px] mt-1.5 text-center font-medium text-[#223054] dark:text-[#B4C0E8] whitespace-nowrap group-hover:text-indigo-500 dark:group-hover:text-indigo-300 transition-colors">
                      {item.emoji} {item.label}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="md:hidden grid grid-cols-2 gap-3 mt-2">
            {ORBIT_ITEMS.map((item) => {
              const Icon = item.Icon;
              return (
                <Link key={item.label} to={item.to} className="rounded-xl border border-[#D9E3FA] dark:border-[#2D3658] bg-white/65 dark:bg-[#121A31]/70 px-3 py-2.5 flex items-center gap-2 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors">
                  <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                    <Icon size={14} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold text-[#1D2B4F] dark:text-[#C2CCEC]">{item.emoji} {item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

          <div className="hidden lg:block space-y-3">
            <div className="rounded-2xl border border-[#D9E3FA] dark:border-[#2D3658] bg-white/65 dark:bg-[#121A31]/70 p-4">
              <div className="text-sm font-semibold text-[#142043] dark:text-[#E6ECFF]">Quick Actions ⚡</div>
              <div className="mt-2 space-y-2">
                {QUICK_ACTIONS.map((item) => (
                  <Link key={item.to} to={item.to} className="flex items-center justify-between rounded-lg border border-[#E4EBFA] dark:border-[#2E3755] px-3 py-2 text-xs text-[#2C3E6A] dark:text-[#A6B4DD] hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors">
                    <span>{item.emoji} {item.label}</span>
                    <ArrowRight size={12} />
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#D9E3FA] dark:border-[#2D3658] bg-white/65 dark:bg-[#121A31]/70 p-4">
              <div className="text-xs text-[#42507A] dark:text-[#97A5CF]">Keep going. You are closer than you think. 🙌</div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DCE3F2] dark:border-[#2A2F47] bg-white/80 dark:bg-[#111829]/70 p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-[#090E1A] dark:text-[#EEF2FF]">What is available in menu 📌</h2>
        <p className="text-sm text-[#3D4A70] dark:text-[#95A3CB] mt-1">Short and simple notes about each section.</p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {MENU_NOTES.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="rounded-xl border border-[#E3EAF8] dark:border-[#2E3754] bg-[#F9FBFF] dark:bg-[#121A31] px-4 py-3 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors"
            >
              <div className="text-sm font-semibold text-[#101833] dark:text-[#E6ECFF]">{item.title}</div>
              <div className="text-xs text-[#41507B] dark:text-[#96A5D0] mt-1 leading-relaxed">{item.note}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
