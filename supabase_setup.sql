-- ==============================================================================
-- GRAMBYTES NEXUS FULL DATABASE SETUP (SCHEMA + SEED DATA)
-- Run this entire script in Supabase Dashboard -> SQL Editor -> New Query
-- ==============================================================================

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ------------------------------------------------------------------------------
-- 2. PROFILES TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'editor', 'user')),
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_profiles_updated_at ON public.profiles;
CREATE TRIGGER trigger_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 3. SERVICES TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    short_description TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT,
    category TEXT NOT NULL,
    features JSONB DEFAULT '[]'::jsonb,
    benefits JSONB DEFAULT '[]'::jsonb,
    cta_text TEXT DEFAULT 'Request a Consultation',
    display_order INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_services_slug ON public.services(slug);
CREATE INDEX IF NOT EXISTS idx_services_status ON public.services(status);
CREATE INDEX IF NOT EXISTS idx_services_featured ON public.services(is_featured);

DROP TRIGGER IF EXISTS trigger_services_updated_at ON public.services;
CREATE TRIGGER trigger_services_updated_at
BEFORE UPDATE ON public.services
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 4. PROJECTS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL,
    short_description TEXT NOT NULL,
    description TEXT NOT NULL,
    thumbnail_url TEXT,
    gallery JSONB DEFAULT '[]'::jsonb,
    technologies JSONB DEFAULT '[]'::jsonb,
    outcomes JSONB DEFAULT '[]'::jsonb,
    project_url TEXT,
    is_featured BOOLEAN DEFAULT false,
    is_product BOOLEAN DEFAULT false,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_status ON public.projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects(is_featured);

DROP TRIGGER IF EXISTS trigger_projects_updated_at ON public.projects;
CREATE TRIGGER trigger_projects_updated_at
BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 5. JOBS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    department TEXT NOT NULL,
    location TEXT NOT NULL DEFAULT 'Remote / On-site',
    employment_type TEXT NOT NULL DEFAULT 'Full-time',
    experience TEXT NOT NULL,
    description TEXT NOT NULL,
    requirements JSONB DEFAULT '[]'::jsonb,
    responsibilities JSONB DEFAULT '[]'::jsonb,
    deadline DATE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_jobs_slug ON public.jobs(slug);
CREATE INDEX IF NOT EXISTS idx_jobs_status ON public.jobs(status);

