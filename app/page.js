import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Process from '@/components/Process';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import AIChat from '@/components/AIChat';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Contact CTA section between FAQ and full Contact form
function ContactCTA() {
  return (
    <section className="py-20 bg-[#0A0A0A] border-t border-[#2A2A2A]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
          Ready to Start?
        </p>
        <h2 className="font-serif text-4xl md:text-6xl font-bold text-[#F5F5F0] mb-6">
          Your Vision.{' '}
          <span className="italic text-[#F5A623]">Our Lens.</span>
        </h2>
        <p className="text-[#8A8A8A] text-lg max-w-xl mx-auto mb-10">
          Join 400+ DFW brands who trust NexGen Media to tell their story.
          Let&apos;s build something extraordinary together.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F5A623] text-black font-bold text-base rounded-full hover:bg-[#E09420] transition-all hover:scale-[1.02]"
          >
            Start Your Project <ArrowRight size={18} />
          </Link>
          <a
            href="mailto:gussanchez@nexgenmediatx.com"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#2A2A2A] text-[#F5F5F0] font-semibold text-base rounded-full hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
          >
            Email Us Directly
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Portfolio preview={true} />
      <Process />
      <Team />
      <Testimonials />
      <FAQ preview={true} />
      <ContactCTA />
      <AIChat />
    </>
  );
}
