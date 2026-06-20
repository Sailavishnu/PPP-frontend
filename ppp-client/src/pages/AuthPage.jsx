import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Check, X, GraduationCap, BookOpen, Users, Zap, Shield } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../store/authStore';
import { COLLEGES } from '../data/mockData';
import { login as apiLogin, signup as apiSignup, googleAuth as apiGoogleAuth, saveOnboarding as apiSaveOnboarding } from '../services/authService';

/* ─── Tokens ─────────────────────────────────────────────────────────── */
const T      = '#1e1b4b';
const T2     = '#3730a3';
const T3     = '#6366f1';
const ACC    = '#4f46e5';
const GRAD   = 'linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)';
const GBDR   = 'rgba(99,102,241,0.25)';
const GBDF   = '#6366f1';
const GIBG   = 'rgba(255,255,255,0.55)';
const GIBGF  = 'rgba(255,255,255,0.85)';
const SUCCESS= '#059669';
const DANGER = '#dc2626';
const WARN   = '#d97706';
const JK     = "'Plus Jakarta Sans',system-ui,sans-serif";

const CARD_GLASS = {
  background:          'rgba(255,255,255,0.10)',
  backdropFilter:      'blur(48px) saturate(200%) brightness(1.08)',
  WebkitBackdropFilter:'blur(48px) saturate(200%) brightness(1.08)',
  border:              '1px solid rgba(255,255,255,0.22)',
  boxShadow: [
    '0 0 0 1px rgba(255,255,255,0.06) inset',
    '0 1px 0 0 rgba(255,255,255,0.55) inset',
    '0 -1px 0 0 rgba(0,0,0,0.12) inset',
    '0 32px 80px rgba(0,0,0,0.35)',
    '0 8px 24px rgba(99,102,241,0.22)',
    '0 2px 8px rgba(0,0,0,0.20)',
  ].join(','),
};

/* ─── Global CSS ────────────────────────────────────────────────────── */
const STYLES = `
  @keyframes auth-spin { to{transform:rotate(360deg)} }
  ::placeholder { color: rgba(99,102,241,0.40) !important; }
`;

/* ─── Password strength ─────────────────────────────────────────────── */
function getStr(pw) {
  if (!pw) return { score:0, label:'', color:'' };
  const s = [pw.length>=8,/[A-Z]/.test(pw),/[0-9]/.test(pw),/[^a-zA-Z0-9]/.test(pw)].filter(Boolean).length;
  return { score:s, label:['','Weak','Fair','Good','Strong'][s], color:['',DANGER,WARN,SUCCESS,ACC][s] };
}

/* ══════════════════════════════════════════════════════════════════════
   ATOMS
══════════════════════════════════════════════════════════════════════ */

function FL({ children }) {
  return (
    <label style={{
      display:'block', marginBottom:6,
      fontSize:11, fontWeight:700, letterSpacing:'0.10em',
      textTransform:'uppercase', color:T2, fontFamily:JK,
    }}>
      {children}
    </label>
  );
}

function GF({ rightSlot, style, sm, ...props }) {
  const [foc, setFoc] = useState(false);
  return (
    <div style={{ position:'relative' }}>
      <input
        onFocus={()=>setFoc(true)} onBlur={()=>setFoc(false)}
        style={{
          width:'100%',
          padding: sm ? '10px 14px' : '12px 16px',
          paddingRight: rightSlot ? 40 : (sm ? 14 : 16),
          borderRadius:11,
          border:`1px solid ${foc ? GBDF : GBDR}`,
          background: foc ? GIBGF : GIBG,
          backdropFilter:'blur(8px)',
          WebkitBackdropFilter:'blur(8px)',
          fontSize:14, color:T, fontFamily:JK, outline:'none',
          transition:'border-color 0.15s, background 0.15s',
          boxShadow: foc
            ? '0 0 0 3px rgba(129,140,248,0.20), 0 1px 0 0 rgba(255,255,255,0.25) inset'
            : '0 1px 0 0 rgba(255,255,255,0.10) inset',
          ...style,
        }}
        {...props}
      />
      {rightSlot && (
        <span style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', display:'flex', alignItems:'center', gap:4 }}>
          {rightSlot}
        </span>
      )}
    </div>
  );
}

function GS({ children, sm, ...props }) {
  const [foc, setFoc] = useState(false);
  return (
    <div style={{ position:'relative' }}>
      <select
        onFocus={()=>setFoc(true)} onBlur={()=>setFoc(false)}
        style={{
          width:'100%',
          padding: sm ? '10px 30px 10px 12px' : '12px 30px 12px 14px',
          borderRadius:11,
          border:`1px solid ${foc ? GBDF : GBDR}`,
          background: foc ? GIBGF : GIBG,
          backdropFilter:'blur(8px)',
          fontSize:13.5, color:T, fontFamily:JK, outline:'none',
          appearance:'none', cursor:'pointer',
          transition:'border-color 0.15s, background 0.15s',
          boxShadow: foc ? '0 0 0 3px rgba(129,140,248,0.20)' : 'none',
        }}
        {...props}
      >{children}</select>
      <span style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', fontSize:10, color:T3, pointerEvents:'none' }}>▾</span>
    </div>
  );
}

