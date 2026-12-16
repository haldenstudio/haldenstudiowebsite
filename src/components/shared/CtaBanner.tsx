import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface CtaBannerProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
}

export function CtaBanner({
  title = 'Ready to plan your business website?',
  description = 'Share your objectives and scope through our project inquiry form. We review every submission directly and respond with clear next steps.',
  ctaLabel = 'Request a Project Consultation',
}: CtaBannerProps) {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-8 rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {description}
            </p>
            <p className="mt-3 text-sm text-slate-500">
              {siteConfig.contact.responseExpectation}
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
