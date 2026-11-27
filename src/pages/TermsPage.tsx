import React from 'react';
import { SEO } from '../components/common/SEO';

export const TermsPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Terms of Service | GramBytes Nexus"
        description="GramBytes Nexus terms and conditions of use."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="section-label mb-2">Legal & Governance</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Terms of Service
            </h1>
            <p className="text-sm text-muted-foreground mt-2">Last Updated: February 2026</p>
          </div>

          <div className="prose prose-slate max-w-none text-foreground/90 space-y-6 text-sm leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">1. Acceptance of Terms</h3>
              <p>
                By accessing or using the website of GramBytes Nexus Pvt. Ltd. (accessible at
                grambytesnexus.in and associated domains), you agree to comply with and be bound by
                these Terms of Service.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">2. Proprietary Rights</h3>
              <p>
                All trademarks, system architectures, proprietary software components, and content
                contained on this website are the intellectual property of GramBytes Nexus Pvt. Ltd.
                unless explicitly stated otherwise.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">3. Permitted Usage</h3>
              <p>
                You agree not to probe, scan, or test the vulnerability of the system or network or
                breach security or authentication measures without proper authorization. Automated
                scraping or denial of service attacks are strictly prohibited.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-lg font-bold text-foreground">4. Governing Law</h3>
              <p>
                These terms are governed by and construed in accordance with the laws of India, with
                exclusive jurisdiction in the courts of Maharashtra.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};
