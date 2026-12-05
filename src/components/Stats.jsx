import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

const STATS = [
  { value: 1200, suffix: '+', label: '學員完成 AI Lesson' },
  { value: 98, suffix: '%', label: '學員滿意度' },
  { value: 30, suffix: '+', label: '合作中小企團隊' },
  { value: 4.9, decimals: 1, suffix: '', label: '平均課程評分（滿分 5）' },
];

function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return undefined;
    }

    let frame;
    const startCounting = () => {
      const duration = 1500;
      const startedAt = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(value * eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          startCounting();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-labelledby="stats-title" className="bg-mist py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="stats-title" className="sr-only">
          成果數據
        </h2>
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 rounded-3xl border border-primary/10 bg-white px-6 py-10 shadow-soft sm:px-10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2 text-center lg:text-left">
                <dt className="text-sm font-medium leading-snug text-primary/70">{stat.label}</dt>
                <dd className="font-heading text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
                  <Counter
                    value={stat.value}
                    decimals={stat.decimals ?? 0}
                    suffix={stat.suffix}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
