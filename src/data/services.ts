import type { ServiceOffering } from '@/types';

export const servicesList: ServiceOffering[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortDescription:
      'Custom, standards-compliant business websites built with modern TypeScript and React architectures.',
    fullDescription:
      'We engineer fast, accessible, mobile-responsive websites tailored around your business objectives rather than rigid off-the-shelf templates. Every build prioritizes clean semantic markup, predictable performance, and long-term maintainability.',
    deliverables: [
      'Responsive desktop, tablet, and mobile layouts',
      'Semantic HTML, WCAG AA contrast, and keyboard navigation',
      'Core SEO metadata, sitemap, and structured data',
      'Secure server-backed contact and lead capture workflows',
    ],
    idealFor: 'Businesses launching an authoritative web presence or replacing an outdated site.',
  },
  {
    id: 'website-customization',
    number: '02',
    title: 'Website Customization',
    shortDescription:
      'Structured layout, typography, content modeling, and functional extensions shaped to your brand.',
    fullDescription:
      'Whether refining an existing web foundation or adapting a proven architecture to new requirements, we tailor visual systems, interactive components, and domain-specific pages so your website communicates clearly.',
    deliverables: [
      'Bespoke design tokens, typography, and component systems',
      'Custom service pages, project showcases, and inquiry flows',
      'Structured editable content modules',
      'Brand-consistent visual hierarchy and accessibility fixes',
    ],
    idealFor: 'Growing companies whose current site no longer reflects their brand or service scope.',
  },
  {
    id: 'deployment-hosting',
    number: '03',
    title: 'Deployment & Hosting Setup',
    shortDescription:
      'Production deployment on global edge infrastructure with custom domains, SSL, and security headers.',
    fullDescription:
      'We handle the technical infrastructure required to bring your website live safely—configuring static edge delivery, serverless form handlers, DNS records, HTTPS enforcement, and strict HTTP security policies.',
    deliverables: [
      'Cloudflare Pages static edge deployment configuration',
      'Custom domain DNS setup and HTTPS/TLS provisioning',
      'Content Security Policy and strict transport headers',
      'Spam protection and transactional email delivery wiring',
    ],
    idealFor: 'Teams that want reliable, low-maintenance production hosting without managing servers.',
  },
  {
    id: 'ongoing-maintenance',
    number: '04',
    title: 'Website Maintenance',
    shortDescription:
      'Scheduled dependency updates, content revisions, security monitoring, and reliable operational support.',
    fullDescription:
      'A business website requires ongoing care after launch. Through our Website-as-a-Service retainer model, Halden Studio keeps your site current, patched, and aligned with evolving business needs.',
    deliverables: [
      'Content, copy, and project showcase updates',
      'Framework, dependency, and security patch management',
      'Form delivery and uptime verification checks',
      'Incremental page additions as services expand',
    ],
    idealFor: 'Organizations seeking a dedicated technical partner after launch.',
  },
  {
    id: 'website-optimization',
    number: '05',
    title: 'Business Website Optimization',
    shortDescription:
      'Targeted improvements to page speed, search visibility, accessibility, and visitor conversion clarity.',
    fullDescription:
      'We audit and refine existing bottlenecks—streamlining asset payloads, tightening heading structure, improving Core Web Vitals, and clarifying calls-to-action so visitors can evaluate your offering without friction.',
    deliverables: [
      'Core Web Vitals and asset loading optimization',
      'On-page SEO, Open Graph, and canonical URL audits',
      'Inquiry funnel friction reduction and validation clarity',
      'Strict browser security header hardening',
    ],
    idealFor: 'Businesses with live websites experiencing slow load times or unclear visitor journeys.',
  },
];

export const operatingModelHighlights = [
  {
    step: '01',
    title: 'Submit Requirements',
    description:
      'Share your business goals, target audience, and timeline through our structured project inquiry form.',
  },
  {
    step: '02',
    title: 'Evaluation & Proposal',
    description:
      'We review scope, technical requirements, and maintenance needs, then deliver a clear written plan.',
  },
  {
    step: '03',
    title: 'Build & Customize',
    description:
      'Our team designs, develops, and verifies your website using modern web standards and strict security checks.',
  },
  {
    step: '04',
    title: 'Deploy & Maintain',
    description:
      'We launch your site on global edge hosting and remain available for ongoing updates and optimization.',
  },
];
