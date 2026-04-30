export default function IndustriesBar() {
  const industries = ['Ξενοδοχεία', 'Εστιατόρια', 'Ιατρεία', 'Δικηγορικά γραφεία', 'Wellness', 'Beach Bars', 'Εργαστήρια'];

  return (
    <div className="bg-[#070d1a] border-y border-blue-500/10 py-4 overflow-hidden relative">
      <div className="section-label text-center mb-3 reveal">ΣΧΕΔΙΑΣΜΈΝΟ ΓΙΑ ΕΠΙΧΕΙΡΗΣΕΙΣ ΠΟΥ ΔΕΝ ΜΠΟΡΟΥΝ ΝΑ ΧΑΝΟΥΝ ΚΛΗΣΗ</div>
      <div className="flex items-center justify-center flex-wrap gap-3 px-6 reveal delay-100">
        {industries.map((name) => (
          <span
            key={name}
            className="px-4 py-1.5 rounded-full text-sm text-slate-400 border border-blue-500/15 hover:border-blue-400/40 hover:text-blue-300 transition-all cursor-default"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
