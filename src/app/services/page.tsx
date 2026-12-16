import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { CtaBanner } from '@/components/shared/CtaBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { servicesList } from '@/data/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore Halden Studio Phase 1 services: website development, customization, Cloudflare deployment, ongoing maintenance, and business website optimization.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="Services · Phase 1"
        title="Focused Website-as-a-Service capabilities."
        description="We operate as a dedicated engineering partner rather than a self-service template tool—managing design, customization, deployment, maintenance, and optimization for your business."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {servicesList.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-medium tabular-nums text-[#1E40AF]">
                    Service {service.number}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {service.fullDescription}
                  </p>
                  <p className="mt-4 text-sm text-slate-500">
                    <span className="font-medium text-slate-800">Best suited for: </span>
                    {service.idealFor}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-[#FAFAFB] p-6 lg:col-span-5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Typical Deliverables
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]"
                          aria-hidden="true"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Service-Led Collaboration
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                Additional growth, automation, and business operations capabilities are planned for
                future phases and will be announced as they become available.
              </p>
            </div>
            <Link
              href="/process"
              className="text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
            >
              Review how we work &rarr;
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a tailored combination of build and maintenance?"
        description="Tell us which services fit your current stage and we will prepare a scoped proposal."
      />
    </>
  );
}
