import React, { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonialsService } from '../../services/testimonialsService';
import { TestimonialItem } from '../../types';
import { Card } from '../common/Card';
import { LoadingSpinner } from '../common/LoadingSpinner';

export const TestimonialsSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await testimonialsService.getAllTestimonials();
        setTestimonials(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (!loading && testimonials.length === 0) return null;

  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="section-label mb-2">Partner Endorsements</p>
          <div className="accent-dot mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-4">
            Trusted by Leaders in Education, Agribusiness & Civic Tech
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Direct feedback from institution heads, farmer producer organizations, and urban
            planners collaborating with GramBytes Nexus.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <Card key={t.id} className="p-8 bg-card border border-border flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-6">
                    {[...Array(t.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-accent/20 mb-3" />

                  <p className="text-sm text-foreground/90 leading-relaxed italic mb-6">
                    "{t.testimonial}"
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="font-bold text-foreground text-sm">{t.client_name}</div>
                  <div className="text-xs text-muted-foreground">
                    {t.designation ? `${t.designation}, ` : ''}
                    <span className="text-accent font-medium">{t.company_name}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
