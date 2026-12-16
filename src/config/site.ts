import type { SiteConfig } from '@/types';

const DEFAULT_SITE_URL = 'https://haldenstudio.com';

export const siteConfig: SiteConfig = {
  name: 'Halden Studio',
  legalName: 'Halden Studio',
  tagline: 'Website-as-a-Service engineered for reliability and growth.',
  description:
    'Halden Studio designs, develops, deploys, and maintains modern business websites through a structured Website-as-a-Service model.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ''),
  contact: {
    email: 'haldenstudio.akh@gmail.com',
    responseExpectation:
      'All project inquiries are reviewed directly by our engineering team within 1 to 2 business days.',
    availability: 'Accepting Phase 1 client engagements',
  },
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
  githubUrl: 'https://github.com/halden-studio',
};
