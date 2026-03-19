'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Menu } from 'lucide-react';

const navLinks = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-md bg-black/70 border-b border-[#2A2A2A]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-1 text-xl font-bold text-[#F5F5F0] hover:text-white transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            NexGen Media
            <span className="text-[#F5A623] ml-0.5">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#8A8A8A] hover:text-[#F5F5F0] transition-colors font-medium tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-[#F5A623] text-black text-sm font-semibold rounded-full hover:bg-[#E09420] transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-[#F5F5F0] hover:text-[#F5A623] transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col transition-all duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Close button */}
        <div className="flex items-center justify-between px-6 h-16">
          <Link
            href="/"
            className="flex items-center gap-1 text-xl font-bold text-[#F5F5F0]"
            onClick={() => setMobileOpen(false)}
          >
            NexGen Media<span className="text-[#F5A623]">.</span>
          </Link>
          <button
            className="p-2 text-[#F5F5F0] hover:text-[#F5A623] transition-colors"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Links */}
        <nav className="flex-1 flex flex-col items-center justify-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-5xl font-bold text-[#F5F5F0] hover:text-[#F5A623] transition-colors"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-8 py-4 bg-[#F5A623] text-black text-xl font-bold rounded-full hover:bg-[#E09420] transition-colors"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Bottom social */}
        <div className="px-6 pb-8 flex items-center gap-6 justify-center">
          <a
            href="https://www.instagram.com/nexgenmediatx/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors"
          >
            Instagram
          </a>
          <span className="text-[#2A2A2A]">|</span>
          <a
            href="https://www.facebook.com/profile.php?id=61568497056187"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors"
          >
            Facebook
          </a>
          <span className="text-[#2A2A2A]">|</span>
          <a
            href="https://www.tiktok.com/@nexgenmediatx"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors"
          >
            TikTok
          </a>
        </div>
      </div>
    </>
  );
}
