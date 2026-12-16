import type { ProcessStage } from '@/types';

export const processStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Initial Inquiry',
    summary:
      'You reach out through our contact form with an overview of your business, goals, and the type of website support you need.',
    clientAction: 'Submit the project inquiry form with basic contact details and project context.',
    studioDeliverable: 'Confirmation of receipt and initial review within 1 to 2 business days.',
  },
  {
    step: '02',
    title: 'Requirements Gathering',
    summary:
      'We evaluate your business objectives, target audience, required pages, brand assets, and any custom integrations such as forms or domain setup.',
    clientAction: 'Share existing brand materials, reference preferences, and key business priorities.',
    studioDeliverable: 'Structured technical and content scope outlining every deliverable.',
  },
  {
    step: '03',
    title: 'Proposal & Agreement',
    summary:
      'Halden Studio presents a transparent project proposal covering architecture, timeline, pricing, and ongoing Website-as-a-Service maintenance options.',
    clientAction: 'Review and approve the scope, timeline, and service agreement.',
    studioDeliverable: 'Confirmed project schedule, milestone plan, and kickoff checklist.',
  },
  {
    step: '04',
    title: 'Development',
    summary:
      'We design and engineer your website using strict TypeScript, responsive layouts, SEO foundations, and secure server-side form handling.',
    clientAction: 'Provide final copy or feedback on early structural milestones as scheduled.',
    studioDeliverable: 'Complete staging build deployed to a private preview URL for verification.',
  },
  {
    step: '05',
    title: 'Review & Revisions',
    summary:
      'You inspect the live staging site across desktop and mobile devices. We refine typography, copy, layout balance, and interactive behavior together.',
    clientAction: 'Test key user flows and consolidate requested adjustments.',
    studioDeliverable: 'Verified revisions, accessibility check, and pre-launch security audit.',
  },
  {
    step: '06',
    title: 'Deployment',
    summary:
      'We publish the production build to Cloudflare edge hosting, connect your custom domain, verify HTTPS and DNS records, and test live form delivery.',
    clientAction: 'Confirm DNS authorization or domain registrar access if needed.',
    studioDeliverable: 'Live HTTPS website, verified email delivery, and sitemap submission readiness.',
  },
  {
    step: '07',
    title: 'Maintenance',
    summary:
      'After launch, Halden Studio continues supporting your website with content updates, security patches, dependency upkeep, and performance optimization.',
    clientAction: 'Request updates or optimization reviews as your business evolves.',
    studioDeliverable: 'Ongoing reliability, security upkeep, and a clear path for future capabilities.',
  },
];
