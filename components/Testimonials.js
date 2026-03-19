'use client';

import { useRef, useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'NexGen Media brought our brand to life. The video was stunning, professional, and exactly what we envisioned.',
    author: 'Daniel J.',
    location: 'Dallas, TX',
    rating: 5,
    source: 'Google',
  },
  {
    quote:
      'Nextgen Media captured our brand perfectly. The video quality and storytelling exceeded expectations. Truly professional!',
    author: 'Lina A.',
    location: 'DFW Area',
    rating: 5,
    source: 'Google',
  },
  {
    quote:
      'Their creative direction was spot on. Our campaign visuals turned out stunning — polished, modern, and right on brand.',
    author: 'Lina A.',
    location: 'DFW Area',
    rating: 5,
    source: 'Google',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            Client Love
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F0]">
            What Clients Are <span className="italic text-[#F5A623]">Saying</span>
          </h2>
          <p className="mt-4 text-[#8A8A8A] max-w-lg mx-auto">
            Don&apos;t take our word for it — here&apos;s what DFW brands say about working with us.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-[#1A1A1A] rounded-2xl border border-[#2A2A2A] p-8 flex flex-col hover:border-[#F5A623]/30 hover:scale-[1.02] transition-all duration-300"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${i * 150}ms, transform 0.6s ease ${i * 150}ms, border-color 0.3s, scale 0.3s`,
              }}
            >
              {/* Large quote mark */}
              <div className="mb-4">
                <Quote size={36} className="text-[#F5A623] opacity-60" fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} className="text-[#F5A623] fill-[#F5A623]" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-[#F5F5F0] text-base leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-between border-t border-[#2A2A2A] pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F5A623]/20 flex items-center justify-center text-[#F5A623] text-xs font-bold">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F0]">{t.author}</p>
                    <p className="text-xs text-[#8A8A8A]">{t.location}</p>
                  </div>
                </div>
                <span className="text-xs text-[#8A8A8A] bg-[#2A2A2A] px-2 py-1 rounded-full">
                  {t.source} ✓
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof banner */}
        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 py-6 border border-[#2A2A2A] rounded-2xl bg-[#111111]"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.6s ease 600ms',
          }}
        >
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="text-[#F5A623] fill-[#F5A623]" />
              ))}
            </div>
            <span className="text-[#F5F5F0] font-bold">5.0</span>
          </div>
          <div className="hidden sm:block h-6 w-px bg-[#2A2A2A]" />
          <p className="text-sm text-[#8A8A8A]">
            <span className="text-[#F5F5F0] font-semibold">400+ clients</span> trust NexGen Media TX
            with their brand
          </p>
          <div className="hidden sm:block h-6 w-px bg-[#2A2A2A]" />
          <p className="text-xs text-[#8A8A8A]">Verified on Google Business</p>
        </div>
      </div>
    </section>
  );
}
