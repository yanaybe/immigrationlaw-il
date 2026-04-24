const steps = [
  {
    number: '01',
    title: 'Free Consultation',
    desc: 'Schedule a 30-minute call or meeting with our attorneys. We assess your situation, explain your legal options, and give you a clear picture of what to expect — with no obligation.',
  },
  {
    number: '02',
    title: 'Case Strategy & Documents',
    desc: 'We build a personalized legal roadmap. Our team provides a complete checklist of required documents, guides you through gathering them, and reviews everything before submission.',
  },
  {
    number: '03',
    title: 'Application & Representation',
    desc: 'We prepare, file, and manage all submissions on your behalf. We communicate directly with the Ministry of Interior and other authorities, removing bureaucratic friction entirely.',
  },
  {
    number: '04',
    title: 'Approval & Settlement',
    desc: 'Once approved, we guide you through the final steps — ID registration, first residency card, health insurance enrollment, and any follow-up legal requirements.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-navy-950 text-white">
      <div className="max-w-site mx-auto px-5">
        {/* Header */}
        <div className="max-w-xl mb-16 text-center mx-auto">
          <span className="inline-block text-gold-500 font-sans text-xs font-bold tracking-widest uppercase mb-3">
            How It Works
          </span>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.2' }}>
            From First Call to Final Approval
          </h2>
          <p className="font-sans text-blue-200 leading-relaxed">
            We've refined our process over 20 years to be efficient, transparent, and stress-free for our clients.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col gap-4 p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-gold-500/40 transition-all duration-200">
              {/* Number */}
              <div className="font-serif text-5xl font-semibold text-white/10 leading-none select-none">
                {step.number}
              </div>
              {/* Connector line (desktop only) */}
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-gold-600/40"
                  aria-hidden="true"
                />
              )}
              <h3 className="font-serif text-white text-lg font-semibold">{step.title}</h3>
              <p className="font-sans text-blue-200 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <a href="#contact" className="btn-gold text-base px-8 py-4">
            Start Your Case Today
          </a>
          <p className="font-sans text-blue-300 text-sm mt-4">
            No upfront fees. First consultation is always free.
          </p>
        </div>
      </div>
    </section>
  );
}
