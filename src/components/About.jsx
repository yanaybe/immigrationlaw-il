import { CheckCircle, Award, Scale } from 'lucide-react';

const credentials = [
  'חבר לשכת עורכי הדין בישראל מאז 2002',
  'תואר שני במשפטים (LL.M) מאוניברסיטת בר אילן, התמחות בזכויות אדם והגירה',
  'יו"ר משותף, ועדת הגירה ומעמד תושבים זרים — לשכת עורכי הדין מחוז מרכז',
  'עוסק בהגירה לישראל וייצוג מול משרד הפנים מאז 2004',
  'ייצוג בכל לשכות משרד הפנים ברחבי ישראל',
  'שליטה בעברית, אנגלית ורוסית',
];

const logos = [
  { name: 'לשכת עורכי הדין', abbr: 'לשכת עוה"ד' },
  { name: 'מחוז מרכז', abbr: 'מחוז מרכז' },
  { name: 'אוניברסיטת בר אילן', abbr: 'בר אילן' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-warm-50">
      <div className="max-w-site mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <div className="relative order-last lg:order-first">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0 bg-navy-50">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&q=80&auto=format"
                alt="עו&quot;ד דור פנק, מומחה בדיני הגירה"
                className="w-full h-full object-cover object-top"
                loading="lazy"
                width="480"
                height="600"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 lg:-left-8 bg-white border border-warm-200 rounded-xl shadow-xl p-4 flex items-center gap-3 max-w-[230px]">
              <div className="w-10 h-10 rounded-full bg-gold-600/10 flex items-center justify-center shrink-0">
                <Award size={20} className="text-gold-600" />
              </div>
              <div>
                <p className="font-sans text-xs text-slate-500 leading-tight">מדורג בין</p>
                <p className="font-serif text-navy-900 text-sm font-semibold leading-tight">עורכי הדין המובילים</p>
                <p className="font-sans text-xs text-slate-400">בהגירה לישראל</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-navy-800 opacity-10" aria-hidden="true" />
          </div>

          {/* Content column */}
          <div>
            <span className="section-label">אודות המשרד</span>
            <h2 className="font-serif text-navy-900 mb-5" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.3' }}>
              מעל 20 שנה של מומחיות בדיני הגירה ומשרד הפנים
            </h2>
            <p className="font-sans text-stone-600 leading-relaxed mb-5">
              עו"ד דור פנק הוא אחד המומחים הבולטים בישראל בתחום דיני ההגירה וייצוג מול משרד הפנים. מאז 2004, המשרד מלווה אלפי לקוחות — יחידים, זוגות ומשפחות — בתהליך ההסדרה של מעמדם בישראל.
            </p>
            <p className="font-sans text-stone-600 leading-relaxed mb-8">
              כיו"ר משותף של ועדת ההגירה ומעמד תושבים זרים בלשכת עורכי הדין מחוז מרכז, עו"ד פנק פועל גם לעיצוב המדיניות בתחום — ומביא ידע מעמיק ועדכני לכל תיק ותיק. כל לקוח מקבל ייצוג אישי ואסטרטגיה משפטית מותאמת.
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

            {/* Logos */}
            <div className="border-t border-warm-200 pt-6">
              <p className="font-sans text-xs text-slate-400 uppercase tracking-widest mb-4">חברות והסמכות</p>
              <div className="flex flex-wrap gap-3">
                {logos.map(l => (
                  <div key={l.name} className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg bg-warm-100">
                    <Scale size={13} className="text-navy-600" />
                    <span className="font-sans text-xs font-bold text-navy-800 tracking-wide">{l.abbr}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <a href="#contact" className="btn-primary">
                לתיאום פגישת ייעוץ
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
