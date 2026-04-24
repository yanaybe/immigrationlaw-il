import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'דוד רוזנברג',
    origin: 'ארה"ב ← ישראל',
    service: 'עלייה לישראל',
    rating: 5,
    text: "הגעתי עם שאלות רבות ופחות ממעט ידע. עו\"ד פנק הסביר לי את כל התהליך בבהירות מלאה, דאג לכל המסמכים ולא השאיר אותי לבד אפילו שנייה. קיבלתי אזרחות תוך חצי שנה. מדהים.",
  },
  {
    name: 'אנה קובלנקו',
    origin: 'אוקראינה ← ישראל',
    service: 'בת זוג זרה',
    rating: 5,
    text: "לאחר שני סירובים עם עורך דין אחר, פניתי לעו\"ד פנק. הוא מיד זיהה את הבעיה בתיק שלי, בנה ערר מנומק ומפורט — ואושרנו תוך ארבעה חודשים. המשפחה שלנו שלמה.",
  },
  {
    name: 'מיכאל שן',
    origin: 'סינגפור ← ישראל',
    service: 'אשרת עבודה',
    rating: 5,
    text: "הייתי צריך אשרת עבודה בדחיפות לפרויקט היי-טק. המשרד טיפל בהכל במהירות ובמקצועיות יוצאת דופן. הכל הסתדר בתוך שלושה שבועות. ממליץ בחום.",
  },
  {
    name: 'שרה גולדשטיין',
    origin: 'דרום אפריקה ← ישראל',
    service: 'אזרחות מכוח ייחוס',
    rating: 5,
    text: "התיק שלי היה מורכב — דור שלישי עם מסמכים חסרים. עו\"ד פנק ניהל את כל המחקר, השיג את המסמכים ובנה תיק בלתי ניתן לערעור. אחרי 14 חודשים — קיבלתי אזרחות. לא יאמן.",
  },
  {
    name: 'אולגה פטרוב',
    origin: 'רוסיה ← ישראל',
    service: 'איחוד משפחות',
    rating: 5,
    text: "הבעל שלי קיבל שלושה סירובים לפני שפנינו לעו\"ד פנק. הוא הגיש ערר מבוסס ומנומק, ותוך חמישה חודשים קיבלנו אישור. הוא לא ויתר. אנחנו ביחד בזכותו.",
  },
  {
    name: 'יוסי אבידן',
    origin: 'ישראל',
    service: 'הסדרת מעמד',
    rating: 5,
    text: "בן הזוג שלי התמודד עם מעמד לא מוסדר כבר שנים. בפנייה הראשונה לעו\"ד פנק הרגשנו שמישהו סוף סוף מבין את המצב ויודע מה לעשות. תוך שנה — הכל הוסדר. תודה ענקית.",
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-gold-500 text-gold-500" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-site mx-auto px-5">
        {/* Header */}
        <div className="max-w-xl mb-14">
          <span className="section-label">מה אומרים לקוחותינו</span>
          <h2 className="font-serif text-navy-900 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.3' }}>
            אנשים אמיתיים. תוצאות אמיתיות.
          </h2>
          <p className="font-sans text-slate-600 leading-relaxed">
            כל תיק הוא סיפור אחר. כל אישור — חיים שהשתנו. הנה מה שאמרו לקוחות שעברנו איתם את הדרך.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="card flex flex-col gap-4">
              <Quote size={24} className="text-navy-100" aria-hidden="true" />
              <p className="font-sans text-slate-700 text-sm leading-relaxed flex-1">"{t.text}"</p>
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <div>
                  <p className="font-serif text-navy-900 font-semibold text-sm">{t.name}</p>
                  <p className="font-sans text-xs text-slate-400 mt-0.5">{t.origin} · {t.service}</p>
                </div>
                <Stars count={t.rating} />
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 p-6 bg-white border border-slate-200 rounded-xl max-w-md mx-auto">
          <div className="text-center">
            <p className="font-serif text-4xl font-semibold text-navy-900">5.0</p>
            <Stars count={5} />
            <p className="font-sans text-xs text-slate-400 mt-1">ממוצע דירוג</p>
          </div>
          <div className="w-px h-12 bg-slate-200 hidden sm:block" aria-hidden="true" />
          <div className="text-center">
            <p className="font-serif text-4xl font-semibold text-navy-900">500+</p>
            <p className="font-sans text-xs text-slate-400 mt-1.5">ביקורות מאומתות</p>
          </div>
        </div>
      </div>
    </section>
  );
}
