import { useScrollY, useCounter } from '../hooks/useParallax';

function StatCard({ label, value, suffix, sublabel }: { label: string; value: number; suffix: string; sublabel: string }) {
  const { count, ref } = useCounter(value, 2000);
  return (
    <div ref={ref} className="glass rounded-2xl p-8 gradient-border reveal">
      <div
        className="font-black mb-2 text-glow"
        style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          color: '#0ea5e9',
        }}
      >
        {count}{suffix}
      </div>
      <div className="font-semibold text-white text-lg mb-1">{label}</div>
      <p className="text-sm text-slate-400 leading-relaxed">{sublabel}</p>
    </div>
  );
}

export default function ProblemSection() {
  const scrollY = useScrollY();

  const sectionRef = { current: null };
  const bgOffset = scrollY * 0.2;

  return (
    <section id="problem" className="parallax-section relative py-32 overflow-hidden bg-[#050a14]">
      {/* Parallax background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${bgOffset * 0.3}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0510]/40 to-transparent" />
        <div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(239,68,68,0.06) 0%, transparent 70%)',
            left: '10%',
            top: '20%',
          }}
        />
        {/* Grid dots layer */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(14,165,233,0.3) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <p className="section-label mb-4 reveal">ΤΟ ΠΡΟΒΛΗΜΑ</p>
          <h2
            className="font-black leading-tight mb-6 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              color: '#f0f9ff',
            }}
          >
            Κάθε αναπάντητη κλήση είναι ένας πελάτης που{' '}
            <span className="text-red-400">χάνετε.</span>
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed reveal delay-200">
            Οι μικρές και μεσαίες επιχειρήσεις χάνουν δουλειά όχι από έλλειψη ζήτησης — αλλά επειδή κανείς δεν προλαβαίνει να απαντήσει στη σωστή στιγμή.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <StatCard
            value={38}
            suffix="%"
            label="Χαμένες κλήσεις"
            sublabel="Οι μισοί υποψήφιοι πελάτες δεν ξανακαλούν αν δεν τους απαντήσετε την πρώτη φορά."
          />
          <div className="glass rounded-2xl p-8 gradient-border reveal delay-100">
            <div
              className="font-black mb-2 text-glow"
              style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#0ea5e9' }}
            >
              24/7
            </div>
            <div className="font-semibold text-white text-lg mb-1">Αδιάκοπη ζήτηση</div>
            <p className="text-sm text-slate-400 leading-relaxed">Οι πελάτες σας δεν περιμένουν ωράριο. Αναζητούν, ρωτούν, κλείνουν ραντεβού — οποιαδήποτε ώρα.</p>
          </div>
          <StatCard
            value={60}
            suffix="%+"
            label="Επιβαρυμένο προσωπικό"
            sublabel="Η ρεσεψιόν, η γραμματεία, η εξυπηρέτηση πνίγονται από επαναλαμβανόμενες ερωτήσεις."
          />
        </div>

        {/* Before/After comparison */}
        <div className="mb-8">
          <p className="section-label mb-4 reveal">ΠΡΙΝ / ΜΕΤΑ</p>
          <h3
            className="font-bold text-3xl text-white mb-3 reveal delay-100"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Πριν και μετά τον Praxio
          </h3>
          <p className="text-slate-400 mb-10 reveal delay-200">
            Η διαφορά δεν είναι απλώς ότι απαντάει ένα AI. Είναι ότι κάθε επικοινωνία γίνεται οργανωμένη ενέργεια.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before */}
          <div className="comparison-before rounded-2xl p-8 reveal-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-semibold text-red-400" style={{ fontFamily: 'Syne, sans-serif' }}>Πριν</span>
            </div>
            {['Αναπάντητες κλήσεις', 'Χαμένα αιτήματα', 'Επαναλαμβανόμενες ερωτήσεις', 'Χειροκίνητη καταγραφή', 'Πίεση στην ομάδα'].map((item) => (
              <div key={item} className="flex items-center gap-3 py-3 border-b border-red-500/10 last:border-0">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400/60 shrink-0" />
                <span className="text-slate-400 text-sm">{item}</span>
              </div>
            ))}
          </div>

          {/* After */}
          <div className="comparison-after rounded-2xl p-8 reveal-right">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-semibold text-blue-400" style={{ fontFamily: 'Syne, sans-serif' }}>Με Praxio</span>
            </div>
            {['24/7 απάντηση', 'Δομημένη συλλογή στοιχείων', 'Αυτόματη καταγραφή στο dashboard', 'Άμεση ειδοποίηση στην ομάδα', 'Καλύτερο follow-up'].map((item) => (
              <div key={item} className="flex items-center gap-3 py-3 border-b border-blue-500/10 last:border-0">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                <span className="text-slate-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
