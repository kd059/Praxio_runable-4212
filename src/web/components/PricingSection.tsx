import { useScrollY } from '../hooks/useParallax';

const plans = [
  {
    name: 'Starter',
    desc: 'Για μικρές επιχειρήσεις που θέλουν έναν απλό AI Agent για voice ή web.',
    price: '149',
    period: '/ μήνα',
    features: [
      '1 AI Agent (Voice ή Web)',
      'Έως 300 αλληλεπιδράσεις/μήνα',
      'Σύνδεση με Google Calendar',
      'Email ειδοποιήσεις',
      'Email υποστήριξη',
    ],
    cta: 'Ξεκινήστε',
    popular: false,
  },
  {
    name: 'Professional',
    desc: 'Για επιχειρήσεις με υψηλότερο όγκο αιτημάτων και ανάγκη για dashboard, call logs και προσαρμοσμένα σενάρια.',
    price: '349',
    period: '/ μήνα',
    features: [
      '2 AI Agents (Voice + Web)',
      'Έως 1.500 αλληλεπιδράσεις/μήνα',
      'Dashboard & call logs',
      'Προσαρμογή σεναρίων',
      'Αναλυτικά στατιστικά',
      'Priority support',
    ],
    cta: 'Ξεκινήστε δοκιμή',
    popular: true,
  },
  {
    name: 'Premium',
    desc: 'Για ξενοδοχεία, ιατρικούς οργανισμούς, legal teams και επιχειρήσεις με πολλαπλές ροές.',
    price: 'Custom',
    period: '',
    features: [
      'Απεριόριστοι Agents & κανάλια',
      'Custom AI training',
      'Dedicated infrastructure',
      'SLA & συμβατότητα GDPR+',
      'Dedicated account manager',
      'On-site onboarding',
    ],
    cta: 'Επικοινωνία',
    popular: false,
  },
];

export default function PricingSection() {
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.08;

  return (
    <section id="pricing" className="parallax-section relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ transform: `translateY(${bgOffset * 0.3}px) scale(1.1)` }}
      >
        <img src="/section-bg.png" alt="" className="w-full h-full object-cover object-center" style={{ opacity: 0.15 }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a14]/95 via-[#060c18]/70 to-[#050a14]/95 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)',
            left: '50%',
            top: '60%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4 reveal">ΤΙΜΟΛΟΓΗΣΗ</p>
          <h2
            className="font-black leading-tight mb-4 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              color: '#f0f9ff',
            }}
          >
            Διαφανείς τιμές. Καμία έκπληξη.
          </h2>
          <p className="text-lg text-slate-400 reveal delay-200">
            Επιλέξτε το πλάνο που ταιριάζει στο μέγεθός σας. Αναβαθμίστε όποτε θέλετε.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal delay-${i * 100} rounded-2xl p-8 flex flex-col ${
                plan.popular ? 'pricing-popular relative' : 'glass'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    Δημοφιλές
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="font-bold text-2xl text-white mb-2"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-1">
                  {plan.price !== 'Custom' ? (
                    <>
                      <span className="text-5xl font-black text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                        €{plan.price}
                      </span>
                      <span className="text-slate-400 mb-2">{plan.period}</span>
                    </>
                  ) : (
                    <span className="text-4xl font-black text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                      Custom
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-sm text-slate-300">{f}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-500 mt-8 reveal">
          Οι τιμές διαμορφώνονται ανάλογα με τα κανάλια, τα λεπτά χρήσης και τις ενσωματώσεις.
        </p>
      </div>
    </section>
  );
}
