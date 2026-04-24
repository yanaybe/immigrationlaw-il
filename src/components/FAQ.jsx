import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "How long does the Aliyah process take?",
    a: "Aliyah timelines vary by country of origin and documentation completeness. On average, the process takes 3-9 months from initial application to approval. With all documents prepared correctly, we have helped clients complete it in as little as 10 weeks.",
  },
  {
    q: "Can I apply for Israeli citizenship if I am not Jewish?",
    a: "Yes, in certain cases. Options include citizenship through naturalization (after 3+ years of permanent residency), marriage to an Israeli citizen, or citizenship by descent. We assess eligibility during the free consultation.",
  },
  {
    q: "My visa was refused. Can you help with an appeal?",
    a: "Absolutely. We specialize in immigration appeals and have a strong track record overturning Ministry of Interior decisions. The key is a well-structured legal argument filed within the appeal window — we act fast to protect your rights.",
  },
  {
    q: "Do I need to be in Israel to use your services?",
    a: "No. We work with clients worldwide via phone, email, and video call. Many of our clients complete their entire case remotely until arrival in Israel.",
  },
  {
    q: "What documents do I need to start?",
    a: "It depends on the visa type, but most applications require: valid passport, birth certificate, proof of Jewish lineage (for Aliyah), employment/financial documents, and police clearance. We provide a customized checklist after the consultation.",
  },
  {
    q: "How much does it cost?",
    a: "Fees vary by case complexity and service type. We quote fixed fees after the initial consultation so you always know what to expect — no surprise invoices. Government filing fees are separate and charged at cost.",
  },
  {
    q: "Can you help my whole family immigrate together?",
    a: "Yes. We handle family immigration as a unit, coordinating timelines so everyone arrives together. This includes spouses, children, and in some cases dependent parents.",
  },
  {
    q: "Is the first consultation really free?",
    a: "Yes, always. The first 30-minute consultation is free, with no obligation. We use it to understand your situation and tell you honestly whether we can help and what the realistic outcome looks like.",
  },
];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full text-left flex items-start justify-between gap-4 py-5 cursor-pointer group"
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
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-site mx-auto px-5">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <span className="section-label">FAQ</span>
            <h2 className="font-serif text-navy-900 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.2' }}>
              Answers to Common Questions
            </h2>
            <p className="font-sans text-slate-600 leading-relaxed mb-6">
              Immigration law is complex and every case is different. These are the questions we hear most often.
            </p>
            <a href="#contact" className="btn-primary">
              Ask Your Question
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
