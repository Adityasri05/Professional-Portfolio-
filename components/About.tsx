import { CheckCircle2, Building, GraduationCap, Users, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 border-b border-[#1A1A1A] bg-[#F5F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-[#1A1A1A] pb-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 bg-[#C7FF3D] border border-[#1A1A1A]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#6B6B65]">
                01 // Professional Narrative
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#111111] leading-none text-balance">
              {profile.bioHeading}
            </h2>
          </div>
          <span className="text-xs font-mono text-[#6B6B65] uppercase shrink-0">
            SRMCEM · CSE UNDERGRAD · INDIA
          </span>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Narrative Column */}
          <div className="lg:col-span-7 space-y-6 text-[#1A1A1A] text-base sm:text-lg leading-relaxed">
            <p className="font-medium text-[#111111]">
              Aditya Srivastav is an undergraduate in Computer Science &amp; Engineering at{' '}
              <span className="font-bold underline decoration-[#C7FF3D] decoration-4 underline-offset-2">
                Shri Ramswaroop Memorial College of Engineering and Management (SRMCEM)
              </span>
              , specializing in building production-oriented full-stack web applications and AI-integrated systems.
            </p>

            <p>
              His engineering philosophy centers on architectural reliability and practical utility. Rather than
              treating AI as an ornamental wrapper, he designs stateful multi-agent workflows, adaptive evaluation
              engines, and robust backend microservices capable of handling real-world operational edge cases.
            </p>

            <p>
              Beyond individual coding, Aditya serves as an Organizer and Lead Contributor for{' '}
              <span className="font-semibold">GDG on Campus — SRMCEM</span>, where he coordinates technical workshops,
              hackathons, and peer code labs for over a hundred student developers. His prior internship at{' '}
              <span className="font-semibold">SRDT Pvt. Ltd.</span> grounded his practices in enterprise SDLC protocols,
              formal code reviews, and structured debugging methodologies.
            </p>

            {/* Verified Focus Areas Checklist */}
            <div className="pt-6">
              <span className="text-xs font-mono uppercase tracking-wider text-[#6B6B65] block mb-4 font-bold">
                Core Engineering Focus Areas
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profile.education.currentFocus.map((focus) => (
                  <div
                    key={focus}
                    className="flex items-center gap-2.5 p-3 bg-white border border-[#1A1A1A] shadow-[2px_2px_0px_0px_#1A1A1A] hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-150"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-tight text-[#111111]">
                      {focus}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Proof Column: Verification Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Block */}
            <div
              className="p-6 bg-white border-2 border-[#1A1A1A] shadow-[6px_6px_0px_0px_#1A1A1A] hover:-translate-y-1 transition-transform duration-200"
            >
              <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider text-[#6B6B65]">
                <GraduationCap className="w-4 h-4 text-[#111111]" />
                <span>Academic Foundation</span>
              </div>
              <h3 className="text-lg font-bold text-[#111111]">
                B.Tech in Computer Science &amp; Engineering
              </h3>
              <p className="text-sm text-[#444444] mt-1 font-medium">
                {profile.education.institution}
              </p>
              <div className="mt-4 pt-4 border-t border-[#1A1A1A]/10 text-xs text-[#6B6B65] space-y-1">
                <div className="flex justify-between">
                  <span>Location</span>
                  <span className="font-mono text-[#111111]">{profile.education.location}</span>
                </div>
                <div className="flex justify-between">
                  <span>Degree Status</span>
                  <span className="font-mono font-bold text-[#111111]">Pursuing B.Tech CSE</span>
                </div>
              </div>
            </div>

            {/* Internship Verification */}
            <div
              className="p-6 bg-[#111111] text-[#F5F3EE] border-2 border-[#1A1A1A] shadow-[6px_6px_0px_0px_#C7FF3D] hover:-translate-y-1 transition-transform duration-200"
            >
              <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider text-[#C7FF3D]">
                <Building className="w-4 h-4" />
                <span>Industry Practice</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Software Development Intern
              </h3>
              <p className="text-sm text-[#CCCCCC] mt-1">
                SRDT Pvt. Ltd.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#DDDDDD] border-t border-[#2A2A2A] pt-4">
                <li className="flex items-center gap-2">
                  <span className="text-[#C7FF3D]">▸</span>
                  <span>Feature implementation &amp; bug remediation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#C7FF3D]">▸</span>
                  <span>Peer code reviews &amp; clean code compliance</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#C7FF3D]">▸</span>
                  <span>Collaborative agile SDLC sprint execution</span>
                </li>
              </ul>
            </div>

            {/* Community Leadership Verification */}
            <div
              className="p-6 bg-[#C7FF3D] border-2 border-[#1A1A1A] text-[#111111] shadow-[6px_6px_0px_0px_#1A1A1A] hover:-translate-y-1 transition-transform duration-200"
            >
              <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider text-[#111111]">
                <Users className="w-4 h-4" />
                <span>Community Impact</span>
              </div>
              <h3 className="text-lg font-black text-[#111111] uppercase">
                GDG on Campus — SRMCEM
              </h3>
              <p className="text-sm font-semibold text-[#111111] mt-1">
                Organizer / Lead Contributor
              </p>
              <p className="text-xs text-[#222222] mt-2 leading-relaxed">
                Directing hackathons, developer bootcamps, and technical initiatives reaching 100+ students.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
