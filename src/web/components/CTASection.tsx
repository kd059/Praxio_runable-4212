import { useScrollY } from '../hooks/useParallax';

export default function CTASection() {
  const scrollY = useScrollY();
  const bgOffset = scrollY * 0.08;

  return (
    <section className="parallax-section relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${bgOffset * 0.3}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a14] to-[#060d1c]" />
        <div
          className="absolute w-[900px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(14,165,233,0.12) 0%, transparent 70%)',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
        {/* Geometric frame */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="section-label mb-6 reveal">ΕΤΟΙΜΟΙ;</p>
        <h2
          className="font-black leading-tight mb-6 reveal delay-100"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            background: 'linear-gradient(135deg, #f0f9ff 0%, #38bdf8 60%, #0ea5e9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Σταματήστε να χάνετε πελάτες όταν δεν προλαβαίνετε να απαντήσετε.
        </h2>
        <p className="text-lg text-slate-400 mb-10 reveal delay-200">
          Δείτε σε 15 λεπτά πώς ο Praxio αναλαμβάνει την επικοινωνία σας — χωρίς δέσμευση, χωρίς setup fees.
        </p>

        <div className="flex flex-wrap gap-4 justify-center reveal delay-300">
          <a
            href="#demo"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold"
          >
            Ζητήστε demo
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="mailto:hello@praxio.ai"
            className="btn-secondary inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium"
          >
            Μιλήστε με την ομάδα μας
          </a>
        </div>
      </div>
    </section>
  );
}
