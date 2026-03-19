'use client';

import { useRef, useEffect, useState } from 'react';

const steps = [
  {
    number: '01',
    title: 'Client Inquiry',
    description: 'Tell us about your project and vision. We respond within 1 business day.',
    icon: '📋',
  },
  {
    number: '02',
    title: 'Discovery Call',
    description: 'We align on goals, target audience, platforms, and creative direction.',
    icon: '📞',
  },
  {
    number: '03',
    title: 'Planning',
    description: 'Full proposal with scripts, concepts, shot lists, and a clear timeline.',
    icon: '📐',
  },
  {
    number: '04',
    title: 'Confirmation & Production',
    description: 'Invoice sent, prep begins, then our team goes to work on your vision.',
    icon: '🎬',
  },
  {
    number: '05',
    title: 'Delivery',
    description: 'Final assets delivered through our secure client portal, ready to post.',
    icon: '✅',
  },
];

export default function Process() {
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
    <section ref={ref} className="py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            Our Process
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F0]">
            How We <span className="italic text-[#F5A623]">Work</span>
          </h2>
          <p className="mt-4 text-[#8A8A8A] max-w-xl mx-auto">
            A proven five-step process designed to get you outstanding results, on time, every time.
          </p>
        </div>

        {/* Desktop Horizontal Stepper */}
        <div className="hidden md:block">
          {/* Connecting line */}
          <div className="relative mb-8">
            <div className="absolute top-6 left-[8%] right-[8%] h-px bg-[#2A2A2A]" />
            {/* Animated amber line */}
            <div
              className="absolute top-6 left-[8%] h-px bg-gradient-to-r from-[#F5A623] to-[#F5A623]/30 transition-all duration-[2000ms] ease-out"
              style={{ width: visible ? '84%' : '0%' }}
            />

            {/* Step nodes */}
            <div className="relative flex justify-between">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center w-44"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(20px)',
                    transition: `opacity 0.5s ease ${i * 150}ms, transform 0.5s ease ${i * 150}ms`,
                  }}
                >
                  {/* Circle */}
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-500 ${
                      visible
                        ? 'bg-[#F5A623] border-[#F5A623]'
                        : 'bg-[#1A1A1A] border-[#2A2A2A]'
                    }`}
                    style={{ transitionDelay: `${i * 150 + 200}ms` }}
                  >
                    <span className="text-sm font-bold text-black">{step.number}</span>
                  </div>

                  {/* Content */}
                  <div className="mt-6 text-center">
                    <h3 className="text-sm font-semibold text-[#F5F5F0] mb-2">{step.title}</h3>
                    <p className="text-xs text-[#8A8A8A] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Stepper */}
        <div className="md:hidden space-y-0">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-5">
              {/* Left: circle + line */}
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center flex-shrink-0 z-10"
                  style={{
                    opacity: visible ? 1 : 0,
                    transition: `opacity 0.5s ease ${i * 150}ms`,
                  }}
                >
                  <span className="text-xs font-bold text-black">{step.number}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 w-px bg-[#2A2A2A] my-1" />
                )}
              </div>

              {/* Right: content */}
              <div
                className="pb-8 pt-1"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(20px)',
                  transition: `opacity 0.5s ease ${i * 150 + 100}ms, transform 0.5s ease ${i * 150 + 100}ms`,
                }}
              >
                <h3 className="text-base font-semibold text-[#F5F5F0] mb-1">{step.title}</h3>
                <p className="text-sm text-[#8A8A8A] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below process */}
        <div
          className="mt-16 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease 900ms, transform 0.6s ease 900ms',
          }}
        >
          <p className="text-[#8A8A8A] mb-6">Ready to start your project?</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F5A623] text-black font-bold rounded-full hover:bg-[#E09420] transition-all hover:scale-[1.02]"
          >
            Begin Step 1 — Tell Us About Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
