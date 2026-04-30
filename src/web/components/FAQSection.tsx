import { useState } from 'react';

const faqs = [
  { q: 'Ποιο SLA προσφέρει ο Praxio;', a: 'Εγγυόμαστε 99.9% uptime με real-time monitoring. Σε περίπτωση προβλήματος, το σύστημα escalάρει αυτόματα σε ανθρώπινο agent.' },
  { q: 'Είναι ο Praxio συμβατός με GDPR;', a: 'Ναι. Όλα τα δεδομένα αποθηκεύονται σε EU servers, με κρυπτογράφηση end-to-end και πλήρη δυνατότητα διαγραφής δεδομένων.' },
  { q: 'Με ποια συστήματα ενσωματώνεται;', a: 'Google Calendar, Calendly, πολλά CRM systems (HubSpot, Zoho κ.α.), email και SMS providers. Custom integrations διαθέσιμες στο Premium πλάνο.' },
  { q: 'Πόσο ακριβής είναι η αναγνώριση φωνής στα ελληνικά;', a: 'Χρησιμοποιούμε state-of-the-art μοντέλα fine-tuned για ελληνική φωνή με >96% ακρίβεια σε επαγγελματικό περιβάλλον.' },
  { q: 'Πόσο κοστίζει;', a: 'Ξεκινά από €149/μήνα για το Starter. Δεν υπάρχουν setup fees. Δείτε τα πλάνα μας παραπάνω ή επικοινωνήστε για custom τιμολόγηση.' },
  { q: 'Πόσο χρόνο παίρνει το setup;', a: 'Το βασικό setup ολοκληρώνεται σε 2-3 εργάσιμες ημέρες. Το pilot πρόγραμμα περιλαμβάνει guided onboarding από την ομάδα μας.' },
  { q: 'Τι συμβαίνει όταν ο agent δεν μπορεί να απαντήσει;', a: 'Ο agent escalάρει αυτόματα στην ομάδα σας με πλήρες context της συνομιλίας, ώστε να συνεχίσουν χωρίς ο πελάτης να χρειαστεί να επαναλάβει.' },
  { q: 'Μπορώ να προσαρμόσω την προσωπικότητα και τον τόνο;', a: 'Απολύτως. Κάθε agent έχει δικό του "personality brief" — formal ή casual, ελληνικά ή πολύγλωσσα, με τον τόνο που ταιριάζει στη δική σας επιχείρηση.' },
  { q: 'Σε ποια κανάλια λειτουργεί;', a: 'Voice (εισερχόμενες/εξερχόμενες κλήσεις) και Web (chat widget) είναι live. WhatsApp, Viber, Instagram DMs έρχονται στο Q3 2026.' },
  { q: 'Τι γίνεται με τα δεδομένα των πελατών μου;', a: 'Τα δεδομένα ανήκουν αποκλειστικά σε εσάς. Δεν πωλούνται, δεν χρησιμοποιούνται για training χωρίς ρητή συγκατάθεση. Πλήρης GDPR compliance.' },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative py-28 bg-[#050a14]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="section-label mb-4 reveal">ΣΥΧΝΕΣ ΕΡΩΤΗΣΕΙΣ</p>
          <h2
            className="font-black leading-tight mb-4 reveal delay-100"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              color: '#f0f9ff',
            }}
          >
            Όσα χρειάζεται να ξέρετε.
          </h2>
          <p className="text-slate-400 reveal delay-200">
            Διαφάνεια σε SLA, ασφάλεια, ενσωματώσεις και κόστος — πριν καν ζητήσετε demo.
          </p>
        </div>

        <div className="space-y-0 reveal">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="w-full text-left py-5 flex items-center justify-between gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-medium text-white pr-4">{faq.q}</span>
                <div
                  className={`shrink-0 w-6 h-6 rounded-full border border-blue-500/30 flex items-center justify-center transition-all ${open === i ? 'bg-blue-500/20 rotate-45' : ''}`}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </button>
              {open === i && (
                <div className="pb-5 pr-10">
                  <p className="text-slate-400 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
