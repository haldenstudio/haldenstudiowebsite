import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { operatingModelHighlights } from '@/data/services';

export function ProcessPreview() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E40AF]">How Halden Studio Works</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-3xl">
              A service-led workflow from inquiry to long-term maintenance
            </h2>
          </div>
          <Link
            href="/process"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            <span>See the 7-step process</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {operatingModelHighlights.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-6"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-[#1E40AF]">
                Step {item.step}
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
