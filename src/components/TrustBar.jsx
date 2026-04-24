import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 20,    suffix: '+', label: 'Years of Practice' },
  { value: 3000,  suffix: '+', label: 'Cases Resolved' },
  { value: 40,    suffix: '+', label: 'Countries Served' },
  { value: 98,    suffix: '%', label: 'Client Satisfaction' },
];

function CountUp({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 50;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-serif text-4xl font-semibold text-navy-800">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-slate-100 py-14">
      <div className="max-w-site mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-1.5">
              <CountUp target={s.value} suffix={s.suffix} />
              <p className="font-sans text-sm text-slate-500 tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
