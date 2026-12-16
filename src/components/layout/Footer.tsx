import Link from 'next/link';
import { footerNavigation } from '@/config/navigation';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-sm text-slate-700">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-[#1E40AF] hover:underline"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="text-sm font-semibold text-slate-900">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {footerNavigation.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-slate-900"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-slate-900">Services &amp; Work</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {footerNavigation.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-slate-900"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Phase 1 Official Website · Website-as-a-Service</p>
        </div>
      </div>
    </footer>
  );
}
