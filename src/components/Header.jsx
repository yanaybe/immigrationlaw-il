import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Process',  href: '#process' },
  { label: 'FAQ',      href: '#faq' },
  { label: 'Contact',  href: '#contact' },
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
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-site mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 cursor-pointer" onClick={close}>
          <div className="w-8 h-8 bg-navy-800 rounded flex items-center justify-center">
            <span className="font-serif text-white text-sm font-bold">IL</span>
          </div>
          <div>
            <p className={`font-serif font-semibold leading-tight transition-colors ${scrolled ? 'text-navy-900' : 'text-white'}`}>
              Yashar Immigration Law
            </p>
            <p className={`text-xs tracking-wider transition-colors ${scrolled ? 'text-slate-500' : 'text-blue-200'}`}>
              ISRAELI IMMIGRATION ATTORNEYS
            </p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`font-sans text-sm font-bold tracking-wide transition-colors hover:text-gold-600 ${
                scrolled ? 'text-slate-700' : 'text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+97235000000"
            className={`flex items-center gap-2 font-sans text-sm font-bold tracking-wide transition-colors hover:text-gold-500 ${
              scrolled ? 'text-navy-800' : 'text-white'
            }`}
          >
            <Phone size={15} />
            +972 3-500-0000
          </a>
          <a href="#contact" className="btn-gold text-xs px-5 py-2.5">
            Free Consultation
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className={`md:hidden p-2 transition-colors cursor-pointer ${scrolled ? 'text-navy-800' : 'text-white'}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle navigation"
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
                className="font-sans text-sm font-bold text-slate-700 py-3 border-b border-slate-100 hover:text-navy-800 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a href="tel:+97235000000" className="btn-outline w-full justify-center">
                <Phone size={15} /> +972 3-500-0000
              </a>
              <a href="#contact" onClick={close} className="btn-gold w-full justify-center">
                Free Consultation
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
