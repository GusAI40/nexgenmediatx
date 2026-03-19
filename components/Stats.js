'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 10, suffix: '+', label: 'Years of Experience', description: 'Trusted DFW production partners' },
  { value: 300, suffix: '+', label: 'Projects Delivered', description: 'Across every major market' },
  { value: 400, suffix: '+', label: 'Happy Clients', description: 'Brands that came back again' },
  { value: 100, suffix: '%', label: 'Satisfaction Rate', description: 'Because we don\'t ship until it\'s perfect' },
  { value: 5, suffix: '★', label: 'Google Rating', description: 'Verified 5-star reviews' },
];

function useCountUp(target, duration = 1500, started = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);

  return count;
}

function StatItem({ stat, started }) {
  const count = useCountUp(stat.value, 1500, started);
  return (
    <div className="flex flex-col items-center text-center px-6 py-8 group">
      <div className="flex items-end gap-1 mb-2">
        <span className="text-5xl md:text-6xl font-bold text-[#F5F5F0] tabular-nums">
          {count}
        </span>
        <span className="text-3xl md:text-4xl font-bold text-[#F5A623] mb-1">
          {stat.suffix}
        </span>
      </div>
      <p className="text-sm font-semibold text-[#F5F5F0] mb-1">{stat.label}</p>
      <p className="text-xs text-[#8A8A8A] max-w-[140px] leading-relaxed">{stat.description}</p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-16 border-y border-[#2A2A2A] bg-[#111111]">
      {/* Subtle accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F5A623]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-[#2A2A2A]">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} started={started} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F5A623]/30 to-transparent" />
    </section>
  );
}
