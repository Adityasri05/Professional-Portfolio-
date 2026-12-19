import { ArrowUpRight, Cpu, Layers, GitBranch, Users, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Capabilities() {
  const iconMap: Record<string, React.ReactNode> = {
    '01': <Cpu className="w-6 h-6" />,
    '02': <Layers className="w-6 h-6" />,
    '03': <GitBranch className="w-6 h-6" />,
    '04': <Users className="w-6 h-6" />,
  };

  return (
    <section id="capabilities" className="py-20 lg:py-28 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-[#1A1A1A] pb-6 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-2">
              02 // Core Pillars
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#111111]">
              Capabilities
            </h2>
          </div>
          <p className="text-sm font-mono text-[#6B6B65] max-w-xs">
            Disciplined software engineering applied across algorithmic depth, autonomous AI pipelines, and product architecture.
          </p>
        </div>

        {/* 4 Large Editorial Capability Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {profile.capabilities.map((cap) => (
            <div
              key={cap.number}
              className={`group p-8 sm:p-10 bg-white border-2 border-[#1A1A1A] transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden ${
                cap.featured
                  ? 'shadow-[8px_8px_0px_0px_#C7FF3D] border-[#1A1A1A]'
                  : 'shadow-[6px_6px_0px_0px_#1A1A1A] hover:shadow-[10px_10px_0px_0px_#C7FF3D]'
              }`}
            >
              {/* Highlight ribbon for Pillar 01 AI/ML */}
              {cap.featured && (
                <div className="absolute top-0 right-0 bg-[#111111] text-[#C7FF3D] px-3.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-1.5 border-b border-l border-[#1A1A1A]">
                  <Sparkles className="w-3 h-3 text-[#C7FF3D]" />
                  <span>CORE SPECIALIZATION</span>
                </div>
              )}

              <div>
                {/* Top index and category row */}
                <div className="flex items-center justify-between pb-6 border-b border-[#1A1A1A]/10 mt-1">
                  <span className="text-3xl sm:text-4xl font-black font-mono text-[#111111] tabular-nums">
                    {cap.number}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#6B6B65] px-2 py-1 bg-[#F5F3EE] border border-[#1A1A1A]/10 font-semibold">
                      {cap.tag}
                    </span>
                    <div className="p-2 bg-[#111111] text-white">
                      {iconMap[cap.number]}
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111] mt-6 group-hover:text-black">
                  {cap.title}
                </h3>

                {/* Description */}
                <p className="text-base text-[#333333] mt-3 leading-relaxed">
                  {cap.description}
                </p>

                {/* Specific Tooling & Framework Chips */}
                {cap.tooling && cap.tooling.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-[#1A1A1A]/10">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B6B65] block mb-2 font-bold">
                      Key Tooling &amp; Frameworks
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cap.tooling.map((tool) => (
                        <span
                          key={tool}
                          className={`px-2 py-0.5 text-[10px] font-mono font-semibold border ${
                            cap.featured
                              ? 'bg-[#111111] text-[#C7FF3D] border-[#111111]'
                              : 'bg-[#F5F3EE] text-[#222222] border-[#1A1A1A]/15'
                          }`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Concrete details with labeled highlights */}
                <div className="mt-6 pt-5 border-t border-[#1A1A1A]/10">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#888888] block mb-3 font-semibold">
                    Verified Competencies &amp; System Details
                  </span>
                  <ul className="space-y-2.5">
                    {cap.details.map((detail, idx) => {
                      const colonIndex = detail.indexOf(':');
                      const hasLabel = colonIndex !== -1;
                      const label = hasLabel ? detail.substring(0, colonIndex) : '';
                      const rest = hasLabel ? detail.substring(colonIndex + 1) : detail;

                      return (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-normal text-[#222222] leading-snug">
                          <span className="w-1.5 h-1.5 bg-[#C7FF3D] border border-[#1A1A1A] shrink-0 mt-1.5" />
                          <div>
                            {hasLabel ? (
                              <>
                                <strong className="font-bold text-[#111111]">{label}:</strong>
                                <span className="text-[#3A3A36]">{rest}</span>
                              </>
                            ) : (
                              <span>{detail}</span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Bottom footer tag */}
              <div className="mt-8 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#6B6B65]">
                <span>Pillar {cap.number} of 04</span>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1 text-[#111111] font-bold group-hover:translate-x-1 transition-transform hover:text-[#000000]"
                >
                  <span>SEE IN PROJECTS</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
