'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Video,
  Camera,
  Plane,
  Clapperboard,
  BookOpen,
  Sparkles,
  Film,
  Building2,
  Zap,
  Users,
  Mic2,
  TrendingUp,
  Share2,
  Package,
  ArrowRight,
} from 'lucide-react';

const tabs = ['Content Production', 'Event Coverage', 'Marketing'];

const services = {
  'Content Production': [
    {
      icon: Video,
      title: 'Videography',
      description: 'Cinematic video production for brands, campaigns, and digital content.',
    },
    {
      icon: Camera,
      title: 'Photography',
      description: 'Editorial and commercial photography that elevates your brand identity.',
    },
    {
      icon: Plane,
      title: 'Drone Services',
      description: 'Stunning aerial footage and photography across the DFW metroplex.',
    },
    {
      icon: Clapperboard,
      title: 'Brand Video Production',
      description: 'Story-driven brand videos that connect emotionally with your audience.',
    },
    {
      icon: BookOpen,
      title: 'Documentary Storytelling',
      description: 'Long-form documentary content that builds authentic brand authority.',
    },
    {
      icon: Sparkles,
      title: 'Creative & Cinematic',
      description: 'Artistic projects, music videos, and high-concept cinematic productions.',
    },
    {
      icon: Film,
      title: 'Commercials & High-End',
      description: 'Broadcast-ready commercials and premium productions for major campaigns.',
    },
    {
      icon: Building2,
      title: 'Real Estate Media',
      description: 'Property photography, video tours, and drone for real estate professionals.',
    },
  ],
  'Event Coverage': [
    {
      icon: Zap,
      title: 'Hype Videos & Coverage',
      description: 'High-energy event highlight reels that capture the moment perfectly.',
    },
    {
      icon: Users,
      title: 'Corporate Events',
      description: 'Multi-camera coverage for corporate gatherings, galas, and conferences.',
    },
    {
      icon: Mic2,
      title: 'Keynote & Speaking',
      description: 'Professional capture of keynotes, networking events, and speaking engagements.',
    },
  ],
  'Marketing': [
    {
      icon: TrendingUp,
      title: 'Strategic Video Marketing',
      description: 'Data-driven video strategies aligned with your growth objectives.',
    },
    {
      icon: Share2,
      title: 'Social Media Content',
      description: 'Ongoing content creation and management built for social performance.',
    },
    {
      icon: Package,
      title: 'Monthly Retainer Packages',
      description: 'Consistent content production on a predictable monthly budget.',
    },
  ],
};

export default function Services() {
  const [activeTab, setActiveTab] = useState('Content Production');

  return (
    <section id="services" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            What We Do
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F0] max-w-xl">
              Full-Service Production,{' '}
              <span className="italic text-[#F5A623]">Start to Finish</span>
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors font-medium"
            >
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-[#111111] rounded-xl border border-[#2A2A2A] w-fit mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-[#F5A623] text-black'
                  : 'text-[#8A8A8A] hover:text-[#F5F5F0]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services[activeTab].map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="group bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 hover:border-[#F5A623]/40 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              >
                {/* Accent top line on hover */}
                <div className="h-0.5 w-0 group-hover:w-full bg-[#F5A623] transition-all duration-300 rounded-full mb-5 -mt-0.5 -mx-6 px-6" />

                <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center mb-4 group-hover:bg-[#F5A623]/20 transition-colors">
                  <Icon size={20} className="text-[#F5A623]" />
                </div>

                <h3 className="text-base font-semibold text-[#F5F5F0] mb-2">{service.title}</h3>
                <p className="text-sm text-[#8A8A8A] leading-relaxed mb-4">{service.description}</p>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-xs text-[#F5A623] font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Learn More <ArrowRight size={12} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
