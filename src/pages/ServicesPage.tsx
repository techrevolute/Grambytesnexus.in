import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { servicesService } from '../services/servicesService';
import { ServiceItem } from '../types';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ArrowRight, Search, Code2, Globe, Cpu, Workflow } from 'lucide-react';
import { NetworkTopology, SERVICES_TOPOLOGY } from '../components/common/NetworkTopology';

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function load() {
      try {
        const data = await servicesService.getAllServices();
        setServices(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const categories = ['All', 'Engineering', 'Web & Digital', 'Data & AI', 'Operations', 'GovTech & Operations'];

  const filteredServices = services.filter((s) => {
    const matchesCategory =
      selectedCategory === 'All' || s.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.short_description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Services & Enterprise Solutions | GramBytes Nexus"
        description="Explore all 11 B2B services offered by GramBytes Nexus: Custom Software, AI Automation, Web Portals, Data Analytics, and Document Management."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="section-label mb-2">Capabilities Directory</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              B2B Services & Enterprise Solutions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Engineered with precision. Backed by rigorous data governance. Discover our complete
              portfolio of digital transformation and operational services.
            </p>
          </div>

          {/* Interactive Service Architecture Mesh */}
          <div className="max-w-4xl mx-auto mb-16">
            <NetworkTopology {...SERVICES_TOPOLOGY} height={380} />
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all ${
                    selectedCategory === cat
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search capabilities..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          {/* Services Grid */}
          {loading ? (
            <LoadingSpinner />
          ) : filteredServices.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-border rounded-xl">
              <p className="text-muted-foreground">No services match your search or filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => (
                <Card
                  key={service.id}
                  hoverable
                  className="p-8 bg-card border border-border flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="secondary">{service.category}</Badge>
                      <span className="text-xs font-mono font-semibold text-muted-foreground">
                        0{service.display_order || 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3 hover:text-accent transition-colors">
                      <Link to={`/services/${service.slug}`}>{service.title}</Link>
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {service.short_description}
                    </p>

                    <div className="space-y-2 mb-6">
                      <span className="text-xs font-semibold text-foreground uppercase tracking-wide block">
                        Included Features
                      </span>
                      {service.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="text-xs text-foreground/80 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                          <span className="truncate">{f}</span>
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
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