function EyeBtn({ show, onToggle }) {
  return (
    <button type="button" onClick={onToggle} style={{ background:'none', border:'none', cursor:'pointer', color:T2, padding:0, display:'flex', alignItems:'center' }}>
      {show ? <EyeOff size={15}/> : <Eye size={15}/>}
    </button>
  );
}

function StrBar({ pw }) {
  const { score, label, color } = getStr(pw);
  if (!pw) return null;
  return (
    <div style={{ marginTop:7 }}>
      <div style={{ display:'flex', gap:3, marginBottom:3 }}>
        {[1,2,3,4].map(i=>(
          <div key={i} style={{ flex:1, height:2.5, borderRadius:999, background: i<=score ? color : 'rgba(99,102,241,0.15)', transition:'background 0.3s' }}/>
        ))}
      </div>
      <span style={{ fontSize:11, fontWeight:600, color, fontFamily:JK }}>{label}</span>
    </div>
  );
}

function Divider() {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, margin:'20px 0' }}>
      <div style={{ flex:1, height:1, background:'rgba(99,102,241,0.20)' }}/>
      <span style={{ fontSize:11, fontWeight:600, color:T2, letterSpacing:'0.10em', fontFamily:JK }}>OR</span>
      <div style={{ flex:1, height:1, background:'rgba(99,102,241,0.20)' }}/>
    </div>
  );
}

function GoogleBtn({ onClick, loading }) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" onClick={onClick} disabled={loading}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:10,
        padding:'12px 18px', borderRadius:11,
        border:`1px solid ${hov ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.22)'}`,
        background: hov ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)',
        backdropFilter:'blur(8px)',
        color:T, fontSize:14, fontWeight:600,
        fontFamily:JK, cursor: loading ? 'not-allowed' : 'pointer', transition:'all 0.2s',
        opacity: loading ? 0.6 : 1,
        boxShadow: hov ? '0 4px 16px rgba(99,102,241,0.15)' : '0 1px 0 0 rgba(255,255,255,0.50) inset',
      }}
    >
      {loading
        ? <span style={{ width:16, height:16, border:'2.5px solid rgba(30,27,75,0.3)', borderTopColor:T, borderRadius:'50%', display:'inline-block', animation:'auth-spin 0.7s linear infinite' }}/>
        : <svg width="17" height="17" viewBox="0 0 18 18">
            <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
            <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
            <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
            <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
          </svg>
      }
      {loading ? 'Signing in…' : 'Continue with Google'}
    </button>
  );
}

