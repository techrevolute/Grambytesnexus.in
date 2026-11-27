import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { talentService } from '../services/talentService';
import { TalentProgramItem } from '../services/talentData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { ArrowLeft, Clock, Award, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export const TalentProgramDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [program, setProgram] = useState<TalentProgramItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        try {
          const item = await talentService.getProgramBySlug(slug);
          setProgram(item);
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

  if (!program) {
    return (
      <div className="py-24 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-4">Program Not Found</h2>
        <p className="text-muted-foreground mb-6">The requested talent program does not exist or has been updated.</p>
        <Link to="/talent-programs">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Talent Programs</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${program.name} | GramBytes Nexus Talent Track`}
        description={program.shortDescription}
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/talent-programs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Talent Programs</span>
          </Link>

          <div className="space-y-4 mb-12">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">{program.category}</Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {program.duration}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                {program.level}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              {program.name}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {program.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Program Architecture & Vision</h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {program.longDescription}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Comprehensive Curriculum Modules</h3>
                <div className="space-y-3">
                  {program.curriculum.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                      <span className="w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-sm font-medium text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Measurable Career Outcomes</h3>
                <div className="space-y-3">
                  {program.outcomes.map((out, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50/50 border border-emerald-100">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div>
              <Card className="p-6 bg-card border-2 border-primary/20 sticky top-28 shadow-lg space-y-6">
                <div>
                  <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
                    APPLY / INQUIRE
                  </span>
                  <h4 className="text-xl font-bold text-foreground">
                    Enroll or Partner
                  </h4>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    College administrators and students can request syllabus briefs, cohort schedules, and institutional licensing.
                  </p>
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(`Talent Program: ${program.name}`)}`}
                  className="block"
                >
                  <Button className="w-full gap-2 font-semibold">
                    <span>Inquire for Upcoming Cohort</span>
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
