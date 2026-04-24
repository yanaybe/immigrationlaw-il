import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const serviceLinks = [
  'Aliyah / Law of Return',
  'Work Visas & Permits',
  'Student Visas',
  'Family Reunification',
  'Citizenship by Descent',
  'Investor & Business Visas',
  'Permanent Residency',
  'Appeals & Deportation Defense',
];

const quickLinks = [
  { label: 'Home',         href: '#' },
  { label: 'Services',     href: '#services' },
  { label: 'About Us',     href: '#about' },
  { label: 'How It Works', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ',          href: '#faq' },
  { label: 'Contact',      href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* CTA band */}
      <div className="border-b border-white/10 py-10">
        <div className="max-w-site mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl font-semibold mb-1">Ready to Begin Your Case?</p>
            <p className="font-sans text-sm text-blue-300">Free consultation. Clear advice. No obligation.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="#contact" className="btn-gold px-6 py-3 text-sm">Get Free Consultation</a>
            <a href="tel:+97235000000" className="btn-outline-white px-6 py-3 text-sm">
              <Phone size={15} /> Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-site mx-auto px-5 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 bg-gold-600 rounded flex items-center justify-center">
              <span className="font-serif text-white text-sm font-bold">IL</span>
            </div>
            <p className="font-serif text-white font-semibold">Yashar Immigration Law</p>
          </div>
          <p className="font-sans text-blue-300 text-sm leading-relaxed mb-5">
            Israel's trusted immigration law firm since 2003. Licensed attorneys with deep expertise in every aspect of Israeli immigration.
          </p>
          <div className="flex flex-col gap-2.5 text-sm">
            <a href="tel:+97235000000" className="flex items-center gap-2 text-blue-300 hover:text-gold-400 transition-colors">
              <Phone size={13} /> +972 3-500-0000
            </a>
            <a href="mailto:info@immigrationlaw.co.il" className="flex items-center gap-2 text-blue-300 hover:text-gold-400 transition-colors">
              <Mail size={13} /> info@immigrationlaw.co.il
            </a>
            <span className="flex items-start gap-2 text-blue-300">
              <MapPin size={13} className="mt-0.5 shrink-0" />
              1 Rothschild Blvd, Tel Aviv
            </span>
            <a
              href="https://wa.me/97235000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
            >
              <MessageCircle size={13} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-sans text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Services</h4>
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
          <h4 className="font-sans text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Quick Links</h4>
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
          <h4 className="font-sans text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Office Hours</h4>
          <div className="flex flex-col gap-2.5 text-sm font-sans text-blue-300">
            <div>
              <p className="text-white font-semibold">Sunday – Thursday</p>
              <p>9:00 AM – 6:00 PM</p>
            </div>
            <div>
              <p className="text-white font-semibold">Friday</p>
              <p>9:00 AM – 1:00 PM</p>
            </div>
            <div>
              <p className="text-white font-semibold">Saturday</p>
              <p>Closed (urgent by appointment)</p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="font-sans text-xs text-blue-300 mb-1">Languages</p>
            <p className="font-sans text-sm text-white font-semibold">עברית · English · Русский</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-site mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-blue-400">
          <p>© {new Date().getFullYear()} Yashar Immigration Law. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
