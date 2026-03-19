import Contact from '@/components/Contact';
import AIChat from '@/components/AIChat';

export const metadata = {
  title: 'Contact | NexGen Media TX — Start Your Project',
  description:
    'Ready to start your project? Contact NexGen Media TX for a free discovery call. Serving Dallas-Fort Worth and beyond.',
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-8 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            Work With Us
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#F5F5F0] mb-4">
            Let&apos;s Build Something{' '}
            <span className="italic text-[#F5A623]">Extraordinary.</span>
          </h1>
          <p className="text-lg text-[#8A8A8A] max-w-xl">
            Tell us about your project and we&apos;ll respond within 1 business day to schedule your free
            discovery call.
          </p>
        </div>
      </section>

      <Contact compact={false} />

      <AIChat />
    </>
  );
}
