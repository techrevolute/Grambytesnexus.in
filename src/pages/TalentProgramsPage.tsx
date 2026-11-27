import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { talentService } from '../services/talentService';
import { TalentProgramItem } from '../services/talentData';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { GraduationCap, Clock, Award, ArrowRight, CheckCircle2, Sparkles, Terminal } from 'lucide-react';
import { NetworkTopology, TALENT_TOPOLOGY } from '../components/common/NetworkTopology';

export const TalentProgramsPage: React.FC = () => {
  const [programs, setPrograms] = useState<TalentProgramItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await talentService.getAllPrograms();
        setPrograms(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <>
      <SEO
        title="Talent Programs & AptiQuest Readiness | GramBytes Nexus"
        description="Explore intensive software engineering, AI, and data tracks connecting regional students directly with real production infrastructure."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="section-label mb-2">Talent Infrastructure</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              Institutional Talent & Technical Readiness
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We don’t believe in shallow tutorial drills. Our talent tracks immerse regional students
              and polytechnic graduates directly inside production software pipelines under the
              guidance of senior system architects.
            </p>
          </div>

          {/* Interactive Academy Topology */}
          <div className="max-w-4xl mx-auto mb-16">
            <NetworkTopology {...TALENT_TOPOLOGY} height={360} />
          </div>

          {/* AptiQuest Feature Card */}
          <div className="mb-20 bg-gradient-to-r from-navy-deep via-navy-mid to-primary text-white p-8 sm:p-12 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-sky text-xs font-semibold uppercase tracking-wider">
                <Terminal className="w-3.5 h-3.5" />
                <span>Proprietary Assessment Engine</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                AptiQuest: Technical Readiness Challenge
              </h2>
              <p className="text-sm text-gray-200 leading-relaxed">
                AptiQuest is our proprietary technical evaluation platform that benchmarks coding
                aptitude, system design intuition, and problem-solving tenacity. Top performers earn
                sponsored fellowship tracks and guaranteed internship placements in our engineering squads.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link to="/contact?service=AptiQuest%20Institutional%20Challenge">
                  <Button variant="accent" className="gap-2">
                    <span>Host AptiQuest at Your College</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/careers">
                  <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">
                    Apply for Associate Track
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Program tracks grid */}
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight mb-8">
              Available Intensive Engineering Tracks
            </h2>

            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {programs.map((prog) => (
                  <Card key={prog.id} hoverable className="p-8 bg-card border border-border flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="accent">{prog.category}</Badge>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{prog.duration}</span>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-3 hover:text-accent transition-colors">
                        <Link to={`/talent-programs/${prog.slug}`}>{prog.name}</Link>
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {prog.shortDescription}
                      </p>

                      <div className="space-y-2 mb-6 bg-secondary/40 p-4 rounded-xl border border-border/80">
                        <span className="text-xs font-semibold text-foreground uppercase tracking-wide block mb-2">
                          Core Modules Covered
                        </span>
                        {prog.curriculum.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-foreground/85">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-semibold text-accent">
                      <Link
                        to={`/talent-programs/${prog.slug}`}
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        <span>View Curriculum & Outcomes</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
