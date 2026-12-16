import type { Metadata } from 'next';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { CtaBanner } from '@/components/shared/CtaBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { portfolioProjects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Inspect Halden Studio web architectures and concept demonstrations across retail, corporate advisory, and B2B operations.',
  alternates: {
    canonical: '/portfolio',
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        kicker="Portfolio"
        title="Architectural demonstrations and project showcase."
        description="Each entry below documents the layout structure, technology stack, and engineering patterns we deliver. Concept demonstrations are explicitly distinguished from completed client launches."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <PortfolioGrid projects={portfolioProjects} />
      </section>

      <CtaBanner
        title="Planning a website in a specific industry?"
        description="Share your sector and requirements so we can propose an architecture tailored to your business."
      />
    </>
  );
}
