'use client';

import Link from 'next/link';
import { ArrowRight, Star, ChevronDown } from 'lucide-react';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '300+', label: 'Projects' },
  { value: '400+', label: 'Clients' },
  { value: '5-Star', label: 'Google Rating' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden hero-gradient">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#F5A623]/3 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#F5F5F0 1px, transparent 1px), linear-gradient(90deg, #F5F5F0 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-24 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left content */}
          <div className="flex-1 max-w-2xl">
            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-2 mb-6 opacity-0 animate-fade-up"
              style={{ animationFillMode: 'forwards' }}
            >
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623]">
                DFW&apos;s Creative Production Studio
              </span>
              <span className="h-px w-8 bg-[#F5A623]/50" />
            </div>

            {/* H1 */}
            <h1
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.0] tracking-tight text-[#F5F5F0] mb-6 opacity-0 animate-fade-up animation-delay-100"
              style={{ animationFillMode: 'forwards' }}
            >
              We Make Brands{' '}
              <span className="text-[#F5A623]">Impossible</span>{' '}
              <span className="italic font-serif">to Ignore.</span>
            </h1>

            {/* Subhead */}
            <p
              className="text-lg md:text-xl text-[#8A8A8A] leading-relaxed mb-10 max-w-xl opacity-0 animate-fade-up animation-delay-200"
              style={{ animationFillMode: 'forwards' }}
            >
              Full-service creative production for DFW brands ready to lead.
              Videography, photography, drone, and storytelling that commands attention.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-4 mb-14 opacity-0 animate-fade-up animation-delay-300"
              style={{ animationFillMode: 'forwards' }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F5A623] text-black font-bold text-base rounded-full hover:bg-[#E09420] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Start Your Project
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#2A2A2A] text-[#F5F5F0] font-semibold text-base rounded-full hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
              >
                View Our Work
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Stats row */}
            <div
              className="flex flex-wrap gap-8 opacity-0 animate-fade-up animation-delay-400"
              style={{ animationFillMode: 'forwards' }}
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-bold text-[#F5F5F0]">{stat.value}</span>
                  <span className="text-xs text-[#8A8A8A] font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating metrics card */}
          <div
            className="hidden lg:flex flex-col gap-4 w-72 opacity-0 animate-fade-up animation-delay-500"
            style={{ animationFillMode: 'forwards' }}
          >
            {/* Review card */}
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-[#F5A623] fill-[#F5A623]" />
                ))}
              </div>
              <p className="text-sm text-[#F5F5F0] leading-relaxed mb-4">
                &ldquo;NexGen Media brought our brand to life. The video was stunning, professional,
                and exactly what we envisioned.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F5A623] flex items-center justify-center text-black text-xs font-bold">
                  DJ
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F5F5F0]">Daniel J.</p>
                  <p className="text-xs text-[#8A8A8A]">Dallas, TX</p>
                </div>
              </div>
            </div>

            {/* Stats card */}
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8A8A8A]">Projects Completed</span>
                <span className="text-sm font-bold text-[#F5A623]">300+</span>
              </div>
              <div className="w-full h-px bg-[#2A2A2A]" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8A8A8A]">Client Satisfaction</span>
                <span className="text-sm font-bold text-[#F5A623]">100%</span>
              </div>
              <div className="w-full h-px bg-[#2A2A2A]" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#8A8A8A]">Years in DFW</span>
                <span className="text-sm font-bold text-[#F5A623]">10+</span>
              </div>
            </div>

            {/* Availability badge */}
            <div className="bg-[#F5A623]/10 border border-[#F5A623]/20 rounded-2xl p-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
              <span className="text-sm text-[#F5A623] font-medium">
                Accepting new projects for Q2
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
          <span className="text-xs text-[#8A8A8A] tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} className="text-[#8A8A8A]" />
        </div>
      </div>
    </section>
  );
}
