import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const serviceLinks = [
  'עלייה לישראל',
  'בן/בת זוג זר/ה',
  'אזרחות ישראלית',
  'אשרות עבודה',
  'הסדרת מעמד ישיבה',
  'ייצוג מול משרד הפנים',
  'עררים והשגות',
  'אזרחות מכוח ייחוס',
];

const quickLinks = [
  { label: 'ראשי',          href: '#' },
  { label: 'שירותים',        href: '#services' },
  { label: 'אודות',          href: '#about' },
  { label: 'תהליך',          href: '#process' },
  { label: 'המלצות לקוחות',  href: '#testimonials' },
  { label: 'שאלות נפוצות',   href: '#faq' },
  { label: 'צור קשר',        href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* CTA band */}
      <div className="border-b border-white/10 py-10">
        <div className="max-w-site mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl font-semibold mb-1">מוכנים להתחיל?</p>
            <p className="font-sans text-sm text-blue-300">ייעוץ ראשוני חינמי, ברור, ללא התחייבות.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="#contact" className="btn-gold px-6 py-3 text-sm">לייעוץ חינם</a>
            <a href="tel:09-8901193" className="btn-outline-white px-6 py-3 text-sm">
              <Phone size={15} /> 09-8901193
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-site mx-auto px-5 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 bg-gold-600 rounded flex items-center justify-center shrink-0">
              <span className="font-serif text-white text-xs font-bold">דפ</span>
            </div>
            <p className="font-serif text-white font-semibold text-sm">דור פנק – משרד עורכי דין</p>
          </div>
          <p className="font-sans text-blue-300 text-sm leading-relaxed mb-5">
            משרד עורכי הדין של עו"ד דור פנק מתמחה בדיני הגירה, אזרחות ומשרד הפנים מאז 2004. ייצוג בכל הארץ.
          </p>
          <div className="flex flex-col gap-2.5 text-sm">
            <a href="tel:09-8901193" className="flex items-center gap-2 text-blue-300 hover:text-gold-400 transition-colors">
              <Phone size={13} /> 09-8901193
            </a>
            <a href="tel:054-2470924" className="flex items-center gap-2 text-blue-300 hover:text-gold-400 transition-colors">
              <Phone size={13} /> 054-2470924
            </a>
            <a href="mailto:dorpanek.law@gmail.com" className="flex items-center gap-2 text-blue-300 hover:text-gold-400 transition-colors">
              <Mail size={13} /> dorpanek.law@gmail.com
            </a>
            <span className="flex items-start gap-2 text-blue-300">
              <MapPin size={13} className="mt-0.5 shrink-0" />
              כיכר העצמאות 12א׳, קומה 4, נתניה
            </span>
            <a
              href="https://wa.me/972542470924"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
            >
              <MessageCircle size={13} /> וואטסאפ
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-sans text-xs font-bold text-white/40 uppercase tracking-widest mb-4">שירותים</h4>
          <ul className="flex flex-col gap-2">
            {serviceLinks.map(s => (
              <li key={s}>
                <a href="#services" className="font-sans text-sm text-blue-300 hover:text-gold-400 transition-colors cursor-pointer">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-sans text-xs font-bold text-white/40 uppercase tracking-widest mb-4">ניווט מהיר</h4>
          <ul className="flex flex-col gap-2">
            {quickLinks.map(l => (
              <li key={l.label}>
                <a href={l.href} className="font-sans text-sm text-blue-300 hover:text-gold-400 transition-colors cursor-pointer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-sans text-xs font-bold text-white/40 uppercase tracking-widest mb-4">שעות פעילות</h4>
          <div className="flex flex-col gap-2.5 text-sm font-sans text-blue-300">
            <div>
              <p className="text-white font-semibold">ראשון – חמישי</p>
              <p>09:00 – 18:00</p>
            </div>
            <div>
              <p className="text-white font-semibold">שישי</p>
              <p>09:00 – 13:00</p>
            </div>
            <div>
              <p className="text-white font-semibold">שבת</p>
              <p>סגור (מקרים דחופים בתיאום)</p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="font-sans text-xs text-blue-300 mb-1">שפות</p>
            <p className="font-sans text-sm text-white font-semibold">עברית · English · Русский</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-site mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-blue-400">
          <p>© {new Date().getFullYear()} דור פנק – משרד עורכי דין. כל הזכויות שמורות.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">מדיניות פרטיות</a>
            <a href="#" className="hover:text-white transition-colors">תנאי שימוש</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
