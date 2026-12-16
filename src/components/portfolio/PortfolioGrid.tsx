'use client';

import { ArrowUpRight, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SafeImage } from '@/components/shared/SafeImage';
import type { ProjectItem } from '@/types';
import { cn } from '@/lib/utils';

interface PortfolioGridProps {
  projects: ProjectItem[];
}

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'real' | 'demo'>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const realCount = projects.filter((p) => p.classification === 'Real Client Project').length;
  const demoCount = projects.filter((p) => p.classification === 'Concept Demonstration').length;

  const filteredProjects = projects.filter((project) => {
    if (selectedFilter === 'real') {
      return project.classification === 'Real Client Project';
    }
    if (selectedFilter === 'demo') {
      return project.classification === 'Concept Demonstration';
    }
    return true;
  });

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <div>
      {/* Interactive segmented filter bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by classification"
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            onClick={() => setSelectedFilter('all')}
            className={cn(
              'rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0',
              selectedFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            All ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedFilter('demo')}
            className={cn(
              'rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0',
              selectedFilter === 'demo'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            Demonstrations ({demoCount})
          </button>
          <button
            type="button"
            onClick={() => setSelectedFilter('real')}
            className={cn(
              'rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0',
              selectedFilter === 'real'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            Client Work ({realCount})
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Demonstrations represent internal reference builds prepared by Halden Studio.
        </p>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <h3 className="text-base font-semibold text-slate-900">
            Client project archive opens after Phase 1 launch
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
            Halden Studio is currently onboarding its initial Phase 1 client engagements.
            Completed client launches will appear here with permission—we do not fabricate
            placeholder client logos or case studies.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setSelectedFilter('demo')}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
            >
              View Concept Demonstrations
            </button>
            <Link
              href="/contact"
              className="rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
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
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h2 className="mt-2.5 text-xl font-semibold text-slate-900">
                    {project.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>

                  <p className="mt-4 text-xs leading-relaxed text-slate-500">
                    <span className="font-medium text-slate-700">Stack: </span>
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-slate-600 hover:text-slate-900"
                    >
                      Live Site
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">Reference Build</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail inspection modal */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-[#1E40AF]">
                    {activeProject.classification}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeProject.year}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-slate-900"
                >
                  {activeProject.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <SafeImage
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Project Overview</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeProject.summary}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">Technical Architecture</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeProject.architectureNotes}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Technologies</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                    {activeProject.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Core Deliverables</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                    {activeProject.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
              <p className="text-xs text-slate-500">
                Interested in a similar architecture for your company?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8]"
              >
                Request Similar Build
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
