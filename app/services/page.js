import Link from 'next/link';
import { ArrowRight, Video, Camera, Plane, Clapperboard, BookOpen, Sparkles, Film, Building2, Zap, Users, Mic2, TrendingUp, Share2, Package } from 'lucide-react';
import AIChat from '@/components/AIChat';

export const metadata = {
  title: 'Services | NexGen Media TX — Video Production DFW',
  description:
    'Full-service creative production: videography, photography, drone, brand films, commercials, real estate media, event coverage, and social media content management in Dallas-Fort Worth.',
};

const serviceCategories = [
  {
    label: 'Content Production',
    description: 'From concept to camera to final cut — we handle the full creative process.',
    services: [
      {
        icon: Video,
        title: 'Videography',
        description:
          'Cinematic video production for brands, campaigns, and digital platforms. We shoot in 4K with professional cinema-grade equipment to ensure your content stands out in any feed.',
        ideal: 'Social content, brand campaigns, product launches',
      },
      {
        icon: Camera,
        title: 'Photography',
        description:
          'Editorial and commercial photography that elevates brand identity. Our photography is built for versatility — websites, ads, press, and social media all from one shoot.',
        ideal: 'Headshots, product photography, editorial lifestyle',
      },
      {
        icon: Plane,
        title: 'Drone Services',
        description:
          'Licensed FAA drone pilots providing stunning aerial footage and photography across the entire DFW metroplex and beyond.',
        ideal: 'Real estate, events, construction, tourism campaigns',
      },
      {
        icon: Clapperboard,
        title: 'Brand Video Production',
        description:
          'Story-driven brand videos that connect emotionally with your audience. We develop the narrative, handle production, and deliver a polished final piece that represents your brand at its best.',
        ideal: 'Homepage hero videos, investor decks, brand campaigns',
      },
      {
        icon: BookOpen,
        title: 'Documentary Storytelling',
        description:
          'Long-form documentary content that builds authentic brand authority. Perfect for companies with a compelling founding story, mission, or customer transformation to share.',
        ideal: 'Founder stories, nonprofit impact films, customer testimonials',
      },
      {
        icon: Sparkles,
        title: 'Creative & Cinematic Content',
        description:
          'Artistic and high-concept productions including music videos, fashion films, short films, and experimental creative projects.',
        ideal: 'Artists, musicians, fashion brands, creative agencies',
      },
      {
        icon: Film,
        title: 'Commercials & High-End Productions',
        description:
          'Broadcast-ready TV commercials and premium productions for major campaigns. Full production crew, location scouting, talent coordination, and post-production.',
        ideal: 'TV spots, OTT ads, premium digital campaigns',
      },
      {
        icon: Building2,
        title: 'Real Estate Media',
        description:
          'Comprehensive real estate media packages including property photography, video walkthroughs, drone footage, and virtual tour creation for residential and commercial properties.',
        ideal: 'Realtors, developers, luxury properties, commercial real estate',
      },
    ],
  },
  {
    label: 'Event Coverage',
    description: 'Professional multi-camera coverage that captures every moment.',
    services: [
      {
        icon: Zap,
        title: 'Hype Videos & Event Coverage',
        description:
          'High-energy event highlight reels that capture the atmosphere, excitement, and key moments. Perfect for promoting next year\'s event or sharing across social media.',
        ideal: 'Festivals, launches, sporting events, galas',
      },
      {
        icon: Users,
        title: 'Corporate & Business Events',
        description:
          'Multi-camera professional coverage for corporate gatherings, conferences, galas, award ceremonies, and company milestones.',
        ideal: 'Annual meetings, product launches, award nights',
      },
      {
        icon: Mic2,
        title: 'Keynote & Speaking Events',
        description:
          'Professional capture of keynote speeches, panel discussions, networking events, and speaking engagements with clean audio and sharp visuals.',
        ideal: 'Conferences, TEDx-style talks, panels, masterclasses',
      },
    ],
  },
  {
    label: 'Marketing',
    description: 'Ongoing content strategy and production to keep your brand moving.',
    services: [
      {
        icon: TrendingUp,
        title: 'Strategic Video Marketing',
        description:
          'Data-driven video strategies aligned with your growth objectives. We help you identify which content formats, platforms, and distribution tactics will generate the most ROI for your brand.',
        ideal: 'Growing brands, e-commerce, B2B companies',
      },
      {
        icon: Share2,
        title: 'Social Media Content Management',
        description:
          'Ongoing content creation and management built for social performance. We plan, shoot, edit, and deliver a consistent stream of content tailored to each platform.',
        ideal: 'Instagram, TikTok, LinkedIn, YouTube',
      },
      {
        icon: Package,
        title: 'Monthly Retainer Packages',
        description:
          'Consistent, high-quality content production on a predictable monthly budget. Retainers get priority scheduling, volume pricing, and a dedicated production contact.',
        ideal: 'Agencies, restaurants, gyms, real estate teams',
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-[#0A0A0A] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
              Services
            </p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#F5F5F0] mb-6">
              Full-Service{' '}
              <span className="italic text-[#F5A623]">Production</span>
            </h1>
            <p className="text-lg text-[#8A8A8A] leading-relaxed">
              14 services across content production, event coverage, and marketing — all under one roof, all executed to an exceptional standard.
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      {serviceCategories.map((category, ci) => (
        <section
          key={ci}
          className={`py-20 ${ci % 2 === 0 ? 'bg-[#0A0A0A]' : 'bg-[#111111]'}`}
        >
          <div className="max-w-7xl mx-auto px-6">
            {/* Category header */}
            <div className="mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F5F5F0] mb-3">
                {category.label}
              </h2>
              <p className="text-[#8A8A8A] max-w-xl">{category.description}</p>
            </div>

            {/* Services grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {category.services.map((service, si) => {
                const Icon = service.icon;
                return (
                  <div
                    key={si}
                    className="group bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 hover:border-[#F5A623]/40 hover:scale-[1.02] transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center mb-4 group-hover:bg-[#F5A623]/20 transition-colors">
                      <Icon size={20} className="text-[#F5A623]" />
                    </div>
                    <h3 className="text-base font-semibold text-[#F5F5F0] mb-2">{service.title}</h3>
                    <p className="text-sm text-[#8A8A8A] leading-relaxed mb-4">{service.description}</p>
                    <div className="pt-3 border-t border-[#2A2A2A]">
                      <p className="text-xs text-[#8A8A8A]">
                        <span className="text-[#F5A623] font-medium">Ideal for:</span>{' '}
                        {service.ideal}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 bg-[#111111] border-t border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#F5F5F0] mb-4">
            Not sure which service you need?
          </h2>
          <p className="text-[#8A8A8A] mb-8 text-lg">
            Schedule a free 20-minute discovery call and we&apos;ll help you figure out the best approach for your goals and budget.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F5A623] text-black font-bold rounded-full hover:bg-[#E09420] transition-all hover:scale-[1.02]"
          >
            Book a Free Discovery Call <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <AIChat />
    </>
  );
}
