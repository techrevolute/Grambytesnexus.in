import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, GraduationCap, BrainCircuit, Boxes, Network, CheckCircle2 } from 'lucide-react';
import { Card } from '../common/Card';

export const EcosystemSection: React.FC = () => {
  const layers = [
    {
      id: 1,
      icon: GraduationCap,
      title: 'Talent Infrastructure',
      subtitle: 'AptiQuest & Readiness Benchmarks',
      desc: 'Structured development pathways aligned with real product and enterprise pipelines. Talent is not trained in isolation — it is immersed in production architecture.',
      points: [
        'Proprietary technical benchmark framework',
        'Direct project integration for regional graduates',
        'Bridging the non-metro digital divide'
      ],
    },
    {
      id: 2,
      icon: BrainCircuit,
      title: 'AI Research & Innovation Labs',
      subtitle: 'Applied Machine Learning',
      desc: 'Applied research environment focused on solving scalable institutional, civic, and regional challenges with state-of-the-art AI.',
      points: [
        'Domain-specific vision & language models',
        'Agricultural & civic telemetry models',
        'Secure on-premise & hybrid deployment'
      ],
    },
    {
      id: 3,
      icon: Boxes,
      title: 'Product Engineering Framework',
      subtitle: 'Scalable Systems Architecture',
      desc: 'Structured lifecycle engineering using modular microservices, decoupled frontends, and automated cloud infrastructure.',
      points: [
        'Rapid MVP prototyping to enterprise hardening',
        'Strict database normalization & security',
        'High-throughput API micro-gateways'
      ],
    },
    {
      id: 4,
      icon: Network,
      title: 'Multi-Product Deployment Network',
      subtitle: 'Federated Ecosystem Operations',
      desc: 'Independent products operating within a unified governance and infrastructure framework — ensuring resilience, interoperability, and cross-pollination.',
      points: [
        'Unified authentication & IAM security',
        'Cross-system telemetry & data vaults',
        'High availability and disaster recovery'
      ],
    },
  ];

  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="section-label mb-2">Ecosystem Architecture</p>
          <div className="accent-dot mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-4">
            Our Integrated Innovation Ecosystem
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            GramBytes Nexus does not operate as an isolated software shop. We engineer an
            end-to-end innovation pipeline connecting talent discovery, research labs, product
            engineering, and institutional deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {layers.map((layer) => {
            const Icon = layer.icon;
            return (
              <Card key={layer.id} hoverable className="p-8 border border-border bg-card">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                      Layer 0{layer.id} • {layer.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-foreground">{layer.title}</h3>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {layer.desc}
                </p>

                <div className="space-y-2.5 pt-4 border-t border-border">
                  {layer.points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/ecosystem"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            <span>Explore the complete Ecosystem Blueprint</span>
            <Layers className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
