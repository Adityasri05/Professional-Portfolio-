import { Users, Award, Code, Compass, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';

export default function GdgLeadership() {
  const gdg = profile.gdg;

  return (
    <section id="community" className="py-20 lg:py-28 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-[#1A1A1A] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65] block mb-2">
              08 // Community &amp; Leadership
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#111111]">
              {gdg.title}
            </h2>
          </div>
          <span className="text-xs font-mono text-[#6B6B65] uppercase">
            COMMUNITY EMPOWERMENT · CAMPUS ECOSYSTEM
          </span>
        </div>

        {/* Big Editorial Feature Block */}
        <div className="bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] p-8 sm:p-12 shadow-[10px_10px_0px_0px_#C7FF3D]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Organization & Role */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 bg-[#C7FF3D] text-black font-mono font-bold text-xs uppercase tracking-wider">
                  Campus Leadership
                </div>
                <span className="text-xs font-mono text-[#AAAAAA]">SRMCEM CHAPTER</span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
                  {gdg.organization}
                </h3>
                <p className="text-lg sm:text-xl font-mono text-[#C7FF3D] font-bold mt-2">
                  {gdg.campus} — {gdg.role}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#CCCCCC] leading-relaxed">
                {gdg.description}
              </p>

              {/* Verified Initiatives */}
              <div className="pt-4 border-t border-[#2A2A2A]">
                <span className="text-xs font-mono uppercase tracking-wider text-[#888888] block mb-3">
                  Key Chapter Initiatives
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {gdg.initiatives.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#1A1A1A] border border-[#2E2E2E] text-xs font-medium text-[#DDDDDD] flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-[#C7FF3D] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Verified Metric Card */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
              <div className="p-6 bg-[#1A1A1A] border border-[#2E2E2E] text-center">
                <span className="text-6xl sm:text-7xl font-black font-mono text-[#C7FF3D] block tabular-nums">
                  100+
                </span>
                <span className="text-sm font-bold uppercase tracking-wider text-white mt-1 block font-mono">
                  STUDENTS IMPACTED
                </span>
                <p className="text-xs text-[#888888] mt-2 font-mono">
                  Direct engagement across technical sessions, peer coding circles, and hackathon guidance.
                </p>
              </div>

              <div className="p-6 bg-[#181818] border border-[#2E2E2E] space-y-3">
                <span className="text-xs font-mono text-[#888888] uppercase block">
                  LEADERSHIP PHILOSOPHY
                </span>
                <p className="text-xs text-[#CCCCCC] leading-relaxed">
                  &ldquo;A thriving developer community isn&apos;t just about hosting events; it&apos;s about removing intimidation from complex tech, teaching git workflows, and getting builders to deploy their first real apps.&rdquo;
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#888888]">
                  <span>ADITYA SRIVASTAV</span>
                  <span className="text-[#C7FF3D]">ORGANIZER</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
