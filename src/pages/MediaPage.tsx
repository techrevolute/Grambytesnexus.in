import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { initialMediaPress } from '../services/talentData';
import { Newspaper, Download, Calendar, ExternalLink, ArrowRight } from 'lucide-react';

export const MediaPage: React.FC = () => {
  return (
    <>
      <SEO
        title="Media, Press Releases & Brand Assets | GramBytes Nexus"
        description="Official press coverage, milestones, brand guidelines, and high-resolution media kit for GramBytes Nexus."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="section-label mb-2">Press & Announcements</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              Media Hub & Press Room
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore coverage, announcements, and resources for journalists, conference curators,
              and institutional stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {/* Press Releases List */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Official Announcements & Features</h2>
              {initialMediaPress.map((item) => (
                <Card key={item.id} hoverable className="p-6 bg-card border border-border space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="accent">{item.category}</Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                    <span className="text-xs font-semibold text-foreground">• {item.outlet}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground hover:text-accent transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>
                </Card>
              ))}
            </div>

            {/* Media Asset Kit */}
            <div className="space-y-6">
              <Card className="p-6 bg-card border border-border space-y-4">
                <h3 className="text-lg font-bold text-foreground">Media & Brand Kit</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Download official high-resolution vector and transparent PNG logos, color codes,
                  and corporate typography guidelines.
                </p>

                <div className="p-4 rounded-xl bg-secondary/50 border border-border text-center space-y-3">
                  <img src="/grambytes-logo.png" alt="GramBytes" className="h-10 mx-auto object-contain" />
                  <div className="text-xs font-bold text-foreground">Official Logo Pack</div>
                  <a href="/grambytes-logo.png" download className="block">
                    <Button variant="outline" size="sm" className="w-full gap-2">
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Logo (PNG)</span>
                    </Button>
                  </a>
                </div>

                <div className="pt-2 text-xs text-muted-foreground space-y-1">
                  <div><strong>Press Inquiries:</strong> hr@grambytesnexus.in</div>
                  <div><strong>Phone:</strong> +91 9404905336</div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
