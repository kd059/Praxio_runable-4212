export default function Footer() {
  return (
    <footer className="bg-[#030810] border-t border-blue-500/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="mb-4">
              <img src="/praxio-logo.png" alt="Praxio" className="h-8 w-auto object-contain" style={{ filter: 'brightness(1.1)' }} />
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              AI Agents που απαντούν κάθε κλήση, καταλαβαίνουν το αίτημα και το μετατρέπουν σε οργανωμένο ραντεβού — 24/7.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase mb-4">Προϊόν</p>
            <div className="space-y-3">
              {['Πρόβλημα', 'Λύση', 'Πώς δουλεύει', 'Εφαρμογές', 'Τιμές'].map((l) => (
                <a key={l} href="#" className="block text-sm text-slate-500 hover:text-blue-400 transition-colors">{l}</a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase mb-4">Εταιρεία</p>
            <div className="space-y-3">
              {['Όροι', 'Απόρρητο', 'GDPR', 'Επικοινωνία'].map((l) => (
                <a key={l} href="#" className="block text-sm text-slate-500 hover:text-blue-400 transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-blue-500/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">© 2026 Praxio. Όλα τα δικαιώματα διατηρούνται.</p>
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-slate-600">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
