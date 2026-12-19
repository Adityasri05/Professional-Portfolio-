import { Calendar, CheckCircle2, Milestone, ArrowRight } from 'lucide-react';
import { ProjectMilestone } from '@/data/projects';

interface ProjectTimelineProps {
  milestones: ProjectMilestone[];
  overallTimeline: string;
}

export default function ProjectTimeline({
  milestones,
  overallTimeline,
}: ProjectTimelineProps) {
  return (
    <div className="bg-white border-2 border-[#1A1A1A] p-8 sm:p-10 shadow-[6px_6px_0px_0px_#1A1A1A] mb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#1A1A1A]/10 gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-1">
            Chronological Lifecycle
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111]">
            Development Milestones &amp; Iteration
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono px-3.5 py-1.5 bg-[#F5F3EE] border border-[#1A1A1A]/15 text-[#111111]">
          <Calendar className="w-3.5 h-3.5 text-[#111111]" />
          <span>Span: {overallTimeline}</span>
        </div>
      </div>

      {/* Chronological Milestone Stepper */}
      <div className="relative border-l-2 border-[#1A1A1A] ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10">
        {milestones.map((m, idx) => (
          <div key={idx} className="relative group">
            {/* Step node dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 bg-[#C7FF3D] border-2 border-[#1A1A1A] group-hover:scale-125 transition-transform" />

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
                {m.phase}
              </span>
              <span className="text-xs font-mono text-[#6B6B65]">
                {m.period}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#111111]">
              {m.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#444444] mt-2 leading-relaxed max-w-3xl">
              {m.description}
            </p>

            {/* Deliverables tags */}
            <div className="mt-3.5 pt-3 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-[#888888] font-bold">
                Shipped:
              </span>
              {m.deliverables.map((del, dIdx) => (
                <span
                  key={dIdx}
                  className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 bg-[#F5F3EE] border border-[#1A1A1A]/15 text-[#111111]"
                >
                  <CheckCircle2 className="w-3 h-3 text-[#111111]" />
                  <span>{del}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
