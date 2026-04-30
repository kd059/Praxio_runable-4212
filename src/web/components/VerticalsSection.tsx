import { useState } from 'react';
import { useScrollY } from '../hooks/useParallax';

const verticals = [
  {
    tag: 'HOSPITALITY',
    name: 'Praxio Hospitality',
    desc: 'Για ξενοδοχεία, resorts και καταλύματα που θέλουν 24/7 απάντηση σε κρατήσεις, concierge αιτήματα, spa, transfers και events.',
    features: ['Room requests', 'Concierge FAQ', 'Spa / restaurant requests', 'Transfers', 'Multi-language support'],
    icon: '🏨',
    color: 'rgba(14,165,233,0.15)',
    accent: '#0ea5e9',
    image: '/praxio-hospitality.png',
  },
  {
    tag: 'WELLNESS & SPA',
    name: 'Praxio Wellness',
    desc: 'Για spa, massage centers, beauty salons και wellness χώρους που θέλουν οργανωμένα ραντεβού χωρίς χαμένες κλήσεις.',
    features: ['Υπηρεσία και διάρκεια', 'Θεραπευτής / specialist', 'Αλλαγές και ακυρώσεις', 'Follow-up', 'No-show reduction'],
    icon: '💆',
    color: 'rgba(168,85,247,0.1)',
    accent: '#a855f7',
    image: '/praxio-wellness.png',
  },
  {
    tag: 'ΕΣΤΙΑΣΗ',
    name: 'Praxio Dining',
    desc: 'Για εστιατόρια, bars και χώρους εστίασης που χρειάζονται κρατήσεις τραπεζιών, waiting list και άμεση εξυπηρέτηση.',
    features: ['Άτομα, ημέρα και ώρα', 'Εσωτερικός / εξωτερικός χώρος', 'Αλλεργίες και ειδικά αιτήματα', 'Ακυρώσεις και αλλαγές', 'Waiting list'],
    icon: '🍽️',
    color: 'rgba(234,179,8,0.08)',
    accent: '#eab308',
    image: '/praxio-dining.png',
  },
  {
    tag: 'BEACH',
    name: 'Praxio Beach',
    desc: 'Για beach bars και οργανωμένες παραλίες που δέχονται υψηλό όγκο κλήσεων για ξαπλώστρες, ζώνες, cabanas και κρατήσεις.',
    features: ['Ξαπλώστρες / ομπρέλες', 'Ζώνες παραλίας', 'Ώρα άφιξης', 'Cabanas / VIP areas', 'Peak season call handling'],
    icon: '🏖️',
    color: 'rgba(34,197,94,0.08)',
    accent: '#22c55e',
    image: '/praxio-beach.jpg',
  },
  {
    tag: 'MEDICAL',
    name: 'Praxio Medical',
    desc: 'Για ιατρεία, κλινικές και διαγνωστικά κέντρα με ασφαλή αυτοματοποίηση reception, χωρίς ιατρικές συμβουλές.',
    features: ['Ραντεβού', 'Βασικές οδηγίες προσέλευσης', 'Υπενθυμίσεις', 'Αλλαγές προγράμματος', 'Human handoff'],
    icon: '🏥',
    color: 'rgba(239,68,68,0.08)',
    accent: '#ef4444',
    image: '/praxio-medical.png',
  },
  {
    tag: 'LAB',
    name: 'Praxio Lab',
    desc: 'Για εργαστήρια αιμοληψίας και διαγνωστικά κέντρα που θέλουν να οργανώνουν ραντεβού, οδηγίες εξετάσεων και ενημερώσεις.',
    features: ['Αιμοληψίες', 'Οδηγίες προετοιμασίας', 'Ωράρια', 'Ενημέρωση αποτελεσμάτων', 'Ασφαλή όρια και ταυτοποίηση'],
    icon: '🔬',
    color: 'rgba(14,165,233,0.08)',
    accent: '#06b6d4',
    image: '/praxio-lab.jpg',
  },
  {
    tag: 'LEGAL',
    name: 'Praxio Legal',
    desc: 'Για δικηγορικά και συμβολαιογραφικά γραφεία που θέλουν intake, προγραμματισμό ραντεβού και λίστες εγγράφων χωρίς νομική συμβουλή.',
    features: ['Intake υπόθεσης', 'Ραντεβού', 'Απαιτούμενα έγγραφα', 'Προτεραιοποίηση', 'Call summary στο γραφείο'],
    icon: '⚖️',
    color: 'rgba(245,158,11,0.08)',
    accent: '#f59e0b',
    image: '/praxio-legal.png',
  },
];

