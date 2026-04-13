import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const validate = (fields) => {
  const errors = {};
  if (fields.email !== undefined && !fields.email) errors.email = 'Email is required';
  else if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Enter a valid email (e.g. name@gmail.com)';
  if (fields.phone !== undefined && !fields.phone) errors.phone = 'Phone number is required';
  else if (fields.phone && !/^\d{10}$/.test(fields.phone.replace(/\s/g, ''))) errors.phone = 'Enter a 10-digit phone number';
  if (fields.password !== undefined && !fields.password) errors.password = 'Password is required';
  else if (fields.password && fields.password.length < 6) errors.password = 'Password must be at least 6 characters';
  if (fields.otp !== undefined && !fields.otp) errors.otp = 'Please enter the OTP';
  else if (fields.otp && !/^\d{6}$/.test(fields.otp)) errors.otp = 'OTP must be 6 digits';
  return errors;
};

export default function AuthPage({ navigate }) {
  const { login } = useAuth();
  const [tab, setTab]         = useState('login'); // login | signup
  const [method, setMethod]   = useState('email'); // email | phone
  const [authMode, setAuthMode] = useState('password'); // password | otp
  const [form, setForm]       = useState({ email:'', phone:'', password:'', otp:'' });
  const [errors, setErrors]   = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [devOtp, setDevOtp]   = useState('');

  const set = (k, v) => { setForm(f => ({...f, [k]:v})); setErrors(e => ({...e, [k]:''})); setApiError(''); };

  const sendOtp = async () => {
    const errs = validate({ phone: form.phone });
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/send-otp', { phone: form.phone });
      setOtpSent(true);
      if (data.devOtp) setDevOtp(`Dev OTP: ${data.devOtp}`);
    } catch (e) { setApiError(e.response?.data?.message || 'Failed to send OTP'); }
    setLoading(false);
  };

  const handleSubmit = async () => {
    let fieldsToCheck = {};
    if (method === 'email') { fieldsToCheck.email = form.email; }
    else { fieldsToCheck.phone = form.phone; }
    if (authMode === 'password') fieldsToCheck.password = form.password;
    else if (authMode === 'otp' && otpSent) fieldsToCheck.otp = form.otp;

    const errs = validate(fieldsToCheck);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true); setApiError('');
    try {
      let data;
      if (authMode === 'otp') {
        const res = await axios.post('/api/auth/verify-otp', { phone: form.phone, otp: form.otp });
        data = res.data;
      } else if (tab === 'login') {
        const res = await axios.post('/api/auth/login', { email: form.email||undefined, phone: form.phone||undefined, password: form.password });
        data = res.data;
      } else {
        const res = await axios.post('/api/auth/register', { email: form.email||undefined, phone: form.phone||undefined, password: form.password });
        data = res.data;
      }
      login(data.token, data.user);
      if (tab === 'signup') {
        navigate('profile-setup');
      } else {
        navigate(data.user?.profileComplete ? 'dashboard' : 'profile-setup');
      }
    } catch (e) { setApiError(e.response?.data?.message || 'Something went wrong'); }
    setLoading(false);
  };

  return (
    <div className="flex h-screen w-screen animate-fade-in">
      {/* LEFT PANEL */}
      <div className="w-1/2 flex flex-col items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #0A1628 0%, #12452B 60%, #0F2D4A 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'linear-gradient(rgba(51,182,104,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(51,182,104,0.5) 1px,transparent 1px)', backgroundSize:'50px 50px' }}/>
        <div className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full blur-3xl opacity-20" style={{background:'radial-gradient(#33B668,transparent)'}}/>

        <div className="relative z-10 flex flex-col items-center text-center px-12">
          <div className="w-28 h-28 rounded-3xl mb-6 flex items-center justify-center overflow-hidden"
            style={{background:'rgba(255,255,255,0.07)',border:'1.5px solid rgba(51,182,104,0.3)'}}>
            <img src="/logo.png" alt="Travant" className="w-20 h-20 object-contain"
              onError={e=>{e.target.style.display='none';}}/>
            <svg width="60" height="44" viewBox="0 0 70 50" fill="none" style={{display:'none'}}>
              <rect x="2" y="8" width="42" height="30" rx="4" fill="#33B668"/>
              <path d="M44 14L44 38L66 38L66 26L56 14Z" fill="#2A9B58"/>
              <circle cx="14" cy="40" r="7" fill="#0F2D4A" stroke="#33B668" strokeWidth="2"/>
              <circle cx="54" cy="40" r="7" fill="#0F2D4A" stroke="#33B668" strokeWidth="2"/>
            </svg>
          </div>
          <h1 className="name-shine font-black mb-2" style={{fontSize:'52px',lineHeight:1}}>Travant</h1>
          <p className="text-white/60 text-xs tracking-widest uppercase mb-10">Smart Logistics Platform</p>

          {[
            {icon:'🚛', title:'Post or find rides', sub:'Connect senders with truck owners'},
            {icon:'📍', title:'Live GPS matching', sub:'Route-based logistics'},
            {icon:'💬', title:'Chat & confirm', sub:'Real-time approval system'},
            {icon:'🌱', title:'Zero wasted trips', sub:'Share existing truck space'},
          ].map(f => (
            <div key={f.title} className="flex items-start gap-4 mb-5 text-left w-full max-w-xs">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                style={{background:'rgba(51,182,104,0.15)',border:'1px solid rgba(51,182,104,0.2)'}}>
                {f.icon}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{f.title}</p>
                <p className="text-white/50 text-xs">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-1/2 flex items-center justify-center bg-gray-bg overflow-y-auto py-10">
        <div className="w-full max-w-md px-8">
          {/* Tabs */}
          <div className="flex bg-white rounded-2xl p-1 mb-8 shadow-sm border border-gray-border">
            {['login','signup'].map(t => (
              <button key={t} onClick={() => { setTab(t); setErrors({}); setApiError(''); setOtpSent(false); }}
                className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${tab===t ? 'bg-green-primary text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                {t === 'login' ? 'Login' : 'Sign Up'}
              </button>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-navy mb-1">{tab==='login' ? 'Welcome back 👋' : 'Create account ✨'}</h2>
          <p className="text-gray-500 text-sm mb-6">{tab==='login' ? 'Login to your Travant account' : 'Join Travant and start shipping smarter'}</p>

          {/* Method toggle */}
          <div className="flex gap-2 mb-5">
            {['email','phone'].map(m => (
              <button key={m} onClick={() => { setMethod(m); setErrors({}); }}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all ${method===m ? 'border-green-primary text-green-primary bg-green-light' : 'border-gray-border text-gray-400 bg-white hover:border-gray-400'}`}>
                {m === 'email' ? '✉️ Email' : '📱 Phone'}
              </button>
            ))}
          </div>

          {/* Auth mode toggle */}
          <div className="flex gap-2 mb-6">
            {['password','otp'].map(a => (
              <button key={a} onClick={() => { setAuthMode(a); setErrors({}); setOtpSent(false); }}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all ${authMode===a ? 'border-navy text-navy bg-blue-50' : 'border-gray-border text-gray-400 bg-white hover:border-gray-400'}`}>
                {a === 'password' ? '🔑 Password' : '📨 OTP / SMS'}
              </button>
            ))}
          </div>

          {/* API Error */}
          {apiError && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">{apiError}</div>}
          {devOtp   && <div className="bg-yellow-safety/20 border border-yellow-safety text-yellow-800 text-sm px-4 py-3 rounded-xl mb-4 font-mono">{devOtp}</div>}

          {/* FORM */}
          <div className="flex flex-col gap-4">
            {/* Email field */}
            {method === 'email' && (
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Email Address</label>
                <input
                    className={`input-field mt-1 ${errors.email ? 'border-red-400' : ''}`}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                  />
                {errors.email && <p className="error-text">{errors.email}</p>}
              </div>
            )}

            {/* Phone field */}
            {method === 'phone' && (
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Phone Number</label>
                <div className="flex gap-2 mt-1">
                  <div className="flex items-center px-3 bg-white border border-gray-border rounded-xl text-sm font-semibold text-gray-600">+91</div>
                  <input className={`input-field ${errors.phone ? 'border-red-400' : ''}`}
                    type="tel" placeholder="9876543210" maxLength={10} value={form.phone} onChange={e => set('phone', e.target.value.replace(/\D/,'').slice(0,10))} />
                </div>
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </div>
            )}

            {/* Password */}
            {authMode === 'password' && (
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Password</label>
                <input className={`input-field mt-1 ${errors.password ? 'border-red-400' : ''}`}
                  type="password" name="password"
                    autoComplete="current-password"placeholder="Min. 6 characters" value={form.password} onChange={e => set('password', e.target.value)} />
                {errors.password && <p className="error-text">{errors.password}</p>}
              </div>
            )}

            {/* OTP flow */}
            {authMode === 'otp' && method === 'phone' && (
              !otpSent ? (
                <button onClick={sendOtp} disabled={loading} className="btn-primary">
                  {loading ? 'Sending...' : 'Send OTP'}
                </button>
              ) : (
                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Enter OTP</label>
                  <input className={`input-field mt-1 text-center text-2xl tracking-widest font-bold ${errors.otp ? 'border-red-400' : ''}`}
                    type="text" placeholder="• • • • • •" maxLength={6} value={form.otp} onChange={e => set('otp', e.target.value.replace(/\D/,''))} />
                  {errors.otp && <p className="error-text">{errors.otp}</p>}
                  <button onClick={sendOtp} className="text-green-primary text-xs font-semibold mt-2 hover:underline">Resend OTP</button>
                </div>
              )
            )}
            {authMode === 'otp' && method === 'email' && (
              <p className="text-yellow-700 bg-yellow-safety/20 border border-yellow-safety/30 rounded-xl px-4 py-3 text-sm">OTP via email — please use Phone + OTP method or switch to Password.</p>
            )}

            {/* Submit */}
            {(authMode === 'password' || (authMode === 'otp' && otpSent)) && (
              <button onClick={handleSubmit} disabled={loading} className="btn-primary mt-2">
                {loading ? 'Please wait...' : tab === 'login' ? 'Login to Travant →' : 'Create Account →'}
              </button>
            )}
          </div>

          <p className="text-center text-gray-400 text-xs mt-6">
            {tab === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setTab(tab==='login'?'signup':'login')} className="text-green-primary font-semibold hover:underline">
              {tab === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
