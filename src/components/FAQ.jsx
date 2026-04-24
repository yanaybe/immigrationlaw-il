import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "כמה זמן לוקח תהליך העלייה לישראל?",
    a: "תהליך העלייה תלוי במדינת המוצא ובשלמות המסמכים. בממוצע, התהליך אורך בין 3 ל-9 חודשים. עם מסמכים מוכנים כהלכה, הצלחנו לסיים תהליכים תוך 10 שבועות.",
  },
  {
    q: "האם בן/בת הזוג הזר/ה שלי יכול לקבל מעמד בישראל?",
    a: "כן. בני ובנות זוג של אזרחים ישראלים זכאים להגיש בקשה לרישיון ישיבה בדרך של הדרגה — מרישיון זמני לרישיון ארעי ועד לקבע. אנו מלווים את התהליך מתחילתו ועד סופו.",
  },
  {
    q: "קיבלתי סירוב ממשרד הפנים — האם עדיין ניתן להגיש ערר?",
    a: "בהחלט. אנו מתמחים בעררים על החלטות שליליות של משרד הפנים. הצלחנו להפוך סירובים רבים לאישורים — העיקר הוא לפעול מהר ולהגיש ערר מנומק ומבוסס.",
  },
  {
    q: "האם אני יכול להסדיר את הבקשה מחוץ לישראל?",
    a: "כן. אנו עובדים עם לקוחות ברחבי העולם דרך טלפון, דואר אלקטרוני ווידאו קול. רוב התיקים ניתנים לטיפול מרחוק עד לשלב ההגעה לישראל.",
  },
  {
    q: "אילו מסמכים אני צריך כדי להתחיל?",
    a: "הרשימה תלויה בסוג הבקשה, אך לרוב נדרשים: דרכון בתוקף, תעודת לידה, אסמכתאות לזכאות (מוצא יהודי לעלייה, קשר לאזרח ישראלי לאיחוד משפחות), תיעוד פלילי ועוד. לאחר הייעוץ נעניק לכם רשימה מדויקת.",
  },
  {
    q: "כמה עולה הטיפול?",
    a: "שכר הטרחה תלוי בסוג התיק ומורכבותו. אנו מציגים הצעת מחיר ברורה לאחר הייעוץ הראשוני — אין הפתעות. אגרות ממשלתיות מחויבות בנפרד בעלות בפועל.",
  },
  {
    q: "האם ניתן להגיש בקשה עבור כל המשפחה יחד?",
    a: "כן. אנו מטפלים בהגירה משפחתית כיחידה אחת, ומתאמים לוחות זמנים כך שהמשפחה תגיע ותקבל מעמד יחד — כולל בני זוג, ילדים, ולעיתים הורים תלויים.",
  },
  {
    q: "מה ניתן להסדיר בייעוץ הראשוני?",
    a: "בשיחה הראשונה (30 דקות, ללא עלות) אנו בוחנים את מצבכם, מסבירים את האפשרויות הקיימות, ומעריכים סיכויים ולוחות זמנים ריאליים. זהו הבסיס להחלטה מושכלת.",
  },
];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-right flex items-start justify-between gap-4 py-5 cursor-pointer group"
        aria-expanded={open}
      >
        <span className="font-serif text-navy-900 font-semibold text-base group-hover:text-navy-700 transition-colors">
          {item.q}
        </span>
        <ChevronDown
          size={18}
          className={`text-slate-400 shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="pb-5 animate-fade-in">
          <p className="font-sans text-slate-600 text-sm leading-relaxed">{item.a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-warm-50">
      <div className="max-w-site mx-auto px-5">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <span className="section-label">שאלות נפוצות</span>
            <h2 className="font-serif text-navy-900 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.3' }}>
              תשובות לשאלות הנפוצות
            </h2>
            <p className="font-sans text-stone-600 leading-relaxed mb-6">
              דיני ההגירה מורכבים וכל מקרה שונה. אלו השאלות שאנו שומעים הכי הרבה.
            </p>
            <a href="#contact" className="btn-primary">
              שאלו אותנו ישירות
            </a>
          </div>

          {/* Right */}
          <div>
            {faqs.map((item, i) => (
              <FAQItem key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
