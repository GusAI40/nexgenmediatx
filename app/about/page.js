import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import Team from '@/components/Team';
import AIChat from '@/components/AIChat';

export const metadata = {
  title: 'About | NexGen Media TX — Video Production DFW',
  description:
    'Meet the NexGen Media TX team — Gus Sanchez, Ryan Caccamo, and Lucas Gray. 10+ years crafting cinematic content for DFW brands.',
};

const values = [
  {
    number: '01',
    title: 'Vision First',
    description:
      'We start every project by deeply understanding your brand, goals, and audience — before a single piece of gear comes out.',
  },
  {
    number: '02',
    title: 'Craft Over Speed',
    description:
      'We don\'t rush deliverables. Every edit, grade, and frame is refined until it meets our standard — which is always higher than the client expects.',
  },
  {
    number: '03',
    title: 'Honest Collaboration',
    description:
      'We tell you what will work and what won\'t. You\'re hiring us for our expertise, not just to execute your brief as-is.',
  },
  {
    number: '04',
    title: 'Results, Not Just Content',
    description:
      'We care about whether your video actually drives results. We think about distribution, platforms, and audience psychology from day one.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
                About Us
              </p>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#F5F5F0] mb-6 leading-tight">
                Built by Creatives,{' '}
                <span className="italic text-[#F5A623]">Driven by Results.</span>
              </h1>
              <p className="text-lg text-[#8A8A8A] leading-relaxed mb-6">
                NexGen Media TX was founded with a simple belief: every brand — regardless of
                size or budget — deserves world-class creative production. We&apos;re a tight crew
                of DFW-based creatives who care deeply about craft and even more about your
                brand&apos;s success.
              </p>
              <p className="text-[#8A8A8A] leading-relaxed mb-8">
                From a single social reel to a broadcast commercial campaign, we bring the same
                level of attention, strategy, and execution to every project that comes through
                our door.
              </p>
              <div className="flex items-center gap-2 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="text-[#F5A623] fill-[#F5A623]" />
                  ))}
                </div>
                <span className="text-sm text-[#8A8A8A]">5-star Google rating · 400+ happy clients</span>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#F5A623] text-black font-bold rounded-full hover:bg-[#E09420] transition-all"
              >
                Work With Us <ArrowRight size={16} />
              </Link>
            </div>

            {/* Stats card */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '10+', label: 'Years in DFW', sub: 'Deep local expertise' },
                { value: '300+', label: 'Projects', sub: 'Every size, every industry' },
                { value: '400+', label: 'Happy Clients', sub: '100% satisfaction rate' },
                { value: '14', label: 'Services', sub: 'One studio, full scope' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 hover:border-[#F5A623]/30 transition-colors"
                >
                  <div className="text-4xl font-bold text-[#F5A623] mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-[#F5F5F0] mb-1">{stat.label}</div>
                  <div className="text-xs text-[#8A8A8A]">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-[#111111] border-y border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
              What We Stand For
            </p>
            <h2 className="font-serif text-4xl font-bold text-[#F5F5F0]">
              Our <span className="italic text-[#F5A623]">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-8 hover:border-[#F5A623]/30 transition-colors"
              >
                <span className="text-xs font-bold text-[#F5A623] font-mono">{value.number}</span>
                <h3 className="text-lg font-bold text-[#F5F5F0] mt-2 mb-3">{value.title}</h3>
                <p className="text-sm text-[#8A8A8A] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <Team />

      {/* Story */}
      <section className="py-20 bg-[#111111] border-t border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F5F5F0] mb-6">
            DFW&apos;s Creative Production Studio
          </h2>
          <p className="text-[#8A8A8A] leading-relaxed mb-6">
            NexGen Media TX was born from a shared frustration: too many DFW brands were getting
            mediocre content from studios that didn&apos;t care about their growth. Gus and Ryan
            co-founded the company to change that — pairing world-class production quality with a
            genuine investment in client outcomes.
          </p>
          <p className="text-[#8A8A8A] leading-relaxed mb-8">
            Today, we&apos;re trusted by brands across every major DFW industry — from real estate
            to hospitality to B2B tech — to handle their most important creative productions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F5A623] text-black font-bold rounded-full hover:bg-[#E09420] transition-all"
          >
            Start a Conversation <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <AIChat />
    </>
  );
}
