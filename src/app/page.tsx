import type { Metadata } from 'next';
import { FeaturedWork } from '@/components/home/FeaturedWork';
import { HeroSection } from '@/components/home/HeroSection';
import { ProcessPreview } from '@/components/home/ProcessPreview';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { CtaBanner } from '@/components/shared/CtaBanner';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `${siteConfig.name} — Website-as-a-Service & Web Engineering`,
  description: siteConfig.description,
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <ProcessPreview />
      <FeaturedWork />
      <CtaBanner />
    </>
  );
}
