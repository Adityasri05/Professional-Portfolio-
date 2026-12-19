'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Filter, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { projects } from '@/data/projects';
import LifecycleBadge from '@/components/LifecycleBadge';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI & Intelligent Systems' },
    { id: 'realtime', label: 'Real-Time & Platforms' },
    { id: 'civic', label: 'CivicTech & Maps' },
    { id: 'fintech', label: 'FinTech & Security' },
    { id: 'developer', label: 'Developer Tools' },
    { id: 'agrotech', label: 'Agro-Tech' },
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      (selectedCategory === 'ai' && p.category.toLowerCase().includes('ai')) ||
      (selectedCategory === 'realtime' && (p.category.toLowerCase().includes('real-time') || p.category.toLowerCase().includes('platform'))) ||
      (selectedCategory === 'civic' && (p.category.toLowerCase().includes('civic') || p.category.toLowerCase().includes('geospatial'))) ||
      (selectedCategory === 'fintech' && p.category.toLowerCase().includes('fintech')) ||
      (selectedCategory === 'developer' && p.category.toLowerCase().includes('developer')) ||
      (selectedCategory === 'agrotech' && (p.category.toLowerCase().includes('agro') || p.category.toLowerCase().includes('agri')));

    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.technologies.core.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F5F3EE] flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#6B6B65] hover:text-[#111111] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Page Headline */}
          <div className="border-b-2 border-[#1A1A1A] pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-2">
                Engineering Index
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#111111]">
                All Projects
              </h1>
            </div>
            <p className="text-sm font-mono text-[#6B6B65] max-w-sm">
              Comprehensive case studies across AI hiring intelligence, vernacular EdTech, real-time telemetry systems, civic AI, and distributed software.
            </p>
          </div>

          {/* Filter Bar & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#1A1A1A]/10">
            {/* Functional Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider transition-all border border-[#1A1A1A] whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-[#111111] text-white shadow-[2px_2px_0px_0px_#C7FF3D]'
                      : 'bg-white text-[#111111] hover:bg-[#F5F3EE]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                name="projectSearch"
                suppressHydrationWarning
                placeholder="Search tech or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#1A1A1A] text-xs font-mono text-[#111111] focus:outline-none focus:ring-1 focus:ring-[#C7FF3D]"
              />
            </div>
          </div>

          {/* Project Cards Grid */}
          <div className="space-y-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="p-8 sm:p-10 bg-white border-2 border-[#1A1A1A] shadow-[8px_8px_0px_0px_#1A1A1A] hover:shadow-[12px_12px_0px_0px_#C7FF3D] hover:scale-[1.012] hover:-translate-y-1 transition-all duration-200 ease-out relative group"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#1A1A1A]/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="text-2xl font-black font-mono text-[#111111] tabular-nums">
                        {project.number}
                      </span>
                      <LifecycleBadge stage={project.lifecycleStage} size="sm" />
                      <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 bg-[#F5F3EE] border border-[#1A1A1A]/20 text-[#6B6B65]">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-[#C7FF3D] border border-[#1A1A1A] text-black">
                          Flagship
                        </span>
                      )}
                      <span className="text-xs font-mono px-2 py-0.5 bg-[#111111] text-white">
                        {project.timeline}
                      </span>
                      {/* Revealed Explore label on hover */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-mono font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A] select-none opacity-0 -translate-x-2 scale-95 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100 transition-all duration-200 ease-out">
                        <span>Explore</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-mono text-[#6B6B65]">
                        · {project.snapshot.totalCommits}+ commits · {project.snapshot.linesOfCode.toLocaleString('en-US')} LOC
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#111111]">
                      {project.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-mono font-semibold text-[#6B6B65] uppercase mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border border-[#1A1A1A] hover:bg-[#111111] hover:text-white transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider bg-white text-[#111111] border border-[#1A1A1A] hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-base text-[#333333] leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#6B6B65]">
                      <span className="font-bold text-[#111111]">Core Stack:</span>
                      {project.technologies.core.map((tech, i) => (
                        <span key={tech}>
                          {tech}
                          {i < project.technologies.core.length - 1 && <span className="ml-2 text-[#C7FF3D]">·</span>}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex lg:justify-end">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-[#C7FF3D] hover:text-[#111111] transition-colors"
                    >
                      <span>Read Deep Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            {filteredProjects.length === 0 && (
              <div className="p-12 text-center bg-white border-2 border-[#1A1A1A]">
                <p className="text-base font-mono text-[#6B6B65]">
                  No projects match your current filter or search query.
                </p>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 text-xs font-mono uppercase bg-[#111111] text-white"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
