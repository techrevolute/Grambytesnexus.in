import React from 'react';
import { SEO } from '../components/common/SEO';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | GramBytes Nexus"
        description="GramBytes Nexus privacy policy and data protection practices."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="section-label mb-2">Legal & Governance</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted-foreground mt-2">Last Updated: February 2026</p>
          </div>

          <div className="prose prose-slate max-w-none text-foreground/90 space-y-6 text-sm leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">1. Introduction</h3>
              <p>
                GramBytes Nexus Pvt. Ltd. ("we", "our", or "us") is dedicated to safeguarding the
                privacy of individuals who visit our website, apply for career opportunities, or
                engage with our B2B software solutions. This Privacy Policy describes how we
                collect, utilize, and protect your information.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">2. Information We Collect</h3>
              <p>We may collect information you voluntarily provide, including:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Contact Information: Full name, business email address, phone number, and organization.</li>
                <li>Job Applications: Resumes/CVs, employment history, portfolios, and contact details.</li>
                <li>Technical Data: IP addresses, browser types, and standard telemetry necessary for web security.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">3. How Information Is Stored & Secured</h3>
              <p>
                All sensitive records, job application attachments, and contact inquiries are stored
                within Supabase PostgreSQL database vaults and encrypted storage buckets protected by
                strict Row Level Security (RLS). Resumes are vaulted privately and never accessible
                by unauthenticated public actors.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">4. Contacting Us</h3>
              <p>
                If you have questions regarding this Privacy Policy or wish to request data deletion,
                contact us at{' '}
                <a href="mailto:hr@grambytesnexus.in" className="text-accent underline">
                  hr@grambytesnexus.in
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};
