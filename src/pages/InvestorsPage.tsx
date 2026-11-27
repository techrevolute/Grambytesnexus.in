import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { TrendingUp, ShieldCheck, Target, Globe2, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

export const InvestorsPage: React.FC = () => {
  const [deckRequested, setDeckRequested] = useState(false);
  const [investorEmail, setInvestorEmail] = useState('');

  const handleRequestDeck = (e: React.FormEvent) => {
    e.preventDefault();
    if (investorEmail) {
      setDeckRequested(true);
    }
  };

  return (
    <>
      <SEO
        title="Investor Relations & Governance | GramBytes Nexus"
        description="Learn about GramBytes Nexus's institutional market opportunity, governance, business model, and capital efficiency."
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="section-label mb-2">Investor Relations</p>
            <div className="accent-dot mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
              Institutional Growth & Digital Sovereignty
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              GramBytes Nexus Pvt. Ltd. combines high-margin B2B engineering revenue with massive
              long-term upside in GovTech, AgriTech, and institutional talent infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <Card className="p-8 bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Underserved Market Core</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                While tier-1 cities face saturated digital markets, regional municipalities and
                agricultural economies in India represent a multi-billion dollar digital modernization frontier.
              </p>
            </Card>

            <Card className="p-8 bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Capital Efficient Flywheel</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our talent programs train and qualify regional software engineers, dramatically lowering
                R&D labor costs while providing unparalleled grassroots execution speed.
              </p>
            </Card>

            <Card className="p-8 bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Defensible Moats</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Direct institutional contracts with municipal bodies, polytechnics, and farmer producer
                companies create high retention, sticky data lock-in, and regulatory trust.
              </p>
            </Card>
          </div>

          <div className="bg-secondary/50 p-8 sm:p-12 rounded-2xl border border-border max-w-4xl mx-auto">
            <div className="text-center max-w-xl mx-auto space-y-4 mb-8">
              <h3 className="text-2xl font-bold text-foreground">Request Institutional Brief & Investor Deck</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Qualified institutional investors, family offices, and strategic ecosystem partners
                can request our audited financial projections, corporate structure, and cap table overview.
              </p>
            </div>

            {deckRequested ? (
              <div className="text-center p-6 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-sm font-medium">
                Thank you! Your institutional brief request has been logged. Our Managing Director’s
                office will reach out to schedule an introductory dialogue.
              </div>
            ) : (
              <form onSubmit={handleRequestDeck} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={investorEmail}
                  onChange={(e) => setInvestorEmail(e.target.value)}
                  placeholder="investor@fund.com"
                  className="flex-1 px-4 py-2 text-sm bg-card border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
                <Button type="submit" className="gap-2 shrink-0">
                  <FileText className="w-4 h-4" />
                  <span>Request Deck</span>
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
