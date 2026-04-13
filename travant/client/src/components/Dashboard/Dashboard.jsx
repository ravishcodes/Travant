import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const TruckIcon = () => (
  <svg width="28" height="20" viewBox="0 0 70 50" fill="none">
    <rect x="2" y="8" width="42" height="30" rx="4" fill="currentColor" opacity="0.9"/>
    <path d="M44 14L44 38L66 38L66 26L56 14Z" fill="currentColor" opacity="0.7"/>
    <rect x="48" y="18" width="12" height="8" rx="2" fill="white" opacity="0.4"/>
    <circle cx="14" cy="40" r="7" fill="white" stroke="currentColor" strokeWidth="2"/>
    <circle cx="54" cy="40" r="7" fill="white" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default function Dashboard({ navigate }) {
  const { user, logout } = useAuth();
  const [activeNav, setActiveNav] = useState('home');
  const [ownerRating, setOwnerRating] = useState(0);
  const [consumerRating, setConsumerRating] = useState(0);
  const [historyNote, setHistoryNote] = useState('');

  const navItems = [
    { id:'home',    label:'Home',    icon:'🏠' },
    { id:'rides',   label:'My Rides',icon:'📦' },
    { id:'chat',    label:'Chat',    icon:'💬' },
    { id:'profile', label:'Profile', icon:'👤' },
  ];

  const handleNav = (id) => {
    setActiveNav(id);
    if (id === 'home')     navigate('dashboard');
    if (id === 'rides')    navigate('my-rides');
    if (id === 'chat')     navigate('chat');
    if (id === 'profile')  navigate('profile');
  };

  const renderStars = (value, onChange) => (
    <div className="flex items-center gap-1 mt-2">
      {[1,2,3,4,5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className={`text-xl transition-colors ${value >= star ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-400'}`}
        >
          ★
        </button>
      ))}
    </div>
  );

  return (
    <div className="flex h-screen w-screen flex-col animate-fade-in" style={{background:'#F5F6FA'}}>
      <div className="flex flex-1 overflow-hidden min-h-0 pb-24">
        <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-border p-6 gap-6">
        <div>
          <h2 className="text-xl font-bold text-navy mb-4">Travant</h2>
          <p className="text-xs text-gray-500">Quick access</p>
        </div>
        

        <div className="space-y-3">
          {navItems.map(n => (
            <button key={n.id} onClick={() => handleNav(n.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all ${activeNav===n.id ? 'bg-green-50 border border-green-primary text-green-primary' : 'hover:bg-gray-100 text-gray-600'}`}>
              <span className="text-lg">{n.icon}</span>
              <span className="font-semibold">{n.label}</span>
            </button>
          ))}
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl border border-gray-border text-gray-600 hover:bg-gray-100 transition-all">
            <span className="text-lg">🚪</span>
            <span className="font-semibold">Logout</span>
          </button>
        </div>

        <div className="rounded-3xl border border-gray-border bg-[#F8FBF6] p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-navy">History</p>
              <p className="text-xs text-gray-400">Your trip summary</p>
            </div>
            <span className="text-green-primary font-bold">#</span>
          </div>
          <div className="bg-white rounded-3xl p-4 border border-gray-border">
            <p className="text-4xl font-bold text-navy">0</p>
            <p className="text-xs text-gray-500 mt-1">Trips completed</p>
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-navy">Rate truck owner</p>
            {renderStars(ownerRating, setOwnerRating)}
          </div>
          <div className="mt-4">
            <p className="text-sm font-semibold text-navy">Rate consumer</p>
            {renderStars(consumerRating, setConsumerRating)}
          </div>
          <div className="mt-4">
            <label className="text-xs text-gray-500 uppercase tracking-wide">Note (optional)</label>
            <textarea
              value={historyNote}
              onChange={(e) => setHistoryNote(e.target.value)}
              className="input-field mt-2 h-24 w-full resize-none"
              placeholder="Add feedback or details..."
            />
          </div>
          <button onClick={() => {}} className="mt-4 w-full py-3 rounded-2xl bg-green-primary text-white font-semibold hover:bg-green-600 transition-all">
            Save feedback
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TOP BAR */}
        <div className="flex-shrink-0 px-6 pt-6 pb-4 bg-white border-b border-gray-border shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0" style={{background:'rgba(51,182,104,0.1)',border:'1px solid rgba(51,182,104,0.2)'}}>
                <img src="/logo.png" alt="T" className="w-full h-full object-contain" onError={e=>{e.target.style.display='none';}}/>
              </div>
              <div>
                <h1 className="font-black text-2xl" style={{color:'#12452B',letterSpacing:'-0.5px'}}>Travant</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 rounded-2xl bg-red-50 px-3 py-2 text-red-600 text-sm font-semibold border border-red-100 hover:bg-red-100 transition-all">
                <span>📞</span>
                <span>Emergency</span>
              </button>
              <button className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-all">
                🔔
              </button>
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-navy text-sm">{user?.firstName} {user?.lastName}</p>
                <p className="text-gray-400 text-xs flex items-center gap-1 justify-end">
                  <span>📍</span> {user?.location?.city || 'Location not set'}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center text-white font-bold text-sm">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto px-8 py-8">
        {/* Greeting */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-navy mb-1">Good day, {user?.firstName}! 👋</h2>
          <p className="text-gray-500">What would you like to do today?</p>
        </div>

        {/* ROLE CARDS */}
        <div className="grid grid-cols-2 gap-6 mb-10">
          {/* Publish a Ride */}
          <button onClick={() => navigate('publish-ride')}
            className="group relative overflow-hidden rounded-3xl p-8 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-95"
            style={{background:'linear-gradient(145deg,#0A1628,#12452B)', minHeight:'280px'}}>
            <div className="absolute inset-0 opacity-10" style={{backgroundImage:'linear-gradient(rgba(51,182,104,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(51,182,104,0.5) 1px,transparent 1px)',backgroundSize:'30px 30px'}}/>
            <div className="absolute top-6 right-6 opacity-20 text-green-primary">
              <TruckIcon/>
            </div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-2xl"
                style={{background:'rgba(51,182,104,0.2)',border:'1px solid rgba(51,182,104,0.3)'}}>
                🚛
              </div>
              <h3 className="text-white text-2xl font-bold mb-2">Publish a Ride</h3>
              <p className="text-white/60 text-sm mb-6">I'm a truck owner. List my available space on an existing route and earn more per trip.</p>
              <div className="flex items-center gap-2 text-green-primary font-semibold text-sm">
                <span>List your route</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </button>

          {/* Find / Book a Ride */}
          <button onClick={() => navigate('search-ride')}
            className="group relative overflow-hidden rounded-3xl p-8 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-95"
            style={{background:'linear-gradient(145deg,#0F2D4A,#1A3F63)', minHeight:'280px'}}>
            <div className="absolute inset-0 opacity-10" style={{backgroundImage:'linear-gradient(rgba(255,255,255,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.3) 1px,transparent 1px)',backgroundSize:'30px 30px'}}/>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-2xl"
                style={{background:'rgba(255,255,255,0.1)',border:'1px solid rgba(255,255,255,0.2)'}}>
                📦
              </div>
              <h3 className="text-white text-2xl font-bold mb-2">Ship Goods</h3>
              <p className="text-white/60 text-sm mb-6">I want to ship goods. Find a truck already going my route at a fraction of the usual cost.</p>
              <div className="flex items-center gap-2 font-semibold text-sm" style={{color:'#FFD600'}}>
                <span>Find a truck</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </button>
        </div>

        {/* QUICK STATS */}
        <div className="grid grid-cols-3 gap-4">
          {[
            {label:'Active Routes',    val:'—', icon:'🗺️',  color:'#33B668'},
            {label:'Goods Shipped',    val:'—', icon:'📦',  color:'#0F2D4A'},
            {label:'CO₂ Saved',        val:'—', icon:'🌱',  color:'#33B668'},
          ].map(s => (
            <div key={s.label} className="card flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{background:`${s.color}15`}}>{s.icon}</div>
              <div>
                <p className="font-bold text-xl text-navy">{s.val}</p>
                <p className="text-gray-400 text-xs">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Safety Notice */}
        <div className="mt-6 rounded-2xl px-5 py-4 flex items-start gap-3"
          style={{background:'#FFF9E0',border:'1px solid #FFD600'}}>
          <span className="text-xl mt-0.5">⚠️</span>
          <div>
            <p className="font-semibold text-yellow-800 text-sm">Safety Reminder</p>
            <p className="text-yellow-700 text-xs mt-0.5">Always verify the truck owner and consumer identities before confirming a booking. Travant provides a platform — stay safe!</p>
          </div>
        </div>
      </div>
      </div>
      </div>

      {/* BOTTOM NAV */}
      <div className="fixed bottom-0 left-0 right-0 z-20 w-full bg-white border-t border-gray-border px-4 py-2 flex">
        {navItems.map(n => (
          <button key={n.id} onClick={() => handleNav(n.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-all ${activeNav===n.id?'text-green-primary':'text-gray-400 hover:text-gray-600'}`}>
            <span className="text-xl">{n.icon}</span>
            <span className={`text-xs font-semibold ${activeNav===n.id?'text-green-primary':''}`}>{n.label}</span>
            {activeNav===n.id && <div className="w-1 h-1 rounded-full bg-green-primary"/>}
          </button>
        ))}
        <button onClick={logout} className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl text-gray-400 hover:text-red-400 transition-all">
          <span className="text-xl">🚪</span>
          <span className="text-xs font-semibold">Logout</span>
        </button>
      </div>
    </div>
  );
}