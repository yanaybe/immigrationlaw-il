import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'שירותים',    href: '#services' },
  { label: 'אודות',      href: '#about' },
  { label: 'תהליך',      href: '#process' },
  { label: 'שאלות נפוצות', href: '#faq' },
  { label: 'צור קשר',    href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-site mx-auto px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center cursor-pointer" onClick={close}>
          {/* Logo always on navy bg so white logo is visible on both transparent and white header */}
          <div className="bg-navy-800 rounded-lg px-3 py-2 flex items-center justify-center">
            <img
              src="/logo_site.png"
              alt="דור פנק משרד עורכי דין"
              className="h-10 w-auto object-contain"
              style={{ maxWidth: '180px' }}
            />
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`font-sans text-base font-semibold tracking-wide transition-colors hover:text-gold-600 ${
                scrolled ? 'text-stone-700' : 'text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:09-8901193"
            className={`flex items-center gap-2 font-sans text-base font-semibold tracking-wide transition-colors hover:text-gold-500 ${
              scrolled ? 'text-navy-800' : 'text-white'
            }`}
          >
            <Phone size={16} />
            09-8901193
          </a>
          <a href="#contact" className="btn-gold px-6 py-3 text-sm">
            ייעוץ ראשוני חינם
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 transition-colors cursor-pointer ${scrolled ? 'text-navy-800' : 'text-white'}`}
          onClick={() => setOpen(o => !o)}
          aria-label="פתח תפריט"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl animate-fade-in">
          <nav className="max-w-site mx-auto px-5 py-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="font-sans text-sm font-bold text-slate-700 py-3 border-b border-slate-100 hover:text-navy-800 cursor-pointer text-right"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a href="tel:09-8901193" className="btn-outline w-full justify-center">
                <Phone size={15} /> 09-8901193
              </a>
              <a href="#contact" onClick={close} className="btn-gold w-full justify-center">
                ייעוץ ראשוני חינם
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
