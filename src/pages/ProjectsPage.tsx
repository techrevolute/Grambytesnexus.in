import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { projectsService } from '../services/projectsService';
import { ProjectItem } from '../types';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ArrowRight, ExternalLink, CheckCircle } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    async function load() {
      try {
        const data = await projectsService.getAllProjects();
        setProjects(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const categories = ['All', 'AgriTech', 'CivicTech', 'GovTech', 'EdTech & Talent Infrastructure'];

  const filteredProjects = projects.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  return (
    <>
      <SEO
        title="Portfolio & Flagship Deployments | GramBytes Nexus"
        description="Explore production deployments built by GramBytes Nexus: Tatyashree Farmer App, Bharat Ecotrack, Digital Deola, and AptiQuest."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="section-label mb-2">Production Implementations</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              Projects & Production Case Studies
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore how GramBytes Nexus deploys AI-driven platforms, IoT telemetry, and digital
              governance systems to solve mission-critical challenges.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-medium px-4 py-2 rounded-full transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <Card
                  key={project.id}
                  hoverable
                  className="p-8 bg-card border border-border flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="accent">{project.category}</Badge>
                      {project.project_url && (
                        <a
                          href={project.project_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-accent transition-colors"
                        >
                          <span>Live Portal</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <h2 className="text-2xl font-bold text-foreground mb-3 hover:text-accent transition-colors">
                      <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    </h2>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {project.short_description}
                    </p>

                    {/* Outcomes */}
                    <div className="mb-6 space-y-2 bg-secondary/50 p-4 rounded-lg border border-border/60">
                      <span className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-1">
                        Verified Impact
                      </span>
                      {project.outcomes.slice(0, 3).map((out, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-foreground/80">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{out}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.map((t, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-muted text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-semibold text-accent">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <span>Read Complete Architectural Case Study</span>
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
