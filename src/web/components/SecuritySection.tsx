import { useScrollY } from '../hooks/useParallax';

const limits = [
  { tag: 'MEDICAL', text: 'Δεν δίνει διάγνωση ή ιατρική συμβουλή.', icon: '🏥' },
  { tag: 'LEGAL', text: 'Δεν παρέχει νομική γνωμοδότηση.', icon: '⚖️' },
  { tag: 'HOSPITALITY', text: 'Δεν επιβεβαιώνει τελικές κρατήσεις χωρίς σύνδεση ή έγκριση.', icon: '🏨' },
  { tag: 'PAYMENTS', text: 'Δεν διαχειρίζεται πληρωμές χωρίς ασφαλή πάροχο.', icon: '💳' },
  { tag: 'ESCALATION', text: 'Όταν κάτι ξεφεύγει, περνάει σε άνθρωπο.', icon: '🔀' },
];

export default function SecuritySection() {
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.08;

  return (
    <section className="parallax-section relative py-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${bgOffset * 0.3}px)` }}
      >
        <div className="absolute inset-0 bg-[#060c18]" />
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-4 reveal">ΑΣΦΑΛΕΙΑ</p>
            <h2
              className="font-black leading-tight mb-6 reveal delay-100"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
                color: '#f0f9ff',
              }}
            >
              Ασφαλή όρια ανά κλάδο
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed reveal delay-200">
              Ο Praxio δεν απαντά ανεξέλεγκτα. Κάθε agent έχει κανόνες, escalation και σαφή όρια.
            </p>
          </div>

          <div className="space-y-3 reveal-right">
            {limits.map((l, i) => (
              <div
                key={l.tag}
                className={`glass rounded-xl p-4 flex items-center gap-4 delay-${i * 100}`}
              >
                <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-lg shrink-0">
                  {l.icon}
                </div>
                <div>
                  <span className="text-xs font-semibold text-green-400 tracking-wider">{l.tag}</span>
                  <p className="text-sm text-slate-300 mt-0.5">{l.text}</p>
                </div>
                <div className="ml-auto shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
