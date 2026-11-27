import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { projectsService } from '../services/projectsService';
import { ProjectItem } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ArrowLeft, ExternalLink, CheckCircle2, Layers, Cpu } from 'lucide-react';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        try {
          const item = await projectsService.getProjectBySlug(slug);
          setProject(item);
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

  if (!project) {
    return (
      <div className="py-24 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-4">Project Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested deployment does not exist or has been archived.</p>
        <Link to="/projects">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${project.title} | Case Study | GramBytes Nexus`}
        description={project.short_description}
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>

          {/* Header */}
          <div className="space-y-4 mb-12">
            <div className="flex items-center gap-3">
              <Badge variant="accent">{project.category}</Badge>
              {project.project_url && (
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-semibold"
                >
                  <span>Visit Production Platform</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              {project.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {project.short_description}
            </p>
          </div>

          {/* Outcomes box */}
          <div className="mb-12 bg-secondary/60 p-6 sm:p-8 rounded-2xl border border-border">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">
              Verified Real-World Field Outcomes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.outcomes.map((out, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{out}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Challenge & Architectural Solution</h3>
                <p className="text-muted-foreground leading-relaxed text-base whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Engineering Architecture</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Built to withstand high transactional loads and harsh physical environments. The
                  system enforces decoupled microservice endpoints, real-time edge triggers, and
                  strict PostgreSQL row-level isolation.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="p-6 bg-card border border-border space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-3 py-1 rounded bg-secondary text-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-navy-deep text-white space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-sky">
                  Want to deploy a similar system?
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Our team can customize and deploy this architecture for your municipal corporation,
                  institution, or agricultural cooperative.
                </p>
                <Link to="/contact">
                  <Button variant="accent" size="sm" className="w-full">
                    Request Platform Architecture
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
