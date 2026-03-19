'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, ArrowRight, CheckCircle } from 'lucide-react';

const services = [
  'Videography',
  'Photography',
  'Drone Services',
  'Brand Video Production',
  'Documentary-Style Storytelling',
  'Creative & Cinematic Content',
  'Commercials & High-End Productions',
  'Real Estate Media',
  'Hype Videos & Event Coverage',
  'Corporate & Business Events',
  'Keynote & Speaking Events',
  'Strategic Video Marketing',
  'Social Media Content Management',
  'Monthly Retainer Packages',
];

const budgetRanges = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
];

export default function Contact({ compact = false }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    brief: '',
    budget: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', company: '', email: '', phone: '', service: '', brief: '', budget: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section className={`${compact ? 'py-16' : 'py-24'} bg-[#0A0A0A]`}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <CheckCircle size={56} className="text-[#F5A623] mx-auto mb-6" />
          <h2 className="font-serif text-3xl font-bold text-[#F5F5F0] mb-4">
            Message Received!
          </h2>
          <p className="text-[#8A8A8A] mb-8">
            Thank you for reaching out. Gus will get back to you within 1 business day to schedule
            your free discovery call.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="px-6 py-3 border border-[#2A2A2A] text-[#F5F5F0] rounded-full text-sm hover:border-[#F5A623] hover:text-[#F5A623] transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className={`${compact ? 'py-16' : 'py-24'} bg-[#0A0A0A]`}>
      <div className="max-w-7xl mx-auto px-6">
        {!compact && (
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
              Work With Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F0] mb-4">
              Let&apos;s Build Something{' '}
              <span className="italic text-[#F5A623]">Extraordinary.</span>
            </h2>
            <p className="text-[#8A8A8A] max-w-lg mx-auto">
              Tell us about your project and we&apos;ll respond within 1 business day.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form — takes 3 cols */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name + Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#8A8A8A] mb-2">
                    Name <span className="text-[#F5A623]">*</span>
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#8A8A8A] mb-2">Company</label>
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company name (optional)"
                    className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#8A8A8A] mb-2">
                    Email <span className="text-[#F5A623]">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#8A8A8A] mb-2">
                    Phone <span className="text-[#8A8A8A] font-normal">(optional)</span>
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(469) 000-0000"
                    className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>
              </div>

              {/* Service + Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#8A8A8A] mb-2">
                    Service Interest
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] focus:outline-none focus:border-[#F5A623] transition-colors appearance-none"
                  >
                    <option value="" className="text-[#4A4A4A]">
                      Select a service
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-[#1A1A1A]">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#8A8A8A] mb-2">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] focus:outline-none focus:border-[#F5A623] transition-colors appearance-none"
                  >
                    <option value="">Select a range</option>
                    {budgetRanges.map((b) => (
                      <option key={b} value={b} className="bg-[#1A1A1A]">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Brief */}
              <div>
                <label className="block text-xs font-medium text-[#8A8A8A] mb-2">
                  Project Brief <span className="text-[#F5A623]">*</span>
                </label>
                <textarea
                  name="brief"
                  value={formData.brief}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your project, goals, timeline, and anything else we should know..."
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-sm text-[#F5F5F0] placeholder-[#4A4A4A] focus:outline-none focus:border-[#F5A623] transition-colors resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please email us directly at gussanchez@nexgenmediatx.com.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#F5A623] text-black font-bold text-base rounded-xl hover:bg-[#E09420] disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                {status === 'submitting' ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message <ArrowRight size={18} />
                  </>
                )}
              </button>
              <p className="text-xs text-center text-[#8A8A8A]">
                We respond within 1 business day. No spam, ever.
              </p>
            </form>
          </div>

          {/* Contact Info — takes 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-start gap-4 hover:border-[#F5A623]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-[#F5A623]" />
              </div>
              <div>
                <p className="text-xs text-[#8A8A8A] mb-1">Phone</p>
                <a
                  href="tel:+14698000000"
                  className="text-[#F5F5F0] font-semibold hover:text-[#F5A623] transition-colors"
                >
                  (469) 800-0000
                </a>
                <p className="text-xs text-[#8A8A8A] mt-1">Mon–Fri, 9AM–6PM CST</p>
              </div>
            </div>

            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-start gap-4 hover:border-[#F5A623]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-[#F5A623]" />
              </div>
              <div>
                <p className="text-xs text-[#8A8A8A] mb-1">Email</p>
                <a
                  href="mailto:gussanchez@nexgenmediatx.com"
                  className="text-[#F5F5F0] font-semibold hover:text-[#F5A623] transition-colors break-all"
                >
                  gussanchez@nexgenmediatx.com
                </a>
                <p className="text-xs text-[#8A8A8A] mt-1">We reply within 1 business day</p>
              </div>
            </div>

            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-start gap-4 hover:border-[#F5A623]/30 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-[#F5A623]" />
              </div>
              <div>
                <p className="text-xs text-[#8A8A8A] mb-1">Location</p>
                <p className="text-[#F5F5F0] font-semibold">Dallas–Fort Worth, TX</p>
                <p className="text-xs text-[#8A8A8A] mt-1">Serving all of DFW and beyond</p>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="bg-[#F5A623]/5 border border-[#F5A623]/15 rounded-2xl p-6 mt-2">
              <p className="text-xs font-semibold text-[#F5A623] mb-3 uppercase tracking-widest">
                Why Choose NexGen
              </p>
              <ul className="space-y-2">
                {[
                  '10+ years experience in DFW',
                  '300+ projects delivered',
                  '100% client satisfaction rate',
                  'Free discovery call — no commitment',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#8A8A8A]">
                    <span className="text-[#F5A623]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
