import { CheckCircle, Award, Scale } from 'lucide-react';

const credentials = [
  'Licensed member, Israel Bar Association',
  'Certified immigration law specialist',
  'Former consultant to the Ministry of Interior',
  'Fluent in Hebrew, English, and Russian',
  'Regular speaker at immigration law seminars',
];

const logos = [
  { name: 'Israel Bar Association', abbr: 'IBA' },
  { name: 'Tel Aviv District Court', abbr: 'TA Court' },
  { name: 'Ministry of Interior', abbr: 'MOI' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-site mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image / portrait column */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0 bg-navy-50">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&q=80&auto=format"
                alt="Attorney Nir Yashar, senior immigration lawyer"
                className="w-full h-full object-cover object-top"
                loading="lazy"
                width="480"
                height="600"
              />
            </div>
            {/* Floating credential badge */}
            <div className="absolute -bottom-4 -right-4 lg:-right-8 bg-white border border-slate-200 rounded-xl shadow-xl p-4 flex items-center gap-3 max-w-[220px]">
              <div className="w-10 h-10 rounded-full bg-gold-600/10 flex items-center justify-center shrink-0">
                <Award size={20} className="text-gold-600" />
              </div>
              <div>
                <p className="font-sans text-xs text-slate-500 leading-tight">Ranked</p>
                <p className="font-serif text-navy-900 text-sm font-semibold leading-tight">Top Immigration Attorney</p>
                <p className="font-sans text-xs text-slate-400">Israel Bar, 2023</p>
              </div>
            </div>
            {/* Gold accent */}
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-navy-800 opacity-10" aria-hidden="true" />
          </div>

          {/* Content column */}
          <div>
            <span className="section-label">About the Firm</span>
            <h2 className="font-serif text-navy-900 mb-5" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.2' }}>
              Two Decades of Navigating Israel's Immigration System
            </h2>
            <p className="font-sans text-slate-600 leading-relaxed mb-5">
              Adv. Nir Yashar founded the firm in 2003 with one mission: to make the Israeli immigration process transparent, predictable, and human. Since then, we've helped thousands of individuals and families from over 40 countries establish their lives in Israel — legally, confidently, and permanently.
            </p>
            <p className="font-sans text-slate-600 leading-relaxed mb-8">
              We don't process applications in bulk. Every client receives a tailored legal strategy, direct access to their attorney, and honest timelines. When you work with us, you're never left guessing.
            </p>

            {/* Credentials */}
            <ul className="flex flex-col gap-3 mb-8">
              {credentials.map(c => (
                <li key={c} className="flex items-start gap-3 font-sans text-sm text-slate-700">
                  <CheckCircle size={16} className="text-gold-600 mt-0.5 shrink-0" />
                  {c}
                </li>
              ))}
            </ul>

            {/* Associated logos */}
            <div className="border-t border-slate-100 pt-6">
              <p className="font-sans text-xs text-slate-400 uppercase tracking-widest mb-4">Licensed & Recognized By</p>
              <div className="flex flex-wrap gap-3">
                {logos.map(l => (
                  <div key={l.name} className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg bg-slate-50">
                    <Scale size={13} className="text-navy-600" />
                    <span className="font-sans text-xs font-bold text-navy-800 tracking-wide">{l.abbr}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <a href="#contact" className="btn-primary">
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
