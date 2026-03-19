import Portfolio from '@/components/Portfolio';
import AIChat from '@/components/AIChat';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Our Work | NexGen Media TX — Video Production DFW',
  description:
    'Browse NexGen Media TX\'s portfolio of videography, photography, drone, brand films, commercials, and event coverage projects across Dallas-Fort Worth.',
};

function WorkHero() {
  return (
    <section className="pt-32 pb-16 bg-[#0A0A0A] border-b border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            Portfolio
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#F5F5F0] mb-6">
            Our <span className="italic text-[#F5A623]">Work</span>
          </h1>
          <p className="text-lg text-[#8A8A8A] leading-relaxed mb-8 max-w-lg">
            300+ projects delivered across DFW. From brand films to aerial drone to real estate
            media — every frame crafted with intention.
          </p>
          <p className="text-sm text-[#8A8A8A] bg-[#1A1A1A] border border-dashed border-[#2A2A2A] rounded-xl px-5 py-3 inline-block">
            Portfolio videos coming soon — add your Vimeo or YouTube links in{' '}
            <code className="text-[#F5A623] text-xs">components/Portfolio.js</code>
          </p>
        </div>
      </div>
    </section>
  );
}

function WorkCTA() {
  return (
    <section className="py-20 bg-[#111111] border-t border-[#2A2A2A]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F5F5F0] mb-4">
          Ready to be our next project?
        </h2>
        <p className="text-[#8A8A8A] mb-8">
          Let&apos;s create something extraordinary for your brand.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#F5A623] text-black font-bold rounded-full hover:bg-[#E09420] transition-all hover:scale-[1.02]"
        >
          Start Your Project <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <Portfolio preview={false} />
      <WorkCTA />
      <AIChat />
    </>
  );
}
