import {
  Star, Briefcase, GraduationCap, Users, Building2, Shield, Globe, FileText
} from 'lucide-react';

const services = [
  {
    icon: Star,
    title: "Aliyah & Law of Return",
    desc: "Complete legal guidance for Jewish immigration to Israel — from eligibility assessment to final citizenship approval. We've helped thousands make a smooth, confident transition.",
    tag: "Most Requested",
  },
  {
    icon: Briefcase,
    title: "Work Visas & Permits",
    desc: "Employment visas for skilled workers, specialists, and executives. We negotiate with employers and government bodies to secure your right to work in Israel.",
  },
  {
    icon: GraduationCap,
    title: "Student Visas",
    desc: "Study in Israel with full legal protection. We handle your student visa application and ensure compliance throughout your academic program.",
  },
  {
    icon: Users,
    title: "Family Reunification",
    desc: "Bring your loved ones to Israel. We manage spousal, parental, and dependent visa applications with care and precision.",
  },
  {
    icon: Globe,
    title: "Citizenship by Descent",
    desc: "Claim the citizenship you're entitled to. We trace lineage, gather documentation, and build an airtight case for citizenship by ancestry.",
  },
  {
    icon: Building2,
    title: "Investor & Business Visas",
    desc: "For entrepreneurs and investors looking to establish or expand a business in Israel. We structure your visa to match your business model.",
  },
  {
    icon: Shield,
    title: "Permanent Residency",
    desc: "Achieve long-term stability in Israel. Our team guides you through the permanent residency process, including renewal and upgrade paths.",
  },
  {
    icon: FileText,
    title: "Appeals & Deportation Defense",
    desc: "Facing a visa refusal or deportation order? We mount strong legal appeals and represent you before immigration authorities and courts.",
    tag: "Urgent Cases",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-site mx-auto px-5">
        {/* Header */}
        <div className="max-w-xl mb-14">
          <span className="section-label">What We Do</span>
          <h2 className="font-serif text-navy-900 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.2' }}>
            Full-Spectrum Israeli Immigration Legal Services
          </h2>
          <p className="font-sans text-slate-600 leading-relaxed">
            From your first application to your final approval — we provide expert legal representation at every stage of the immigration process.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="card relative flex flex-col gap-4 group cursor-default">
                {s.tag && (
                  <span className="absolute top-4 right-4 text-[10px] font-bold font-sans tracking-widest uppercase px-2 py-0.5 rounded bg-gold-600/10 text-gold-700 border border-gold-500/30">
                    {s.tag}
                  </span>
                )}
                <div className="w-10 h-10 rounded-lg bg-navy-50 flex items-center justify-center group-hover:bg-navy-800 transition-colors duration-200">
                  <Icon size={20} className="text-navy-800 group-hover:text-white transition-colors duration-200" />
                </div>
                <h3 className="font-serif text-navy-900 text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="font-sans text-slate-500 text-sm leading-relaxed flex-1">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="font-sans text-slate-600 mb-4">Not sure which service applies to you?</p>
          <a href="#contact" className="btn-primary">
            Book a Free Case Evaluation
          </a>
        </div>
      </div>
    </section>
  );
}
