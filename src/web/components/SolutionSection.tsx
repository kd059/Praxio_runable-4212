import { useScrollY } from '../hooks/useParallax';

const features = [
  { icon: '📞', title: 'Απαντά', desc: 'Κάθε κλήση, σε λιγότερο από 2 δευτερόλεπτα.' },
  { icon: '🧠', title: 'Καταλαβαίνει', desc: 'Φυσικός διάλογος στα Ελληνικά.' },
  { icon: '📋', title: 'Συλλέγει', desc: 'Ραντεβού, στοιχεία, αιτήματα.' },
  { icon: '💾', title: 'Καταγράφει', desc: 'Στο CRM ή ημερολόγιό σας.' },
  { icon: '🔔', title: 'Ειδοποιεί', desc: 'Την ομάδα σας άμεσα.' },
];

export default function SolutionSection() {
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.15;

  return (
    <section id="solution" className="parallax-section relative py-32 overflow-hidden">
      {/* Parallax bg */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ transform: `translateY(${bgOffset * 0.4}px) scale(1.1)` }}
      >
        <img src="/section-bg.png" alt="" className="w-full h-full object-cover object-center" style={{ opacity: 0.25 }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a14]/80 via-transparent to-[#050a14]/80 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <p className="section-label mb-4 reveal">Η ΛΥΣΗ</p>
            <h2
              className="font-black leading-tight mb-6 reveal delay-100"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
                color: '#f0f9ff',
              }}
            >
              Ένας ψηφιακός ρεσεψιονίστ που{' '}
              <span className="text-blue-400">δεν κοιμάται ποτέ.</span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-10 reveal delay-200">
              Οι Praxio AI Agents αντικαθιστούν την επανάληψη και ενισχύουν τους ανθρώπους σας. Απαντούν σε κάθε κανάλι, καταλαβαίνουν φυσικά και παραδίδουν στην ομάδα σας έτοιμη πληροφορία.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className={`reveal delay-${(i + 2) * 100} flex items-start gap-4 glass rounded-xl p-4 hover:border-blue-400/30 transition-all`}
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-lg shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-0.5" style={{ fontFamily: 'Syne, sans-serif' }}>{f.title}</div>
                    <div className="text-sm text-slate-400">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating dashboard */}
          <div className="reveal-right relative">
            <div
              className="dashboard-card p-5 shadow-2xl"
              style={{
                boxShadow: '0 0 100px rgba(14,165,233,0.12), 0 25px 60px rgba(0,0,0,0.5)',
                animation: 'float 8s ease-in-out infinite',
              }}
            >
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-blue-500/10">
                <div className="w-6 h-6 rounded-md bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-400">P</span>
                </div>
                <span className="text-xs text-slate-300 font-semibold">Praxio Dashboard</span>
                <span className="ml-auto flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400">LIVE</span>
                </span>
              </div>

              {/* Notifications */}
              <div className="mb-4">
                <div className="text-xs text-slate-500 mb-2 uppercase tracking-wider">ΕΙΔΟΠΟΙΗΣΕΙΣ · 3 νέες</div>
                {[
                  { label: 'Νέα κλήση · Hospitality', time: 'τώρα', desc: 'Καταγράφηκε αίτημα κράτησης.', dot: 'green' },
                  { label: 'Επιβεβαίωση εστιατορίου', time: 'πριν 18′', desc: 'Στάλθηκε SMS στον Κ. Γεωργίου.', dot: 'blue' },
                  { label: 'Follow-up Wellness', time: 'πριν 30′', desc: 'Υπενθύμιση στις 16:00.', dot: 'blue' },
                ].map((n) => (
                  <div key={n.label} className="flex items-start gap-3 py-2.5 border-b border-blue-500/8 last:border-0">
                    <div className={`w-2 h-2 rounded-full mt-1 shrink-0 ${n.dot === 'green' ? 'bg-green-400' : 'bg-blue-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-300">{n.label}</span>
                        <span className="text-xs text-slate-600 ml-2 shrink-0">{n.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{n.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Live waveform indicator */}
              <div className="glass rounded-lg p-3 flex items-center gap-3">
                <div className="flex items-end gap-0.5 h-6">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="waveform-bar" style={{ animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
                <div>
                  <div className="text-xs font-medium text-white">Agent σε κλήση</div>
                  <div className="text-xs text-blue-400">Hospitality · Τώρα</div>
                </div>
                <div className="ml-auto text-xs text-green-400 font-mono">00:47</div>
              </div>
            </div>

            {/* Floating mini stats */}
            <div
              className="absolute -left-8 top-8 glass rounded-xl p-3 text-center"
              style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '1s' }}
            >
              <div className="text-xl font-black text-blue-400" style={{ fontFamily: 'Syne, sans-serif' }}>2s</div>
              <div className="text-xs text-slate-400">Απάντηση</div>
            </div>
            <div
              className="absolute -right-4 bottom-8 glass rounded-xl p-3 text-center"
              style={{ animation: 'float 7s ease-in-out infinite', animationDelay: '2s' }}
            >
              <div className="text-xl font-black text-green-400" style={{ fontFamily: 'Syne, sans-serif' }}>24/7</div>
              <div className="text-xs text-slate-400">Ενεργός</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
