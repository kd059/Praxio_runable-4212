import { useEffect, useRef } from 'react';
import { useScrollY } from '../hooks/useParallax';

export default function HeroSection() {
  const scrollY = useScrollY();
  const gridRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);

  // Parallax layers at different speeds
  const gridOffset = scrollY * 0.15;
  const glowOffset = scrollY * 0.25;
  const shapeOffset = scrollY * 0.35;
  const contentOffset = scrollY * 0.08;

  return (
    <section className="parallax-section relative min-h-screen flex items-center overflow-hidden bg-[#050a14]">
      {/* Hero background photo — slowest parallax layer */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ transform: `translateY(${gridOffset * 1.5}px) scale(1.15)`, transformOrigin: 'center top' }}
      >
        <img
          src="/praxio-hero.png"
          alt=""
          className="w-full h-full object-cover object-center"
          style={{ opacity: 0.38 }}
        />
      </div>

      {/* Dark overlay to ensure readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050a14] via-[#050a14]/80 to-[#050a14]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] via-transparent to-[#050a14]/60" />

      {/* Particle grid — mid layer */}
      <div
        className="particle-grid opacity-20"
        style={{ transform: `translateY(${gridOffset}px)` }}
      />

      {/* Central radial glow */}
      <div
        className="absolute w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 65%)',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, calc(-50% + ${glowOffset}px))`,
        }}
      />

      {/* Top-right accent glow */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)',
          right: '-100px',
          top: '-100px',
          transform: `translateY(${shapeOffset * 0.5}px)`,
        }}
      />

      {/* Floating geometric shapes */}
      <div
        className="absolute right-12 top-1/4 w-2 h-2 rounded-full bg-blue-400/60 animate-pulse-glow"
        style={{ transform: `translateY(${shapeOffset}px)` }}
      />
      <div
        className="absolute right-1/4 bottom-1/3 w-1 h-1 rounded-full bg-blue-300/80 animate-pulse-glow"
        style={{ transform: `translateY(${shapeOffset * 0.7}px)`, animationDelay: '1s' }}
      />
      <div
        className="absolute left-1/4 top-1/3 w-1.5 h-1.5 rounded-full bg-cyan-400/50 animate-pulse-glow"
        style={{ transform: `translateY(${shapeOffset * 0.6}px)`, animationDelay: '2s' }}
      />

      {/* Floating orbit ring */}
      <div
        className="absolute right-16 top-1/2 opacity-10 pointer-events-none"
        style={{ transform: `translateY(calc(-50% + ${shapeOffset}px))` }}
      >
        <div className="w-64 h-64 rounded-full border border-blue-400/40 animate-spin-slow" />
        <div className="absolute inset-8 rounded-full border border-blue-400/20 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
      </div>

      {/* Hero content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full"
        style={{ transform: `translateY(${contentOffset}px)` }}
      >
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 reveal">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-medium tracking-wide">AI Receptionist για επιχειρήσεις • Beta διαθέσιμο</span>
          </div>

          {/* Main headline */}
          <h1
            className="font-black leading-[1.05] mb-6 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              background: 'linear-gradient(135deg, #f0f9ff 0%, #38bdf8 50%, #0ea5e9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Praxio
          </h1>

          <p
            className="text-2xl md:text-3xl font-semibold text-slate-200 mb-4 reveal delay-200"
            style={{ fontFamily: 'Syne, sans-serif', lineHeight: 1.3 }}
          >
            AI Agents που απαντούν κάθε κλήση,<br />
            <span className="text-blue-400">24/7.</span>
          </p>

          <p className="text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed reveal delay-300">
            Καταλαβαίνουν το αίτημα και το μετατρέπουν σε οργανωμένο ραντεβού ή αίτημα — χωρίς χαμένες κλήσεις, χωρίς καθυστέρηση.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 reveal delay-400">
            <a
              href="#demo"
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold"
            >
              Ζητήστε demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#demo"
              className="btn-secondary inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-medium"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#38bdf8" strokeWidth="1.5"/>
                <path d="M10 8l6 4-6 4V8z" fill="#38bdf8"/>
              </svg>
              Δοκιμάστε έναν AI Agent
            </a>
          </div>
        </div>

        {/* Floating dashboard preview */}
        <div
          className="absolute right-6 top-1/2 hidden xl:block w-[420px]"
          style={{
            transform: `translateY(calc(-40% + ${shapeOffset * 0.4}px))`,
            animation: 'float 7s ease-in-out infinite',
          }}
        >
          <div className="dashboard-card p-4 shadow-2xl" style={{ boxShadow: '0 25px 80px rgba(14,165,233,0.15)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400 font-mono">app.praxio.ai / inbox</span>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-red-400/60" />
                <span className="w-2 h-2 rounded-full bg-yellow-400/60" />
                <span className="w-2 h-2 rounded-full bg-green-400/60" />
              </div>
            </div>
            <div className="text-xs font-semibold text-slate-300 mb-3 pb-2 border-b border-blue-500/10">
              PRAXIO DASHBOARD
            </div>
            <div className="flex gap-2 mb-3 text-xs">
              {['Όλα 8','Νέα 1','Σε εξέλιξη 2','Ολοκληρ. 5'].map((t, i) => (
                <span key={i} className={`px-2 py-1 rounded ${i === 0 ? 'bg-blue-500/20 text-blue-300' : 'text-slate-500'}`}>{t}</span>
              ))}
            </div>
            {[
              { tag: 'HOSPITALITY', id: 'REQ-2841', title: 'Κράτηση δωματίου · 2 άτομα', name: 'Μ. Παπαδόπουλος', time: '2′', status: 'Νέο', color: 'green' },
              { tag: 'WELLNESS', id: 'REQ-2840', title: 'Massage · 2 άτομα · 60′', name: 'Ε. Δημητρίου', time: '6′', status: 'Σε εξέλιξη', color: 'blue' },
              { tag: 'BEACH', id: 'REQ-2839', title: '2 ξαπλώστρες · πρώτη ζώνη', name: 'Α. Νικολάου', time: '12′', status: 'Σε εξέλιξη', color: 'blue' },
            ].map((item) => (
              <div key={item.id} className="mb-2 p-2.5 rounded-lg bg-white/3 border border-blue-500/10 hover:border-blue-500/20 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-blue-400/80 font-mono">{item.tag}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${item.color === 'green' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium">{item.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.name} · πριν {item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050a14] to-transparent" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-slate-500 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-blue-400/60 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
