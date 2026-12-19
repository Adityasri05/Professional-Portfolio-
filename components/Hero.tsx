import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Code2 } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Hero() {
  return (
    <section className="hero-section relative isolate overflow-hidden border-b border-white/10">
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="mx-auto grid min-h-[min(760px,calc(100svh-72px))] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-8 lg:px-12 lg:py-24">
        <div className="relative z-10 max-w-3xl">
          <div className="mb-9 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[.24em] text-[#A8ADB5]">
            <span className="h-px w-8 bg-[#91B4D4]" />
            Portfolio / 2026
            <span className="text-[#91B4D4]">•</span>
            <span>{profile.education.institutionShort}</span>
          </div>

          <p className="mb-5 text-sm font-medium tracking-wide text-[#A8ADB5]">
            Hello, I&apos;m
          </p>
          <h1 className="max-w-4xl text-[clamp(3.6rem,9vw,7.8rem)] font-semibold leading-[.88] tracking-[-.075em] text-[#F1F0EC]">
            {profile.firstName}
            <span className="block text-[#AEB8C4]">{profile.lastName}</span>
          </h1>

          <div className="mt-9 max-w-xl border-l border-[#7798B8] pl-5 sm:pl-6">
            <p className="text-xl font-medium leading-snug text-[#E7E8EA] sm:text-2xl">
              Building intelligent systems that solve real problems.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#9DA3AC] sm:text-base">
              Computer Science &amp; Engineering student focused on AI, backend engineering and thoughtful full-stack products.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-3 rounded-full bg-[#F1F0EC] px-6 py-3.5 text-sm font-semibold text-[#111317] transition hover:bg-[#B8CDE0]">
              Explore selected work <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-[#E7E8EA] transition hover:border-[#91B4D4]/70 hover:text-white">
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs text-[#8E959F]">
            <span className="tracking-[.16em] uppercase">AI / ML</span>
            <span className="h-1 w-1 rounded-full bg-[#7798B8]" />
            <span className="tracking-[.16em] uppercase">Backend systems</span>
            <span className="h-1 w-1 rounded-full bg-[#7798B8]" />
            <span className="tracking-[.16em] uppercase">Product engineering</span>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:justify-end">
          <div className="orb-stage relative aspect-square w-full max-w-[460px]" aria-hidden="true">
            <div className="orb-halo absolute inset-[7%] rounded-full" />
            <div className="orb-ring orb-ring-one absolute inset-[10%] rounded-full" />
            <div className="orb-ring orb-ring-two absolute inset-[18%] rounded-full" />
            <div className="cinematic-orb absolute left-1/2 top-1/2 h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full">
              <span className="orb-highlight" />
              <span className="orb-shadow" />
            </div>
            <div className="absolute bottom-[13%] left-[4%] font-mono text-[10px] uppercase tracking-[.22em] text-[#717A86]">Systems / Thinking</div>
            <div className="absolute right-[1%] top-[17%] font-mono text-[10px] uppercase tracking-[.22em] text-[#91B4D4]">01 — Build</div>
            <div className="absolute bottom-[22%] right-[1%] h-2 w-2 rounded-full bg-[#91B4D4] shadow-[0_0_22px_5px_rgba(145,180,212,.35)]" />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 border-t border-white/10 px-5 py-5 text-[10px] uppercase tracking-[.2em] text-[#737B85] sm:px-8 lg:px-12">
        <span>Computer Science &amp; Engineering</span>
        <span className="hidden sm:inline">Lucknow, India</span>
        <div className="flex items-center gap-4">
          <a href={profile.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-white"><Github className="h-4 w-4" /></a>
          <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-white"><Linkedin className="h-4 w-4" /></a>
          <a href={profile.social.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="transition hover:text-white"><Code2 className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
