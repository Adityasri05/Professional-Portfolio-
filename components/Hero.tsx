import { ArrowDown, ArrowUpRight, Github, Linkedin, Code, Sparkles, MapPin, Terminal, Cpu } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#1A1A1A] pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Background architectural grid pattern subtle */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-grid-dots" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Status indicator with refined responsive typography and architectural styling */}
        <div
          className="inline-flex items-center gap-2 sm:gap-2.5 md:gap-3 px-3 py-1.5 sm:px-3.5 sm:py-2 md:px-4 md:py-2.5 bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A] sm:shadow-[3px_3px_0px_0px_#1A1A1A] text-[10px] sm:text-[11px] md:text-xs lg:text-[12px] xl:text-[13px] font-mono font-medium tracking-wider md:tracking-widest uppercase mb-6 sm:mb-8 md:mb-10 lg:mb-10 max-w-full"
          aria-label={`Status: ${profile.status.availableFor}`}
        >
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7FF3D] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#C7FF3D]"></span>
          </span>
          <span className="text-[#C7FF3D] font-bold tracking-widest hidden sm:inline shrink-0">
            STATUS //
          </span>
          <span className="truncate sm:whitespace-normal">{profile.status.availableFor}</span>
        </div>

        {/* Editorial Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
          {/* Left Column: Oversized Hero Typography */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              {/* Massive Name Typography with refined tablet & desktop scaling */}
              <h1
                className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[90px] 2xl:text-[102px] font-black tracking-tight sm:tracking-tighter text-[#111111] uppercase leading-[0.9] sm:leading-[0.88] md:leading-[0.88] lg:leading-[0.86] select-none"
              >
                <span className="block">{profile.firstName}</span>
                <span className="block text-[#111111]/90">{profile.lastName}</span>
              </h1>

              {/* Subhead with High-Contrast Stripe & Responsive Scaling */}
              <div
                className="mt-5 sm:mt-6 md:mt-8 pt-4 sm:pt-5 md:pt-6 border-t-2 border-[#1A1A1A]"
              >
                <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 text-base sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl font-black uppercase tracking-tight text-[#111111]">
                  <span>SOFTWARE ENGINEER</span>
                  <span className="text-[#111111] bg-[#C7FF3D] border-2 border-[#1A1A1A] px-2 sm:px-2.5 py-0.5 text-xs sm:text-sm md:text-base lg:text-lg font-mono font-bold tracking-tight">
                    AI/ML × FULL-STACK
                  </span>
                </div>
              </div>

              {/* Supporting Line with Refined Breakpoint Scaling */}
              <p
                className="mt-4 sm:mt-5 md:mt-6 text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl text-[#2B2B28] max-w-2xl font-normal leading-relaxed text-balance"
              >
                &ldquo;{profile.tagline}&rdquo;
              </p>

              {/* Animated Floating AI/ML Tooling Badges */}
              <div
                className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2"
              >
                {[
                  { name: 'GenAI (Gemini 2.5)', icon: Sparkles, bg: 'bg-[#C7FF3D] text-[#111111] border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A]' },
                  { name: 'RAG Pipelines', icon: Cpu, bg: 'bg-white text-[#111111] border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A]' },
                  { name: 'LangGraph Multi-Agent', icon: Terminal, bg: 'bg-white text-[#111111] border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A]' },
                  { name: 'VectorDB Indexing', icon: Code, bg: 'bg-white text-[#111111] border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A]' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.name}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider border cursor-default select-none hover:scale-105 hover:-translate-y-0.5 transition-transform duration-150 ${item.bg}`}
                    >
                      <Icon className="w-3 h-3 text-[#111111]" />
                      <span>{item.name}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Quick Proof Signals with Responsive Editorial Math & AI/ML Details */}
            <div
              className="mt-6 sm:mt-8 md:mt-10 pt-5 sm:pt-6 border-t-2 border-[#1A1A1A]"
            >
              {/* Responsive 5-Column Proof Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
                {/* AI / ML Highlight Metric */}
                <div className="p-2 sm:p-2.5 bg-[#C7FF3D]/15 border border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A] group hover:-translate-y-1 transition-all">
                  <div className="flex items-center justify-between sm:block">
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#111111] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#111111]" />
                      </span>
                      <span className="block text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-black font-mono text-[#111111]">
                        GENAI &amp; RAG
                      </span>
                    </div>
                    <span className="inline-block sm:hidden text-[9px] font-mono font-bold bg-[#111111] text-[#C7FF3D] px-1.5 py-0.5 uppercase tracking-wider">
                      AI/ML
                    </span>
                  </div>
                  <span className="block text-[10px] sm:text-[11px] md:text-xs font-mono uppercase tracking-wider text-[#111111] mt-1 font-bold">
                    LangGraph &amp; VectorDB
                  </span>
                </div>

                <div className="group hover:-translate-y-1 transition-transform">
                  <span className="block text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-black font-mono text-[#111111]">
                    FASTAPI
                  </span>
                  <span className="block text-[10px] sm:text-[11px] md:text-xs font-mono uppercase tracking-wider text-[#6B6B65] mt-1 font-semibold">
                    Async Backends
                  </span>
                </div>

                <div className="group hover:-translate-y-1 transition-transform">
                  <span className="block text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-black font-mono text-[#111111]">
                    NEXT.JS
                  </span>
                  <span className="block text-[10px] sm:text-[11px] md:text-xs font-mono uppercase tracking-wider text-[#6B6B65] mt-1 font-semibold">
                    Production React
                  </span>
                </div>

                <div className="group hover:-translate-y-1 transition-transform">
                  <span className="block text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-black font-mono text-[#111111] tabular-nums">
                    60+
                  </span>
                  <span className="block text-[10px] sm:text-[11px] md:text-xs font-mono uppercase tracking-wider text-[#6B6B65] mt-1 font-semibold">
                    LeetCode DSA
                  </span>
                </div>

                <div className="group hover:-translate-y-1 transition-transform">
                  <span className="block text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl font-black font-mono text-[#111111]">
                    100+
                  </span>
                  <span className="block text-[10px] sm:text-[11px] md:text-xs font-mono uppercase tracking-wider text-[#6B6B65] mt-1 font-semibold">
                    GDG Community
                  </span>
                </div>
              </div>

              {/* AI / ML Architecture & Core Details Strip */}
              <div className="mt-4 pt-3.5 border-t border-[#1A1A1A]/15 flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono bg-[#F5F3EE]/80 p-2 sm:p-2.5 border border-[#1A1A1A]/10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#111111] text-[#C7FF3D] font-bold text-[10px] tracking-wider uppercase border border-[#1A1A1A] shadow-[2px_2px_0px_0px_#C7FF3D] shrink-0">
                  <Sparkles className="w-3 h-3 text-[#C7FF3D] animate-spin" />
                  AI / ML SPECIALIZATION
                </span>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-[#2B2B28]">
                  <span className="font-semibold text-[#111111] bg-[#C7FF3D]/30 px-1 py-0.5 border border-[#C7FF3D]/60">
                    GenAI (Gemini 2.5 SDK)
                  </span>
                  <span className="text-[#888888]">✦</span>
                  <span className="font-semibold text-[#111111] bg-[#C7FF3D]/20 px-1 py-0.5 border border-[#C7FF3D]/30">
                    RAG Retrieval Pipelines
                  </span>
                  <span className="text-[#888888]">✦</span>
                  <span className="font-semibold text-[#111111] bg-[#C7FF3D]/20 px-1 py-0.5 border border-[#C7FF3D]/30">
                    LangGraph Multi-Agent
                  </span>
                  <span className="text-[#888888]">✦</span>
                  <span className="font-semibold text-[#111111] bg-[#C7FF3D]/20 px-1 py-0.5 border border-[#C7FF3D]/30">
                    VectorDB (Chroma/Pinecone)
                  </span>
                  <span className="text-[#888888]">✦</span>
                  <span className="hover:text-black transition-colors">Adaptive Interview Difficulty Engine</span>
                </div>
              </div>
            </div>

            {/* CTAs and Social Handles */}
            <div
              className="mt-8 sm:mt-9 md:mt-10 flex flex-wrap items-center gap-3 sm:gap-4 pt-2"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 md:px-7 md:py-4 text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] hover:bg-[#C7FF3D] hover:text-[#111111] transition-all shadow-[4px_4px_0px_0px_#1A1A1A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 md:px-7 md:py-4 text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#C7FF3D] text-[#111111] border-2 border-[#1A1A1A] hover:bg-[#F5F3EE] transition-all shadow-[4px_4px_0px_0px_#1A1A1A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-2 ml-0 sm:ml-2">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 sm:p-3.5 md:p-3.5 bg-white border-2 border-[#1A1A1A] hover:bg-[#111111] hover:text-white transition-all shadow-[2px_2px_0px_0px_#1A1A1A]"
                  title="GitHub: Adityasri05"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 sm:p-3.5 md:p-3.5 bg-white border-2 border-[#1A1A1A] hover:bg-[#111111] hover:text-white transition-all shadow-[2px_2px_0px_0px_#1A1A1A]"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={profile.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode Profile"
                  className="p-3 sm:p-3.5 md:p-3.5 bg-white border-2 border-[#1A1A1A] hover:bg-[#111111] hover:text-white transition-all shadow-[2px_2px_0px_0px_#1A1A1A]"
                  title="LeetCode: championonfire_240705"
                >
                  <Code className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Profile Identity Frame */}
          <div
            className="lg:col-span-4 mt-8 lg:mt-0"
          >
            <div className="bg-[#111111] text-[#F5F3EE] p-6 sm:p-7 border-2 border-[#1A1A1A] shadow-[8px_8px_0px_0px_#C7FF3D] relative overflow-hidden">
              {/* Corner badge */}
              <div className="flex items-center justify-between pb-5 border-b border-[#2A2A2A]">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#C7FF3D]" />
                  <span className="text-xs font-mono tracking-wider uppercase text-[#C7FF3D]">ENGINEERING PROFILE</span>
                </div>
                <span className="text-[11px] font-mono text-[#888888]">{profile.education.location}</span>
              </div>

              {/* Verified Identity Card Content */}
              <div className="pt-6 space-y-5">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#888888] block">Full Name</span>
                  <p className="text-2xl font-bold tracking-tight text-white mt-0.5">{profile.name}</p>
                </div>

                <div className="p-4 bg-[#1A1A1A] border border-[#2A2A2A]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C7FF3D] block">Core Education</span>
                  <p className="text-sm font-semibold text-white mt-1">B.Tech in Computer Science &amp; Engineering</p>
                  <p className="text-xs text-[#AAAAAA] mt-0.5">{profile.education.institution}</p>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-2.5 text-xs text-[#DDDDDD]">
                    <span className="text-[#C7FF3D] font-mono font-bold">01/</span>
                    <div>
                      <span className="font-semibold text-white">Hirevium AI Platform:</span> Built with GenAI, RAG context retrieval, LangGraph StateGraph, and VectorDB semantic indexing.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-[#DDDDDD]">
                    <span className="text-[#C7FF3D] font-mono font-bold">02/</span>
                    <div>
                      <span className="font-semibold text-white">GDG on Campus SRMCEM:</span> Organizer / Lead Contributor driving technical workshops &amp; hackathons.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-[#DDDDDD]">
                    <span className="text-[#C7FF3D] font-mono font-bold">03/</span>
                    <div>
                      <span className="font-semibold text-white">SRDT Pvt. Ltd.:</span> Ex-Software Development Intern with feature implementation &amp; SDLC experience.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-[#DDDDDD]">
                    <span className="text-[#C7FF3D] font-mono font-bold">04/</span>
                    <div>
                      <span className="font-semibold text-white">LeetCode Solver:</span> 60+ algorithmic challenges solved in Java with focus on optimization.
                    </div>
                  </div>
                </div>

                {/* Technical Stack Tags in Unboxed Editorial Flow */}
                <div className="pt-4 border-t border-[#2A2A2A]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] block mb-2">Core Competencies</span>
                  <p className="text-xs font-mono text-[#C7FF3D] leading-relaxed">
                    GenAI · RAG · LangGraph · VectorDB · Gemini 2.5 SDK · Python · FastAPI · Next.js · Java · System Design
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#888888]">
                  <span>STATUS: READY FOR INTERVIEW</span>
                  <span className="text-white font-bold">2026 COHORT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
