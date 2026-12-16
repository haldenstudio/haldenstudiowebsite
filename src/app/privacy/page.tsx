import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/PageHeader';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read how Halden Studio collects, uses, stores, and deletes personal information submitted through our website.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        kicker="Legal & Privacy"
        title="Privacy Policy"
        description="Effective December 2026. This notice explains what personal information Halden Studio collects through this website, how it is handled, and how you can request deletion."
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              1. Information We Collect
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Halden Studio does not require visitor registration or user accounts to browse this
              website. We only collect personal information that you voluntarily provide through our
              contact form or direct email communication:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
              <li>Full name and business or personal email address</li>
              <li>Optional company or organization name</li>
              <li>Project scope details, service interest, timeline, and budget range</li>
              <li>
                Anti-spam verification signals processed via Cloudflare Turnstile when enabled on
                the contact form
              </li>
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900">
              2. Why We Collect Information
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We use submitted inquiry details solely to evaluate your project requirements,
              communicate with you regarding potential Website-as-a-Service engagements, and protect
              our contact endpoints against automated spam and abuse. We do not sell, rent, or
              broker visitor information to third parties.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900">
              3. How Information Is Processed and Stored
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Contact submissions are transmitted over HTTPS and processed server-side through
              Cloudflare Pages Functions. Verified inquiries are delivered to Halden Studio&apos;s
              dedicated business inbox via our email delivery provider (Resend). If inquiry
              persistence is enabled on Cloudflare D1, records are stored strictly for lead
              follow-up and kept separate from public browser storage.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900">
              4. Data Retention and Deletion Requests
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              We retain inquiry records only as long as reasonably necessary to respond to your
              request, prepare proposals, or fulfill ongoing client obligations. You may request
              access to, correction of, or permanent deletion of your submitted inquiry data at any
              time by emailing{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#1E40AF] hover:underline"
              >
                {siteConfig.contact.email}
              </a>{' '}
              with the subject line &ldquo;Privacy Deletion Request&rdquo;.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900">5. Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Questions about this Privacy Policy can be sent directly to{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#1E40AF] hover:underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
