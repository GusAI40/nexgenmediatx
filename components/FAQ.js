'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

const faqs = [
  {
    question: 'What services does NexGen Media offer?',
    answer:
      'We offer a full suite of creative production services including videography, photography, drone aerial services, brand video production, documentary-style storytelling, cinematic content, TV commercials, real estate media, event coverage, and ongoing social media content management.',
  },
  {
    question: 'How do I start a project with NexGen Media?',
    answer:
      'It\'s simple — reach out via our contact form or email us at gussanchez@nexgenmediatx.com to schedule a free discovery call. We\'ll learn about your goals, audience, and project scope, then send over a custom proposal.',
  },
  {
    question: 'Do you help with creative direction?',
    answer:
      'Absolutely. Creative direction is core to what we do. We handle ideation, scripting, storyboarding, shot list creation, art direction, and styling guidance — so you always know exactly what to expect before we ever press record.',
  },
  {
    question: 'Can you collaborate with our internal team or agency?',
    answer:
      'Yes — we\'re experienced working alongside in-house marketing teams, creative directors, and external agencies. We adapt to your workflow and integrate seamlessly with existing brand guidelines.',
  },
  {
    question: 'What is the typical turnaround time?',
    answer:
      'Turnaround varies by project scope and complexity. For smaller projects like social reels or photography, it can be as fast as 5–7 business days. Larger productions with editing, color grading, and revisions may take 2–4 weeks. We discuss and agree on timelines during the planning phase.',
  },
  {
    question: 'Do you travel outside the DFW area?',
    answer:
      'Yes, we travel! We\'ve covered productions across Texas and beyond. Travel fees are transparent and included in your project proposal so there are no surprises.',
  },
];

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="border border-[#2A2A2A] rounded-xl overflow-hidden hover:border-[#F5A623]/30 transition-colors"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
      >
        <span className="flex items-center gap-4">
          <span className="text-xs font-bold text-[#F5A623] font-mono w-6 flex-shrink-0">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-sm md:text-base font-semibold text-[#F5F5F0]">
            {item.question}
          </span>
        </span>
        <ChevronDown
          size={18}
          className={`text-[#F5A623] flex-shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '300px' : '0px' }}
      >
        <div className="px-6 pb-6 pl-16">
          <p className="text-sm text-[#8A8A8A] leading-relaxed">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ({ preview = false }) {
  const displayFaqs = preview ? faqs.slice(0, 3) : faqs;

  return (
    <section id="faq" className="py-24 bg-[#111111]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            FAQ
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F0]">
            Common <span className="italic text-[#F5A623]">Questions</span>
          </h2>
          <p className="mt-4 text-[#8A8A8A]">
            Everything you need to know before we get started.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {displayFaqs.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>

        {preview && (
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm text-[#F5A623] hover:underline font-medium"
            >
              View all FAQs →
            </Link>
          </div>
        )}

        {/* Contact nudge */}
        <div className="mt-12 p-6 bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl text-center">
          <p className="text-[#8A8A8A] text-sm mb-3">Still have questions?</p>
          <p className="text-[#F5F5F0] font-semibold mb-4">
            We&apos;re happy to chat — no pressure, no sales pitch.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5A623] text-black text-sm font-bold rounded-full hover:bg-[#E09420] transition-colors"
          >
            Ask Us Directly
          </Link>
        </div>
      </div>
    </section>
  );
}
