import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import {
  Code2,
  Globe,
  Layout,
  Smartphone,
  Sparkles,
  Database,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Terminal,
  Server,
  Zap,
  Shield,
  GitBranch,
  Rocket,
  Check,
  ChevronRight,
  Compass,
  MonitorCheck
} from 'lucide-react';

interface EngineeringPillar {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  headline: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  lifecycleStage: string;
  impactMetrics: string[];
  serviceLink: string;
  gradient: string;
}

const PILLARS: EngineeringPillar[] = [
  {
    id: 'web-apps',
    badge: 'Flagship Vertical 01',
    title: 'Enterprise Web Applications & SaaS Platforms',
    subtitle: 'Dynamic SPA & Cloud Portals',
    icon: Layout,
    headline: 'High-concurrency React & TypeScript platforms engineered for mission-critical operations.',
    description:
      'We engineer reactive single-page applications and enterprise SaaS portals with state management, strict role-based access control, real-time sync, and fluid responsive design.',
    deliverables: [
      'Multi-tenant cloud architecture with Row-Level Security',
      'Real-time data synchronization via WebSockets & SSE',
      'Responsive design with Tailwind CSS & micro-interactions',
      'Complex dashboards, workflows & granular permissions'
    ],
    techStack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Vite', 'PostgreSQL', 'Docker'],
    lifecycleStage: 'Ideation ➔ Architecture ➔ CI/CD Deployment',
    impactMetrics: ['99.9% Uptime Guarantee', 'Sub-second UI Response', 'Zero-leak Auth Security'],
    serviceLink: '/services/web-application-development',
    gradient: 'from-blue-600/10 via-sky-500/5 to-transparent',
  },
  {
    id: 'websites',
    badge: 'Flagship Vertical 02',
    title: 'Brand Portals & High-Conversion Websites',
    subtitle: 'Ultra-Fast Performance & SEO',
    icon: Globe,
    headline: 'SEO-optimized, lightning-fast digital storefronts that turn visitors into verified customers.',
    description:
      'Every web product we build starts with rigorous mobile-first design, 95+ Core Web Vitals optimization, semantic markup, and localized user journeys that build instant market authority.',
    deliverables: [
      '95+ Core Web Vitals lighthouse performance rating',
      'Technical SEO with OpenGraph, JSON-LD schema & sitemaps',
      'Integrated contact dispatch (WhatsApp API & Email)',
      'Bilingual regional localization & accessible UI'
    ],
    techStack: ['Next.js / Vite', 'Tailwind CSS', 'Schema.org', 'Netlify / Vercel', 'CDN Edge Caching'],
    lifecycleStage: 'Wireframe ➔ Interactive Prototype ➔ Production',
    impactMetrics: ['< 1.2s First Contentful Paint', '100% Mobile Optimized', 'Immediate Local Search Indexing'],
    serviceLink: '/services/website-development',
    gradient: 'from-emerald-600/10 via-teal-500/5 to-transparent',
  },
  {
    id: 'custom-software',
    badge: 'Flagship Vertical 03',
    title: 'Custom Software & Operational Systems',
    subtitle: 'Proprietary Business Logic',
    icon: Code2,
    headline: 'Bespoke software engines tailored around your unique commercial workflows.',
    description:
      'Off-the-shelf software rarely fits specialized businesses. We build proprietary inventory management, billing pipelines, ordering portals, and administrative engines with zero licensing baggage.',
    deliverables: [
      'Tailor-made database schemas & business logic triggers',
      'Automated PDF invoice & receipt generation engines',
      'Hardware & POS peripherals integration (Printers/Scanners)',
      'Automated backup, encryption & audit trailing'
    ],
    techStack: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'REST / GraphQL APIs'],
    lifecycleStage: 'Domain Analysis ➔ System Architecture ➔ SLA Maintenance',
    impactMetrics: ['Zero Per-Seat Licensing Fees', '100% Workflow Customization', 'Complete IP Ownership'],
    serviceLink: '/services/custom-software-development',
    gradient: 'from-purple-600/10 via-indigo-500/5 to-transparent',
  },
  {
    id: 'ai-automation',
    badge: 'Flagship Vertical 04',
    title: 'AI Automation & Intelligent Pipelines',
    subtitle: 'Next-Gen Workflow Automation',
    icon: Sparkles,
    headline: 'Embedding autonomous intelligence, OCR parsing, and smart routing directly into products.',
    description:
      'We empower web products with intelligent natural-language agents, automated client notifications, document computer vision, and machine-assisted decision support.',
    deliverables: [
      'Automated WhatsApp & Email customer support dispatch',
      'Intelligent document parsing (IDP) and form auto-fill',
      'Predictive analytics & demand forecasting engines',
      'Custom LLM-powered context chatbots & triage'
    ],
    techStack: ['Python', 'FastAPI', 'Gemini / OpenAI API', 'LangChain', 'pgvector'],
    lifecycleStage: 'Data Pipeline ➔ Model Tuning ➔ Production Serving',
    impactMetrics: ['70% Faster Support Resolution', 'Automated Triage 24/7', 'High-Accuracy Data Extraction'],
    serviceLink: '/services/ai-automation-machine-learning',
    gradient: 'from-amber-600/10 via-orange-500/5 to-transparent',
  },
  {
    id: 'data-bi',
    badge: 'Flagship Vertical 05',
    title: 'Data Infrastructure & BI Dashboards',
    subtitle: 'Telemetry & Executive Insights',
    icon: Database,
    headline: 'Transforming operational data streams into real-time visual decision dashboards.',
    description:
      'Clean data is the backbone of any enduring product. We build automated ETL pipelines, telemetry trackers, and interactive executive dashboards with exportable analytics.',
    deliverables: [
      'Automated ETL pipelines & periodic batch aggregations',
      'Interactive visual charts (KaTeX, Recharts, SVG topologies)',
      'Audit log telemetry & anomaly detection triggers',
      'Scheduled automated email/PDF executive reports'
    ],
    techStack: ['PostgreSQL', 'ClickHouse', 'Recharts', 'Supabase Edge Functions'],
    lifecycleStage: 'Telemetry Ingestion ➔ Aggregation ➔ Visualization',
    impactMetrics: ['Live Analytics Updates', 'Zero-Lag Query Processing', 'Automated Daily Summaries'],
    serviceLink: '/services/data-management-analytics',
    gradient: 'from-cyan-600/10 via-blue-500/5 to-transparent',
  },
  {
    id: 'mobile-hybrid',
    badge: 'Flagship Vertical 06',
    title: 'Cross-Platform Mobile Products',
    subtitle: 'Android & iOS Ecosystems',
    icon: Smartphone,
    headline: 'Fluid native-feel mobile applications reaching users across all regional handhelds.',
    description:
      'We engineer hybrid and native mobile apps designed to operate smoothly across low-bandwidth environments, with offline data caching, camera integration, and instant push notifications.',
    deliverables: [
      'Single codebase deployment across Android & iOS',
      'Offline-first SQLite / WatermelonDB local caching',
      'Camera, geolocation & biometric authentication hooks',
      'Push notification dispatch via Firebase (FCM)'
    ],
    techStack: ['React Native', 'TypeScript', 'Expo', 'SQLite', 'Firebase'],
    lifecycleStage: 'UX Design ➔ Native Compilation ➔ App Store Launch',
    impactMetrics: ['Offline Capability', 'Sub-50MB APK Footprint', 'Cross-Device Consistency'],
    serviceLink: '/services/app-development',
    gradient: 'from-rose-600/10 via-pink-500/5 to-transparent',
  },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Discovery & Blueprinting',
    desc: 'Deep-dive into client requirements, user personas, operational constraints, and database schema modeling.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'UI/UX Interactive Prototyping',
    desc: 'Crafting pixel-perfect, accessible component systems, micro-interactions, and mobile-responsive journeys.',
    icon: Layout,
  },
  {
    step: '03',
    title: 'Full-Stack Engineering',
    desc: 'Production coding with TypeScript, strict type contracts, scalable backend microservices, and secure APIs.',
    icon: Terminal,
  },
  {
    step: '04',
    title: 'QA & Automated Testing',
    desc: 'End-to-end load benchmarking, cross-browser verification, mobile responsiveness, and security audits.',
    icon: MonitorCheck,
  },
  {
    step: '05',
    title: 'Edge Deployment & SLA Support',
    desc: 'Continuous deployment with global CDN caching, automated SSL, 24/7 uptime monitoring, and iterative feature scaling.',
    icon: Rocket,
  },
];

