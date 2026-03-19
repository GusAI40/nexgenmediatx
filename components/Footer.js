import Link from 'next/link';
import { Instagram, Facebook } from 'lucide-react';

const services = [
  'Videography',
  'Photography',
  'Drone Services',
  'Brand Video Production',
  'Real Estate Media',
  'Event Coverage',
  'Social Media Content',
  'Monthly Retainers',
];

const company = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

function TikTokIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.19 8.19 0 0 0 4.78 1.52V6.78a4.85 4.85 0 0 1-1.01-.09z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A]">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="inline-flex items-center text-xl font-bold text-[#F5F5F0] mb-3">
              NexGen Media<span className="text-[#F5A623]">.</span>
            </Link>
            <p className="text-sm text-[#8A8A8A] leading-relaxed mb-6">
              Your Vision. Our Lens.
            </p>
            <p className="text-xs text-[#8A8A8A] leading-relaxed mb-6">
              Full-service creative production studio serving Dallas–Fort Worth and beyond.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/nexgenmediatx/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#8A8A8A] hover:text-[#F5A623] hover:border-[#F5A623]/40 transition-all"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61568497056187"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#8A8A8A] hover:text-[#F5A623] hover:border-[#F5A623]/40 transition-all"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.tiktok.com/@nexgenmediatx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-[#8A8A8A] hover:text-[#F5A623] hover:border-[#F5A623]/40 transition-all"
                aria-label="TikTok"
              >
                <TikTokIcon size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#F5F5F0] mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#F5F5F0] mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#F5F5F0] mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+14698000000"
                  className="text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors"
                >
                  (469) 800-0000
                </a>
              </li>
              <li>
                <a
                  href="mailto:gussanchez@nexgenmediatx.com"
                  className="text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors break-all"
                >
                  gussanchez@nexgenmediatx.com
                </a>
              </li>
              <li>
                <span className="text-sm text-[#8A8A8A]">Dallas–Fort Worth, TX</span>
              </li>
            </ul>

            {/* CTA */}
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#F5A623] text-black text-sm font-bold rounded-full hover:bg-[#E09420] transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#8A8A8A]">
            © 2026 NexGen Media TX. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-[#8A8A8A] hover:text-[#F5A623] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-[#8A8A8A] hover:text-[#F5A623] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
