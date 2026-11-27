import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { servicesService } from '../services/servicesService';
import { ServiceItem } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ArrowLeft, ArrowRight, CheckCircle2, Star, ShieldCheck } from 'lucide-react';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        try {
          const item = await servicesService.getServiceBySlug(slug);
          setService(item);
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      }
    }
    load();
  }, [slug]);

  if (loading) return <div className="py-24"><LoadingSpinner size="lg" /></div>;

  if (!service) {
    return (
      <div className="py-24 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-4">Service Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested service does not exist or has been relocated.</p>
        <Link to="/services">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${service.title} | GramBytes Nexus`}
        description={service.short_description}
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>

          {/* Service Header */}
          <div className="space-y-4 mb-12">
            <Badge variant="accent">{service.category}</Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              {service.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {service.short_description}
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            <div className="lg:col-span-2 space-y-8">
              {/* Detailed Description */}
              <div className="prose prose-slate max-w-none">
                <h3 className="text-xl font-bold text-foreground mb-4">Overview & Scope</h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {service.description}
                </p>
              </div>

              {/* Features list */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Key Capabilities & Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feat, i) => (
                    <Card key={i} className="p-4 bg-secondary/40 border border-border flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-foreground">{feat}</span>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Benefits list */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Strategic Institutional Benefits</h3>
                <div className="space-y-3">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border">
                      <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 fill-amber-500" />
                      <span className="text-sm text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar CTA Card */}
            <div>
              <Card className="p-6 bg-card border-2 border-primary/20 sticky top-28 shadow-lg space-y-6">
                <div>
                  <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
                    READY TO ENGAGE?
                  </span>
                  <h4 className="text-xl font-bold text-foreground">
                    Deploy {service.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    Connect with our technical architects to scope your requirements and review timeline estimates.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-border text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Compliant with strict data governance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Dedicated technical project lead</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Full IP handover on completion</span>
                  </div>
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="block"
                >
                  <Button className="w-full gap-2 font-semibold">
                    <span>{service.cta_text || 'Request Consultation'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
