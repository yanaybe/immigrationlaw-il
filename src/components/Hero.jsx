import { Phone, MessageCircle, ArrowRight, CheckCircle } from 'lucide-react';

const trusts = [
  '20+ Years of Experience',
  'Thousands of Successful Cases',
  'Licensed by the Israeli Bar',
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-950">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1564069114551-7a949d6f388c?w=1600&q=80&auto=format')`,
        }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(15,30,74,0.97) 0%, rgba(30,58,138,0.85) 60%, rgba(15,30,74,0.92) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gold-600" aria-hidden="true" />

      <div className="relative z-10 max-w-site mx-auto px-5 py-32 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/30 bg-gold-600/10 mb-8 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            <span className="font-sans text-xs text-gold-400 tracking-widest uppercase font-bold">
              Trusted Since 2003 · Tel Aviv, Israel
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-white mb-6 animate-fade-up" style={{ fontSize: 'clamp(2.4rem, 5.5vw, 3.75rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}>
            Your Path to Israeli Citizenship &amp; Residency — Done Right
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-blue-200 text-lg leading-relaxed mb-8 max-w-2xl animate-fade-up delay-100">
            Whether you're making Aliyah, applying for a work visa, or navigating complex residency requirements — we handle every legal step so you can focus on your future.
          </p>

          {/* Trust bullets */}
          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-10 animate-fade-up delay-200">
            {trusts.map(t => (
              <li key={t} className="flex items-center gap-2 font-sans text-sm text-blue-100">
                <CheckCircle size={15} className="text-gold-500 shrink-0" />
                {t}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-300">
            <a href="#contact" className="btn-gold text-base px-8 py-4">
              Get a Free Consultation
              <ArrowRight size={17} />
            </a>
            <a href="tel:+97235000000" className="btn-outline-white text-base px-8 py-4">
              <Phone size={17} />
              Call Now
            </a>
            <a
              href="https://wa.me/97235000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded border-2 border-green-500 text-green-400 font-sans font-bold text-base tracking-wide transition-all duration-200 hover:bg-green-500 hover:text-white cursor-pointer whitespace-nowrap"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-500">
        <span className="font-sans text-xs text-blue-300 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-400 to-transparent" />
      </div>
    </section>
  );
}
