import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github, ExternalLink, Cpu, Server, Database, Shield, CheckCircle2, UserCheck, Layers, Terminal } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TechnicalSnapshot from '@/components/TechnicalSnapshot';
import ProjectTimeline from '@/components/ProjectTimeline';
import LifecycleBadge from '@/components/LifecycleBadge';
import SystemArchitectureVisualization from '@/components/SystemArchitectureVisualization';
import { projects, getProjectBySlug } from '@/data/projects';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} — Case Study | Aditya Srivastav`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const isHirevium = project.id === 'hirevium';

  return (
    <div className="min-h-screen bg-[#F5F3EE] flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Navigation Bar */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#1A1A1A]/10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#6B6B65] hover:text-[#111111] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Projects</span>
            </Link>

            <span className="text-xs font-mono text-[#888888] uppercase">
              CASE STUDY // {project.number}
            </span>
          </div>

          {/* Editorial Case Study Hero Header */}
          <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-8 sm:p-12 shadow-[12px_12px_0px_0px_#C7FF3D] mb-16">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2A2A2A]">
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl font-mono font-black text-[#C7FF3D]">
                  {project.number}
                </span>
                <div className="h-8 w-px bg-[#333333]"></div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#888888]">
                      {project.category}
                    </span>
                    <LifecycleBadge stage={project.lifecycleStage} size="sm" variant="dark" />
                  </div>
                  <span className="text-xs font-mono text-[#CCCCCC]">
                    Role: {project.role}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border border-[#1A1A1A] hover:bg-white transition-colors"
                  >
                    <span>Live Deployment</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider bg-[#222222] text-white border border-[#333333] hover:bg-white hover:text-black transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>

            <div className="pt-8">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-none">
                {project.title}
              </h1>
              <p className="text-base sm:text-xl font-mono font-bold text-[#C7FF3D] mt-3 uppercase tracking-wide">
                {project.subtitle}
              </p>
              <p className="text-lg sm:text-xl text-[#DDDDDD] mt-6 max-w-4xl leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>

          {/* Technical Snapshot Section (Live & Cached GitHub Telemetry) */}
          <TechnicalSnapshot
            slug={project.slug}
            initialSnapshot={project.snapshot}
            githubUrl={project.githubUrl}
          />

          {/* Chronological Development Milestones */}
          <ProjectTimeline
            milestones={project.milestones}
            overallTimeline={project.timeline}
          />

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* The Problem */}
            <div className="p-8 bg-white border-2 border-[#1A1A1A] shadow-[6px_6px_0px_0px_#1A1A1A]">
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-2">
                01 // Challenge Identified
              </span>
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#111111] mb-4">
                The Problem
              </h2>
              <p className="text-base text-[#3A3A35] leading-relaxed">
                {project.problem}
              </p>
            </div>

            {/* The Solution */}
            <div className="p-8 bg-white border-2 border-[#1A1A1A] shadow-[6px_6px_0px_0px_#1A1A1A]">
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-2">
                02 // Engineering Architecture
              </span>
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#111111] mb-4">
                The Solution
              </h2>
              <p className="text-base text-[#3A3A35] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Role & Core Responsibilities */}
          <div className="p-8 sm:p-10 bg-white border-2 border-[#1A1A1A] shadow-[6px_6px_0px_0px_#1A1A1A] mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-2">
              03 // Scope &amp; Contribution
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111] mb-4">
              My Engineering Role
            </h2>
            <p className="text-base sm:text-lg text-[#222222] leading-relaxed">
              {project.myRoleDescription}
            </p>
          </div>

          {/* System Architecture Visualization with Framer Motion scroll animations */}
          <SystemArchitectureVisualization workflow={project.architectureWorkflow} />

          {/* Key Engineering Decisions */}
          <div className="mb-16">
            <div className="border-b border-[#1A1A1A] pb-4 mb-8 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-1">
                  05 // Architectural Rigor
                </span>
                <h2 className="text-3xl font-black uppercase tracking-tight text-[#111111]">
                  Key Engineering Decisions
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.keyEngineeringDecisions.map((dec, i) => (
                <div
                  key={i}
                  className="p-7 bg-white border-2 border-[#1A1A1A] shadow-[4px_4px_0px_0px_#1A1A1A]"
                >
                  <h3 className="text-lg font-bold text-[#111111] uppercase tracking-tight mb-3">
                    {dec.title}
                  </h3>
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div>
                      <span className="font-mono font-bold text-[#6B6B65] uppercase block text-[11px]">
                        Rationale:
                      </span>
                      <p className="text-[#333333] mt-0.5 leading-relaxed">{dec.rationale}</p>
                    </div>
                    <div className="pt-2 border-t border-[#1A1A1A]/10">
                      <span className="font-mono font-bold text-[#111111] uppercase block text-[11px]">
                        Engineering Outcome:
                      </span>
                      <p className="text-[#111111] font-medium mt-0.5 leading-relaxed">{dec.outcome}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Stack Breakdown */}
          <div className="bg-white border-2 border-[#1A1A1A] p-8 sm:p-10 shadow-[6px_6px_0px_0px_#1A1A1A] mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-1">
              06 // Verified Technology Stack
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111] mb-6">
              Technologies &amp; Libraries
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.technologies.frontend && (
                <div className="p-4 bg-[#F5F3EE] border border-[#1A1A1A]/15">
                  <span className="text-xs font-mono font-bold uppercase text-[#111111] block mb-2">
                    Frontend Layer
                  </span>
                  <ul className="space-y-1 text-xs font-mono text-[#444444]">
                    {project.technologies.frontend.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies.backend && (
                <div className="p-4 bg-[#F5F3EE] border border-[#1A1A1A]/15">
                  <span className="text-xs font-mono font-bold uppercase text-[#111111] block mb-2">
                    Backend Layer
                  </span>
                  <ul className="space-y-1 text-xs font-mono text-[#444444]">
                    {project.technologies.backend.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies.ai && (
                <div className="p-4 bg-[#F5F3EE] border border-[#1A1A1A]/15">
                  <span className="text-xs font-mono font-bold uppercase text-[#111111] block mb-2">
                    AI &amp; Models
                  </span>
                  <ul className="space-y-1 text-xs font-mono text-[#444444]">
                    {project.technologies.ai.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies.database && (
                <div className="p-4 bg-[#F5F3EE] border border-[#1A1A1A]/15">
                  <span className="text-xs font-mono font-bold uppercase text-[#111111] block mb-2">
                    Database &amp; Storage
                  </span>
                  <ul className="space-y-1 text-xs font-mono text-[#444444]">
                    {project.technologies.database.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies.auth && (
                <div className="p-4 bg-[#F5F3EE] border border-[#1A1A1A]/15">
                  <span className="text-xs font-mono font-bold uppercase text-[#111111] block mb-2">
                    Authentication &amp; Security
                  </span>
                  <ul className="space-y-1 text-xs font-mono text-[#444444]">
                    {project.technologies.auth.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies.tooling && (
                <div className="p-4 bg-[#F5F3EE] border border-[#1A1A1A]/15">
                  <span className="text-xs font-mono font-bold uppercase text-[#111111] block mb-2">
                    Tooling &amp; Real-Time APIs
                  </span>
                  <ul className="space-y-1 text-xs font-mono text-[#444444]">
                    {project.technologies.tooling.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-4 bg-[#F5F3EE] border border-[#1A1A1A]/15">
                <span className="text-xs font-mono font-bold uppercase text-[#111111] block mb-2">
                  Core Highlights
                </span>
                <ul className="space-y-1 text-xs font-mono text-[#444444]">
                  {project.technologies.core.map((t) => (
                    <li key={t}>· {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Special Section for Hirevium: Multi-Persona AI Hiring War Room */}
          {isHirevium && project.personas && (
            <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-8 sm:p-12 shadow-[10px_10px_0px_0px_#C7FF3D] mb-16">
              <div className="border-b border-[#2A2A2A] pb-6 mb-8">
                <span className="text-xs font-mono uppercase tracking-widest text-[#C7FF3D] block mb-1">
                  Flagship Feature Spotlight
                </span>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
                  The AI Hiring War Room: 4 Synthetic Personas
                </h2>
                <p className="text-sm font-mono text-[#AAAAAA] mt-2 max-w-3xl">
                  Rather than producing a generic binary score, HIREVIUM synthesizes multi-dimensional evaluations across four specialized engineering leadership personas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.personas.map((persona) => (
                  <div
                    key={persona.name}
                    className="p-6 bg-[#181818] border border-[#2E2E2E]"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-[#262626] mb-3">
                      <span className="text-lg font-bold text-white uppercase">
                        {persona.name}
                      </span>
                      <span className="text-xs font-mono text-[#C7FF3D] uppercase">
                        {persona.title}
                      </span>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm">
                      <div>
                        <span className="text-[11px] font-mono uppercase text-[#888888] block">Primary Focus:</span>
                        <p className="text-[#CCCCCC] mt-0.5">{persona.focus}</p>
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase text-[#888888] block">Evaluation Criteria:</span>
                        <p className="text-[#AAAAAA] mt-0.5">{persona.evaluationCriteria}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Product Features Grid */}
          <div className="mb-16">
            <div className="border-b border-[#1A1A1A] pb-4 mb-8 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-1">
                  07 // Functional Capabilities
                </span>
                <h2 className="text-3xl font-black uppercase tracking-tight text-[#111111]">
                  Verified Product Features
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.features.map((feat, i) => (
                <div
                  key={i}
                  className="p-6 bg-white border-2 border-[#1A1A1A] shadow-[4px_4px_0px_0px_#1A1A1A]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-[#111111]" />
                    <h3 className="text-base font-bold text-[#111111] uppercase tracking-tight">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Actions & Repository */}
          <div className="p-8 sm:p-12 bg-white border-2 border-[#1A1A1A] shadow-[8px_8px_0px_0px_#1A1A1A] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#6B6B65] block mb-1">
                Verified Codebase
              </span>
              <h3 className="text-2xl font-black uppercase tracking-tight text-[#111111]">
                Inspect the Implementation
              </h3>
              <p className="text-sm font-mono text-[#6B6B65] mt-1">
                Explore the open source repository or experience the live system demo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border-2 border-[#1A1A1A] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#111111] text-white border-2 border-[#1A1A1A] hover:bg-[#C7FF3D] hover:text-black transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
