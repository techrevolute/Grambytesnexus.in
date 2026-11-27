import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Database, ShieldCheck, Cpu } from 'lucide-react';
import { Button } from '../common/Button';
import { NetworkTopology, HOME_TOPOLOGY } from '../common/NetworkTopology';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 via-background to-background pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-border">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#162f5908_1px,transparent_1px),linear-gradient(to_bottom,#162f5908_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Headline and Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-semibold uppercase tracking-wider animate-fade-in">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Institutional Innovation Infrastructure</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
              Building Scalable Innovation <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-sky">
                From Grassroots to Enterprise
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
              GramBytes Nexus Pvt. Ltd. builds AI-driven enterprise SaaS, municipal civic platforms,
              and talent ecosystems designed so ideas from regional India scale into high-impact digital reality.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/ecosystem">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <span>Explore Ecosystem</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Network Architecture Topology */}
          <div className="lg:col-span-5 w-full">
            <NetworkTopology {...HOME_TOPOLOGY} height={380} />
          </div>
        </div>

        {/* Trust highlights */}
        <div className="pt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left border-t border-border mt-12">
          <div className="flex items-start gap-3.5 p-3 rounded-lg bg-card/60 border border-border/60">
            <div className="p-2 rounded-md bg-accent/10 text-accent">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">AI & Digital Frameworks</h4>
              <p className="text-xs text-muted-foreground">Purpose-built enterprise & municipal systems</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3 rounded-lg bg-card/60 border border-border/60">
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Data-Driven Sovereignty</h4>
              <p className="text-xs text-muted-foreground">Rigorous validation, cleaning & high security</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3 rounded-lg bg-card/60 border border-border/60">
            <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground">Production Resilience</h4>
              <p className="text-xs text-muted-foreground">99.8% uptime SLAs & robust compliance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
