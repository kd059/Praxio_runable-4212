import { useScrollY } from '../hooks/useParallax';

const PhoneIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const WebIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#22c55e" strokeWidth="1.5"/>
    <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const MobileIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="2" width="14" height="20" rx="2" stroke="#eab308" strokeWidth="1.5"/>
    <path d="M12 18h.01" stroke="#eab308" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const channels = [
  {
    status: 'LIVE',
    color: 'green',
    name: 'Voice',
    desc: 'Απαντά σε εισερχόμενες κλήσεις σε λιγότερο από 2 δευτερόλεπτα και πραγματοποιεί εξερχόμενες για επιβεβαιώσεις και υπενθυμίσεις, με φυσική ελληνική φωνή και υποστήριξη πολλαπλών γλωσσών.',
    availability: 'Διαθέσιμο τώρα',
    Icon: PhoneIcon,
  },
  {
    status: 'LIVE',
    color: 'green',
    name: 'Web',
    desc: 'Ενσωματωμένο chat widget στο site σας με ανθρώπινη ροή διαλόγου, αυτόματη συλλογή στοιχείων και smart escalation στην ομάδα σας όταν χρειάζεται.',
    availability: 'Διαθέσιμο τώρα',
    Icon: WebIcon,
  },
  {
    status: 'ROADMAP',
    color: 'yellow',
    name: 'Mobile & Messaging',
    desc: 'Native εμπειρία σε iOS και Android. Υποστήριξη WhatsApp, Viber και Instagram DMs έρχεται σύντομα — με κοινό context πελάτη σε όλα τα κανάλια.',
    availability: 'Q3 2026',
    Icon: MobileIcon,
  },
];

export default function ChannelsSection() {
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.1;

  return (
    <section className="parallax-section relative py-28 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${bgOffset * 0.3}px)` }}
      >
        <div className="absolute inset-0 bg-[#050a14]" />
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, rgba(14,165,233,0.4) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4 reveal">ΚΑΝΑΛΙΑ</p>
          <h2
            className="font-black leading-tight mb-4 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              color: '#f0f9ff',
            }}
          >
            Παντού όπου σας ψάχνουν οι πελάτες σας.
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto reveal delay-200">
            Ένας agent, ενιαία μνήμη, κάθε κανάλι. Ξεκινήστε με Voice και Web σήμερα, επεκτείνετε σε mobile και messaging όταν είστε έτοιμοι.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {channels.map((ch, i) => (
            <div
              key={ch.name}
              className={`glass rounded-2xl p-8 reveal delay-${i * 100} hover:border-blue-400/30 transition-all`}
            >
              <div className="flex items-center gap-2 mb-6">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                    ch.color === 'green'
                      ? 'bg-green-500/15 text-green-400 border border-green-500/25'
                      : 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/25'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${ch.color === 'green' ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`} />
                  {ch.status}
                </span>
              </div>

              <div className="mb-4"><ch.Icon /></div>
              <h3
                className="font-bold text-2xl text-white mb-3"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {ch.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{ch.desc}</p>
              <div className="text-sm font-medium text-blue-400">{ch.availability}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