export default function VerticalsSection() {
  const [active, setActive] = useState(0);
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.1;

  return (
    <section id="verticals" className="parallax-section relative py-32 overflow-hidden">
      {/* Parallax bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${bgOffset * 0.3}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a14] via-[#060d1c] to-[#050a14]" />
        <div
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
          style={{ top: '50%' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-4 reveal">VERTICALS</p>
          <h2
            className="font-black leading-tight mb-4 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              color: '#f0f9ff',
            }}
          >
            AI Agents προσαρμοσμένοι στον κλάδο σας
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl reveal delay-200">
            Κάθε αγορά έχει διαφορετικά αιτήματα, διαφορετική γλώσσα και διαφορετικούς κανόνες. Ο Praxio προσαρμόζεται ανά use case.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 reveal">
          {/* Tab list */}
          <div className="flex flex-col gap-2">
            {verticals.map((v, i) => (
              <button
                key={v.tag}
                onClick={() => setActive(i)}
                className={`text-left px-5 py-4 rounded-xl border transition-all ${
                  active === i
                    ? 'border-blue-400/40 bg-blue-500/10 text-white'
                    : 'border-blue-500/10 text-slate-500 hover:text-slate-300 hover:border-blue-500/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{v.icon}</span>
                  <div>
                    <div className="text-xs font-semibold tracking-wider" style={{ color: active === i ? v.accent : undefined }}>
                      {v.tag}
                    </div>
                    <div className="font-semibold text-sm mt-0.5" style={{ fontFamily: 'Syne, sans-serif' }}>{v.name}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Active vertical detail */}
          <div className="lg:col-span-2">
            <div
              className="rounded-2xl overflow-hidden h-full flex flex-col"
              style={{
                border: `1px solid ${verticals[active].accent}30`,
                boxShadow: `0 0 60px ${verticals[active].accent}10`,
              }}
            >
              {/* Image with parallax overlay */}
              <div className="relative h-56 overflow-hidden">
                <img
                  key={verticals[active].image}
                  src={verticals[active].image}
                  alt={verticals[active].name}
                  className="w-full h-full object-cover object-center transition-all duration-500"
                  style={{ transform: `translateY(${scrollY * 0.04}px) scale(1.1)` }}
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1929] via-[#0d1929]/40 to-transparent" />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(135deg, ${verticals[active].color}, transparent)` }}
                />
                {/* Tag badge on image */}
                <div className="absolute top-4 left-4">
                  <span
                    className="text-xs font-bold px-3 py-1.5 rounded-full border backdrop-blur-sm"
                    style={{ color: verticals[active].accent, borderColor: `${verticals[active].accent}40`, background: 'rgba(0,0,0,0.5)' }}
                  >
                    {verticals[active].tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div
                className="p-8 flex-1 flex flex-col"
                style={{ background: `linear-gradient(135deg, ${verticals[active].color}, rgba(13,25,41,0.98))` }}
              >
                <h3
                  className="font-bold text-2xl text-white mb-3"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {verticals[active].name}
                </h3>
                <p className="text-slate-300 leading-relaxed mb-6">{verticals[active].desc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {verticals[active].features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: verticals[active].accent }} />
                      <span className="text-sm text-slate-300">{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  className="mt-auto inline-flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-80"
                  style={{ color: verticals[active].accent }}
                >
                  Δείτε demo use case
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
