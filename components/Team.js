'use client';

import { useRef, useEffect, useState } from 'react';
import { Instagram, Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Gus Sanchez',
    title: 'Co-Founder & Project Manager',
    initials: 'GS',
    description:
      'Handles client communications, sales, onboarding, and is on-set for every major production.',
    color: '#F5A623',
  },
  {
    name: 'Ryan Caccamo',
    title: 'Co-Founder & Post-Production Lead',
    initials: 'RC',
    description:
      'Leads all editing, color grading, and final deliverables — the architect behind every final cut.',
    color: '#E09420',
  },
  {
    name: 'Lucas Gray',
    title: 'Head of Photography',
    initials: 'LG',
    description:
      'Oversees client onboarding, all photography projects, and post-production for visual media.',
    color: '#D08010',
  },
];

export default function Team() {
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
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            The Crew
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F0]">
            Meet the <span className="italic text-[#F5A623]">Team</span>
          </h2>
          <p className="mt-4 text-[#8A8A8A] max-w-lg mx-auto">
            Three creatives with one shared obsession: making your brand look extraordinary.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div
              key={i}
              className="group bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-8 hover:border-[#F5A623]/40 hover:scale-[1.02] transition-all duration-300 text-center"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${i * 150}ms, transform 0.6s ease ${i * 150}ms, border-color 0.3s, scale 0.3s`,
              }}
            >
              {/* Avatar */}
              <div className="flex justify-center mb-6">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-black shadow-lg"
                  style={{ backgroundColor: member.color }}
                >
                  {member.initials}
                </div>
              </div>

              {/* Info */}
              <h3 className="text-lg font-bold text-[#F5F5F0] mb-1">{member.name}</h3>
              <p className="text-sm text-[#F5A623] font-medium mb-4">{member.title}</p>
              <p className="text-sm text-[#8A8A8A] leading-relaxed">{member.description}</p>

              {/* Divider */}
              <div className="h-px bg-[#2A2A2A] my-6" />

              {/* Placeholder social */}
              <div className="flex items-center justify-center gap-3">
                <span className="text-xs text-[#8A8A8A]">Connect</span>
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#2A2A2A] flex items-center justify-center hover:bg-[#F5A623]/20 transition-colors cursor-pointer">
                    <Instagram size={12} className="text-[#8A8A8A]" />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#2A2A2A] flex items-center justify-center hover:bg-[#F5A623]/20 transition-colors cursor-pointer">
                    <Linkedin size={12} className="text-[#8A8A8A]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team CTA */}
        <div
          className="mt-14 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.6s ease 600ms',
          }}
        >
          <p className="text-[#8A8A8A] text-sm">
            Want to work with a team that cares as much about your brand as you do?{' '}
            <a href="/contact" className="text-[#F5A623] hover:underline font-medium">
              Let&apos;s talk.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
