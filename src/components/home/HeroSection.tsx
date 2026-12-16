import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '@/components/shared/SafeImage';

const architecturalPillars = [
  {
    label: 'Delivery Model',
    value: 'Website-as-a-Service',
    detail: 'Strategy, build, hosting, and ongoing care under one team.',
  },
  {
    label: 'Architecture',
    value: 'Static Edge + Serverless',
    detail: 'Fast static pages paired with verified API form handling.',
  },
  {
    label: 'Security Standard',
    value: 'Hardened by Default',
    detail: 'Server-side validation, spam protection, and strict headers.',
  },
  {
    label: 'Long-Term Path',
    value: 'Built to Expand',
    detail: 'Structured foundations ready for future business tooling.',
  },
];

export function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#1E40AF]">
              Website-as-a-Service for Modern Businesses
            </p>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance">
              Websites engineered for clarity, speed, and reliable growth.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Halden Studio partners with businesses to design, customize, deploy, and maintain
              production websites—handling every technical detail from initial requirements to
              long-term upkeep.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center px-3 py-3 text-sm font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-900 hover:decoration-slate-900 whitespace-nowrap"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:h-full">
              <SafeImage
                src="/images/hero-studio-workspace.jpg"
                alt="Halden Studio engineering workspace with minimalist architectural lighting"
                fallbackTitle="Halden Studio Workspace"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {architecturalPillars.map((pillar) => (
            <div key={pillar.label} className="bg-white p-6">
              <p className="text-xs font-medium text-slate-500">{pillar.label}</p>
              <p className="mt-1.5 font-display text-base font-semibold text-slate-900">
                {pillar.value}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
