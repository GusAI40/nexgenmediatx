import FAQ from '@/components/FAQ';
import AIChat from '@/components/AIChat';

export const metadata = {
  title: 'FAQ | NexGen Media TX — Video Production DFW',
  description:
    'Frequently asked questions about NexGen Media TX services, process, turnaround times, travel, and how to start your project.',
};

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-8 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            FAQ
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#F5F5F0] mb-4">
            Frequently Asked{' '}
            <span className="italic text-[#F5A623]">Questions</span>
          </h1>
          <p className="text-lg text-[#8A8A8A]">
            Everything you need to know before we get started.
          </p>
        </div>
      </section>

      <FAQ preview={false} />

      <AIChat />
    </>
  );
}
