import type { Metadata } from 'next';
import { CtaBanner } from '@/components/shared/CtaBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { processStages } from '@/data/process';

export const metadata: Metadata = {
  title: 'Our Process',
  description:
    'Follow the 7-stage Halden Studio client journey from initial inquiry and requirements gathering through deployment and ongoing maintenance.',
  alternates: {
    canonical: '/process',
  },
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        kicker="Our Process"
        title="Seven clear stages from first inquiry to ongoing care."
        description="A predictable, transparent workflow ensures you know what is happening at every stage of your website build and post-launch support."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {processStages.map((stage) => (
            <article
              key={stage.step}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs font-medium tabular-nums text-[#1E40AF]">
                    Stage {stage.step}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">{stage.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {stage.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-lg border border-slate-200 bg-[#FAFAFB] p-5">
                    <p className="text-xs font-semibold text-slate-900">Your Role</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {stage.clientAction}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#FAFAFB] p-5">
                    <p className="text-xs font-semibold text-slate-900">Halden Studio Output</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {stage.studioDeliverable}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Ready to start Stage 01?"
        description="Submit your initial inquiry and we will schedule requirements evaluation."
        ctaLabel="Start Initial Inquiry"
      />
    </>
  );
}
