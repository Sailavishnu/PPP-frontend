import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../store/authStore';
import * as authService from '../services/authService';
import { toast } from 'react-hot-toast';
import { Code, Users, FileText, Activity, Brain, Target, MessageSquare, Briefcase } from 'lucide-react';

const SERVICES = [
  {
    icon: <Target className="w-8 h-8 text-indigo-500" />,
    title: 'Personalized Roadmap',
    desc: 'An AI-generated, stage-by-stage plan tailored to your target companies, graduation year, and timeline.',
    colSpan: 'md:col-span-2',
    bg: 'bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-900/30'
  },
  {
    icon: <Code className="w-8 h-8 text-emerald-500" />,
    title: 'Curated Subject Sheets',
    desc: 'Master DSA, DBMS, OS, and CN with hand-picked problems and resources.',
    colSpan: 'md:col-span-1',
    bg: 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30'
  },
  {
    icon: <Brain className="w-8 h-8 text-amber-500" />,
    title: 'Aptitude & Reasoning',
    desc: 'Company-specific test banks for quant, verbal, and logical sections.',
    colSpan: 'md:col-span-1',
    bg: 'bg-amber-50/50 dark:bg-amber-900/10 border-amber-100 dark:border-amber-900/30'
  },
  {
    icon: <Activity className="w-8 h-8 text-rose-500" />,
    title: 'AI Mock Interviews',
    desc: 'Practice with a real-time AI interviewer that gives instant feedback on your performance.',
    colSpan: 'md:col-span-1',
    bg: 'bg-rose-50/50 dark:bg-rose-900/10 border-rose-100 dark:border-rose-900/30'
  },
  {
    icon: <FileText className="w-8 h-8 text-blue-500" />,
    title: 'ATS Resume Builder',
    desc: 'Generate an ATS-optimized resume directly from your platform progress.',
    colSpan: 'md:col-span-1',
    bg: 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30'
  },
  {
    icon: <Users className="w-8 h-8 text-violet-500" />,
    title: 'Community Network',
    desc: 'Connect with placed seniors, chat with peers, and share interview experiences.',
    colSpan: 'md:col-span-2',
    bg: 'bg-violet-50/50 dark:bg-violet-900/10 border-violet-100 dark:border-violet-900/30'
  }
];

export default function Landing() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const res = await authService.googleAuth({ access_token: tokenResponse.access_token });
        setAuth(res.data.user);
        if (res.data.needsProfile) {
          navigate('/onboarding/1');
        } else {
          navigate('/app/home');
        }
      } catch (error) {
        console.error('Google login error from backend:', error.response?.data || error);
        toast.error(error.response?.data?.message || 'Google sign in failed on server');
      } finally {
        setLoading(false);
      }
    },
    onError: (err) => {
      console.error('Google OAuth popup error:', err);
      toast.error('Google sign in popup failed or was closed');
    },
  });

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#0C0E14] text-[#07090f] dark:text-[#F0F2FF] font-sans selection:bg-indigo-500/30 relative overflow-hidden">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/20 dark:bg-indigo-600/20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[40%] bg-violet-500/20 dark:bg-violet-600/20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen pointer-events-none" />
      
      {/* Navigation */}
      <nav className="relative z-10 border-b border-[#E2E6F0]/50 dark:border-[#272A38]/50 bg-white/50 dark:bg-[#0C0E14]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">
              P
            </div>
            <span className="text-xl font-bold tracking-tight">Placement Prep</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-[#3d4468] dark:text-[#8890A8]">
            <a href="#services" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Platform</a>
            <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-sm font-semibold mb-8 animate-fade-in-up">
          <Briefcase className="w-4 h-4" /> Built for Engineering Students
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] max-w-4xl text-[#07090f] dark:text-white">
          Crack your dream placement, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">one focused day at a time.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-[#3d4468] dark:text-[#9096B0] max-w-2xl mx-auto mb-12 leading-relaxed">
          The all-in-one ecosystem for your placement journey. Master DSA, conquer aptitude tests, practice with AI interviewers, and get hired faster.
        </p>

        {/* The single, prominent CTA */}
        <button
          onClick={() => googleLogin()}
          className="group relative inline-flex items-center justify-center gap-4 px-8 py-4 text-lg font-semibold text-white transition-all duration-200 bg-[#07090f] dark:bg-white dark:text-[#07090f] border border-transparent rounded-2xl hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
          <div className="absolute inset-0 h-full w-full rounded-2xl ring-1 ring-inset ring-black/10 dark:ring-white/10 pointer-events-none" />
        </button>
        <p className="mt-4 text-sm text-[#3d4468] dark:text-[#8890A8] font-medium">No credit card required. Free for students.</p>
      </main>

      {/* Services / Bento Box Section */}
      <section id="services" className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to succeed</h2>
          <p className="text-[#3d4468] dark:text-[#8890A8] text-lg max-w-2xl mx-auto">
            Stop jumping between a dozen different platforms. We bring your entire preparation lifecycle into one unified experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((srv, idx) => (
            <div 
              key={idx} 
              className={`${srv.colSpan} ${srv.bg} border rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300 flex flex-col`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#13151E] flex items-center justify-center shadow-sm mb-6">
                {srv.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{srv.title}</h3>
              <p className="text-[#3d4468] dark:text-[#8890A8] leading-relaxed text-lg flex-1">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#E2E6F0] dark:border-[#272A38] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">
              P
            </div>
            <span className="font-semibold tracking-tight text-[#1e2340] dark:text-[#9096B0]">
              PPP © {new Date().getFullYear()}
            </span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-[#3d4468] dark:text-[#8890A8] hover:text-[#07090f] dark:hover:text-white transition-colors p-2 bg-white dark:bg-[#13151E] rounded-full border border-[#E2E6F0] dark:border-[#272A38]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-[#3d4468] dark:text-[#8890A8] hover:text-[#07090f] dark:hover:text-white transition-colors p-2 bg-white dark:bg-[#13151E] rounded-full border border-[#E2E6F0] dark:border-[#272A38]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-[#F8F9FC]/80 dark:bg-[#0C0E14]/80 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity">
          <div className="bg-white dark:bg-[#13151E] p-8 rounded-3xl space-y-5 text-center shadow-2xl border border-[#E2E6F0] dark:border-[#272A38] max-w-sm w-full mx-4">
            <div className="relative w-16 h-16 mx-auto">
              <div className="absolute inset-0 border-4 border-indigo-100 dark:border-indigo-900/30 rounded-full" />
              <div className="absolute inset-0 border-4 border-t-indigo-600 dark:border-t-indigo-500 rounded-full animate-spin" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#07090f] dark:text-[#F0F2FF] mb-1">Authenticating</h3>
              <p className="text-sm text-[#3d4468] dark:text-[#8890A8]">Setting up your workspace securely...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
