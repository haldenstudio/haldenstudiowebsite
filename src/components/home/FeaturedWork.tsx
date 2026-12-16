import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '@/components/shared/SafeImage';
import { portfolioProjects } from '@/data/projects';

export function FeaturedWork() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1E40AF]">Selected Architecture</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-3xl">
            Reference builds and concept demonstrations
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Every showcase entry is clearly labeled to distinguish completed client engagements
            from Halden Studio architectural demonstrations.
          </p>
        </div>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#1E40AF] whitespace-nowrap shrink-0"
        >
          <span>Explore portfolio</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {portfolioProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
              <SafeImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-[#1E40AF]">{project.classification}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {project.summary}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {project.technologies.join(' · ')}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
