const steps = [
  {
    number: '01',
    title: 'ייעוץ ראשוני חינם',
    desc: 'שיחה עם עו"ד דור פנק לבדיקת המצב שלכם, ניתוח האפשרויות המשפטיות, והצגת תמונה ברורה של הצפי — ללא עלות וללא התחייבות.',
  },
  {
    number: '02',
    title: 'אסטרטגיה ואיסוף מסמכים',
    desc: 'בניית תכנית פעולה מותאמת אישית. אנו מעניקים רשימת מסמכים מדויקת, מסייעים באיסוף ובאימות, ובודקים הכל לפני הגשה.',
  },
  {
    number: '03',
    title: 'הגשה וייצוג',
    desc: 'אנו מגישים את הבקשה, מנהלים את כל ההתכתבות מול משרד הפנים, ומייצגים אתכם בדיונים — בכל הלשכות ובכל הארץ.',
  },
  {
    number: '04',
    title: 'אישור והשלמת התהליך',
    desc: 'לאחר קבלת האישור, אנו מלווים אתכם בשלבים האחרונים — רישום, קבלת תעודות, וכל מה שצריך עד להשלמת המעמד.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-navy-950 text-white">
      <div className="max-w-site mx-auto px-5">
        {/* Header */}
        <div className="max-w-xl mb-16 text-center mx-auto">
          <span className="inline-block text-gold-500 font-sans text-xs font-bold tracking-widest uppercase mb-3">
            איך עובד התהליך
          </span>
          <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.3' }}>
            מהפנייה הראשונה עד לאישור הסופי
          </h2>
          <p className="font-sans text-blue-200 leading-relaxed">
            תהליך מובנה, שקוף ומנוסה — כך אנו עובדים כבר למעלה מ-20 שנה.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col gap-4 p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-gold-500/40 transition-all duration-200">
              <div className="font-serif text-5xl font-semibold text-white/10 leading-none select-none">
                {step.number}
              </div>
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-10 -left-3 w-6 h-px bg-gold-600/40"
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
            התחילו את התיק שלכם היום
          </a>
          <p className="font-sans text-blue-300 text-sm mt-4">
            הייעוץ הראשוני חינמי תמיד. ללא התחייבות.
          </p>
        </div>
      </div>
    </section>
  );
}
