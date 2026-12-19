import { Building, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experiences, education } from '@/data/experience';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 lg:py-28 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className="border-b border-[#1A1A1A] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 bg-[#C7FF3D] border border-[#1A1A1A]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65]">
                07 // Track Record &amp; History
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#111111]">
              Experience &amp; Timeline
            </h2>
          </div>
          <p className="text-sm font-mono text-[#6B6B65] max-w-xs">
            Hands-on software development exposure and continuous academic excellence.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="space-y-10">
          {/* Work Experience Item: SRDT */}
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="p-8 sm:p-10 bg-white border-2 border-[#1A1A1A] shadow-[8px_8px_0px_0px_#1A1A1A] hover:-translate-y-1 transition-transform duration-200"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-[#1A1A1A]/10">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-[#C7FF3D] border border-[#1A1A1A] text-black">
                      {exp.type}
                    </span>
                    <span className="text-xs font-mono text-[#6B6B65]">· {exp.period}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#111111]">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-4 mt-1 text-sm font-semibold text-[#444444]">
                    <span className="flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-[#111111]" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1.5 text-[#6B6B65] font-normal">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 lg:max-w-xs">
                  {exp.skillsApplied.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono px-2.5 py-1 bg-[#F5F3EE] border border-[#1A1A1A]/15 text-[#111111]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Summary & Verified Highlights */}
              <div className="pt-6 space-y-4">
                <p className="text-base text-[#333333] leading-relaxed">
                  {exp.summary}
                </p>

                <div className="pt-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#6B6B65] block mb-3 font-bold">
                    Verified Contributions &amp; Workflow Responsibilities
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.verifiedHighlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 bg-[#F5F3EE] border border-[#1A1A1A]/10 text-xs sm:text-sm text-[#222222]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Education Foundation Block */}
          <div
            className="p-8 sm:p-10 bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_0px_#C7FF3D] hover:-translate-y-1 transition-transform duration-200"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-[#2A2A2A]">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-[#C7FF3D] text-black">
                    Undergraduate Degree
                  </span>
                  <span className="text-xs font-mono text-[#888888]">· {education.timeline}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                  {education.degree}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-[#CCCCCC] mt-1">
                  {education.field}
                </p>
                <p className="text-xs sm:text-sm text-[#888888] mt-0.5 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#C7FF3D]" />
                  <span>{education.institution} ({education.institutionShort})</span>
                </p>
              </div>

              <div className="text-xs font-mono text-[#AAAAAA] space-y-1">
                <div className="flex justify-between gap-4">
                  <span>Location:</span>
                  <span className="text-white">{education.location}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Status:</span>
                  <span className="text-[#C7FF3D] font-bold">{education.status}</span>
                </div>
              </div>
            </div>

            {/* Core Academic Foundations */}
            <div className="pt-6">
              <span className="text-xs font-mono uppercase tracking-wider text-[#888888] block mb-3 font-bold">
                Core Computer Science Rigor
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {education.coreSubjects.map((subject) => (
                  <div
                    key={subject}
                    className="p-2.5 bg-[#1A1A1A] border border-[#2E2E2E] text-xs font-mono text-[#DDDDDD]"
                  >
                    {subject}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
