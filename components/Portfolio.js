'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play, ArrowRight } from 'lucide-react';

const filters = ['All', 'Videography', 'Photography', 'Drone', 'Real Estate', 'Brand Films', 'Events'];

const placeholderProjects = [
  {
    id: 1,
    title: 'Brand Identity Film',
    category: 'Brand Films',
    gradient: 'from-[#1a1008] via-[#2a1a0a] to-[#0A0A0A]',
    aspect: 'aspect-video',
    size: 'col-span-2',
  },
  {
    id: 2,
    title: 'Corporate Event Coverage',
    category: 'Events',
    gradient: 'from-[#0a0a1a] via-[#0f0f1a] to-[#0A0A0A]',
    aspect: 'aspect-video',
    size: 'col-span-1',
  },
  {
    id: 3,
    title: 'Aerial Property Showcase',
    category: 'Drone',
    gradient: 'from-[#0a1a0a] via-[#0f1a0f] to-[#0A0A0A]',
    aspect: 'aspect-video',
    size: 'col-span-1',
  },
  {
    id: 4,
    title: 'Real Estate Luxury Listing',
    category: 'Real Estate',
    gradient: 'from-[#1a0a0a] via-[#1a1008] to-[#0A0A0A]',
    aspect: 'aspect-video',
    size: 'col-span-1',
  },
  {
    id: 5,
    title: 'Commercial Campaign',
    category: 'Videography',
    gradient: 'from-[#1a1a0a] via-[#1a1008] to-[#0A0A0A]',
    aspect: 'aspect-video',
    size: 'col-span-2',
  },
  {
    id: 6,
    title: 'Product Photography',
    category: 'Photography',
    gradient: 'from-[#0a1a1a] via-[#0f1818] to-[#0A0A0A]',
    aspect: 'aspect-video',
    size: 'col-span-1',
  },
];

export default function Portfolio({ preview = false }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? placeholderProjects
      : placeholderProjects.filter((p) => p.category === activeFilter);

  const displayProjects = preview ? filtered.slice(0, 4) : filtered;

  return (
    <section id="work" className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#F5A623] mb-4">
            Our Work
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F5F5F0]">
              Work That{' '}
              <span className="italic text-[#F5A623]">Speaks for Itself</span>
            </h2>
            {preview && (
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm text-[#8A8A8A] hover:text-[#F5A623] transition-colors font-medium"
              >
                View Full Portfolio <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        {!preview && (
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-[#F5A623] text-black'
                    : 'bg-[#1A1A1A] text-[#8A8A8A] border border-[#2A2A2A] hover:border-[#F5A623]/40 hover:text-[#F5F5F0]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {displayProjects.map((project) => (
            <div
              key={project.id}
              className={`${project.size} group relative ${project.aspect} rounded-2xl overflow-hidden border border-[#2A2A2A] hover:border-[#F5A623]/40 transition-all hover:scale-[1.01] cursor-pointer`}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />

              {/* Play icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#F5A623]/20 border border-[#F5A623]/30 flex items-center justify-center group-hover:bg-[#F5A623]/30 transition-all group-hover:scale-110">
                  <Play size={20} className="text-[#F5A623] ml-0.5" fill="currentColor" />
                </div>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="inline-block px-2.5 py-1 bg-[#F5A623]/20 text-[#F5A623] text-xs font-medium rounded-full mb-2">
                  {project.category}
                </span>
                <p className="text-sm font-semibold text-[#F5F5F0]">{project.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Vimeo placeholder message */}
        <div className="mt-8 p-6 bg-[#1A1A1A] border border-dashed border-[#2A2A2A] rounded-2xl text-center">
          <p className="text-sm text-[#8A8A8A]">
            Add your portfolio videos from Vimeo or YouTube by updating the project cards in{' '}
            <code className="text-[#F5A623] text-xs bg-[#F5A623]/10 px-1.5 py-0.5 rounded">
              components/Portfolio.js
            </code>
          </p>
        </div>

        {preview && (
          <div className="mt-10 text-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#2A2A2A] text-[#F5F5F0] font-semibold rounded-full hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
            >
              View Full Portfolio <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
