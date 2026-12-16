import type { ProjectItem } from '@/types';

export const portfolioProjects: ProjectItem[] = [
  {
    id: 'nordic-home-atelier',
    slug: 'nordic-home-atelier',
    title: 'Nordic Home Atelier',
    classification: 'Concept Demonstration',
    category: 'Architecture & Retail Showcase',
    year: '2026',
    summary:
      'A high-craft digital catalog and brand flagship demonstration built to present architectural furniture and lighting collections with calm editorial pacing.',
    architectureNotes:
      'Engineered with static-first Next.js App Router rendering, zero-layout-shift responsive imagery, and clean filterable collection architecture tailored for edge delivery.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Static Edge Export'],
    deliverables: [
      'Editorial product catalog layout',
      'Responsive 4:3 collection grid',
      'Specification detail views',
      'Accessible keyboard navigation',
    ],
    image: '/projects/nordic-commerce.jpg',
    imageAlt:
      'Nordic Home Atelier demonstration storefront displayed on a laptop resting on travertine stone',
    externalUrl: null,
  },
  {
    id: 'elara-advisory-partners',
    slug: 'elara-advisory-partners',
    title: 'Elara Advisory Partners',
    classification: 'Concept Demonstration',
    category: 'Corporate & Advisory Firm',
    year: '2026',
    summary:
      'A structured corporate presence demonstration designed for B2B financial and strategic advisory firms needing immediate credibility and frictionless client inquiry.',
    architectureNotes:
      'Built around strict typographic hierarchy, centralized firm configuration, and a server-validated consultation intake pipeline protected against spam.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Cloudflare Pages Functions'],
    deliverables: [
      'Executive brand positioning layout',
      'Practice area and expertise pages',
      'Hardened inquiry intake workflow',
      'SEO and Open Graph metadata',
    ],
    image: '/projects/meridian-advisory.jpg',
    imageAlt:
      'Elara Advisory Partners corporate website concept shown on a dark aluminum laptop over architectural concrete',
    externalUrl: null,
  },
  {
    id: 'kestrel-industrial-ops',
    slug: 'kestrel-industrial-ops',
    title: 'Kestrel Industrial Operations',
    classification: 'Concept Demonstration',
    category: 'B2B Technology Platform',
    year: '2026',
    summary:
      'A B2B product and technical capability demonstration showcasing how complex industrial workflows and service agreements can be communicated clearly to enterprise buyers.',
    architectureNotes:
      'Demonstrates tabular numerical precision, clean surface contrast, and modular TypeScript data contracts prepared for future client portal expansion.',
    technologies: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Lucide Icons'],
    deliverables: [
      'Structured technical capability pages',
      'Tabular specification architecture',
      'Responsive desktop-to-mobile system',
      'Strict Content Security Policy headers',
    ],
    image: '/projects/kestrel-logistics.jpg',
    imageAlt:
      'Kestrel Industrial Operations web interface demonstration displayed on a studio monitor',
    externalUrl: null,
  },
];
