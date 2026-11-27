import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Globe, Cpu, BarChart3, Database, Workflow, ShieldAlert } from 'lucide-react';
import { servicesService } from '../../services/servicesService';
import { ServiceItem } from '../../types';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { LoadingSpinner } from '../common/LoadingSpinner';

export const ServicesOverview: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const all = await servicesService.getAllServices();
        setServices(all.slice(0, 6)); // Display top 6 services on home
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const getServiceIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'data & ai':
        return BrainOrData;
      case 'web & digital':
        return Globe;
      case 'operations':
        return Workflow;
      default:
        return Code2;
    }
  };

  const BrainOrData = ({ className }: { className?: string }) => (
    <Cpu className={className} />
  );

  return (
    <section className="py-20 bg-secondary/40 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="section-label mb-2">B2B & Institutional Solutions</p>
            <div className="accent-dot mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Comprehensive Technology Capabilities
            </h2>
            <p className="text-base text-muted-foreground mt-2 max-w-xl">
              From full-stack custom engineering to AI agent automation and data telemetry, we
              deliver high-impact solutions for enterprise and institutional clients.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline shrink-0"
          >
            <span>View All 11 Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = getServiceIcon(service.category);
              return (
                <Card
                  key={service.id}
                  hoverable
                  className="p-6 bg-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant="outline">{service.category}</Badge>
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2 hover:text-accent transition-colors">
                      <Link to={`/services/${service.slug}`}>{service.title}</Link>
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                      {service.short_description}
                    </p>

                    <div className="space-y-1.5 mb-6">
                      {service.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="text-xs text-foreground/80 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-semibold text-accent">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <span>Explore Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