export const ProductsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredPillars =
    activeTab === 'all' ? PILLARS : PILLARS.filter((p) => p.id === activeTab);

  return (
    <>
      <SEO
        title="Product Engineering Capabilities | GramBytes Nexus"
        description="Explore how GramBytes Nexus designs, architects, and builds web applications, corporate websites, SaaS platforms, and custom software products."
      />

      <div className="bg-background text-foreground overflow-hidden">
        
        {/* ================= HERO SECTION ================= */}
        <div className="relative py-20 lg:py-28 bg-navy-deep text-white border-b border-navy-mid overflow-hidden">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />
          
          {/* Radial blur ambient */}
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-sky text-xs font-mono mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>END-TO-END PRODUCT DEVELOPMENT CAPABILITIES</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto mb-6 text-white">
              How We Architect & Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky to-accent">Modern Web Products</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
              GramBytes Nexus transforms complex domain ideas into production-grade digital products. Explore the engineering pillars, technology stacks, and development methodologies we deploy for every project.
            </p>

            {/* Quick stats strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10 text-left">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">6+</div>
                <div className="text-xs text-gray-400 font-mono mt-0.5">Specialized Verticals</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-sky">99.9%</div>
                <div className="text-xs text-gray-400 font-mono mt-0.5">Uptime Architecture</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">&lt;1.2s</div>
                <div className="text-xs text-gray-400 font-mono mt-0.5">Edge Load Speed</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-sky">100%</div>
                <div className="text-xs text-gray-400 font-mono mt-0.5">Client Code Ownership</div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= FILTER / SELECTOR STRIP ================= */}
        <div className="sticky top-16 z-30 bg-card/90 backdrop-blur-md border-b border-border py-4 px-4 shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto scrollbar-none">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider shrink-0 hidden md:inline">
              Filter Disciplines:
            </span>
            <div className="flex items-center gap-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                  activeTab === 'all'
                    ? 'bg-accent text-white shadow-sm'
                    : 'bg-secondary hover:bg-secondary/80 text-muted-foreground'
                }`}
              >
                All Capabilities (6)
              </button>
              {PILLARS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(p.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all shrink-0 ${
                    activeTab === p.id
                      ? 'bg-accent text-white shadow-sm'
                      : 'bg-secondary hover:bg-secondary/80 text-muted-foreground'
                  }`}
                >
                  {p.title.split('&')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================= PILLARS SHOWCASE ================= */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="space-y-12">
            {filteredPillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  {/* Subtle decorative background gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} pointer-events-none`}
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left info column (7 cols) */}
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent bg-accent/10 px-2.5 py-1 rounded-md">
                          {pillar.badge}
                        </span>
                        <span className="text-xs text-muted-foreground font-medium">
                          {pillar.subtitle}
                        </span>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-accent text-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                          <IconComp className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                            {pillar.title}
                          </h2>
                          <p className="text-sm font-medium text-accent mt-1">
                            {pillar.headline}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </p>

                      {/* Deliverables checklist */}
                      <div className="pt-2 space-y-2.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-foreground block">
                          What We Deliver In This Product Class:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {pillar.deliverables.map((d, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="leading-snug">{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech stack badges */}
                      <div className="pt-2">
                        <span className="text-[11px] font-mono text-muted-foreground uppercase block mb-2">
                          Production Tech Stack:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {pillar.techStack.map((tech, i) => (
                            <span
                              key={i}
                              className="text-xs font-mono font-semibold px-3 py-1 rounded-lg bg-secondary text-foreground border border-border/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right specs column (5 cols) */}
                    <div className="lg:col-span-5 bg-secondary/40 border border-border/80 rounded-2xl p-6 space-y-6">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-muted-foreground tracking-widest block mb-1">
                          ENGINEERING LIFECYCLE
                        </span>
                        <div className="text-xs font-semibold text-foreground flex items-center gap-1.5 font-mono">
                          <GitBranch className="w-3.5 h-3.5 text-accent" />
                          <span>{pillar.lifecycleStage}</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <span className="text-[10px] font-mono uppercase text-muted-foreground tracking-widest block">
                          ARCHITECTURAL BENCHMARKS
                        </span>
                        {pillar.impactMetrics.map((m, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between p-2.5 bg-card rounded-lg border border-border text-xs"
                          >
                            <span className="text-muted-foreground font-medium">{m}</span>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                        <Link to={pillar.serviceLink} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs">
                            <span>Service Specifications</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                        <Link to="/contact" className="flex-1">
                          <Button variant="accent" size="sm" className="w-full gap-1.5 text-xs">
                            <span>Request Build</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 5-STEP BLUEPRINT METHODOLOGY ================= */}
        <div className="bg-secondary/30 py-20 border-t border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <p className="section-label mb-2">Our Execution Methodology</p>
              <div className="accent-dot mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                How We Turn Ideas Into Shipped Products
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                Every software product we build follows a transparent, disciplined 5-stage engineering pipeline designed for zero scope creep and predictable delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {METHODOLOGY_STEPS.map((m) => {
                const StepIcon = m.icon;
                return (
                  <Card key={m.step} className="p-6 bg-card border border-border flex flex-col justify-between hover:-translate-y-1 transition-transform">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-black text-accent/40 font-mono">
                          {m.step}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                          <StepIcon className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-2">
                        {m.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= FINAL ACTION BANNER ================= */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-navy-deep text-white p-10 sm:p-16 rounded-3xl text-center space-y-6 max-w-4xl mx-auto relative overflow-hidden shadow-xl">
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-sky/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-sky bg-white/10 px-3 py-1 rounded-full border border-white/10 inline-block">
                READY TO START?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Have a Web Product or Software Vision?
              </h2>
              <p className="text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
                Whether you need a consumer ordering portal, a high-conversion brand website, or full-stack enterprise SaaS, GramBytes Nexus delivers production excellence.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact">
                  <Button variant="accent" size="lg" className="gap-2 shadow-lg">
                    <span>Discuss Your Product Requirements</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/projects">
                  <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                    <span>View Production Case Studies</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};
