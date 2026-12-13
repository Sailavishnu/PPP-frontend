import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Target, Users, Award, BookOpen, TrendingUp } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    { icon: <Target size={24} />, title: 'Personalized Roadmap', desc: 'Get a structured daily learning path tailored to your goals' },
    { icon: <BookOpen size={24} />, title: 'Aptitude Mastery', desc: 'Practice 500+ questions across quantitative, logical & verbal reasoning' },
    { icon: <Users size={24} />, title: 'AI Mock Interviews', desc: 'Simulate real technical and HR rounds with instant feedback' },
    { icon: <Award size={24} />, title: 'ATS Resume Builder', desc: 'Create professional resumes that pass screening filters' },
    { icon: <TrendingUp size={24} />, title: 'Progress Tracking', desc: 'Monitor your improvement with detailed analytics' },
    { icon: <Users size={24} />, title: 'Community Network', desc: 'Connect with 50,000+ students preparing for placements' },
  ];

  const companies = ['TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant', 'Capgemini', 'Microsoft', 'Google', 'Amazon'];

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-lg border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              P
            </div>
            <span className="text-2xl font-bold text-gray-900">Placement Prep Platform</span>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-all shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300"
          >
            Login / Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-medium text-sm mb-8">
            <CheckCircle2 size={18} />
            <span>Trusted by 50,000+ students</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Crack Your Dream Placement,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              One Focused Day at a Time
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            The all-in-one preparation suite for IT placements. Master aptitude, ace technical rounds, and build your career roadmap with expert guidance.
          </p>
          
          <button 
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-all shadow-2xl shadow-indigo-300 hover:shadow-indigo-400 hover:-translate-y-1"
          >
            Start Preparing for Free
          </button>
          
          <p className="text-sm text-gray-500 mt-4">No credit card required • Free forever</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">100+</div>
              <div className="text-gray-600">Top Companies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">500+</div>
              <div className="text-gray-600">Practice Questions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">50K+</div>
              <div className="text-gray-600">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">100%</div>
              <div className="text-gray-600">Free Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-gray-600">Comprehensive tools to prepare for every stage of placement</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-indigo-200 transition-all cursor-default group"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Journey to the Offer Letter</h2>
            <p className="text-xl text-gray-600">Simple steps to start your preparation</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Sign In', desc: 'Create your account in seconds' },
              { step: '02', title: 'Set Goals', desc: 'Choose target companies and roles' },
              { step: '03', title: 'Get Roadmap', desc: 'AI generates your learning path' },
              { step: '04', title: 'Get Placed', desc: 'Practice daily and secure your offer' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Prepare for Top Companies</h2>
          <p className="text-gray-600 mb-12">Get interview-ready for leading tech and service companies</p>
          
          <div className="flex flex-wrap justify-center gap-6">
            {companies.map((company, index) => (
              <div 
                key={index}
                className="px-8 py-4 bg-white border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-lg transition-all font-semibold text-gray-700"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-indigo-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Placement Journey?</h2>
          <p className="text-xl mb-10 text-indigo-100">
            Join thousands of students who have accelerated their career path with our expert-curated preparation engine.
          </p>
          <button 
            onClick={() => setShowAuthModal(true)}
            className="bg-white text-indigo-600 hover:bg-gray-100 font-bold px-10 py-4 rounded-xl text-lg transition-all shadow-2xl hover:shadow-white/20 hover:-translate-y-1"
          >
            Get Started for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
              <span className="text-xl font-bold">Placement Prep Platform</span>
            </div>
            
            <div className="text-gray-400 text-center">
              © {new Date().getFullYear()} PPP. Empowering students globally.
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">About</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Login Button (Bottom Left) */}
      <button
        onClick={() => navigate('/login')}
        className="fixed bottom-6 left-6 w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-full shadow-2xl shadow-indigo-500/50 flex items-center justify-center text-white transition-all hover:scale-110 z-40"
        aria-label="Login"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
          <polyline points="10 17 15 12 10 7"></polyline>
          <line x1="15" y1="12" x2="3" y2="12"></line>
        </svg>
      </button>
    </div>
  );
}
