import { useState } from 'react';

const scenarios = [
  {
    key: 'hotel',
    label: 'Ξενοδοχείο',
    tag: 'ΞΕΝΟΔΟΧΕΙΟ',
    prompt: '"Θέλω δωμάτιο για 2 άτομα το επόμενο Σαββατοκύριακο."',
    understands: 'Αίτημα κράτησης δωματίου με ημερομηνίες και αριθμό ατόμων.',
    collects: ['Ημερομηνίες check-in / check-out', 'Αριθμός ατόμων', 'Τύπος δωματίου', 'Στοιχεία επικοινωνίας'],
    records: 'Νέο αίτημα κράτησης στο dashboard με status «προς επιβεβαίωση» και ειδοποίηση στη ρεσεψιόν.',
  },
  {
    key: 'spa',
    label: 'Spa / Wellness',
    tag: 'SPA',
    prompt: '"Θέλω να κλείσω ραντεβού για massage αύριο το απόγευμα."',
    understands: 'Αίτημα κράτησης wellness service με ημερομηνία και ώρα.',
    collects: ['Τύπος υπηρεσίας', 'Διάρκεια (60 ή 90 λεπτά)', 'Ημερομηνία και ώρα', 'Αριθμός ατόμων'],
    records: 'Νέα κράτηση στο ημερολόγιο με ειδοποίηση στον θεραπευτή.',
  },
  {
    key: 'medical',
    label: 'Ιατρείο',
    tag: 'ΙΑΤΡΕΙΟ',
    prompt: '"Θέλω να κλείσω ραντεβού με τον καρδιολόγο."',
    understands: 'Αίτημα ιατρικού ραντεβού — ειδικότητα και επείγον.',
    collects: ['Ειδικότητα γιατρού', 'Ημερομηνία προτίμησης', 'Στοιχεία ασθενή', 'ΑΜΚΑ / ασφάλεια'],
    records: 'Νέο αίτημα στη γραμματεία με status «εκκρεμεί επιβεβαίωση».',
  },
  {
    key: 'beach',
    label: 'Beach',
    tag: 'BEACH BAR',
    prompt: '"Θέλω 2 ξαπλώστρες στη θάλασσα για αύριο το πρωί."',
    understands: 'Αίτημα κράτησης beach lounge με ζώνη και αριθμό ατόμων.',
    collects: ['Αριθμός ξαπλωστρών', 'Ζώνη παραλίας', 'Ημερομηνία και ώρα άφιξης', 'Τηλέφωνο επικοινωνίας'],
    records: 'Κράτηση στο beach map dashboard με ειδοποίηση στο staff.',
  },
  {
    key: 'restaurant',
    label: 'Εστιατόριο',
    tag: 'ΕΣΤΙΑΤΟΡΙΟ',
    prompt: '"Θέλω τραπέζι για 4 άτομα το Σάββατο βράδυ."',
    understands: 'Αίτημα κράτησης τραπεζιού με ημέρα, ώρα και αριθμό ατόμων.',
    collects: ['Αριθμός ατόμων', 'Ημερομηνία και ώρα', 'Εσωτερικός/εξωτερικός χώρος', 'Αλλεργίες'],
    records: 'Κράτηση στο σύστημα με SMS επιβεβαίωση στον πελάτη.',
  },
  {
    key: 'legal',
    label: 'Νομικό γραφείο',
    tag: 'LEGAL',
    prompt: '"Θέλω ραντεβού για γονική παροχή."',
    understands: 'Αίτημα νομικής υπηρεσίας — τύπος υπόθεσης και urgency.',
    collects: ['Τύπος νομικής υπόθεσης', 'Επείγον ή κανονικό', 'Στοιχεία επικοινωνίας', 'Διαθεσιμότητα'],
    records: 'Intake υπόθεσης στο CRM με call summary και διαθέσιμα slots.',
  },
];

export default function DemoSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  const sc = scenarios[active];

  const handlePlay = () => {
    setPlaying(true);
    setTimeout(() => setPlaying(false), 4000);
  };

  return (
    <section id="demo" className="parallax-section relative py-32 overflow-hidden bg-[#060c18]">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="section-label mb-4 reveal">LIVE DEMO</p>
          <h2
            className="font-black leading-tight mb-4 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              color: '#f0f9ff',
            }}
          >
            Ακούστε τον Praxio Agent.
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto reveal delay-200">
            Επιλέξτε σενάριο, παίξτε την προσομοίωση κλήσης και δείτε τι καταλαβαίνει ο agent, τι συλλέγει και τι καταγράφει.
          </p>
        </div>

        {/* Scenario selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 reveal">
          {scenarios.map((s, i) => (
            <button
              key={s.key}
              onClick={() => { setActive(i); setPlaying(false); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                active === i
                  ? 'btn-primary text-white'
                  : 'btn-secondary text-slate-400'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Demo card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 reveal delay-200">
          {/* Call simulator */}
          <div className="glass rounded-2xl p-8">
            <div className="section-label mb-2">ΠΑΡΑΔΕΙΓΜΑ ΚΛΗΣΗΣ — {sc.tag}</div>
            <p className="text-white font-medium text-lg mb-8 italic">
              {sc.prompt}
            </p>

            {/* Waveform display */}
            <div className="bg-black/30 rounded-xl p-6 mb-6 flex items-center gap-4">
              <div className={`flex items-end gap-0.5 h-8 ${!playing ? 'opacity-30' : ''}`}>
                {[...Array(16)].map((_, i) => (
                  <div
                    key={i}
                    className="waveform-bar"
                    style={{
                      animationDelay: `${i * 0.07}s`,
                      animationPlayState: playing ? 'running' : 'paused',
                      height: playing ? undefined : '4px',
                    }}
                  />
                ))}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{sc.tag}</div>
                <div className="text-xs text-slate-500">{playing ? 'Σε εξέλιξη...' : 'Έτοιμο για αναπαραγωγή'}</div>
              </div>
              {playing && <div className="text-xs text-green-400 font-mono animate-pulse">● REC</div>}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handlePlay}
                className={`btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium ${playing ? 'opacity-60 cursor-not-allowed' : ''}`}
                disabled={playing}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 3l14 9-14 9V3z" fill="currentColor"/>
                </svg>
                {playing ? 'Παίζει...' : 'Παίξτε το σενάριο'}
              </button>
              <button className="btn-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.95a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1.32h3a2 2 0 012 1.72..." stroke="currentColor" strokeWidth="2"/>
                </svg>
                Καλέστε τον Agent
              </button>
            </div>
          </div>

          {/* Live extraction */}
          <div className="glass rounded-2xl p-8">
            <div className="section-label mb-6">LIVE EXTRACTION · ΕΤΟΙΜΟ ΓΙΑ ΕΞΑΓΩΓΗ</div>

            <div className="space-y-4 mb-6">
              <div className="p-3 rounded-lg bg-blue-500/8 border border-blue-500/15">
                <div className="text-xs text-blue-400 font-semibold mb-1">ΚΑΤΑΛΑΒΑΙΝΕΙ</div>
                <p className="text-sm text-slate-300">{sc.understands}</p>
              </div>

              <div className="p-3 rounded-lg bg-white/3 border border-blue-500/10">
                <div className="text-xs text-blue-400 font-semibold mb-2">ΣΥΛΛΕΓΕΙ</div>
                <ul className="space-y-1.5">
                  {sc.collects.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-lg bg-white/3 border border-blue-500/10">
                <div className="text-xs text-blue-400 font-semibold mb-1">ΚΑΤΑΓΡΑΦΕΙ</div>
                <p className="text-sm text-slate-300">{sc.records}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
