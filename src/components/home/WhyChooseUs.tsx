import React from 'react';
import { ShieldCheck, Target, Zap, Users, Code, Award } from 'lucide-react';
import { Card } from '../common/Card';

export const WhyChooseUs: React.FC = () => {
  const points = [
    {
      icon: Target,
      title: 'Built for Real-World Field Realities',
      desc: 'We do not build software in metropolitan silos. Our solutions are battle-tested in non-metro ecosystems, rural mandi operations, and municipal corridors.',
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Security & Data Isolation',
      desc: 'Strict multi-tenant architecture, row-level security, private storage buckets, and audit-ready data retention compliance.',
    },
    {
      icon: Zap,
      title: 'Rapid Deployment & Modular Growth',
      desc: 'Our modular components and microservice frameworks allow organizations to launch minimum viable pilots within weeks, not quarters.',
    },
    {
      icon: Users,
      title: 'Talent Empowerment at the Core',
      desc: 'Every client project empowers regional engineers through structured mentorship and live industry pipelines, fostering sustainable technological equity.',
    },
    {
      icon: Code,
      title: 'Modern Production-Grade Stack',
      desc: 'React, TypeScript, Supabase PostgreSQL, Tailwind CSS, and cloud-native microservices delivering sub-second latency and 99.8% uptime.',
    },
    {
      icon: Award,
      title: 'Complete Ownership of IP',
      desc: 'Transparent licensing with complete intellectual property handover. Zero lock-in and documented architectural diagrams.',
    },
  ];

  return (
    <section className="py-20 bg-secondary/30 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="section-label mb-2">Value Proposition</p>
          <div className="accent-dot mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-4">
            Why Forward-Thinking Institutions Choose Us
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            We deliver the rigor and engineering excellence of global technology consultancies
            combined with deep regional roots and ground-level empathy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, i) => {
            const Icon = pt.icon;
            return (
              <Card key={i} className="p-6 bg-card border border-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{pt.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{pt.desc}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
