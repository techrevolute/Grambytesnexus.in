import React from 'react';
import { SEO } from '../components/common/SEO';
import { Card } from '../components/common/Card';
import { Layers, GraduationCap, Cpu, Code2, Network, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { NetworkTopology, ECOSYSTEM_TOPOLOGY } from '../components/common/NetworkTopology';

export const EcosystemPage: React.FC = () => {
  const tiers = [
    {
      tier: 'Layer 01',
      title: 'Talent & Readiness Infrastructure',
      subtitle: 'AptiQuest Benchmark Engine',
      desc: 'Our proprietary skill evaluation and cognitive benchmark portal. Students and graduates from regional polytechnics and colleges participate in real engineering challenges, algorithmic problem solving, and project pipelines.',
      capabilities: [
        'Automated code sandboxing and runtime testing',
        'Industry-standard Git workflows and PR review training',
        'Multi-stage technical readiness certification',
        'Direct pipeline into production internships'
      ],
      icon: GraduationCap,
      color: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    {
      tier: 'Layer 02',
      title: 'AI Research & Applied Innovation Labs',
      subtitle: 'Domain-Specific Model Engineering',
      desc: 'Applied research pods focused on high-utility artificial intelligence models for agricultural computer vision, multilingual citizen interfaces, and IoT sensor telemetry analytics.',
      capabilities: [
        'Fine-tuned localized LLM agents and support bots',
        'Computer vision models for crop disease identification',
        'Intelligent document parsing (IDP) and OCR validation',
        'Real-time anomaly detection across municipal datasets'
      ],
      icon: Cpu,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    },
    {
      tier: 'Layer 03',
      title: 'Product Engineering Framework',
      subtitle: 'Enterprise-Grade Modular Architecture',
      desc: 'The architectural foundation that powers all GramBytes platforms. Designed with TypeScript, React, PostgreSQL, and event-driven microservices to ensure rapid scaling and strict data integrity.',
      capabilities: [
        'Strict Row Level Security (RLS) and multi-tenancy',
        'Decoupled frontend micro-architectures',
        'Automated CI/CD testing and zero-downtime deployment',
        'Full REST and GraphQL API gateways'
      ],
      icon: Code2,
      color: 'text-sky-600 bg-sky-50 border-sky-200',
    },
    {
      tier: 'Layer 04',
      title: 'Multi-Product Deployment Network',
      subtitle: 'Federated Real-World Impact',
      desc: 'Our live production ecosystem of specialized platforms serving farmers, urban councils, and rural citizens with unified telemetry, identity management, and disaster recovery.',
      capabilities: [
        'Tatyashree Farmer App: Agritech market linkages',
        'Bharat Ecotrack: Municipal solid waste and environmental tracking',
        'Digital Deola: Digital governance and certificate delivery',
        'Shared analytics warehouse and cross-system security'
      ],
      icon: Network,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
  ];

  return (
    <>
      <SEO
        title="Ecosystem Architecture Blueprint | GramBytes Nexus"
        description="Explore the multi-layer innovation ecosystem architecture that powers GramBytes Nexus platforms."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="section-label mb-2">Ecosystem Infrastructure Foundation</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              The GramBytes Nexus Ecosystem Blueprint
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover the four foundational layers that connect talent cultivation, artificial
              intelligence R&D, product engineering, and institutional field deployments.
            </p>
          </div>

          {/* Interactive Network Topology Diagram Showcase */}
          <div className="max-w-4xl mx-auto mb-16">
            <NetworkTopology {...ECOSYSTEM_TOPOLOGY} height={400} />
          </div>

          {/* Architecture diagram cards */}
          <div className="space-y-8 mb-20">
            {tiers.map((t, idx) => {
              const Icon = t.icon;
              return (
                <Card key={idx} hoverable className="p-8 sm:p-10 border border-border bg-card">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-secondary text-foreground">
                          {t.tier}
                        </span>
                        <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                          {t.subtitle}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-xl ${t.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">{t.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
                    </div>

                    <div className="lg:col-span-7 bg-secondary/40 p-6 rounded-xl border border-border/80">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
                        Core Architecture Capabilities
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {t.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Institutional collaboration box */}
          <div className="bg-navy-deep text-white p-10 sm:p-14 rounded-2xl relative overflow-hidden">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-sky">
                INSTITUTIONAL PARTNERSHIPS
              </span>
              <h3 className="text-3xl font-bold text-white tracking-tight">
                Integrate Your Organization into the Nexus Ecosystem
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Whether you lead an educational institution looking to set up an AI lab or a
                government agency seeking citizen digitization, we provide full architectural
                consultation and turn-key deployment.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button variant="accent" size="md" className="gap-2">
                    <span>Partner With Our Ecosystem</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/projects">
                  <Button variant="outline" size="md" className="text-white border-white/20 hover:bg-white/10">
                    Explore Deployments
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
