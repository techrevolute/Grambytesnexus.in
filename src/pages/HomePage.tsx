import React from 'react';
import { SEO } from '../components/common/SEO';
import { HeroSection } from '../components/home/HeroSection';
import { EcosystemSection } from '../components/home/EcosystemSection';
import { ServicesOverview } from '../components/home/ServicesOverview';
import { ProjectsSection } from '../components/home/ProjectsSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { StatsSection } from '../components/home/StatsSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ContactCTA } from '../components/home/ContactCTA';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEO
        title="GramBytes Nexus | Institutional Innovation Infrastructure"
        description="GramBytes Nexus Pvt. Ltd. builds AI-driven enterprise SaaS and an innovation ecosystem empowering institutions, talent development, and scalable digital transformation."
      />
      <div className="flex flex-col min-h-screen">
        <HeroSection />
        <StatsSection />
        <EcosystemSection />
        <ServicesOverview />
        <ProjectsSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <ContactCTA />
      </div>
    </>
  );
};
