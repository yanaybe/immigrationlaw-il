import {
  Star, Briefcase, Users, Shield, Globe, FileText, Home, Scale
} from 'lucide-react';

const services = [
  {
    icon: Star,
    title: "עלייה לישראל",
    desc: "ליווי מלא בתהליך העלייה על פי חוק השבות — מבדיקת זכאות ועד קבלת תעודת עולה ואזרחות ישראלית.",
    tag: "הנדרש ביותר",
  },
  {
    icon: Users,
    title: "בן/בת זוג זר/ה",
    desc: "ייצוג וטיפול באשרות ורישיונות ישיבה לבני ובנות זוג זרים של אזרחים ישראלים, כולל הליך הדרגתי לקראת קבע.",
  },
  {
    icon: Globe,
    title: "אזרחות ישראלית",
    desc: "הגשת בקשות לאזרחות בדרך של התאזרחות, אזרחות על פי חוק השבות, ואזרחות לילדים וצאצאים.",
  },
  {
    icon: Briefcase,
    title: "אשרות עבודה",
    desc: "טיפול בכל סוגי אשרות העבודה לעובדים זרים — מומחים, מטפלים, עובדי בניין, חקלאות ועוד.",
  },
  {
    icon: Home,
    title: "הסדרת מעמד ישיבה",
    desc: "ייצוג והגשת בקשות לרישיונות ישיבה מסוגים שונים — זמניים, קבועים ומיוחדים — מול משרד הפנים.",
  },
  {
    icon: Scale,
    title: "ייצוג מול משרד הפנים",
    desc: "ייצוג בכל לשכות משרד הפנים ברחבי הארץ — בדיונים, פגישות ובירוקרטיה. לא תתמודדו לבד.",
  },
  {
    icon: Shield,
    title: "עררים והשגות",
    desc: "הגשת עררים על החלטות שליליות של משרד הפנים — סירוב אשרה, ביטול מעמד, צו גירוש ועוד.",
    tag: "מקרים דחופים",
  },
  {
    icon: FileText,
    title: "אזרחות מכוח ייחוס",
    desc: "בדיקת זכאות ייחוס לאזרחות ישראלית דרך הורים או סבים. איסוף מסמכים, הוכחת קשר ועד הגשה.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-warm-100">
      <div className="max-w-site mx-auto px-5">
        {/* Header */}
        <div className="max-w-xl mb-14">
          <span className="section-label">תחומי התמחות</span>
          <h2 className="font-serif text-navy-900 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.3' }}>
            ייצוג משפטי מלא בכל ענייני ההגירה לישראל
          </h2>
          <p className="font-sans text-stone-600 leading-relaxed">
            ממועד הפנייה הראשונה ועד קבלת המעמד הסופי — אנו מטפלים בכל שלב עבורכם, מקצועית ואישית.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="card relative flex flex-col gap-4 group cursor-default">
                {s.tag && (
                  <span className="absolute top-4 left-4 text-[10px] font-bold font-sans tracking-widest uppercase px-2 py-0.5 rounded bg-gold-600/10 text-gold-700 border border-gold-500/30">
                    {s.tag}
                  </span>
                )}
                <div className="w-10 h-10 rounded-lg bg-navy-50 flex items-center justify-center group-hover:bg-navy-800 transition-colors duration-200">
                  <Icon size={20} className="text-navy-800 group-hover:text-white transition-colors duration-200" />
                </div>
                <h3 className="font-serif text-navy-900 text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="font-sans text-stone-500 text-sm leading-relaxed flex-1">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="font-sans text-stone-600 mb-4">לא בטוחים איזה שירות מתאים לכם?</p>
          <a href="#contact" className="btn-primary">
            לבדיקת הזכאות שלכם — חינם
          </a>
        </div>
      </div>
    </section>
  );
}