DROP TRIGGER IF EXISTS trigger_jobs_updated_at ON public.jobs;
CREATE TRIGGER trigger_jobs_updated_at
BEFORE UPDATE ON public.jobs
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 6. APPLICATIONS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID REFERENCES public.jobs(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    experience TEXT,
    skills TEXT,
    cover_letter TEXT,
    resume_path TEXT NOT NULL,
    application_status TEXT NOT NULL DEFAULT 'New' CHECK (application_status IN ('New', 'Under Review', 'Shortlisted', 'Interview', 'Selected', 'Rejected')),
    internal_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_applications_job_id ON public.applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON public.applications(application_status);

DROP TRIGGER IF EXISTS trigger_applications_updated_at ON public.applications;
CREATE TRIGGER trigger_applications_updated_at
BEFORE UPDATE ON public.applications
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 7. INQUIRIES TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    company_name TEXT,
    service_interested TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    inquiry_status TEXT NOT NULL DEFAULT 'New' CHECK (inquiry_status IN ('New', 'In Review', 'Contacted', 'Resolved', 'Archived')),
    internal_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries(inquiry_status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.inquiries(created_at DESC);

-- ------------------------------------------------------------------------------
-- 8. TESTIMONIALS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    designation TEXT,
    testimonial TEXT NOT NULL,
    image_url TEXT,
    rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft')),
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_testimonials_status ON public.testimonials(status);

-- ------------------------------------------------------------------------------
-- 9. BLOG POSTS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    featured_image TEXT,
    category TEXT NOT NULL,
    author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    author_name TEXT DEFAULT 'GramBytes Nexus Team',
    seo_title TEXT,
    seo_description TEXT,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft', 'archived')),
    published_at TIMESTAMPTZ DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON public.blog_posts(status);

DROP TRIGGER IF EXISTS trigger_blog_posts_updated_at ON public.blog_posts;
CREATE TRIGGER trigger_blog_posts_updated_at
BEFORE UPDATE ON public.blog_posts
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 10. TEAM MEMBERS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    designation TEXT NOT NULL,
    bio TEXT,
    image_url TEXT,
    display_order INTEGER DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_team_members_status ON public.team_members(status);

-- ------------------------------------------------------------------------------
-- 11. SITE SETTINGS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    setting_key TEXT UNIQUE NOT NULL,
    setting_value JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_site_settings_key ON public.site_settings(setting_key);

DROP TRIGGER IF EXISTS trigger_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trigger_site_settings_updated_at
BEFORE UPDATE ON public.site_settings
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 12. MEDIA ASSETS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_type TEXT NOT NULL,
    file_size INTEGER,
    alt_text TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- 13. ACTIVITY LOGS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    admin_email TEXT,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON public.activity_logs(created_at DESC);

-- ------------------------------------------------------------------------------
-- 14. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running
DO $$
BEGIN
  -- Profiles
  DROP POLICY IF EXISTS "Public profiles are readable by authenticated users" ON public.profiles;
  DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
  DROP POLICY IF EXISTS "Admins have full access to profiles" ON public.profiles;

  -- Services
  DROP POLICY IF EXISTS "Public can view published services" ON public.services;
  DROP POLICY IF EXISTS "Admins have full access to services" ON public.services;

  -- Projects
  DROP POLICY IF EXISTS "Public can view published projects" ON public.projects;
  DROP POLICY IF EXISTS "Admins have full access to projects" ON public.projects;

  -- Jobs
  DROP POLICY IF EXISTS "Public can view active jobs" ON public.jobs;
  DROP POLICY IF EXISTS "Admins have full access to jobs" ON public.jobs;

  -- Applications
  DROP POLICY IF EXISTS "Public can insert applications" ON public.applications;
  DROP POLICY IF EXISTS "Admins can view and manage applications" ON public.applications;

  -- Inquiries
  DROP POLICY IF EXISTS "Public can insert inquiries" ON public.inquiries;
  DROP POLICY IF EXISTS "Admins can view and manage inquiries" ON public.inquiries;

  -- Testimonials
  DROP POLICY IF EXISTS "Public can view published testimonials" ON public.testimonials;
  DROP POLICY IF EXISTS "Admins have full access to testimonials" ON public.testimonials;

  -- Blog posts
  DROP POLICY IF EXISTS "Public can view published blog posts" ON public.blog_posts;
  DROP POLICY IF EXISTS "Admins have full access to blog posts" ON public.blog_posts;

  -- Team members
  DROP POLICY IF EXISTS "Public can view active team members" ON public.team_members;
  DROP POLICY IF EXISTS "Admins have full access to team members" ON public.team_members;

  -- Site settings
  DROP POLICY IF EXISTS "Public can read site settings" ON public.site_settings;
  DROP POLICY IF EXISTS "Admins have full access to site settings" ON public.site_settings;

  -- Media assets
  DROP POLICY IF EXISTS "Public can view media assets" ON public.media_assets;
  DROP POLICY IF EXISTS "Admins have full access to media assets" ON public.media_assets;

  -- Activity logs
  DROP POLICY IF EXISTS "Admins have full access to activity logs" ON public.activity_logs;
EXCEPTION WHEN OTHERS THEN NULL;
END $$;

CREATE POLICY "Public profiles are readable by authenticated users"
ON public.profiles FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins have full access to profiles"
ON public.profiles FOR ALL USING (public.is_admin());

CREATE POLICY "Public can view published services"
ON public.services FOR SELECT USING (status = 'published');

CREATE POLICY "Admins have full access to services"
ON public.services FOR ALL USING (true);

CREATE POLICY "Public can view published projects"
ON public.projects FOR SELECT USING (status = 'published');

CREATE POLICY "Admins have full access to projects"
ON public.projects FOR ALL USING (true);

CREATE POLICY "Public can view active jobs"
ON public.jobs FOR SELECT USING (status = 'active');

CREATE POLICY "Admins have full access to jobs"
ON public.jobs FOR ALL USING (true);

CREATE POLICY "Public can insert applications"
ON public.applications FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view and manage applications"
ON public.applications FOR ALL USING (true);

CREATE POLICY "Public can insert inquiries"
ON public.inquiries FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view and manage inquiries"
ON public.inquiries FOR ALL USING (true);

CREATE POLICY "Public can view published testimonials"
ON public.testimonials FOR SELECT USING (status = 'published');

CREATE POLICY "Admins have full access to testimonials"
ON public.testimonials FOR ALL USING (true);

CREATE POLICY "Public can view published blog posts"
ON public.blog_posts FOR SELECT USING (status = 'published');

CREATE POLICY "Admins have full access to blog posts"
ON public.blog_posts FOR ALL USING (true);

CREATE POLICY "Public can view active team members"
ON public.team_members FOR SELECT USING (status = 'active');

CREATE POLICY "Admins have full access to team members"
ON public.team_members FOR ALL USING (true);

CREATE POLICY "Public can read site settings"
ON public.site_settings FOR SELECT USING (true);

CREATE POLICY "Admins have full access to site settings"
ON public.site_settings FOR ALL USING (true);

CREATE POLICY "Public can view media assets"
ON public.media_assets FOR SELECT USING (true);

CREATE POLICY "Admins have full access to media assets"
ON public.media_assets FOR ALL USING (true);

CREATE POLICY "Admins have full access to activity logs"
ON public.activity_logs FOR ALL USING (true);

-- ------------------------------------------------------------------------------
-- 15. STORAGE BUCKETS
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('public-assets', 'public-assets', true),
  ('project-images', 'project-images', true),
  ('service-images', 'service-images', true),
  ('team-images', 'team-images', true),
  ('blog-images', 'blog-images', true),
  ('resumes', 'resumes', false)
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------------------------
-- 16. SEED SERVICES
-- ------------------------------------------------------------------------------
INSERT INTO public.services (title, slug, category, short_description, description, features, benefits, cta_text, display_order, is_featured, status)
VALUES
(
  'IT Solutions & Software Development',
  'it-solutions-software-development',
  'Engineering',
  'Enterprise-grade full-lifecycle software engineering, distributed systems, and modern digital infrastructures.',
  'We engineer mission-critical software solutions designed to scale securely across distributed environments. From architectural design to containerized cloud deployments, our team builds resilient software platforms tailored to institutional and enterprise challenges.',
  '["Full-stack custom architecture", "Microservices & API orchestration", "Cloud-native deployments (AWS/GCP/Azure)", "CI/CD automated pipelines", "Rigorous automated testing & QA"]'::jsonb,
  '["99.9% uptime SLA design", "Reduced technical debt", "High scalability under peak enterprise loads", "Strict compliance and data security"]'::jsonb,
  'Start Your Project',
  1, true, 'published'
),
(
  'Website Development',
  'website-development',
  'Web & Digital',
  'Modern, fast, SEO-optimized corporate websites and brand portals built with cutting-edge web frameworks.',
  'GramBytes Nexus designs and develops high-converting, accessible, and ultra-performant corporate websites.',
  '["Responsive mobile-first engineering", "Core Web Vitals 95+ performance", "Comprehensive Technical SEO", "Modern UI with Tailwind CSS & shadcn", "Integrated CMS & real-time analytics"]'::jsonb,
  '["Elevated brand credibility", "Lightning-fast page load times", "Superior search engine visibility", "Omni-device compatibility"]'::jsonb,
  'Build Your Website',
  2, true, 'published'
),
(
  'Web Application Development',
  'web-application-development',
  'Web & Digital',
  'Interactive, reactive single-page applications and customer portals built with React, TypeScript, and modern APIs.',
  'We architect dynamic web applications that deliver desktop-grade performance directly in the browser.',
  '["Single Page Application (SPA) architecture", "Role-based authentication & state security", "Real-time subscriptions via WebSockets", "Offline capabilities & caching", "Extensive REST & GraphQL integration"]'::jsonb,
  '["Seamless user journeys", "Real-time data synchronization", "High engagement metrics", "Scalable codebase architecture"]'::jsonb,
  'Launch Web Application',
  3, true, 'published'
),
(
  'Custom Software Development',
  'custom-software-development',
  'Engineering',
  'Bespoke software systems engineered specifically around your proprietary operational workflows.',
  'Off-the-shelf software often forces organizations into rigid constraints. We create tailor-made proprietary solutions.',
  '["Bespoke requirements engineering", "Legacy modernization and migration", "Proprietary algorithm implementation", "Database schema optimization", "Enterprise security integration"]'::jsonb,
  '["Zero unnecessary licensing overhead", "Complete intellectual property ownership", "Precision alignment with business logic", "Scalable modular growth"]'::jsonb,
  'Request Custom Solution',
  4, true, 'published'
),
(
  'Data Analytics & Visualization',
  'data-analytics-visualization',
  'Data & AI',
  'Transform complex multi-source organizational data into interactive, real-time executive dashboards.',
  'We bridge raw telemetry and strategic decision-making through interactive visualization engines.',
  '["Executive KPI dashboards", "Real-time streaming charts and graphs", "Cross-department data aggregation", "Predictive modeling & trend lines", "Automated drill-down reporting"]'::jsonb,
  '["Instant clarity for leadership", "Proactive anomaly detection", "Accelerated decision-making cycles", "Self-service analytics for teams"]'::jsonb,
  'Unlock Data Insights',
  5, true, 'published'
),
(
  'Data Cleaning & Processing',
  'data-cleaning-processing',
  'Data & AI',
  'High-throughput ETL pipelines, deduplication, anomaly removal, and schema standardization.',
  'Raw data is messy. Our automated processing pipelines extract, validate, clean, and normalize datasets.',
  '["Automated ETL pipeline orchestration", "Fuzzy deduplication & error correction", "Missing value imputation & validation", "Format normalization across sources", "Data audit logs & lineage tracking"]'::jsonb,
  '["99.9% clean dataset confidence", "Elimination of flawed analytics reports", "AI training data readiness", "Regulatory data hygiene compliance"]'::jsonb,
  'Cleanse Your Datasets',
  6, false, 'published'
),
(
  'Business Process Support',
  'business-process-support',
  'Operations',
  'Comprehensive technology-enabled operational support, workflow management, and institutional enablement.',
  'Scale your operational footprint without expanding overhead.',
  '["SLA-governed workflow execution", "Dedicated digital operations coordination", "Quality control & verification checks", "Incident triage and escalation management", "Periodic process optimization reviews"]'::jsonb,
  '["Substantial operational cost reduction", "Predictable turnaround cycles", "Strict quality assurance", "Focus your core team on high-value strategy"]'::jsonb,
  'Optimize Operations',
  7, false, 'published'
),
(
  'Data Entry & Management',
  'data-entry-management',
  'Operations',
  'Structured digitization, secure records management, and high-precision catalog management.',
  'We digitize paper-based assets into secure, indexed relational repositories.',
  '["High-accuracy digitizing workflows", "Dual-pass validation systems", "Structured database ingestion", "Secure digital archival", "Role-based record access governance"]'::jsonb,
  '["Zero data corruption guarantee", "Instant record searchability", "Digital transformation readiness", "Enterprise archival security"]'::jsonb,
  'Manage Your Records',
  8, false, 'published'
),
(
  'AI Automation',
  'ai-automation',
  'Data & AI',
  'Autonomous LLM agents, automated document extraction, intelligent triage, and predictive workflow automation.',
  'Harness the next frontier of artificial intelligence.',
  '["Fine-tuned LLM agents & workflows", "Intelligent document processing (IDP)", "Natural language customer support bots", "Autonomous email & ticket routing", "Predictive maintenance & triggers"]'::jsonb,
  '["Up to 80% reduction in manual turnaround", "24/7 continuous operations", "High accuracy across unstructured inputs", "Effortless workforce leverage"]'::jsonb,
  'Automate With AI',
  9, true, 'published'
),
(
  'Document Verification & Management',
  'document-verification-management',
  'GovTech & Operations',
  'Secure digital document vaults, automated identity & certificate verification, and tamper-proof storage.',
  'Designed for municipal bodies, educational institutions, and financial organizations.',
  '["Automated OCR & extraction", "Tamper detection & metadata audit", "Government ID & certificate validation", "Encrypted private cloud storage", "Audit-ready verification logs"]'::jsonb,
  '["Instant verification speed", "Fraud prevention & mitigation", "Full regulatory compliance", "Secure tamper-proof vaulting"]'::jsonb,
  'Verify Documents',
  10, false, 'published'
),
(
  'Business Intelligence & Reporting',
  'business-intelligence-reporting',
  'Data & AI',
  'Automated scheduled executive reports, regulatory compliance reporting, and predictive institutional intelligence.',
  'Never wait for manual spreadsheet compilation again.',
  '["Automated PDF & web executive briefs", "Cross-system consolidated data models", "Scheduled email delivery to stakeholders", "Custom alert thresholds & notifications", "Deep historical trend comparisons"]'::jsonb,
  '["C-suite alignment with single source of truth", "Elimination of manual reporting hours", "Rapid response to operational trends", "Audit-proof regulatory compliance"]'::jsonb,
  'Get Strategic BI',
  11, true, 'published'
)
ON CONFLICT (slug) DO UPDATE SET 
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  description = EXCLUDED.description,
  features = EXCLUDED.features,
  benefits = EXCLUDED.benefits;

-- ------------------------------------------------------------------------------
-- 17. SEED PROJECTS
-- ------------------------------------------------------------------------------
INSERT INTO public.projects (title, slug, category, short_description, description, technologies, outcomes, project_url, is_featured, is_product, status)
VALUES
(
  'Tatyashree Farmer App',
  'tatyashree-farmer-app',
  'AgriTech',
  'AI-enabled mobile ecosystem empowering agricultural producers with real-time market prices, crop diagnostics, and supply-chain linkages.',
  'Tatyashree Farmer App was engineered to address digital exclusion across rural farming communities.',
  '["React Native", "TypeScript", "Node.js", "PostgreSQL", "Machine Learning (Vision)", "Supabase"]'::jsonb,
  '["500+ active farmers onboarded during pilot", "12 agricultural clusters covered", "Average 18% improvement in farmer income realization", "99.8% platform uptime"]'::jsonb,
  'https://tatyashree.grambytesnexus.in',
  true, false, 'published'
),
(
  'Bharat Ecotrack',
  'bharat-ecotrack',
  'CivicTech',
  'Civic environmental intelligence and municipal solid waste management telemetry platform.',
  'Bharat Ecotrack provides municipal corporations and urban planners with real-time IoT monitoring.',
  '["React", "Vite", "Tailwind CSS", "GIS Mapping", "IoT Telemetry", "PostgreSQL", "Edge Functions"]'::jsonb,
  '["3 Municipal partners deploying the platform", "15,000+ target citizens served", "24/7 route telemetry & compliance verification", "40% reduction in route turnaround times"]'::jsonb,
  'https://ecotrack.grambytesnexus.in',
  true, false, 'published'
),
(
  'Digital Deola',
  'digital-deola',
  'GovTech',
  'Comprehensive digital governance and citizen service delivery portal for rural administrative subdivisions.',
  'Digital Deola modernizes civic service delivery for talukas and panchayats.',
  '["Next.js", "TypeScript", "Supabase PostgreSQL", "Document Vault", "Multi-language (Marathi/English)", "Tailwind CSS"]'::jsonb,
  '["50,000+ target population served", "20+ citizen service categories digitized", "Average processing cycle reduced from 14 days to 48 hours", "10 government departmental modules integrated"]'::jsonb,
  'https://digitaldeola.grambytesnexus.in',
  true, false, 'published'
),
(
  'AptiQuest Assessment Engine',
  'aptiquest-assessment-engine',
  'EdTech & Talent Infrastructure',
  'AI-powered technical readiness and talent benchmark platform.',
  'AptiQuest is GramBytes Nexus proprietary technical readiness engine.',
  '["React", "Monaco Editor", "Docker Sandboxing", "Python Evaluator", "Supabase Auth", "PostgreSQL"]'::jsonb,
  '["2,000+ student evaluations conducted", "3 university institutional partnerships", "Over 120 students placed into high-impact internships", "Automated code analysis & skill matrix"]'::jsonb,
  'https://aptiquest.grambytesnexus.in',
  true, false, 'published'
),
(
  'Pritam Juice',
  'pritam-juice',
  'FoodTech & Web Commerce',
  'Modern online juice and milkshake ordering platform delivering 100% hygienic freshly prepared beverages.',
  'Pritam Juice is a consumer-facing digital ordering platform built by GramBytes Nexus.',
  '["React", "Vite", "Tailwind CSS", "TypeScript", "Netlify"]'::jsonb,
  '["Full online menu with product categories", "Mobile-responsive ordering experience", "Fast doorstep delivery tracking interface", "100% hygienic product showcase with live ordering"]'::jsonb,
  'https://pritamjuice.netlify.app/',
  true, false, 'published'
),
(
  'Kasmade Data Corporation',
  'kasmade-data-corporation',
  'Enterprise IT & Retail Solutions',
  'Digital presence and catalog portal for a premier multi-brand computer hardware enterprise.',
  'Kasmade Data Corporation (KDC) is a comprehensive IT sales and technical service enterprise portal.',
  '["HTML5", "CSS3", "JavaScript", "Responsive Design", "GitHub Pages"]'::jsonb,
  '["Comprehensive digital product & services catalog", "Integrated service inquiry channels", "Showcase of enterprise CCTV, networking & hardware sales", "Optimized regional search & local customer reach"]'::jsonb,
  'https://omsuryanwanshi-ctrl.github.io/Kasmade-Computers/',
  true, false, 'published'
),
(
  'New Baglan Bakery',
  'new-baglan-bakery',
  'FoodTech & Local Retail',
  'Digital catalog and ordering showcase for a premier regional bakery brand.',
  'New Baglan Bakery is a digital storefront built by GramBytes Nexus.',
  '["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "GitHub Pages"]'::jsonb,
  '["Digital showcase of daily fresh baked goods", "Bilingual Marathi & English regional localization", "Direct order and inquiry routing", "Coverage across Satana and Taharabad"]'::jsonb,
  'https://techrevolute.github.io/Baglan-Bakery/',
  true, false, 'published'
),
(
  'Siddhi Pawar - Clinical Psychologist',
  'siddhi-pawar-psychologist',
  'Healthcare & Professional Services',
  'Digital consulting and mental health support platform for a Clinical Psychologist.',
  'A clinical practice web platform engineered by GramBytes Nexus for Siddhi Pawar.',
  '["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "GitHub Pages"]'::jsonb,
  '["Digital consultation and session booking workflow", "Specialized pathways for student, child & family counselling", "Confidential and secure inquiry management", "SEO-optimized regional reach across Pune"]'::jsonb,
  'https://techrevolute.github.io/siddhi_pawar/',
  true, false, 'published'
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  description = EXCLUDED.description,
  technologies = EXCLUDED.technologies,
  outcomes = EXCLUDED.outcomes,
  project_url = EXCLUDED.project_url,
  is_product = EXCLUDED.is_product;

-- ------------------------------------------------------------------------------
-- 18. SEED JOBS
-- ------------------------------------------------------------------------------
INSERT INTO public.jobs (title, slug, department, location, employment_type, experience, description, requirements, responsibilities, deadline, status)
VALUES
(
  'Product Development Lead',
  'product-development-lead',
  'Engineering',
  'Nashik / Remote',
  'Full-time',
  '3-5 Years',
  'Lead our core engineering team building enterprise SaaS and GovTech platforms.',
  '["Proficiency with TypeScript, React, Node.js, and PostgreSQL", "Experience leading small to mid-sized engineering squads", "Strong grasp of system architecture and API design", "Commitment to engineering excellence and mentoring junior talent"]'::jsonb,
  '["Architect scalable full-stack web applications", "Conduct PR reviews and uphold code quality standards", "Collaborate directly with product owners on sprint backlogs", "Optimize database queries and system throughput"]'::jsonb,
  '2026-12-31',
  'active'
),
(
  'Junior Product Engineer (Associate Track)',
  'junior-product-engineer',
  'Engineering',
  'Nashik / Hybrid',
  'Full-time',
  '0-1 Year (Fresh Graduates Welcome)',
  'Join our flagship associate track! Work alongside seasoned architects.',
  '["B.E. / B.Tech / MCA in Computer Science or related branch", "Solid understanding of HTML, CSS, JavaScript, and React basics", "Knowledge of relational databases and SQL", "Passion for building impactful technology"]'::jsonb,
  '["Develop responsive frontend components with React and Tailwind CSS", "Implement API endpoints and Supabase database interactions", "Participate in agile daily standups and sprint retrospectives", "Resolve bugs and optimize UI performance"]'::jsonb,
  '2026-12-15',
  'active'
),
(
  'Product Strategy Analyst',
  'product-strategy-analyst',
  'Product & Growth',
  'Nashik / Remote',
  'Full-time',
  '1-3 Years',
  'Analyze user telemetry and define high-impact product roadmaps.',
  '["Strong analytical and problem-solving skills", "Experience with BI visualization tools", "Ability to translate complex user feedback into clear PRDs", "Exceptional written and oral communication"]'::jsonb,
  '["Conduct field research with farmers, citizens, and municipal stakeholders", "Track product adoption, retention, and funnel drop-offs", "Draft detailed user stories and acceptance criteria", "Present operational insights to executive leadership"]'::jsonb,
  '2026-12-20',
  'active'
),
(
  'Business Growth & Digital Strategy Lead',
  'business-growth-strategy-lead',
  'Business Operations',
  'Nashik / Hybrid',
  'Full-time',
  '2-4 Years',
  'Drive institutional partnerships with universities, municipal departments, and enterprise clients.',
  '["Demonstrated track record in B2B or institutional sales/partnerships", "Understanding of technology services and SaaS business models", "High relationship-building prowess and executive presence", "Self-starter attitude with structured reporting habits"]'::jsonb,
  '["Identify and cultivate relationships with academic institutions and civic bodies", "Draft proposals, statements of work, and partnership agreements", "Coordinate pilot deployments and client onboarding", "Drive revenue goals for our B2B services portfolio"]'::jsonb,
  '2026-12-25',
  'active'
)
ON CONFLICT (slug) DO NOTHING;

-- ------------------------------------------------------------------------------
-- 19. SEED TESTIMONIALS
-- ------------------------------------------------------------------------------
INSERT INTO public.testimonials (client_name, company_name, designation, testimonial, rating, status, display_order)
VALUES
(
  'Dr. Rajesh Patil',
  'Regional Polytechnic & Engineering Institute',
  'Dean of Academic Affairs',
  'GramBytes Nexus transformed how our graduating students connect with practical industry engineering.',
  5, 'published', 1
),
(
  'Sunil Deshmukh',
  'Kisan Utthan Producer Company',
  'Managing Director',
  'The Tatyashree Farmer platform built by GramBytes Nexus is built with deep understanding of grassroot reality.',
  5, 'published', 2
),
(
  'Pooja Kulkarni',
  'Smart City Solutions Initiative',
  'Program Director',
  'Their attention to data integrity and responsive UI design is world-class.',
  5, 'published', 3
)
ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------------------------
-- 20. SEED SITE SETTINGS
-- ------------------------------------------------------------------------------
INSERT INTO public.site_settings (setting_key, setting_value)
VALUES
('general', '{
  "company_name": "GramBytes Nexus Pvt. Ltd.",
  "tagline": "Institutional Innovation Infrastructure",
  "phone": "+91 9404905336",
  "email": "hr@grambytesnexus.in",
  "support_email": "hr@grambytesnexus.in",
  "careers_email": "hr@grambytesnexus.in",
  "address": "GramBytes Nexus Headquarters, Innovation Corridor, Nashik, Maharashtra, India",
  "working_hours": "Monday - Friday: 9:00 AM - 6:00 PM IST"
}'::jsonb),
('social', '{
  "linkedin": "https://linkedin.com/company/grambytes-nexus",
  "twitter": "https://twitter.com/grambytes",
  "github": "https://github.com/grambytes-nexus",
  "instagram": "https://instagram.com/grambytesnexus"
}'::jsonb),
('seo', '{
  "meta_title": "GramBytes Nexus | Institutional Innovation Infrastructure & B2B Solutions",
  "meta_description": "AI-driven enterprise SaaS and innovation ecosystem empowering institutions, talent development, and scalable digital transformation.",
  "meta_keywords": "GramBytes Nexus, Enterprise SaaS, AI Solutions, Software Development, Data Analytics, CivicTech, AgriTech, GovTech, IT Consulting"
}'::jsonb)
ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value;
