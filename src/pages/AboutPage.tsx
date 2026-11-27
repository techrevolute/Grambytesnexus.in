import React from 'react';
import { SEO } from '../components/common/SEO';
import { Card } from '../components/common/Card';
import { Heart, Compass, Shield, Target, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

export const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Dignity of Talent',
      desc: 'Talent is evenly distributed, but opportunity is not. We believe geographic origin should never limit the heights an engineer or founder can reach.',
    },
    {
      icon: Target,
      title: 'Defensible Impact',
      desc: 'We do not chase vanity metrics or cosmetic software demos. We measure success by tangible farmer incomes, municipal efficiencies, and career milestones.',
    },
    {
      icon: Shield,
      title: 'Institutional Trust',
      desc: 'We respect the stewardship of universities, civic bodies, and enterprises. Our systems prioritize data sovereignty, compliance, and long-term maintainability.',
    },
    {
      icon: Lightbulb,
      title: 'Field-First Innovation',
      desc: 'Real innovation is born in mandi yards, taluka offices, and classroom laboratories — solved through applied technology, not abstract ivory-tower speculation.',
    },
  ];

  return (
    <>
      <SEO
        title="About Us | GramBytes Nexus"
        description="Learn about the origin, mission, values, and institutional vision behind GramBytes Nexus Pvt. Ltd."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-20">
            <p className="section-label mb-2">About GramBytes Nexus</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              Building Scalable Innovation Where It Matters Most
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              GramBytes Nexus Pvt. Ltd. was founded on a simple conviction: the next decade of
              technological leadership will not come solely from metropolitan centers, but from the
              untapped intellect of regional India.
            </p>
          </div>

          {/* Story & Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-md">
                Our Genesis & Drive
              </div>
              <h2 className="text-3xl font-bold text-foreground tracking-tight">
                From Regional Innovation to Global Infrastructure
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Too often, technology startups build for metropolitan consumers while critical
                sectors — agriculture, civic administration, and rural education — are left with
                outdated tools or cumbersome legacy software.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                GramBytes Nexus was established to reverse this imbalance. Headquartered in Nashik,
                Maharashtra, we operate as both a high-caliber software engineering powerhouse and
                an institutional innovation accelerator.
              </p>
              <div className="p-4 rounded-xl bg-secondary/60 border border-border italic text-foreground font-medium text-sm leading-relaxed">
                "Our work is not about products. It's about dignity, opportunity, and creating impact
                that outlives us."
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-navy-deep rounded-2xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
              <h3 className="text-2xl font-bold mb-4 text-sky">Our Core Commitments</h3>
              <ul className="space-y-4 text-sm text-gray-200">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky shrink-0 mt-0.5" />
                  <span>
                    <strong>Regional Talent Development:</strong> Training regional graduates
                    directly inside live software production pipelines.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky shrink-0 mt-0.5" />
                  <span>
                    <strong>Civic & AgriTech Modernization:</strong> Delivering transparent,
                    resilient digital tools to farmers and municipal councils.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky shrink-0 mt-0.5" />
                  <span>
                    <strong>Institutional Co-Innovation:</strong> Partnering with polytechnics and
                    universities to build sustainable R&D ecosystems.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky shrink-0 mt-0.5" />
                  <span>
                    <strong>Enterprise Engineering Rigor:</strong> Upholding zero-compromise code
                    quality, security, and data governance.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <Card className="p-8 border-t-4 border-t-accent bg-card">
              <div className="flex items-center gap-3 mb-4">
                <Compass className="w-7 h-7 text-accent" />
                <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                To build resilient software systems, AI platforms, and institutional frameworks so
                that ideas and talent from underserved regions don’t just emerge — they endure,
                scale, and lead on national and global stages.
              </p>
            </Card>

            <Card className="p-8 border-t-4 border-t-primary bg-card">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-7 h-7 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                To become India’s premier institutional innovation network — where universities,
                municipal governments, and agricultural producers co-create digital sovereignty and
                empower over 100,000 regional engineers by 2030.
              </p>
            </Card>
          </div>

          {/* Core Values */}
          <div className="mb-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="section-label mb-2">Our Operating Principles</p>
              <h2 className="text-3xl font-bold text-foreground tracking-tight">Core Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((val, i) => {
                const Icon = val.icon;
                return (
                  <Card key={i} className="p-6 bg-card border border-border">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-foreground mb-2">{val.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{val.desc}</p>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center bg-secondary/50 p-12 rounded-2xl border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-3">Collaborate With Us</h3>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto mb-6">
              Whether you are an academic leader looking to modernize student readiness or an
              enterprise seeking robust software solutions, we are ready to partner.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/contact">
                <Button className="gap-2">
                  <span>Speak With Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/careers">
                <Button variant="outline">Join Our Mission</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
