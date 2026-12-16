import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { servicesList } from '@/data/services';
import { cn } from '@/lib/utils';

export function ServicesPreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#1E40AF]">Core Capabilities</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-3xl">
            End-to-end website engineering and ongoing care
          </h2>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#1E40AF] whitespace-nowrap shrink-0"
        >
          <span>View all services</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-6">
        {servicesList.map((service, index) => {
          const spanClass =
            index === 0 || index === 1 ? 'md:col-span-3' : 'md:col-span-2';
          return (
            <article
              key={service.id}
              className={cn(
                'flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7',
                spanClass,
              )}
            >
              <div>
                <p className="font-mono text-xs font-medium tabular-nums text-slate-500">
                  {service.number}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {service.number}. {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.shortDescription}
                </p>
              </div>
              <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {service.idealFor}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