/* ── Google Profile Completion Modal — same layout as SignupForm, no password ── */
function GoogleProfileModal({ onComplete }) {
  const [form, setForm] = useState({
    college:'', branch:'', phone:'', currentYear:'3rd',
  });
  const [cQ, setCQ]           = useState('');
  const [drop, setDrop]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [phoneError, setPhoneError] = useState('');
  const dropRef = useRef(null);

  const filtered = COLLEGES.filter(c => c.toLowerCase().includes(cQ.toLowerCase()) && cQ.length > 0);
  const phoneValid = !form.phone || /^[6-9]\d{9}$/.test(form.phone);
  const canSubmit = form.college && form.branch && phoneValid && !loading;

  useEffect(() => {
    const h = e => { if (dropRef.current && !dropRef.current.contains(e.target)) setDrop(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const submit = async e => {
    e.preventDefault();
    if (!canSubmit) return;
    setError('');
    setLoading(true);
    try {
      const payload = {
        college:     form.college,
        branch:      form.branch,
        currentYear: form.currentYear,
      };
      if (form.phone) payload.phone = form.phone;

      const res = await apiSaveOnboarding(payload);
      onComplete(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile.');
      setLoading(false);
    }
  };

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:1000,
      background:'rgba(10,8,30,0.70)', backdropFilter:'blur(6px)',
      display:'flex', alignItems:'center', justifyContent:'center', padding:16,
      overflowY:'auto',
    }}>
      <div style={{
        width:920, maxWidth:'97vw',
        borderRadius:22, overflow:'hidden',
        margin:'auto',
        display:'flex',
        background:'rgba(255,255,255,0.85)',
        border:'1px solid rgba(255,255,255,0.35)',
        boxShadow:'0 32px 80px rgba(0,0,0,0.35)',
      }}>
        {/* ── Sidebar ── */}
        <div style={{
          width:210, flexShrink:0,
          display:'flex', flexDirection:'column', justifyContent:'space-between',
          padding:'26px 20px',
          background:'rgba(245,246,255,0.95)',
          borderRight:'1px solid rgba(99,102,241,0.10)',
        }}>
          <div>
            <Logo/>
            <p style={{ fontSize:9.5, fontWeight:700, letterSpacing:'0.16em', textTransform:'uppercase', color:T2, margin:'0 0 24px' }}>
              Placement Platform
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {SIDEBAR_PTS.map(({icon:Icon,text})=>(
                <div key={text} style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
                  <div style={{ width:30, height:30, borderRadius:8, background:'rgba(129,140,248,0.15)', border:'1px solid rgba(129,140,248,0.20)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Icon size={14} color={ACC}/>
                  </div>
                  <span style={{ fontSize:12.5, color:T, lineHeight:1.45, paddingTop:6, fontWeight:500, fontFamily:JK }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding:'14px 16px', borderRadius:10, background:'rgba(129,140,248,0.10)', border:'1px solid rgba(129,140,248,0.18)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:5 }}>
              <Shield size={12} color={ACC}/>
              <span style={{ fontSize:11, fontWeight:700, color:T, fontFamily:JK }}>500+ students · 30+ colleges</span>
            </div>
            <p style={{ fontSize:11.5, color:T2, margin:0, lineHeight:1.4, fontFamily:JK }}>Free forever. No credit card.</p>
          </div>
        </div>

        {/* ── Right panel — academic fields only, no password ── */}
        <div style={{ flex:1, padding:'26px 36px 22px', display:'flex', flexDirection:'column', fontFamily:JK }}>
          <h1 style={{ fontSize:28, fontWeight:800, margin:'0 0 4px', letterSpacing:'-0.02em',
            background:'linear-gradient(135deg,#4338ca 0%,#7c3aed 60%,#a21caf 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
            One last step.
          </h1>
          <p style={{ fontSize:13, color:T2, margin:'0 0 2px' }}>Tell us about your academic background.</p>

          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column' }}>
            <SecHead>Academic Profile</SecHead>

            {/* College full width */}
            <div style={{ position:'relative', marginBottom:10 }} ref={dropRef}>
              <FL>College Name</FL>
              <GF sm type="text" placeholder="Start typing your college…" value={cQ}
                onChange={e=>{ setCQ(e.target.value); setForm(f=>({...f,college:e.target.value})); setDrop(true); }}
                onFocus={()=>setDrop(true)}/>
              {drop && filtered.length > 0 && (
                <div style={{ position:'absolute', top:'100%', left:0, right:0, zIndex:300, marginTop:3,
                  background:'rgba(20,20,40,0.95)', backdropFilter:'blur(20px)',
                  border:'1px solid rgba(255,255,255,0.15)', borderRadius:10,
                  boxShadow:'0 8px 28px rgba(0,0,0,0.40)', overflow:'hidden' }}>
                  {filtered.slice(0,4).map(c=>(
                    <button key={c} type="button"
                      onClick={()=>{ setForm(f=>({...f,college:c})); setCQ(c); setDrop(false); }}
                      onMouseEnter={e=>e.currentTarget.style.background='rgba(129,140,248,0.15)'}
                      onMouseLeave={e=>e.currentTarget.style.background='transparent'}
                      style={{ display:'block', width:'100%', textAlign:'left', padding:'10px 14px', fontSize:13, color:'#fff', background:'transparent', border:'none', borderBottom:'1px solid rgba(255,255,255,0.06)', cursor:'pointer', fontFamily:JK }}>
                      {c}
                    </button>
                  ))}
                  {cQ && (
                    <button type="button"
                      onClick={()=>{ setForm(f=>({...f,college:cQ})); setCQ(cQ); setDrop(false); }}
                      style={{ display:'block', width:'100%', textAlign:'left', padding:'8px 14px', fontSize:12, color:ACC, fontWeight:600, background:'none', border:'none', cursor:'pointer', fontFamily:JK }}>
                      + Add "{cQ}" manually
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Branch */}
            <div style={{ marginBottom:10 }}>
              <FL>Branch</FL>
              <GS sm value={form.branch} onChange={e=>setForm(f=>({...f,branch:e.target.value}))} required>
                <option value="" disabled style={{background:'#fff',color:'#999'}}>Select branch</option>
                {BRANCHES.map(b=><option key={b} value={b} style={{background:'#fff',color:T}}>{b}</option>)}
              </GS>
            </div>

            {/* Mobile */}
            <div style={{ marginBottom:12 }}>
              <FL>Mobile <span style={{opacity:0.6, fontWeight:400, textTransform:'none'}}>(is for sharing otp and notification)</span></FL>
              <GF sm type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10}
                placeholder="9876543210"
                value={form.phone}
                onKeyDown={e=>{
                  if (e.key.length === 1 && !/\d/.test(e.key)) e.preventDefault();
                }}
                onChange={e=>{
                  const digits = e.target.value.replace(/\D/g,'').slice(0,10);
                  setForm(f=>({...f,phone:digits}));
                  if (!digits || /^[6-9]\d{9}$/.test(digits)) setPhoneError('');
                }}
                onBlur={()=>setPhoneError(form.phone && !/^[6-9]\d{9}$/.test(form.phone) ? 'Enter a valid 10-digit Indian mobile' : '')}
                onPaste={e=>{
                  e.preventDefault();
                  const digits = (e.clipboardData.getData('text') || '').replace(/\D/g,'').slice(-10);
                  setForm(f=>({...f,phone:digits}));
                  if (!digits || /^[6-9]\d{9}$/.test(digits)) setPhoneError('');
                }}
                style={{ borderColor: phoneError ? DANGER : GBDR }}/>
              {phoneError && (
                <p style={{ fontSize:11, color:DANGER, margin:'3px 0 0', fontFamily:JK, fontWeight:600 }}>
                  {phoneError}
                </p>
              )}
            </div>

            {/* Current Year */}
            <div style={{ marginBottom:12 }}>
              <FL>Current Year</FL>
              <div style={{ display:'flex', gap:8 }}>
                {YEAR_BTNS.map(y=>{
                  const active = form.currentYear === y;
                  return (
                    <button key={y} type="button" onClick={()=>setForm(f=>({...f,currentYear:y}))}
                      style={{
                        flex:1, padding:'10px 6px', borderRadius:9, cursor:'pointer',
                        fontSize:12.5, fontWeight:700, fontFamily:JK,
                        background: active ? GRAD : 'rgba(255,255,255,0.30)',
                        border: active ? '1px solid transparent' : '1px solid rgba(99,102,241,0.25)',
                        color: active ? '#fff' : T2,
                        transition:'all 0.15s',
                        boxShadow: active ? '0 2px 8px rgba(99,102,241,0.35)' : 'none',
                      }}>
                      {y}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <div style={{ padding:'10px 14px', borderRadius:9, background:'rgba(220,38,38,0.10)', border:'1px solid rgba(220,38,38,0.30)', color:DANGER, fontSize:13, fontWeight:600, fontFamily:JK, marginBottom:6 }}>
                {error}
              </div>
            )}

            <PBtn loading={loading} disabled={!canSubmit}>
              Complete Setup <ArrowRight size={14}/>
            </PBtn>
          </form>
        </div>
      </div>
    </div>
  );
}

function PBtn({ loading, disabled, children }) {
  const [hov, setHov] = useState(false);
  const off = disabled || loading;
  return (
    <button type="submit" disabled={off}
      onMouseEnter={()=>!off&&setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:8,
        padding:'13px 20px', borderRadius:11, border:'none',
        background: off ? 'rgba(200,200,230,0.30)' : hov ? 'linear-gradient(135deg,#4f52d9,#7c3aed)' : GRAD,
        color: off ? 'rgba(80,80,120,0.5)' : '#fff',
        fontSize:14, fontWeight:700, letterSpacing:'0.02em',
        fontFamily:JK, cursor: off ? 'not-allowed' : 'pointer',
        transition:'all 0.2s',
        boxShadow: off ? 'none' : hov ? '0 8px 24px rgba(99,102,241,0.50)' : '0 4px 16px rgba(99,102,241,0.35)',
      }}
    >
      {loading
        ? <span style={{ width:16, height:16, border:'2.5px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%', display:'inline-block', animation:'auth-spin 0.7s linear infinite' }}/>
        : children}
    </button>
  );
}

function SecHead({ children }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8, margin:'10px 0 7px' }}>
      <div style={{ width:16, height:2, background:GRAD, borderRadius:999, flexShrink:0 }}/>
      <span style={{ fontSize:10, fontWeight:700, letterSpacing:'0.16em', textTransform:'uppercase', color:T3, fontFamily:JK }}>{children}</span>
    </div>
  );
}

function Logo() {
  return (
    <Link to="/" style={{ display:'block', marginBottom:20, textDecoration:'none' }}>
      <span style={{
        fontSize:22, fontWeight:800, letterSpacing:'-0.02em',
        background:'linear-gradient(135deg,#4338ca,#7c3aed)',
        WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
      }}>PPP</span>
    </Link>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   LOGIN FORM
══════════════════════════════════════════════════════════════════════ */
function LoginForm({ onSwitchToSignup, onGoogleNeedsProfile }) {
  const [form, setForm]         = useState({ email:'', password:'' });
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [gLoading, setGLoading] = useState(false);
  const [error,   setError]     = useState('');
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiLogin({ email: form.email, password: form.password });
      setAuth(res.data.user);
      navigate(res.data.user.onboardingComplete ? '/app/home' : '/onboarding/1');
    } catch (err) {
      const code = err.response?.data?.code;
      if (code === 'UNVERIFIED') {
        setError('Please verify your email before logging in.');
      } else {
        setError(err.response?.data?.message || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async ({ access_token }) => {
      setError('');
      setGLoading(true);
      try {
        const res = await apiGoogleAuth({ access_token });
        setAuth(res.data.user);
        if (res.data.needsProfile) {
          onGoogleNeedsProfile(res.data.user);
        } else {
          navigate(res.data.user.onboardingComplete ? '/app/home' : '/onboarding/1');
        }
      } catch (err) {
        if (err.response?.data?.code === 'USE_PASSWORD') {
          setError('This email is registered with password. Please use email & password to log in.');
        } else {
          setError(err.response?.data?.message || 'Google sign-in failed. Please try again.');
        }
      } finally {
        setGLoading(false);
      }
    },
    onError: () => {
      setError('Google sign-in was cancelled or failed.');
    },
  });

  return (
    <div style={{ padding:'40px 44px 36px', fontFamily:JK }}>
      <Logo/>

      <h1 style={{ fontSize:32, fontWeight:800, margin:'0 0 6px', letterSpacing:'-0.02em',
        background:'linear-gradient(135deg,#4338ca 0%,#7c3aed 60%,#a21caf 100%)',
        WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
        Welcome back.
      </h1>
      <p style={{ fontSize:14, color:T2, margin:'0 0 30px', fontWeight:400 }}>
        Continue your placement journey.
      </p>

      <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
        <div>
          <FL>Email Address</FL>
          <GF type="email" placeholder="you@college.edu"
            value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}
            required autoFocus/>
        </div>

        <div>
          <FL>Password</FL>
          <GF type={showPw?'text':'password'} placeholder="••••••••"
            value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))}
            required
            rightSlot={<EyeBtn show={showPw} onToggle={()=>setShowPw(s=>!s)}/>}
          />
        </div>

        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <label style={{ display:'flex', alignItems:'center', gap:6, fontSize:12.5, color:T2, cursor:'pointer', userSelect:'none' }}>
            <input type="checkbox" style={{ accentColor:ACC, width:13, height:13, cursor:'pointer' }}/>
            Remember me
          </label>
          <Link to="/forgot-password" style={{ fontSize:12.5, color:ACC, fontWeight:600, textDecoration:'none' }}>
            Forgot password?
          </Link>
        </div>

        {error && (
          <div style={{ padding:'10px 14px', borderRadius:9, background:'rgba(220,38,38,0.10)', border:'1px solid rgba(220,38,38,0.30)', color:DANGER, fontSize:13, fontWeight:600, fontFamily:JK }}>
            {error}
          </div>
        )}

        <PBtn loading={loading}>Log In <ArrowRight size={14}/></PBtn>
      </form>

      <Divider/>
      <GoogleBtn onClick={googleLogin} loading={gLoading}/>

      <p style={{ textAlign:'center', marginTop:24, fontSize:13, color:T2 }}>
        Don't have an account?{' '}
        <button onClick={onSwitchToSignup} style={{ background:'none', border:'none', cursor:'pointer', color:ACC, fontWeight:700, fontSize:13, fontFamily:JK, padding:0 }}>
          Sign up free →
        </button>
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   SIGNUP FORM
══════════════════════════════════════════════════════════════════════ */
const BRANCHES   = ['CSE','IT','ECE','EEE','Mechanical','Civil','AI/ML','Other'];
const GRAD_YEARS = ['2026','2027','2028','2029'];
const YEAR_BTNS  = ['1st','2nd','3rd','Final'];
const SIDEBAR_PTS = [
  { icon:GraduationCap, text:'Personalised placement roadmap' },
  { icon:BookOpen,      text:'Learn → Practice → Test loop'  },
  { icon:Zap,           text:'AI mock interviews & resume'   },
  { icon:Users,         text:'Senior wisdom at every step'   },
];

function SignupForm({ onSwitchToLogin }) {
  const [form, setForm] = useState({
    firstName:'', lastName:'', email:'', phone:'',
    password:'', confirm:'',
    college:'', branch:'', currentYear:'3rd',
    terms:false,
  });
  const [phoneError, setPhoneError] = useState('');
  const [showPw,  setShowPw]  = useState(false);
  const [showCfm, setShowCfm] = useState(false);
  const [cQ, setCQ]           = useState('');
  const [drop, setDrop]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const dropRef = useRef(null);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const filtered = COLLEGES.filter(c=>c.toLowerCase().includes(cQ.toLowerCase())&&cQ.length>0);
  const pwMatch    = form.confirm && form.password===form.confirm;
  const pwMismatch = form.confirm && form.password!==form.confirm;
  // Phone is sanitized to digits-only on input; just check the 10-digit Indian rule.
  const phoneValid = !form.phone || /^[6-9]\d{9}$/.test(form.phone);
  const canSubmit  = form.firstName&&form.email&&form.password.length>=8
    &&pwMatch&&phoneValid&&form.college&&form.branch&&form.terms&&!loading;

  useEffect(()=>{
    const h=e=>{ if(dropRef.current&&!dropRef.current.contains(e.target)) setDrop(false); };
    document.addEventListener('mousedown',h);
    return ()=>document.removeEventListener('mousedown',h);
  },[]);

  const submit = async e => {
    e.preventDefault();
    if (!canSubmit) return;
    setError('');
    setLoading(true);
    try {
      const fullName = [form.firstName.trim(), form.lastName.trim()].filter(Boolean).join(' ');
      const payload = {
        name:        fullName,
        email:       form.email,
        password:    form.password,
        college:     form.college,
        branch:      form.branch,
        currentYear: form.currentYear,
      };
      if (form.phone) payload.phone = form.phone;
      const res = await apiSignup(payload);
      if (!res.data.user) {
        setError(res.data.message || 'Please verify your email to continue.');
        return;
      }
      setAuth(res.data.user);
      navigate('/onboarding/1');
    } catch (err) {
      const msg = err.response?.data?.message || 'Signup failed. Please try again.';
      if (msg.toLowerCase().includes('already registered')) {
        setError('Email already registered. Try logging in instead.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display:'flex' }}>

      {/* ── Sidebar ─────────────────────────────────────────── */}
      <div style={{
        width:210, flexShrink:0,
        display:'flex', flexDirection:'column', justifyContent:'space-between',
        padding:'26px 20px',
        background:'rgba(255,255,255,0.06)',
        borderRight:'1px solid rgba(255,255,255,0.10)',
      }}>
        <div>
          <Logo/>
          <p style={{ fontSize:9.5, fontWeight:700, letterSpacing:'0.16em', textTransform:'uppercase', color:T2, margin:'0 0 24px' }}>
            Placement Platform
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {SIDEBAR_PTS.map(({icon:Icon,text})=>(
              <div key={text} style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
                <div style={{ width:30, height:30, borderRadius:8, background:'rgba(129,140,248,0.15)', border:'1px solid rgba(129,140,248,0.20)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Icon size={14} color={ACC}/>
                </div>
                <span style={{ fontSize:12.5, color:T, lineHeight:1.45, paddingTop:6, fontWeight:500, fontFamily:JK }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding:'14px 16px', borderRadius:10, background:'rgba(129,140,248,0.10)', border:'1px solid rgba(129,140,248,0.18)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:5 }}>
            <Shield size={12} color={ACC}/>
            <span style={{ fontSize:11, fontWeight:700, color:T, fontFamily:JK }}>500+ students · 30+ colleges</span>
          </div>
          <p style={{ fontSize:11.5, color:T2, margin:0, lineHeight:1.4, fontFamily:JK }}>Free forever. No credit card.</p>
        </div>
      </div>

      {/* ── Right form ──────────────────────────────────────── */}
      <div style={{ flex:1, padding:'26px 36px 22px', display:'flex', flexDirection:'column', fontFamily:JK }}>

        <h1 style={{ fontSize:28, fontWeight:800, margin:'0 0 4px', letterSpacing:'-0.02em',
          background:'linear-gradient(135deg,#4338ca 0%,#7c3aed 60%,#a21caf 100%)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
          Create your account.
        </h1>
        <p style={{ fontSize:13, color:T2, margin:'0 0 2px' }}>Setup your workspace in minutes.</p>

        <form onSubmit={submit} style={{ display:'flex', flexDirection:'column' }}>

          <SecHead>Personal Information</SecHead>

          {/* First + Last name */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
            <div><FL>First Name</FL><GF sm type="text" placeholder="Vishnu" value={form.firstName} onChange={e=>setForm(f=>({...f,firstName:e.target.value}))} required autoFocus/></div>
            <div><FL>Last Name <span style={{opacity:0.6, fontWeight:400}}>(optional)</span></FL><GF sm type="text" placeholder="Kumar" value={form.lastName} onChange={e=>setForm(f=>({...f,lastName:e.target.value}))}/></div>
          </div>

          {/* Email + Phone */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
            <div><FL>Email Address</FL><GF sm type="email" placeholder="you@college.edu" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} required/></div>
            <div>
              <FL>Mobile <span style={{opacity:0.6, fontWeight:400, textTransform:'none'}}>(is for sharing otp and notification)</span></FL>
              <GF sm type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10}
                placeholder="9876543210"
                value={form.phone}
                onKeyDown={e=>{
                  // Allow control keys; block anything that isn't a digit.
                  if (e.key.length === 1 && !/\d/.test(e.key)) e.preventDefault();
                }}
                onChange={e=>{
                  const digits = e.target.value.replace(/\D/g,'').slice(0,10);
                  setForm(f=>({...f,phone:digits}));
                  // Live-clear stale error as soon as it becomes valid (or empty).
                  if (!digits || /^[6-9]\d{9}$/.test(digits)) setPhoneError('');
                }}
                onBlur={()=>setPhoneError(form.phone && !/^[6-9]\d{9}$/.test(form.phone) ? 'Enter a valid 10-digit Indian mobile' : '')}
                onPaste={e=>{
                  // Sanitize pasted formatted numbers like "+91 98765-43210".
                  e.preventDefault();
                  const digits = (e.clipboardData.getData('text') || '').replace(/\D/g,'').slice(-10);
                  setForm(f=>({...f,phone:digits}));
                  if (!digits || /^[6-9]\d{9}$/.test(digits)) setPhoneError('');
                }}
                style={{ borderColor: phoneError ? DANGER : GBDR }}/>
              {phoneError && <p style={{ fontSize:11, color:DANGER, margin:'3px 0 0', fontFamily:JK, fontWeight:600 }}>{phoneError}</p>}
            </div>
          </div>

          {/* Password + Confirm */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:3 }}>
            <div>
              <FL>Password</FL>
              <GF sm type={showPw?'text':'password'} placeholder="Min 8 chars" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} required
                rightSlot={<EyeBtn show={showPw} onToggle={()=>setShowPw(s=>!s)}/>}/>
            </div>
            <div>
              <FL>Confirm Password</FL>
              <GF sm type={showCfm?'text':'password'} placeholder="Re-enter" value={form.confirm} onChange={e=>setForm(f=>({...f,confirm:e.target.value}))}
                style={{ borderColor: pwMismatch ? DANGER : pwMatch ? SUCCESS : GBDR }}
                rightSlot={<>
                  {form.confirm&&(pwMatch?<Check size={12} color={SUCCESS}/>:<X size={12} color={DANGER}/>)}
                  <EyeBtn show={showCfm} onToggle={()=>setShowCfm(s=>!s)}/>
                </>}/>
            </div>
          </div>

          <StrBar pw={form.password}/>
          {pwMismatch&&<p style={{ fontSize:11, color:DANGER, margin:'3px 0 0', fontFamily:JK, fontWeight:600 }}>Passwords do not match</p>}

          <SecHead>Academic Profile</SecHead>

          {/* College full width */}
          <div style={{ position:'relative', marginBottom:10 }} ref={dropRef}>
            <FL>College Name</FL>
            <GF sm type="text" placeholder="Start typing your college…" value={cQ}
              onChange={e=>{ setCQ(e.target.value); setForm(f=>({...f,college:e.target.value})); setDrop(true); }}
              onFocus={()=>setDrop(true)}/>
            {drop&&filtered.length>0&&(
              <div style={{ position:'absolute', top:'100%', left:0, right:0, zIndex:300, marginTop:3,
                background:'rgba(20,20,40,0.95)', backdropFilter:'blur(20px)',
                border:'1px solid rgba(255,255,255,0.15)', borderRadius:10,
                boxShadow:'0 8px 28px rgba(0,0,0,0.40)', overflow:'hidden' }}>
                {filtered.slice(0,4).map(c=>(
                  <button key={c} type="button"
                    onClick={()=>{ setForm(f=>({...f,college:c})); setCQ(c); setDrop(false); }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(129,140,248,0.15)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}
                    style={{ display:'block', width:'100%', textAlign:'left', padding:'10px 14px', fontSize:13, color:'#fff', background:'transparent', border:'none', borderBottom:'1px solid rgba(255,255,255,0.06)', cursor:'pointer', fontFamily:JK }}>
                    {c}
                  </button>
                ))}
                {cQ&&(
                  <button type="button"
                    onClick={()=>{ setForm(f=>({...f,college:cQ})); setDrop(false); }}
                    style={{ display:'block', width:'100%', textAlign:'left', padding:'8px 14px', fontSize:12, color:ACC, fontWeight:600, background:'none', border:'none', cursor:'pointer', fontFamily:JK }}>
                    + Add "{cQ}" manually
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Branch + Current Year side by side */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:12 }}>
            <div>
              <FL>Branch</FL>
              <GS sm value={form.branch} onChange={e=>setForm(f=>({...f,branch:e.target.value}))} required>
                <option value="" disabled style={{background:'#fff',color:'#999'}}>Select branch</option>
                {BRANCHES.map(b=><option key={b} value={b} style={{background:'#fff',color:T}}>{b}</option>)}
              </GS>
            </div>
            <div>
              <FL>Current Year</FL>
              <GS sm value={form.currentYear} onChange={e=>setForm(f=>({...f,currentYear:e.target.value}))} required>
                <option value="1st"   style={{background:'#fff',color:T}}>1st year</option>
                <option value="2nd"   style={{background:'#fff',color:T}}>2nd year</option>
                <option value="3rd"   style={{background:'#fff',color:T}}>3rd year</option>
                <option value="Final" style={{background:'#fff',color:T}}>4th year (Final)</option>
              </GS>
            </div>
          </div>

          {/* Terms */}
          <div style={{ marginBottom:12 }}>
            <label style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer', userSelect:'none' }}>
              <div onClick={()=>setForm(f=>({...f,terms:!f.terms}))}
                style={{ width:18, height:18, borderRadius:5, flexShrink:0, cursor:'pointer',
                  background: form.terms ? GRAD : 'rgba(255,255,255,0.20)',
                  border: form.terms ? '1px solid transparent' : '2px solid rgba(99,102,241,0.55)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'all 0.2s', boxShadow: form.terms ? '0 2px 8px rgba(99,102,241,0.35)' : 'none' }}>
                {form.terms && <Check size={11} color="#fff" strokeWidth={3}/>}
              </div>
              <span style={{ fontSize:13, fontWeight:600, color:T, lineHeight:1.5, fontFamily:JK }}>
                I agree to PPP's{' '}
                <span style={{color:ACC, textDecoration:'underline', cursor:'pointer'}}>Terms</span>
                {' '}and{' '}
                <span style={{color:ACC, textDecoration:'underline', cursor:'pointer'}}>Privacy Policy</span>
              </span>
            </label>
          </div>

          {error && (
            <div style={{ padding:'10px 14px', borderRadius:9, background:'rgba(220,38,38,0.10)', border:'1px solid rgba(220,38,38,0.30)', color:DANGER, fontSize:13, fontWeight:600, fontFamily:JK, marginBottom:6 }}>
              {error}
            </div>
          )}

          <PBtn loading={loading} disabled={!canSubmit}>
            Create Free Account <ArrowRight size={14}/>
          </PBtn>
        </form>

        <p style={{ textAlign:'center', marginTop:10, fontSize:13, color:T2, fontFamily:JK }}>
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} style={{ background:'none', border:'none', cursor:'pointer', color:ACC, fontWeight:700, fontSize:13, fontFamily:JK, padding:0 }}>
            Log in →
          </button>
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   ROOT
══════════════════════════════════════════════════════════════════════ */
export default function AuthPage() {
  const location  = useLocation();
  const navigate  = useNavigate();
  const { setAuth } = useAuthStore();
  const [mode, setMode] = useState(location.pathname==='/signup' ? 'signup' : 'login');
  const [googleModal, setGoogleModal] = useState(false); // show profile-completion modal
  const isLogin = mode === 'login';

  const switchTo = m => {
    setMode(m);
    window.history.replaceState(null, '', m === 'login' ? '/login' : '/signup');
  };

  // Called by both LoginForm & SignupForm when Google returns needsProfile:true
  const handleGoogleNeedsProfile = (user) => {
    setAuth(user);
    setGoogleModal(true);
  };

  // Called when modal saves successfully
  const handleProfileComplete = updatedUser => {
    setAuth(updatedUser);
    setGoogleModal(false);
    navigate('/onboarding/1');
  };

  return (
    <>
      <style>{STYLES}</style>
      {/* Full viewport, no scroll */}
      <div style={{ height:'100vh', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center', padding:'16px' }}>
        <div style={{
          width: isLogin ? 460 : 920,
          maxWidth: '97vw',
          maxHeight: 'calc(100vh - 32px)',
          borderRadius: 22,
          overflow: 'hidden',
          position: 'relative',
          transition: 'width 0.38s cubic-bezier(0.4,0,0.2,1)',
          ...CARD_GLASS,
        }}>
          {isLogin
            ? <LoginForm onSwitchToSignup={()=>switchTo('signup')} onGoogleNeedsProfile={handleGoogleNeedsProfile}/>
            : <SignupForm onSwitchToLogin={()=>switchTo('login')}/>
          }
        </div>
      </div>

      {/* Google profile-completion modal — shown once, first-time Google sign-in only */}
      {googleModal && (
        <GoogleProfileModal
          onComplete={handleProfileComplete}
          onError={msg => console.error('profile modal error:', msg)}
        />
      )}
    </>
  );
}
