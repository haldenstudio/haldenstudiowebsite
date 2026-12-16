export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  contact: {
    email: string;
    responseExpectation: string;
    availability: string;
  };
  turnstileSiteKey: string;
  githubUrl: string;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  idealFor: string;
}

export type ProjectClassification = 'Real Client Project' | 'Concept Demonstration';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  classification: ProjectClassification;
  category: string;
  year: string;
  summary: string;
  architectureNotes: string;
  technologies: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
  externalUrl: string | null;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  clientAction: string;
  studioDeliverable: string;
}

export type ServiceInterestOption =
  | 'Website Development'
  | 'Website Customization'
  | 'Deployment & Hosting'
  | 'Ongoing Maintenance'
  | 'Website Optimization'
  | 'General Inquiry';

export type BudgetRangeOption =
  | 'Not sure yet'
  | 'Under $2,500'
  | '$2,500 - $5,000'
  | '$5,000 - $10,000'
  | '$10,000+';

export interface ContactFormPayload {
  name: string;
  email: string;
  company?: string;
  serviceInterest: ServiceInterestOption;
  budgetRange?: BudgetRangeOption;
  timeline?: string;
  message: string;
  website?: string; // Honeypot field — must remain empty
  turnstileToken?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: Partial<Record<keyof ContactFormPayload, string>>;
  sanitized?: {
    name: string;
    email: string;
    company: string;
    serviceInterest: ServiceInterestOption;
    budgetRange: BudgetRangeOption;
    timeline: string;
    message: string;
    turnstileToken: string;
  };
}

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  errors?: Partial<Record<keyof ContactFormPayload, string>>;
}
