import type { Metadata } from 'next';
import { Clock, Mail, ShieldCheck } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { PageHeader } from '@/components/shared/PageHeader';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a website project inquiry with Halden Studio. Submit your requirements securely or reach us directly by email.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Start a project inquiry with Halden Studio."
        description="Share your business goals, scope, and timeline. We evaluate every request directly and reply with clear next steps."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Mail className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
                <h2 className="text-sm font-semibold">Direct Business Email</h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Prefer writing directly? Send your project details to our business inbox:
              </p>
              <p className="mt-3 text-sm font-medium">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#1E40AF] hover:underline break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Clock className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
                <h2 className="text-sm font-semibold">Response Expectations</h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {siteConfig.contact.responseExpectation}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {siteConfig.contact.availability}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5 text-slate-900">
                <ShieldCheck className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
                <h2 className="text-sm font-semibold">What Helps Us Scope Faster</h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>Your company overview and core services</li>
                <li>Whether this is a new build or redesign</li>
                <li>Key pages or inquiry workflows needed</li>
                <li>Desired launch window and maintenance interest</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
