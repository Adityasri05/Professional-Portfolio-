import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Github, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';

function ProjectVisual({ title, index }: { title: string; index: number }) {
  return (
    <div className="project-visual relative flex min-h-[190px] items-end overflow-hidden rounded-xl border border-white/[.08] bg-[#171B20] p-5 sm:min-h-[220px]">
      <div className="project-visual-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="absolute right-7 top-7 h-24 w-24 rounded-full border border-[#91B4D4]/20" aria-hidden="true" />
      <div className="absolute right-12 top-12 h-14 w-14 rounded-full border border-[#91B4D4]/30" aria-hidden="true" />
      <div className="absolute right-[4.4rem] top-[4.4rem] h-2 w-2 rounded-full bg-[#91B4D4] shadow-[0_0_20px_4px_rgba(145,180,212,.35)]" aria-hidden="true" />
      <div className="relative z-10">
        <span className="mb-2 block font-mono text-[10px] uppercase tracking-[.22em] text-[#91B4D4]">Selected work / {String(index + 1).padStart(2, '0')}</span>
        <p className="max-w-[80%] text-2xl font-semibold tracking-tight text-[#E8EBEF] sm:text-3xl">{title}</p>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 5);

  return (
    <section id="work" className="border-b border-white/10 bg-[#101113] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 border-b border-white/10 pb-8 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[.24em] text-[#91B4D4]">01 / Selected work</p>
            <h2 className="text-4xl font-semibold tracking-[-.055em] text-[#F1F0EC] sm:text-5xl lg:text-6xl">A few things<br className="hidden sm:block" /> I&apos;ve built.</h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-7 text-[#9DA3AC]">A selection of experiments and products across AI, backend systems and full-stack engineering.</p>
            <Link href="/projects" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-[#C8D8E8] transition hover:text-white">
              Explore project archive <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <article key={project.id} className="project-card group flex h-full flex-col rounded-2xl border border-white/[.09] bg-[#15181C] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#7798B8]/45 sm:p-5">
              <ProjectVisual title={project.title} index={index} />
              <div className="flex flex-1 flex-col px-1 pb-1 pt-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[.18em] text-[#91B4D4]">{project.category}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[.14em] text-[#A8AFB8]">{project.lifecycleStage}</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#F1F0EC]">{project.title}</h3>
                <p className="mt-2 text-xs uppercase tracking-[.13em] text-[#858D98]">{project.subtitle}</p>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#A9AFB8]">{project.tagline}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.core.slice(0, 4).map((technology) => (
                    <span key={technology} className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-[10px] text-[#B9C0C8]">{technology}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/[.08] pt-5 mt-7">
                  <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-[#E7E8EA] transition hover:text-[#A9C6E2]">
                    Case study <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <div className="flex items-center gap-3">
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`} className="text-[#929AA5] transition hover:text-white"><ExternalLink className="h-4 w-4" /></a>}
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} GitHub repository`} className="text-[#929AA5] transition hover:text-white"><Github className="h-4 w-4" /></a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
