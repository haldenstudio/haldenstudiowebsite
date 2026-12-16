import type { Metadata } from 'next';
import { CtaBanner } from '@/components/shared/CtaBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { SafeImage } from '@/components/shared/SafeImage';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Halden Studio, our Website-as-a-Service operating model, engineering philosophy, and long-term platform vision.',
  alternates: {
    canonical: '/about',
  },
};

const philosophyPrinciples = [
  {
    number: '01',
    title: 'Clarity Over Complexity',
    body: 'Every business website should communicate what you do, who you serve, and how to reach you within seconds—without decorative clutter or fragile visual gimmicks.',
  },
  {
    number: '02',
    title: 'Security as Baseline Engineering',
    body: 'Even a public-facing brochure site handles leads and reputation. We enforce strict input validation, edge security headers, and zero client-exposed secrets from day one.',
  },
  {
    number: '03',
    title: 'Service Accountability',
    body: 'Instead of handing over an unmaintained codebase after launch, our Website-as-a-Service model pairs initial engineering with structured hosting and ongoing maintenance.',
  },
  {
    number: '04',
    title: 'Honest Representation',
    body: 'We distinguish reference demonstrations from completed client work and avoid fabricated claims, inflated metrics, or premature features.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About Halden Studio"
        title="A technology studio built around dependable web operations."
        description="Halden Studio starts with a focused mission: helping businesses establish fast, secure, and maintainable websites without managing technical infrastructure alone."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:h-full">
              <SafeImage
                src="/images/about-studio-architecture.jpg"
                alt="Minimalist meeting room at Halden Studio with architectural concrete and natural daylight"
                fallbackTitle="Halden Studio Architecture"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-8 lg:col-span-5">
            <h2 className="text-xl font-bold text-slate-900">Who We Are</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Halden Studio operates through a structured Website-as-a-Service (WaaS) model. We
              work directly with business owners and teams—evaluating requirements, building and
              customizing tailored websites, deploying them to global edge infrastructure, and
              providing ongoing maintenance.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              By handling engineering, hosting setup, and post-launch optimization together, we
              remove the technical fragmentation businesses often encounter when coordinating
              separate designers, developers, and hosting providers.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-8">
              <p className="text-xs font-medium text-[#1E40AF]">Mission</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Deliver reliable web foundations that earn trust.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Our Phase 1 focus is crafting clean, fast, accessible business websites backed by
                disciplined software engineering and direct human collaboration.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#FAFAFB] p-8">
              <p className="text-xs font-medium text-[#1E40AF]">Long-Term Vision</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Evolve into an integrated business operations and growth platform.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                As client relationships mature, Halden Studio aims to expand thoughtfully beyond
                websites into business automation, analytics, AI-assisted marketing workflows, and
                unified operational tooling—introduced only when ready for production reliability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1E40AF]">Engineering Philosophy</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Principles that guide every engagement
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {philosophyPrinciples.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-slate-200 bg-white p-7"
            >
              <p className="font-mono text-xs font-medium tabular-nums text-slate-500">
                {item.number}
              </p>
              <h3 className="mt-2.5 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Want to discuss how Halden Studio can support your business?"
        description="Send us your project outline and we will follow up with an honest assessment of scope and timeline."
      />
    </>
  );
}
