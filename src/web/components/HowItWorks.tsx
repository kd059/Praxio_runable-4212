import { useScrollY } from '../hooks/useParallax';

const steps = [
  {
    num: '01',
    title: 'Ο πελάτης επικοινωνεί',
    desc: 'Τηλεφωνεί, στέλνει μήνυμα ή χρησιμοποιεί το widget σας. Ο Praxio Agent απαντά αμέσως, στη γλώσσα που μιλάει.',
    icon: '📱',
  },
  {
    num: '02',
    title: 'Ο Agent κατανοεί την πρόθεση',
    desc: 'Ραντεβού; Πληροφορία; Παράπονο; Ο Agent αναγνωρίζει το αίτημα και ακολουθεί το σενάριο που έχετε ορίσει.',
    icon: '🧠',
  },
  {
    num: '03',
    title: 'Συλλέγει τα απαραίτητα στοιχεία',
    desc: 'Όνομα, ημερομηνία, υπηρεσία, αριθμό ατόμων. Όλα μέσα από φυσικό, ευγενικό διάλογο.',
    icon: '📋',
  },
  {
    num: '04',
    title: 'Καταχώρηση & ειδοποίηση',
    desc: 'Το αίτημα μπαίνει στο ημερολόγιο ή το CRM σας. Η ομάδα σας λαμβάνει ειδοποίηση με όλα έτοιμα.',
    icon: '✅',
  },
];

export default function HowItWorks() {
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.12;

  return (
    <section id="how" className="parallax-section relative py-32 overflow-hidden">
      {/* Parallax bg */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ transform: `translateY(${bgOffset * 0.35}px) scale(1.1)` }}
      >
        <img src="/section-bg.png" alt="" className="w-full h-full object-cover object-center" style={{ opacity: 0.18 }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a14]/90 via-[#080f1e]/60 to-[#050a14]/90 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4 reveal">ΠΩΣ ΔΟΥΛΕΥΕΙ</p>
          <h2
            className="font-black leading-tight mb-4 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              color: '#f0f9ff',
            }}
          >
            Από το πρώτο "Εμπρός" μέχρι το ραντεβού στο ημερολόγιο.
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500/30 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`${i % 2 !== 0 ? 'reveal-right lg:order-2' : 'reveal-left'}`}>
                  <div className="glass rounded-2xl p-8 hover:border-blue-400/30 transition-all">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-3xl">{step.icon}</div>
                      <span className="section-label">{`STEP ${step.num}`}</span>
                    </div>
                    <h3
                      className="font-bold text-2xl text-white mb-3"
                      style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className={`hidden lg:flex items-center justify-center ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="w-12 h-12 rounded-full bg-blue-500/15 border-2 border-blue-500/40 flex items-center justify-center">
                    <span
                      className="font-black text-blue-400 text-sm"
                      style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                      {step.num}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
