import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'David Rosenberg',
    origin: 'USA → Israel',
    service: 'Aliyah',
    rating: 5,
    text: "The process felt overwhelming before I found Yashar Law. Within weeks, they had a complete roadmap for my Aliyah. They handled everything — I just showed up and signed. I received my Israeli ID six months later. Truly exceptional.",
  },
  {
    name: 'Anna Kovalenko',
    origin: 'Ukraine → Israel',
    service: 'Work Visa',
    rating: 5,
    text: "My employer had tried three other firms before us. Yashar Law understood the specific visa category I needed and filed a bulletproof application. Approved on the first attempt. Professional, fast, and always reachable.",
  },
  {
    name: 'Michael Chen',
    origin: 'Singapore → Israel',
    service: 'Investor Visa',
    rating: 5,
    text: "I was establishing a tech company in Tel Aviv and needed an investor visa urgently. The team worked around the clock and had my visa approved in record time. Their knowledge of business immigration law is unmatched.",
  },
  {
    name: 'Sarah Goldstein',
    origin: 'South Africa → Israel',
    service: 'Citizenship by Descent',
    rating: 5,
    text: "My case was complicated — third-generation descent with missing documents. Adv. Yashar personally led the research. After 14 months, I received my citizenship. I cried when I got the call. Worth every cent.",
  },
  {
    name: 'Olga Petrov',
    origin: 'Russia → Israel',
    service: 'Family Reunification',
    rating: 5,
    text: "Getting my husband's visa approved seemed impossible after two rejections with another firm. Yashar Law appealed, restructured the application, and we were approved within four months. Our family is together now.",
  },
  {
    name: 'James Mwangi',
    origin: 'Kenya → Israel',
    service: 'Work Visa',
    rating: 5,
    text: "As a medical professional coming to work in Israel, I had very specific visa requirements. The team was thorough and transparent about timelines. Approved as promised. I recommend them without hesitation.",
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
  const [active, setActive] = useState(0);
  const cols = [testimonials.slice(0, 3), testimonials.slice(3, 6)];

  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-site mx-auto px-5">
        {/* Header */}
        <div className="max-w-xl mb-14">
          <span className="section-label">Client Stories</span>
          <h2 className="font-serif text-navy-900 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.2' }}>
            Real People. Real Results.
          </h2>
          <p className="font-sans text-slate-600 leading-relaxed">
            Every case is different. Every outcome matters. Here's what our clients say about working with us.
          </p>
        </div>

        {/* Testimonial grid */}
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
            <p className="font-sans text-xs text-slate-400 mt-1">Average rating</p>
          </div>
          <div className="w-px h-12 bg-slate-200 hidden sm:block" aria-hidden="true" />
          <div className="text-center">
            <p className="font-serif text-4xl font-semibold text-navy-900">500+</p>
            <p className="font-sans text-xs text-slate-400 mt-1.5">Verified reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
