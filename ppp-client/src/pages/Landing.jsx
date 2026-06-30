import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../store/authStore';
import * as authService from '../services/authService';
import { toast } from 'react-hot-toast';
import './Landing.css';

export default function Landing() {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  
  const canvasRef = useRef(null);
  const navRef = useRef(null);
  const progressBarRef = useRef(null);
  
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
        if (!error.response || error.response.status >= 500) {
          setServerError(true);
        } else {
          toast.error(error.response?.data?.message || 'Google sign in failed on server');
        }
      } finally {
        setLoading(false);
      }
    },
    onError: (err) => {
      console.error('Google OAuth popup error:', err);
      toast.error('Google sign in popup failed or was closed');
    },
  });

  // Scroll Progress and Nav Bar
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = scrolled + '%';
      }
      
      if (navRef.current) {
        if (winScroll > 50) {
          navRef.current.classList.add('py-2', 'bg-surface/80');
          navRef.current.classList.remove('py-4', 'bg-surface/30');
        } else {
          navRef.current.classList.add('py-4', 'bg-surface/30');
          navRef.current.classList.remove('py-2', 'bg-surface/80');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for Reveal
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => revealObserver.observe(el));

    return () => {
      elements.forEach(el => revealObserver.unobserve(el));
    };
  }, []);

  // Magnetic Card Effect
  useEffect(() => {
    const cards = document.querySelectorAll('.magnetic-card');
    
    const handleMouseMove = (e, card) => {
      if (window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = (y - centerY) / 10;
      const tiltY = (centerX - x) / 10;
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    };
    
    const handleMouseLeave = (card) => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    };

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => handleMouseMove(e, card));
      card.addEventListener('mouseleave', () => handleMouseLeave(card));
    });

    return () => {
      cards.forEach(card => {
        // Need to remove listeners in a real prod app by keeping references, 
        // but for now relying on DOM cleanup
      });
    };
  }, []);

  // WebGL Background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const vertexShaderSource = `
        attribute vec2 a_position;
        varying vec2 v_texCoord;
        void main() {
            v_texCoord = a_position * 0.5 + 0.5;
            gl_Position = vec4(a_position, 0, 1);
        }
    `;

    const fragmentShaderSource = `
        precision highp float;
        uniform float u_time;
        uniform vec2 u_resolution;
        uniform vec2 u_mouse;
        varying vec2 v_texCoord;
        void main() {
            vec2 uv = v_texCoord;
            vec2 mouse = u_mouse / u_resolution;
            float noise1 = sin(uv.x * 3.0 + u_time * 0.5) * cos(uv.y * 2.0 + u_time * 0.3);
            float noise2 = sin(uv.y * 4.0 - u_time * 0.4) * cos(uv.x * 5.0 + u_time * 0.2);
            vec3 color1 = vec3(0.047, 0.055, 0.078); 
            vec3 indigo = vec3(0.388, 0.4, 0.945); 
            vec3 violet = vec3(0.486, 0.227, 0.929); 
            float dist = distance(uv, mouse);
            float mouseGlow = smoothstep(0.4, 0.0, dist) * 0.15;
            vec3 finalColor = mix(color1, indigo, (noise1 * 0.5 + 0.5) * 0.1);
            finalColor = mix(finalColor, violet, (noise2 * 0.5 + 0.5) * 0.1);
            finalColor += mix(indigo, violet, uv.x) * mouseGlow;
            float vignette = 1.0 - smoothstep(0.5, 1.5, length(uv - 0.5));
            finalColor *= vignette;
            gl_FragColor = vec4(finalColor, 1.0);
        }
    `;

    function createShader(gl, type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        return shader;
    }

    const program = gl.createProgram();
    gl.attachShader(program, createShader(gl, gl.VERTEX_SHADER, vertexShaderSource));
    gl.attachShader(program, createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource));
    gl.linkProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "a_position");
    const timeLocation = gl.getUniformLocation(program, "u_time");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const mouseLocation = gl.getUniformLocation(program, "u_mouse");

    let mouseX = 0, mouseY = 0;
    const handleMouseMove = (e) => {
        mouseX = e.clientX;
        mouseY = window.innerHeight - e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
    }
    window.addEventListener('resize', resize);
    resize();

    let animationFrameId;
    function render(time) {
        gl.useProgram(program);
        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
        gl.uniform1f(timeLocation, time * 0.001);
        gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
        gl.uniform2f(mouseLocation, mouseX, mouseY);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        animationFrameId = requestAnimationFrame(render);
    }
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="landing-page font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-container">
      <div className="scroll-progress" id="progress-bar" ref={progressBarRef}></div>
      <canvas id="bg-canvas" ref={canvasRef}></canvas>
      
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/30 backdrop-blur-xl border-b border-white/10 transition-all duration-300 py-4" id="main-nav" ref={navRef}>
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg md:text-xl shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">P</div>
            <span className="font-headline-sm text-lg md:text-headline-sm font-bold text-on-surface">Placement Prep</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#platform">Platform</a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#features">Features</a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#companies">Companies</a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#about">About</a>
          </div>
          <button 
            onClick={() => googleLogin()}
            className="btn-pulse bg-surface-container-highest hover:bg-surface-container-high text-on-surface px-4 md:px-6 py-2 md:py-2.5 rounded-full font-label-md text-label-md flex items-center gap-2 transition-all hover:scale-105 active:scale-95 border border-white/5 cursor-pointer"
          >
            <img alt="Google" className="w-4 h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRgNDa2iD05wT8SpyL7tZ-wWp7LQDe9oIVvNvZylQ8weVK4F0SmGlstIACO6GyQDiIDIZGyq9TFgzW2GmUlXkeXNZruU4o1sOqcgU_yozUViCz3FGu9qEa9c8f-KlFSW-Ek-WBHJloXjqsbhUJShfB7NNmeM0LfTIXF9pkLHOBr5ulrHdu1brZhXWY_1Dc_KdBSv7Ycd_bpbZKrk9cVntHxlUEoKJNF1vaK7A585BqB6EZk1h8RhTdDwNw4xcv8iiEE6JABsSTxOEH" />
            <span className="hidden sm:inline">Continue with Google</span>
            <span className="sm:hidden">Google</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="platform" className="relative pt-40 pb-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center min-h-[80vh] flex flex-col justify-center overflow-hidden">
        <div className="reveal flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-white/10 mb-8">
            <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed-dim">Built for aspiring IT professionals</span>
          </div>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-6 max-w-4xl relative z-10 leading-tight">
            Crack your dream placement, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-500">one focused day at a time.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl">
            The all-in-one preparation suite that turns ambition into offers. Master aptitude, ace technical rounds, and build your career roadmap.
          </p>
          <div className="flex flex-col items-center gap-4 w-full">
            <button 
              onClick={() => googleLogin()}
              className="btn-pulse bg-white text-black hover:bg-indigo-50 px-8 md:px-10 py-4 rounded-full font-headline-sm text-xl md:text-headline-sm flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-indigo-500/20 w-full max-w-sm md:w-auto cursor-pointer"
            >
              <img alt="Google" className="w-6 h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqHn9ajpQwFEcmzcG2WhYnjuNcxO3e4qtKM37qVW7vOiF19JauwBMf-PJdxYfUwWw8KH6IyqRF5LpyEC-T3OqT4OF3Rrr3cc_gpDZ_tXWP1tqiCLvB9XlxF2OcVO4N3WlXlBSPD5ozQduLXXfDBV8CENKV2dTJd0-VFYd1d7qEV_kuJLeiey3gutm_GR1MnKVG40beam9FEy41BEEqavjiI03219Ioag3UFPKfM3f2a9bgjV625_BlA1HIpTNG8wJKOJfwBJpgNCRS" />
              Continue with Google
            </button>
            <p className="font-label-md text-label-md text-outline">No credit card required. Free for students.</p>
          </div>
        </div>
        <div className="mt-20 floating">
          <div className="material-symbols-outlined text-4xl text-outline-variant">expand_more</div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="reveal py-12 border-y border-white/5 bg-surface-container-lowest/50">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="font-headline-md text-2xl md:text-headline-md text-primary">100+</div>
            <div className="font-label-md text-label-md text-on-surface-variant">Top Companies</div>
          </div>
          <div className="text-center">
            <div className="font-headline-md text-2xl md:text-headline-md text-primary">500+</div>
            <div className="font-label-md text-label-md text-on-surface-variant">Aptitude Questions</div>
          </div>
          <div className="text-center">
            <div className="font-headline-md text-2xl md:text-headline-md text-primary">AI-Powered</div>
            <div className="font-label-md text-label-md text-on-surface-variant">Mock Interviews</div>
          </div>
          <div className="text-center">
            <div className="font-headline-md text-2xl md:text-headline-md text-primary">100%</div>
            <div className="font-label-md text-label-md text-on-surface-variant">Always Free</div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section id="features" className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="reveal text-center mb-16">
          <h2 className="font-headline-md text-headline-md uppercase tracking-tighter mb-4 text-on-surface">Everything you need to succeed</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-violet-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Personalized Roadmap */}
          <div className="reveal md:col-span-2 glass-panel rounded-[2rem] md:rounded-[2.5rem] p-8 magnetic-card relative overflow-hidden group cursor-default">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined">route</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-3">Personalized Roadmap</h3>
                <p className="text-on-surface-variant max-w-md">Get a structured daily learning path tailored to your target graduation year and dream companies.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-label-sm border border-indigo-500/20">Custom Logic</span>
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-label-sm border border-indigo-500/20">Progress Tracking</span>
              </div>
            </div>
          </div>

          {/* Curated Subject Sheets */}
          <div className="reveal glass-panel rounded-[2rem] md:rounded-[2.5rem] p-8 magnetic-card group cursor-default">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">description</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm mb-3">Subject Sheets</h3>
            <p className="text-on-surface-variant">Last-minute revision sheets for OS, DBMS, Networking, and OOPS with interview FAQs.</p>
          </div>

          {/* Aptitude & Reasoning */}
          <div className="reveal glass-panel rounded-[2rem] md:rounded-[2.5rem] p-8 magnetic-card group cursor-default">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">calculate</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm mb-3">Aptitude Mastery</h3>
            <p className="text-on-surface-variant">Topic-wise practice sets for quantitative, logical, and verbal reasoning sections.</p>
          </div>

          {/* AI Mock Interviews */}
          <div className="reveal glass-panel rounded-[2rem] md:rounded-[2.5rem] p-8 magnetic-card group cursor-default">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">smart_toy</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm mb-3">AI Interviews</h3>
            <p className="text-on-surface-variant">Simulate real technical and HR rounds with instant feedback on your performance.</p>
          </div>

          {/* ATS Resume Builder */}
          <div className="reveal glass-panel rounded-[2rem] md:rounded-[2.5rem] p-8 magnetic-card group cursor-default">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">contact_page</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm mb-3">ATS Resume</h3>
            <p className="text-on-surface-variant">Build battle-tested resumes that pass through automated screening filters effortlessly.</p>
          </div>

          {/* Community Network */}
          <div className="reveal md:col-span-3 glass-panel rounded-[2rem] md:rounded-[2.5rem] p-8 magnetic-card relative overflow-hidden flex flex-col md:flex-row items-center gap-8 cursor-default">
            <div className="flex-1">
              <div className="w-12 h-12 rounded-2xl bg-violet-500/20 text-violet-400 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">groups</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-3">Global Community Network</h3>
              <p className="text-on-surface-variant max-w-xl">Join 50,000+ students from across the country. Share interview experiences, resources, and referral opportunities in real-time.</p>
            </div>
            <div className="flex -space-x-4">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-[#0C0E14] glass-panel flex items-center justify-center overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOOBJuZ0fmmq2IUa42Exbb4VvKhN8GQa2Za7_sUrofB9mdYn70qzWUUO5ValO9NY2isSYVIHuvpZ9I1rkW6eb82OZMsV_YWHHQ_jx75ayjC5-HK8SNG68kiB1AJKvQxnMu9bHW0qyyRsXioaDrWC3m5GhcAtNDABzNeRX2wlc_EjV2SzaS07EmtGvTdOjxNv-zBh0kHy_MXbYvvkT13Hk2ylvV8CvD5QfEZu5IQjSYLBiOUV7sPnNcaxfV9aifKsBvEJtoqP9FAoVs" alt="" />
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-[#0C0E14] glass-panel flex items-center justify-center overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJkLkOldhnst-7UVRbyIblGJqfZms6JXFWaklFV6QEpFSWQuZJt6eJHrrhpVgiW5laUvnRiQfbUxPP0jQbVIjR1RCvJdX0IB9wjHZJ18LYPfNxPg0Op3KMyFLdOh-QljWaS-8znu_bguJirCyzaTIyhrZF8P9ASENg_IbXP7-edqHbR2styKzmPUsknhkmTnpWccG-ClfZ7Zx00YbEWuBJHQfFK_Gdp-zii469P4LXFUT72be0O54kCFF_TPMbDV-JjYjTF2Ad-ij1" alt="" />
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-[#0C0E14] glass-panel flex items-center justify-center overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtaw7yCJuAkYWdg4YN3zCMDjbCkIs32j4XZbSHo-Q9KsT_QksLAGD7D91EYa_KutaUXkxytbCJROOyvLGJRqRXUHnroVDkfiN25YIC_XjD8wF8Qg2ehvSKDhl49g3pvNZq7JfAOkXExywsjVa6r6l-9-ogzcFs2LDp8sjQcFPDTButSGo_ntsAhQ9DSBBvVCC_hXUbYnqeV3s4JP2LWRa5-JI6ev8OgmGjIPWJAjqDMgMOPplTmtcfWnaEB3XiN1r8RZXKrZDBq5hX" alt="" />
              </div>
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-[#0C0E14] glass-panel flex items-center justify-center bg-surface-container-highest text-on-surface font-label-md">
                +50k
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-lowest/30 overflow-hidden">
        <div className="reveal max-w-container-max mx-auto px-margin-mobile">
          <h2 className="font-headline-md text-headline-md text-center mb-16 md:mb-20">Your Journey to the Offer Letter</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4 relative">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center group relative z-10">
              <div className="w-20 h-20 rounded-full glass-panel border border-white/10 flex items-center justify-center mb-6 group-hover:border-indigo-500/50 transition-colors bg-surface-dim">
                <span className="font-headline-sm text-indigo-400">01</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-white">Sign In</h4>
              <p className="text-on-surface-variant font-body-md">Connect your Google account in one click.</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center group relative z-10">
              <div className="w-20 h-20 rounded-full glass-panel border border-white/10 flex items-center justify-center mb-6 group-hover:border-indigo-500/50 transition-colors bg-surface-dim">
                <span className="font-headline-sm text-indigo-400">02</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-white">Target Roles</h4>
              <p className="text-on-surface-variant font-body-md">Select your dream companies and graduating year.</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center group relative z-10">
              <div className="w-20 h-20 rounded-full glass-panel border border-white/10 flex items-center justify-center mb-6 group-hover:border-indigo-500/50 transition-colors bg-surface-dim">
                <span className="font-headline-sm text-indigo-400">03</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-white">Get Roadmap</h4>
              <p className="text-on-surface-variant font-body-md">AI generates your daily practice schedule.</p>
            </div>
            {/* Step 4 */}
            <div className="flex flex-col items-center text-center group relative z-10">
              <div className="w-20 h-20 rounded-full glass-panel border border-white/10 flex items-center justify-center mb-6 group-hover:border-indigo-500/50 transition-colors bg-surface-dim">
                <span className="font-headline-sm text-indigo-400">04</span>
              </div>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-white">Get Placed</h4>
              <p className="text-on-surface-variant font-body-md">Practice daily and secure your dream offer.</p>
            </div>
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-10 left-10 right-10 h-[2px] bg-gradient-to-r from-indigo-500/10 via-indigo-500/50 to-indigo-500/10 -z-0"></div>
            {/* Connecting Line (Mobile) */}
            <div className="md:hidden absolute left-1/2 top-10 bottom-10 w-[2px] -translate-x-1/2 bg-gradient-to-b from-indigo-500/10 via-indigo-500/50 to-indigo-500/10 -z-0"></div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section id="companies" className="py-section-gap px-margin-mobile md:px-margin-desktop overflow-hidden">
        <div className="reveal max-w-container-max mx-auto">
          <h2 className="font-label-sm text-label-sm text-center uppercase tracking-[0.3em] text-outline mb-12">Prepare for Top Companies</h2>
          <div className="flex overflow-x-auto pb-6 md:pb-0 gap-4 px-margin-mobile no-scrollbar md:flex-wrap md:justify-center md:px-0">
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80">TCS</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80">Infosys</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80">Wipro</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80">Accenture</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80">Cognizant</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80">Capgemini</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80 text-blue-400">Microsoft</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80 text-indigo-400">Google</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80 text-orange-400">Amazon</span></div>
            <div className="glass-panel px-6 py-3 rounded-2xl flex-shrink-0 flex items-center gap-2 hover:border-indigo-500/30 transition-colors cursor-default"><span className="font-headline-sm text-white/80">Embedur</span></div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
        <div className="reveal max-w-container-max mx-auto px-margin-mobile">
          <div className="relative rounded-[2.5rem] md:rounded-[3rem] p-10 md:p-20 overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-800 text-center">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
            <div className="relative z-10">
              <h2 className="font-display-lg-mobile md:font-headline-md text-2xl md:text-4xl text-white mb-6 md:mb-8 leading-tight">Ready to start your placement journey?</h2>
              <p className="font-body-lg text-white/80 mb-10 md:mb-12 max-w-xl mx-auto">Join thousands of students who have already accelerated their career path with our expert-curated preparation engine.</p>
              <button 
                onClick={() => googleLogin()}
                className="btn-pulse bg-white text-black hover:bg-white/90 px-8 md:px-10 py-4 rounded-full font-headline-sm text-xl md:text-headline-sm flex items-center justify-center gap-3 transition-all mx-auto hover:scale-105 active:scale-95 shadow-2xl w-full max-w-sm md:w-auto cursor-pointer"
              >
                <img alt="Google" className="w-6 h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDFhhqX315mZTSqfmD8kLZtecBAV77uqKZMAOSGP2lt9OtT7H2deALU6fpSZ0Y46BFeQh4hldHjRtPwwfviEoqmIiWih1VdadMjRVdGggVr_CqW_gsfDczLj1DZHb7YRO638cfs2UV_ZMJg-feIC1cCas8LK2K3yg-dVB3XKZu2YvrUxicrRH0St6UAXyJv3lZpSXBKT9Sv6CiEe2meW7uRGVuGq5SCRhcpWMZtqPgnEbIX5CgVVHqdHWSg1UKGPLSewf6D3AeZst0" />
                Continue with Google
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="reveal bg-surface-container-lowest border-t border-white/5 w-full">
        <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">P</div>
              <span className="font-headline-sm text-headline-sm font-bold text-on-surface">Placement Prep</span>
            </div>
            <p className="font-label-md text-label-md text-on-surface-variant text-center md:text-left">© {new Date().getFullYear()} Placement Prep. Empowering students globally.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#">Contact Us</a>
          </div>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-on-surface-variant hover:text-primary transition-all" href="#">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"></path></svg>
            </a>
            <a className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-on-surface-variant hover:text-primary transition-all" href="#">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.11.819-.26.819-.578 0-.284-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12"></path></svg>
            </a>
            <a className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-on-surface-variant hover:text-primary transition-all" href="#">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-[#0C0E14]/80 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity">
          <div className="bg-surface-container p-8 rounded-3xl space-y-5 text-center shadow-2xl border border-white/10 max-w-sm w-full mx-4">
            <div className="relative w-16 h-16 mx-auto">
              <div className="absolute inset-0 border-4 border-indigo-900/30 rounded-full" />
              <div className="absolute inset-0 border-4 border-t-indigo-500 rounded-full animate-spin" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Authenticating</h3>
              <p className="text-sm text-on-surface-variant">Setting up your workspace securely...</p>
            </div>
          </div>
        </div>
      )}

      {/* Server Error Popup */}
      {serverError && (
        <div className="fixed inset-0 bg-[#0C0E14]/80 backdrop-blur-sm flex items-center justify-center z-[60] transition-opacity p-4">
          <div className="bg-surface-container p-8 rounded-3xl space-y-6 text-center shadow-2xl border border-white/10 max-w-md w-full">
            <div className="w-16 h-16 rounded-full bg-red-900/30 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Server Unavailable</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                The server is temporarily unavailable. Please try again after a few minutes. We apologize for the inconvenience.
              </p>
            </div>
            <button
              onClick={() => setServerError(false)}
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
