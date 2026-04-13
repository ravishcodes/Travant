import React, { useEffect, useState } from 'react';

export default function Splash({ onDone }) {
  const [phase, setPhase] = useState('enter'); // enter -> logo -> exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('logo'), 300);
    const t2 = setTimeout(() => setPhase('exit'), 3400);
    const t3 = setTimeout(() => onDone(), 3900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #0A1628 0%, #12452B 50%, #0F2D4A 100%)' }}>

      {/* Background grid */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'linear-gradient(rgba(51,182,104,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(51,182,104,0.4) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #33B668, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #0F2D4A, transparent)' }} />

      {/* Logo + Brand */}
      <div className={`flex flex-col items-center z-10 transition-all duration-700 ${phase === 'enter' ? 'opacity-0 translate-y-8' : phase === 'exit' ? 'opacity-0 -translate-y-8' : 'opacity-100 translate-y-0'}`}>
        {/* Logo image */}
        <div className="mb-6 relative">
          <div className="w-32 h-32 rounded-3xl flex items-center justify-center relative overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(51,182,104,0.3)', backdropFilter: 'blur(10px)' }}>
            <img src="/logo.png" alt="Travant" className="w-24 h-24 object-contain"
              onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
            {/* Fallback truck SVG */}
            <div className="hidden w-full h-full items-center justify-center">
              <svg width="70" height="50" viewBox="0 0 70 50" fill="none">
                <rect x="2" y="8" width="42" height="30" rx="4" fill="#33B668" opacity="0.9"/>
                <path d="M44 14L44 38L66 38L66 26L56 14Z" fill="#2A9B58"/>
                <rect x="48" y="18" width="12" height="8" rx="2" fill="#0F2D4A" opacity="0.6"/>
                <circle cx="14" cy="40" r="7" fill="#0F2D4A" stroke="#33B668" strokeWidth="2"/>
                <circle cx="54" cy="40" r="7" fill="#0F2D4A" stroke="#33B668" strokeWidth="2"/>
              </svg>
            </div>
            {/* Shine sweep */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              <div className="absolute top-0 bottom-0 w-1/3 opacity-30"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)', animation: 'shineSweep 2s 0.8s ease-in-out infinite', left: '-33%' }} />
            </div>
          </div>
        </div>

        {/* App name with shine */}
        <h1 className="name-shine font-black tracking-tight mb-2" style={{ fontSize: '72px', lineHeight: 1 }}>
          Travant
        </h1>
        <p className="text-white/60 text-sm font-medium tracking-widest uppercase">
          Smart Logistics Platform
        </p>
      </div>

      {/* Road */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: '110px', background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.6))', borderTop: '2px solid rgba(51,182,104,0.3)' }}>
        {/* Road center lines */}
        <div className="absolute top-1/2 left-0 right-0 h-1 overflow-hidden" style={{ transform: 'translateY(-50%)' }}>
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className="absolute h-full"
              style={{ width: '80px', background: 'rgba(255,214,0,0.7)', borderRadius: '2px',
                animation: `roadMove 1.6s ${i * -0.27}s linear infinite`, left: `${i * 18}%` }} />
          ))}
        </div>
      </div>

      {/* Animated truck */}
      <div className="absolute" style={{ bottom: '52px', left: 0, right: 0, height: '80px' }}>
        <div className={`truck-drive absolute`} style={{ bottom: 0, width: '280px' }}>
          {/* Speed lines */}
          <div className="absolute" style={{ right: '260px', top: '10px', width: '100px' }}>
            {[0,1,2,3].map(i => (
              <div key={i} className="absolute h-0.5 rounded"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(51,182,104,0.6))', width: `${60 + i*15}px`, top: `${i*14}px`, right: 0 }} />
            ))}
          </div>
          {/* Truck SVG */}
          <svg width="280" height="75" viewBox="0 0 280 75" fill="none" style={{ position: 'absolute', top: 0, left: 0 }}>
            {/* Trailer */}
            <rect x="5" y="5" width="170" height="55" rx="5" fill="#1a3a28" stroke="#33B668" strokeWidth="1.5"/>
            <rect x="15" y="12" width="150" height="15" rx="2" fill="rgba(51,182,104,0.15)"/>
            <text x="90" y="43" textAnchor="middle" fill="rgba(51,182,104,0.9)" fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" letterSpacing="3">TRAVANT</text>
            <line x1="5" y1="28" x2="175" y2="28" stroke="rgba(51,182,104,0.2)" strokeWidth="1"/>
            <line x1="62" y1="5" x2="62" y2="60" stroke="rgba(51,182,104,0.15)" strokeWidth="1"/>
            <line x1="118" y1="5" x2="118" y2="60" stroke="rgba(51,182,104,0.15)" strokeWidth="1"/>
            {/* Exhaust pipe */}
            <rect x="172" y="2" width="5" height="18" rx="2" fill="#333"/>
            {/* Cab */}
            <path d="M175 18 L175 60 L270 60 L270 38 L248 18 Z" fill="#0F2D4A" stroke="#33B668" strokeWidth="1.5"/>
            <path d="M180 24 L244 24 L264 42 L180 42 Z" fill="#1a3d5c" stroke="rgba(51,182,104,0.3)" strokeWidth="1"/>
            <rect x="222" y="46" width="10" height="8" rx="2" fill="#FFD600" opacity="0.9"/>
            <rect x="217" y="47" width="6" height="6" rx="1" fill="#FFB800" opacity="0.7"/>
          </svg>
          {/* Spinning wheels */}
          {[{left:30},{left:75},{right:22}].map((pos,i) => (
            <div key={i} className="wheel-spin absolute rounded-full border-4"
              style={{ width:30, height:30, bottom:-4, ...pos, background:'radial-gradient(circle, #222 40%, #444 70%)', borderColor:'#33B668' }} />
          ))}
        </div>
      </div>

      {/* Loading bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 z-10">
        <div className="h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg,#33B668,#FFD600)', animation: 'loaderFill 3.5s ease forwards', width: 0 }} />
        </div>
        <p className="text-center text-white/30 text-xs mt-2 tracking-widest">Loading...</p>
      </div>

      <style>{`
        @keyframes roadMove { from{transform:translateX(-120px)} to{transform:translateX(120vw)} }
        @keyframes shineSweep { 0%{left:-33%;opacity:0} 20%{opacity:1} 100%{left:120%;opacity:0} }
        @keyframes loaderFill { from{width:0} to{width:100%} }
      `}</style>
    </div>
  );
}
