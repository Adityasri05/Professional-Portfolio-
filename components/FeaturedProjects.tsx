'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Github, ExternalLink, ArrowRight, Terminal, Sparkles, Filter } from 'lucide-react';
import { projects, ProjectCaseStudy, LifecycleStage } from '@/data/projects';
import LifecycleBadge from '@/components/LifecycleBadge';

interface ProjectCardProps {
  project: ProjectCaseStudy;
}

function ProjectCard({ project }: ProjectCardProps) {
  // Maturity stripe accent for visual clarity
  const accentStripe = {
    Production: 'bg-emerald-500',
    MVP: 'bg-amber-500',
    Beta: 'bg-indigo-500',
    Concept: 'bg-sky-500',
  }[project.lifecycleStage] || 'bg-neutral-400';

  const isAiProject = project.category.toLowerCase().includes('ai') || 
    project.technologies.core.some(t => /gemini|rag|langgraph|vectordb|ai|ml/i.test(t));

  return (
    <div
      className={`bg-white border-2 border-[#1A1A1A] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1.5 flex flex-col justify-between h-full group relative overflow-hidden ${
        isAiProject
          ? 'shadow-[6px_6px_0px_0px_#1A1A1A] hover:shadow-[10px_10px_0px_0px_#C7FF3D]'
          : 'shadow-[6px_6px_0px_0px_#1A1A1A] hover:shadow-[10px_10px_0px_0px_#1A1A1A]'
      }`}
    >
      {/* Top Lifecycle Stage Color Accent Stripe */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${accentStripe}`} />

      {/* Special AI/ML badge on applicable cards */}
      {isAiProject && (
        <div className="absolute top-1.5 right-0 bg-[#111111] text-[#C7FF3D] px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 border-b border-l border-[#1A1A1A]">
          <Sparkles className="w-2.5 h-2.5 text-[#C7FF3D]" />
          <span>AI / ML POWERED</span>
        </div>
      )}

      <div className="flex-1 flex flex-col pt-2">
        {/* Top Header: Number, Lifecycle Stage Indicator & Category */}
        <div className="flex items-center justify-between pb-3.5 border-b border-[#1A1A1A]/10 gap-2 flex-wrap">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl font-black font-mono text-[#111111] tabular-nums">
              {project.number}
            </span>
            {/* Visual Lifecycle Stage Indicator Surfaced for Recruiters */}
            <LifecycleBadge stage={project.lifecycleStage} size="sm" />
          </div>

          <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B6B65] px-2.5 py-0.5 bg-[#F5F3EE] border border-[#1A1A1A]/10">
            {project.category}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="mt-4">
          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#111111] group-hover:text-black">
            {project.title}
          </h3>
          <p className="text-[11px] font-mono font-bold text-[#6B6B65] mt-1 uppercase tracking-wider line-clamp-1">
            {project.subtitle}
          </p>
        </div>

        {/* Resilient Description Container with Calibrated Height for Varying Lengths */}
        <div className="mt-3.5 min-h-[4.25rem] flex items-start">
          <p className="text-sm text-[#3A3A35] leading-relaxed line-clamp-3 font-normal">
            {project.tagline}
          </p>
        </div>

        {/* Key Engineering Decision Callout */}
        {project.keyEngineeringDecisions && project.keyEngineeringDecisions.length > 0 && (
          <div className="mt-3.5 p-2.5 bg-[#FAF9F5] border border-[#1A1A1A]/10 text-xs">
            <span className="text-[10px] font-mono uppercase font-bold text-[#6B6B65] block mb-0.5">
              Key Architecture
            </span>
            <p
              className="font-mono text-[11px] font-semibold text-[#111111] line-clamp-1"
              title={project.keyEngineeringDecisions[0].rationale}
            >
              {project.keyEngineeringDecisions[0].title}
            </p>
          </div>
        )}

        {/* Verified Stack & Timeline Summary Strip */}
        <div className="mt-auto pt-4 border-t border-[#1A1A1A]/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888]">
              Verified Technologies
            </span>
            <span className="text-[10px] font-mono text-[#111111] font-bold">
              {project.snapshot.totalCommits}+ commits · {project.timeline}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 min-h-[2.5rem] content-start">
            {project.technologies.core.slice(0, 4).map((tech) => {
              const isAiTech = /gemini|rag|langgraph|vectordb|ai|ml/i.test(tech);
              return (
                <span
                  key={tech}
                  className={`px-2 py-0.5 text-[10px] font-mono font-medium border ${
                    isAiTech
                      ? 'bg-[#111111] text-[#C7FF3D] border-[#111111] font-bold'
                      : 'bg-[#F5F3EE] border-[#1A1A1A]/15 text-[#222222]'
                  }`}
                >
                  {tech}
                </span>
              );
            })}
            {project.technologies.core.length > 4 && (
              <span className="px-1.5 py-0.5 text-[10px] font-mono text-[#666666] bg-[#F5F3EE]/60 border border-[#1A1A1A]/10">
                +{project.technologies.core.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Actions (Pinned to Baseline) */}
      <div className="mt-5 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:underline underline-offset-4 group/btn"
        >
          <span>Read Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Link>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Live Demo`}
              className="p-1.5 border border-[#1A1A1A] bg-white hover:bg-[#C7FF3D] transition-colors"
              title="Live Demo"
            >
              <ExternalLink className="w-3.5 h-3.5 text-black" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub Repository`}
            className="p-1.5 border border-[#1A1A1A] bg-white hover:bg-[#111111] hover:text-white transition-colors"
            title="GitHub"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const flagship = projects.find((p) => p.id === 'hirevium')!;
  const otherProjects = projects.filter((p) => p.id !== 'hirevium');

  const [selectedStage, setSelectedStage] = useState<'ALL' | LifecycleStage>('ALL');
  const [selectedDomain, setSelectedDomain] = useState<'ALL' | 'AI_ML' | 'FULL_STACK'>('ALL');

  const filteredOtherProjects = otherProjects.filter((p) => {
    const matchesStage = selectedStage === 'ALL' || p.lifecycleStage === selectedStage;
    if (!matchesStage) return false;

    if (selectedDomain === 'ALL') return true;
    const isAi = p.category.toLowerCase().includes('ai') || 
      p.technologies.core.some((t) => /gemini|rag|langgraph|vectordb|ai|ml/i.test(t));
    if (selectedDomain === 'AI_ML') return isAi;
    if (selectedDomain === 'FULL_STACK') return !isAi;
    return true;
  });

  return (
    <section id="work" className="py-20 lg:py-32 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b-2 border-[#1A1A1A] pb-6 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 bg-[#C7FF3D] border border-[#1A1A1A]"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65]">
                03 // Curated Portfolio
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#111111]">
              Selected Work
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm font-mono text-[#6B6B65] max-w-xs">
              Autonomous AI engines, distributed backends &amp; production software solutions.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-white border border-[#1A1A1A] hover:bg-[#111111] hover:text-white transition-colors"
            >
              <span>View All {projects.length} Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ========================================================
            FLAGSHIP PROJECT: HIREVIUM (Editorial Showcase)
           ======================================================== */}
        <div className="mb-20">
          <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-6 sm:p-10 lg:p-12 shadow-[12px_12px_0px_0px_#C7FF3D] relative overflow-hidden group">
            {/* Top Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2A2A2A]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl sm:text-5xl font-mono font-black text-[#C7FF3D]">
                  {flagship.number}
                </span>
                <div className="h-8 w-px bg-[#333333]"></div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#888888] block">
                    Flagship Engineering Case Study
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-bold uppercase tracking-wide text-white">
                      {flagship.category}
                    </span>
                    {/* Flagship Lifecycle Stage Indicator */}
                    <LifecycleBadge stage={flagship.lifecycleStage} size="sm" variant="dark" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {flagship.liveUrl && (
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border border-[#1A1A1A] hover:bg-white transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={flagship.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider bg-[#222222] text-white border border-[#333333] hover:bg-white hover:text-black transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Split Content & Visual Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 items-start">
              {/* Left Column: Big Editorial Title & Story */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h3 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
                    {flagship.title}
                  </h3>
                  <p className="text-sm sm:text-base font-mono font-semibold text-[#C7FF3D] mt-2 uppercase tracking-wide">
                    {flagship.subtitle}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-[#CCCCCC] leading-relaxed">
                  {flagship.summary}
                </p>

                {/* Tech Pills & Telemetry Strip */}
                <div className="py-3 border-y border-[#2A2A2A] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#888888]">
                      Verified Core Stack
                    </span>
                    <span className="text-[11px] font-mono text-[#C7FF3D] font-bold">
                      Timeline: {flagship.timeline} · {flagship.snapshot.totalCommits}+ Commits
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-white">
                    <span className="text-[#C7FF3D] font-bold">GenAI (Gemini 2.5)</span>
                    <span className="text-[#C7FF3D]">·</span>
                    <span className="text-[#C7FF3D] font-bold">RAG Retrieval</span>
                    <span className="text-[#C7FF3D]">·</span>
                    <span className="text-[#C7FF3D] font-bold">LangGraph Multi-Agent</span>
                    <span className="text-[#C7FF3D]">·</span>
                    <span className="text-[#C7FF3D] font-bold">VectorDB (Chroma)</span>
                    <span className="text-[#C7FF3D]">·</span>
                    <span>FastAPI</span>
                    <span className="text-[#C7FF3D]">·</span>
                    <span>Next.js 16</span>
                    <span className="text-[#C7FF3D]">·</span>
                    <span>SQLAlchemy 2.0</span>
                  </div>
                </div>

                {/* Key Capabilities */}
                <div className="space-y-2 text-xs sm:text-sm text-[#DDDDDD]">
                  <div className="flex items-start gap-2">
                    <span className="text-[#C7FF3D] font-mono font-bold">✓</span>
                    <span><strong className="text-white">Adaptive Difficulty:</strong> Real-time engine that scales probe complexity dynamically.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#C7FF3D] font-mono font-bold">✓</span>
                    <span><strong className="text-white">AI War Room:</strong> 4 executive personas (Tech Lead, EM, Recruiter, VP).</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#C7FF3D] font-mono font-bold">✓</span>
                    <span><strong className="text-white">Early Termination Guard:</strong> Resource-efficient screening cutoff mechanism.</span>
                  </div>
                </div>

                {/* Case Study Link CTA */}
                <div className="pt-4">
                  <Link
                    href={`/projects/${flagship.slug}`}
                    className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border-2 border-black hover:bg-white transition-all shadow-[4px_4px_0px_0px_#FFFFFF] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive System Architecture Preview */}
              <div className="lg:col-span-6 bg-[#181818] border border-[#2E2E2E] p-6 sm:p-7">
                <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2A] mb-5">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#C7FF3D]" />
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                      System Architecture Flow
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#888888]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF3D] animate-pulse" />
                    <span>END-TO-END PIPELINE</span>
                  </div>
                </div>

                {/* Pipeline Steps Flow */}
                <div className="space-y-2 font-mono text-xs">
                  {flagship.architectureWorkflow.map((item, idx) => (
                    <div
                      key={item.step}
                      className="p-2.5 bg-[#101010] border border-[#262626] flex items-center justify-between hover:border-[#C7FF3D] hover:bg-[#161616] hover:translate-x-1 transition-all group/step"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[#C7FF3D] font-bold">[{item.step}]</span>
                        <div>
                          <span className="font-semibold text-white block group-hover/step:text-[#C7FF3D] transition-colors">{item.label}</span>
                          <span className="text-[10px] text-[#888888]">{item.sublabel}</span>
                        </div>
                      </div>
                      {idx < flagship.architectureWorkflow.length - 1 && (
                        <span className="text-[#555555] group-hover/step:text-[#C7FF3D] text-xs transition-colors">↓</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-[11px] font-mono text-[#888888]">
                  <span>ROLE: BACKEND &amp; AI ARCHITECT</span>
                  <span className="text-[#C7FF3D]">PRODUCTION ON RAILWAY</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            RECRUITER LIFECYCLE STAGE MATRIX & RESPONSIVE GRID
           ======================================================== */}
        <div className="mb-8 pt-8 border-t-2 border-[#1A1A1A] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65]">
                Recruiter Maturity Matrix
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-[#E9E6DD] border border-[#1A1A1A]/15 text-[#111111] font-bold">
                {otherProjects.length} Repositories
              </span>
            </div>
            <p className="text-xs font-mono text-[#6B6B65]">
              Filter by lifecycle stage to assess production systems, validated MVPs, or architectural prototypes.
            </p>
          </div>

          {/* Interactive Maturity Stage & Domain Filter Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Domain Filter */}
            <div className="flex items-center gap-1.5 p-1 bg-[#181818] border border-[#2E2E2E]" suppressHydrationWarning>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedDomain('ALL')}
                className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider transition-all ${
                  selectedDomain === 'ALL'
                    ? 'bg-[#C7FF3D] text-[#111111]'
                    : 'text-[#AAAAAA] hover:text-white'
                }`}
              >
                All Domains
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedDomain('AI_ML')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider transition-all ${
                  selectedDomain === 'AI_ML'
                    ? 'bg-[#C7FF3D] text-[#111111]'
                    : 'text-[#AAAAAA] hover:text-white'
                }`}
              >
                <Sparkles className="w-3 h-3 text-[#C7FF3D]" />
                <span>GenAI · RAG · Agents</span>
              </button>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedDomain('FULL_STACK')}
                className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider transition-all ${
                  selectedDomain === 'FULL_STACK'
                    ? 'bg-[#C7FF3D] text-[#111111]'
                    : 'text-[#AAAAAA] hover:text-white'
                }`}
              >
                Full-Stack
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" suppressHydrationWarning>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedStage('ALL')}
                className={`px-2.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider border transition-all ${
                  selectedStage === 'ALL'
                    ? 'bg-[#111111] text-[#C7FF3D] border-[#111111] shadow-[2px_2px_0px_0px_#111111]'
                    : 'bg-white text-[#444444] border-[#1A1A1A]/20 hover:border-[#111111]'
                }`}
              >
                All Stages
              </button>

              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedStage('Production')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider border transition-all ${
                  selectedStage === 'Production'
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-700 shadow-[2px_2px_0px_0px_#064e3b]'
                    : 'bg-emerald-50/80 text-emerald-900 border-emerald-300 hover:border-emerald-600'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Prod</span>
              </button>

              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedStage('MVP')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider border transition-all ${
                  selectedStage === 'MVP'
                    ? 'bg-amber-950 text-amber-300 border-amber-700 shadow-[2px_2px_0px_0px_#78350f]'
                    : 'bg-amber-50/80 text-amber-900 border-amber-300 hover:border-amber-600'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>MVP</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            RESPONSIVE GRID LAYOUT: SOPHISTICATED CARD PLACEMENT
            Handles varying description lengths cleanly with flex-col
           ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {filteredOtherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
