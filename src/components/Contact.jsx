import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle } from 'lucide-react';

const services = [
  'Aliyah / Law of Return',
  'Work Visa',
  'Student Visa',
  'Family Reunification',
  'Citizenship by Descent',
  'Investor / Business Visa',
  'Permanent Residency',
  'Appeal / Deportation Defense',
  'Other',
];

const contactInfo = [
  { icon: Phone,   label: 'Phone',    value: '+972 3-500-0000', href: 'tel:+97235000000' },
  { icon: Mail,    label: 'Email',    value: 'info@immigrationlaw.co.il', href: 'mailto:info@immigrationlaw.co.il' },
  { icon: MapPin,  label: 'Office',   value: '1 Rothschild Blvd, Tel Aviv 6408000' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '', message: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.service)      e.service = 'Please select a service';
    return e;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(err => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-site mx-auto px-5">
        <div className="grid lg:grid-cols-[5fr_7fr] gap-12 items-start">
          {/* Left panel */}
          <div>
            <span className="section-label">Get in Touch</span>
            <h2 className="font-serif text-navy-900 mb-4" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: '1.2' }}>
              Start With a Free Consultation
            </h2>
            <p className="font-sans text-slate-600 leading-relaxed mb-8">
              Complete the form and an attorney will contact you within 24 hours. No charge, no pressure — just clear, expert legal advice.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-4 mb-8">
              {contactInfo.map(c => {
                const Icon = c.icon;
                const inner = (
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="font-sans text-xs text-slate-400 uppercase tracking-widest">{c.label}</p>
                      <p className="font-sans text-sm font-bold text-navy-900">{c.value}</p>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} className="hover:opacity-80 transition-opacity cursor-pointer">
                    {inner}
                  </a>
                ) : (
                  <div key={c.label}>{inner}</div>
                );
              })}
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/97235000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg border-2 border-green-500 text-green-700 font-sans font-bold text-sm transition-all duration-200 hover:bg-green-50 cursor-pointer"
            >
              <MessageCircle size={17} className="text-green-600" />
              Chat on WhatsApp
            </a>

            {/* Office hours */}
            <div className="mt-8 p-4 bg-white border border-slate-200 rounded-xl">
              <p className="font-sans text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Office Hours</p>
              <p className="font-sans text-sm text-slate-700">Sun–Thu: 9:00 AM – 6:00 PM</p>
              <p className="font-sans text-sm text-slate-700">Friday: 9:00 AM – 1:00 PM</p>
              <p className="font-sans text-xs text-slate-400 mt-1">Urgent cases: by appointment on weekends</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center gap-4 py-12">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="font-serif text-navy-900 text-2xl font-semibold">Thank You</h3>
                <p className="font-sans text-slate-600 max-w-sm leading-relaxed">
                  Your request has been received. An attorney will contact you within 24 hours — usually sooner.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }}
                  className="btn-outline mt-4"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-serif text-navy-900 text-xl font-semibold mb-6">Free Case Evaluation</h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <Field label="Full Name" required error={errors.name}>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputCls(errors.name)}
                    />
                  </Field>
                  <Field label="Email Address" required error={errors.email}>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={inputCls(errors.email)}
                    />
                  </Field>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <Field label="Phone (optional)">
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className={inputCls()}
                    />
                  </Field>
                  <Field label="Service Needed" required error={errors.service}>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={inputCls(errors.service)}
                    >
                      <option value="">Select a service...</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Field>
                </div>

                <Field label="Your Situation" className="mb-6">
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your immigration situation and what you need help with..."
                    className={`${inputCls()} resize-none`}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full text-base py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send size={16} />
                      Request Free Consultation
                    </>
                  )}
                </button>

                <p className="font-sans text-xs text-slate-400 text-center mt-4">
                  We respond within 24 hours. Your information is 100% confidential.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, required, error, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="font-sans text-xs font-bold text-slate-600 uppercase tracking-wider">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="font-sans text-xs text-red-600" role="alert" aria-live="polite">{error}</p>
      )}
    </div>
  );
}

const inputCls = (error) =>
  `w-full px-3.5 py-3 rounded-lg border font-sans text-sm text-slate-800 bg-slate-50 placeholder:text-slate-400 transition-colors duration-150 outline-none focus:bg-white focus:border-navy-600 focus:ring-1 focus:ring-navy-600 ${
    error ? 'border-red-400 bg-red-50' : 'border-slate-200'
  }`;
