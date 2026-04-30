import { useScrollY } from '../hooks/useParallax';

const pilotSteps = [
  { num: '01', title: 'Επιλέγουμε use case', desc: 'Εντοπίζουμε μαζί το πιο πιεστικό σενάριο επικοινωνίας.' },
  { num: '02', title: 'Στήνουμε agent και dashboard', desc: 'Setup AI agent, σενάρια και χώρο καταγραφής αιτημάτων.' },
  { num: '03', title: 'Τρέχουμε δοκιμαστικές κλήσεις', desc: 'Πραγματικά σενάρια από την επιχείρησή σας.' },
  { num: '04', title: 'Μετράμε αποτελέσματα', desc: 'Καλύψεις, αιτήματα, ώρες, εξοικονόμηση κόστους.' },
  { num: '05', title: 'Αποφασίζουμε scaling', desc: 'Επεκτείνουμε σε περισσότερα κανάλια και verticals.' },
];

const metrics = [
  'Πόσες κλήσεις απαντήθηκαν',
  'Πόσα αιτήματα καταγράφηκαν',
  'Πόσες ώρες προσωπικού εξοικονομήθηκαν',
  'Πόσα missed calls μειώθηκαν',
  'Ποια intents εμφανίστηκαν συχνότερα',
];

export default function PilotSection() {
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.1;

  return (
    <section className="parallax-section relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${bgOffset * 0.3}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a14] via-[#07101f] to-[#050a14]" />
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
            right: '5%',
            top: '20%',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Metrics */}
        <div className="mb-20">
          <p className="section-label mb-4 reveal">ΠΙΘΑΝΑ ΑΠΟΤΕΛΕΣΜΑΤΑ ΑΠΟ PILOT</p>
          <h2
            className="font-black leading-tight mb-4 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              color: '#f0f9ff',
            }}
          >
            Τι μετράμε σε κάθε pilot
          </h2>
          <p className="text-slate-400 mb-8 reveal delay-200">Όχι υποσχέσεις — μετρήσιμα αποτελέσματα.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {metrics.map((m, i) => (
              <div
                key={m}
                className={`glass rounded-xl p-5 flex items-center gap-3 reveal delay-${i * 100}`}
              >
                <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                <span className="text-slate-300 text-sm">{m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pilot program */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="section-label mb-4 reveal">PILOT PROGRAM</p>
            <h2
              className="font-black leading-tight mb-4 reveal delay-100"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                color: '#f0f9ff',
              }}
            >
              Ξεκινήστε με pilot,{' '}
              <span className="text-blue-400">όχι με ρίσκο.</span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-8 reveal delay-200">
              Στήνουμε έναν Praxio Agent σε ένα συγκεκριμένο use case, τον δοκιμάζουμε με πραγματικά σενάρια και μετράμε τι αιτήματα μπορεί να απορροφήσει.
            </p>

            <a href="#demo" className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold reveal delay-300">
              Κλείστε pilot demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <p className="text-xs text-slate-500 mt-3 reveal delay-400">Ξεκινάμε σε λίγες ημέρες. Χωρίς δέσμευση πέρα από το pilot.</p>
          </div>

          <div className="space-y-4">
            {pilotSteps.map((s, i) => (
              <div
                key={s.num}
                className={`reveal delay-${i * 100} flex items-start gap-4`}
              >
                <div className="w-10 h-10 rounded-full bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-xs font-black text-blue-400" style={{ fontFamily: 'Syne, sans-serif' }}>{s.num}</span>
                </div>
                <div className="glass rounded-xl p-4 flex-1">
                  <div className="font-semibold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>{s.title}</div>
                  <p className="text-sm text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
