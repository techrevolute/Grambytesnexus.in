-- ==============================================================================
-- GRAMBYTES NEXUS SEED DATA
-- Migration: 20260226000002_seed_data.sql
-- ==============================================================================

-- 1. SEED SERVICES (All 11 required + reference services)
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
  1,
  true,
  'published'
),
(
  'Website Development',
  'website-development',
  'Web & Digital',
  'Modern, fast, SEO-optimized corporate websites and brand portals built with cutting-edge web frameworks.',
  'GramBytes Nexus designs and develops high-converting, accessible, and ultra-performant corporate websites. We leverage modern web standards, semantic markup, and responsive layouts to position your organization at the forefront of digital excellence.',
  '["Responsive mobile-first engineering", "Core Web Vitals 95+ performance", "Comprehensive Technical SEO", "Modern UI with Tailwind CSS & shadcn", "Integrated CMS & real-time analytics"]'::jsonb,
  '["Elevated brand credibility", "Lightning-fast page load times", "Superior search engine visibility", "Omni-device compatibility"]'::jsonb,
  'Build Your Website',
  2,
  true,
  'published'
),
(
  'Web Application Development',
  'web-application-development',
  'Web & Digital',
  'Interactive, reactive single-page applications and customer portals built with React, TypeScript, and modern APIs.',
  'We architect dynamic web applications that deliver desktop-grade performance directly in the browser. Using React, TypeScript, stateful management, and secure backends, we turn complex workflows into intuitive user experiences.',
  '["Single Page Application (SPA) architecture", "Role-based authentication & state security", "Real-time subscriptions via WebSockets", "Offline capabilities & caching", "Extensive REST & GraphQL integration"]'::jsonb,
  '["Seamless user journeys", "Real-time data synchronization", "High engagement metrics", "Scalable codebase architecture"]'::jsonb,
  'Launch Web Application',
  3,
  true,
  'published'
),
(
  'Custom Software Development',
  'custom-software-development',
  'Engineering',
  'Bespoke software systems engineered specifically around your proprietary operational workflows.',
  'Off-the-shelf software often forces organizations into rigid constraints. We create tailor-made proprietary solutions that mirror your operational requirements and deliver defensible competitive advantages.',
  '["Bespoke requirements engineering", "Legacy modernization and migration", "Proprietary algorithm implementation", "Database schema optimization", "Enterprise security integration"]'::jsonb,
  '["Zero unnecessary licensing overhead", "Complete intellectual property ownership", "Precision alignment with business logic", "Scalable modular growth"]'::jsonb,
  'Request Custom Solution',
  4,
  true,
  'published'
),
(
  'Data Analytics & Visualization',
  'data-analytics-visualization',
  'Data & AI',
  'Transform complex multi-source organizational data into interactive, real-time executive dashboards and actionable intelligence.',
  'We bridge raw telemetry and strategic decision-making. Through interactive visualization engines, automated dashboards, and statistical models, leaders gain instantaneous clarity into core operational metrics.',
  '["Executive KPI dashboards", "Real-time streaming charts and graphs", "Cross-department data aggregation", "Predictive modeling & trend lines", "Automated drill-down reporting"]'::jsonb,
  '["Instant clarity for leadership", "Proactive anomaly detection", "Accelerated decision-making cycles", "Self-service analytics for teams"]'::jsonb,
  'Unlock Data Insights',
  5,
  true,
  'published'
),
(
  'Data Cleaning & Processing',
  'data-cleaning-processing',
  'Data & AI',
  'High-throughput ETL pipelines, deduplication, anomaly removal, and schema standardization for enterprise data lakes.',
  'Raw data is messy and prone to inconsistencies. Our automated processing pipelines extract, validate, clean, and normalize disparate datasets, ensuring your analytics and AI models operate on pristine ground truth.',
  '["Automated ETL pipeline orchestration", "Fuzzy deduplication & error correction", "Missing value imputation & validation", "Format normalization across sources", "Data audit logs & lineage tracking"]'::jsonb,
  '["99.9% clean dataset confidence", "Elimination of flawed analytics reports", "AI training data readiness", "Regulatory data hygiene compliance"]'::jsonb,
  'Cleanse Your Datasets',
  6,
  false,
  'published'
),
(
  'Business Process Support',
  'business-process-support',
  'Operations',
  'Comprehensive technology-enabled operational support, workflow management, and institutional enablement.',
  'Scale your operational footprint without expanding overhead. We provide structured tech-assisted process support to ensure continuous workflows, SLA compliance, and smooth institutional coordination.',
  '["SLA-governed workflow execution", "Dedicated digital operations coordination", "Quality control & verification checks", "Incident triage and escalation management", "Periodic process optimization reviews"]'::jsonb,
  '["Substantial operational cost reduction", "Predictable turnaround cycles", "Strict quality assurance", "Focus your core team on high-value strategy"]'::jsonb,
  'Optimize Operations',
  7,
  false,
  'published'
),
(
  'Data Entry & Management',
  'data-entry-management',
  'Operations',
  'Structured digitization, secure records management, and high-precision catalog management with zero loss.',
  'We digitize paper-based and unstructured assets into secure, indexed relational repositories. Every entry undergoes dual-layer verification for zero-error tolerance.',
  '["High-accuracy digitizing workflows", "Dual-pass validation systems", "Structured database ingestion", "Secure digital archival", "Role-based record access governance"]'::jsonb,
  '["Zero data corruption guarantee", "Instant record searchability", "Digital transformation readiness", "Enterprise archival security"]'::jsonb,
  'Manage Your Records',
  8,
  false,
  'published'
),
(
  'AI Automation',
  'ai-automation',
  'Data & AI',
  'Autonomous LLM agents, automated document extraction, intelligent triage, and predictive workflow automation.',
  'Harness the next frontier of artificial intelligence. We build custom AI agents and machine-learning automations that eliminate repetitive manual labor, parse complex documents, and trigger intelligent downstream actions.',
  '["Fine-tuned LLM agents & workflows", "Intelligent document processing (IDP)", "Natural language customer support bots", "Autonomous email & ticket routing", "Predictive maintenance & triggers"]'::jsonb,
  '["Up to 80% reduction in manual turnaround", "24/7 continuous operations", "High accuracy across unstructured inputs", "Effortless workforce leverage"]'::jsonb,
  'Automate With AI',
  9,
  true,
  'published'
),
(
  'Document Verification & Management',
  'document-verification-management',
  'GovTech & Operations',
  'Secure digital document vaults, automated identity & certificate verification, and tamper-proof storage.',
  'Designed for municipal bodies, educational institutions, and financial organizations. Verify applicant documents, government IDs, and compliance certificates in seconds with cryptographically backed validation.',
  '["Automated OCR & extraction", "Tamper detection & metadata audit", "Government ID & certificate validation", "Encrypted private cloud storage", "Audit-ready verification logs"]'::jsonb,
  '["Instant verification speed", "Fraud prevention & mitigation", "Full regulatory compliance", "Secure tamper-proof vaulting"]'::jsonb,
  'Verify Documents',
  10,
  false,
  'published'
),
(
  'Business Intelligence & Reporting',
  'business-intelligence-reporting',
  'Data & AI',
  'Automated scheduled executive reports, regulatory compliance reporting, and predictive institutional intelligence.',
  'Never wait for manual spreadsheet compilation again. Our BI engines aggregate data across legacy databases, cloud platforms, and third-party APIs to deliver recurring, automated insights directly to executive leadership.',
  '["Automated PDF & web executive briefs", "Cross-system consolidated data models", "Scheduled email delivery to stakeholders", "Custom alert thresholds & notifications", "Deep historical trend comparisons"]'::jsonb,
  '["C-suite alignment with single source of truth", "Elimination of manual reporting hours", "Rapid response to operational trends", "Audit-proof regulatory compliance"]'::jsonb,
  'Get Strategic BI',
  11,
  true,
  'published'
)
ON CONFLICT (slug) DO UPDATE SET 
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  description = EXCLUDED.description,
  features = EXCLUDED.features,
  benefits = EXCLUDED.benefits;

-- 2. SEED PROJECTS (Reference projects: Tatyashree Farmer App, Bharat Ecotrack, Digital Deola, AptiQuest, Pritam Juice, Kasmade, Baglan Bakery, Siddhi Pawar)
INSERT INTO public.projects (title, slug, category, short_description, description, technologies, outcomes, project_url, is_featured, status)
VALUES
(
  'Tatyashree Farmer App',
  'tatyashree-farmer-app',
  'AgriTech',
  'AI-enabled mobile ecosystem empowering agricultural producers with real-time market prices, crop diagnostics, and supply-chain linkages.',
  'Tatyashree Farmer App was engineered to address digital exclusion across rural farming communities. By unifying real-time mandi prices, hyper-local weather advisory, soil nutrient recommendations, and direct farmer-to-buyer transactions, Tatyashree transforms agricultural yield economics.',
  '["React Native", "TypeScript", "Node.js", "PostgreSQL", "Machine Learning (Vision)", "Supabase"]'::jsonb,
  '["500+ active farmers onboarded during pilot", "12 agricultural clusters covered", "Average 18% improvement in farmer income realization", "99.8% platform uptime"]'::jsonb,
  'https://tatyashree.grambytesnexus.in',
  true,
  'published'
),
(
  'Bharat Ecotrack',
  'bharat-ecotrack',
  'CivicTech',
  'Civic environmental intelligence and municipal solid waste management telemetry platform.',
  'Bharat Ecotrack provides municipal corporations and urban planners with real-time IoT monitoring of waste collection routes, citizen grievance logging, and environmental sensor telemetry. It delivers civic transparency and measurable environmental compliance.',
  '["React", "Vite", "Tailwind CSS", "GIS Mapping", "IoT Telemetry", "PostgreSQL", "Edge Functions"]'::jsonb,
  '["3 Municipal partners deploying the platform", "15,000+ target citizens served", "24/7 route telemetry & compliance verification", "40% reduction in route turnaround times"]'::jsonb,
  'https://ecotrack.grambytesnexus.in',
  true,
  'published'
),
(
  'Digital Deola',
  'digital-deola',
  'GovTech',
  'Comprehensive digital governance and citizen service delivery portal for rural administrative subdivisions.',
  'Digital Deola modernizes civic service delivery for talukas and panchayats. Citizens can request official certificates, submit tax assessments, verify land documents, and track complaints without physical bureaucracy.',
  '["Next.js", "TypeScript", "Supabase PostgreSQL", "Document Vault", "Multi-language (Marathi/English)", "Tailwind CSS"]'::jsonb,
  '["50,000+ target population served", "20+ citizen service categories digitized", "Average processing cycle reduced from 14 days to 48 hours", "10 government departmental modules integrated"]'::jsonb,
  'https://digitaldeola.grambytesnexus.in',
  true,
  'published'
),
(
  'AptiQuest Assessment Engine',
  'aptiquest-assessment-engine',
  'EdTech & Talent Infrastructure',
  'AI-powered technical readiness and talent benchmark platform connecting rural graduates with enterprise technology pipelines.',
  'AptiQuest is GramBytes Nexus’s proprietary technical readiness engine. It runs adaptive coding assessments, cognitive problem-solving benchmarks, and project-based validation to bridge the talent divide between regional institutions and global tech companies.',
  '["React", "Monaco Editor", "Docker Sandboxing", "Python Evaluator", "Supabase Auth", "PostgreSQL"]'::jsonb,
  '["2,000+ student evaluations conducted", "3 university institutional partnerships", "Over 120 students placed into high-impact internships", "Automated code analysis & skill matrix"]'::jsonb,
  'https://aptiquest.grambytesnexus.in',
  true,
  'published'
),
(
  'Pritam Juice',
  'pritam-juice',
  'FoodTech & Web Commerce',
  'Modern online juice & milkshake ordering platform delivering 100% hygienic freshly prepared beverages to customers'' doorstep.',
  'Pritam Juice is a consumer-facing digital ordering platform built by GramBytes Nexus for a neighbourhood fresh juice business. The platform lets customers browse the full menu of fresh juices, milkshakes, and mix-ups, place orders online, and enjoy fast doorstep delivery — bringing a beloved local juice bar into the digital commerce era.',
  '["React", "Vite", "Tailwind CSS", "TypeScript", "Netlify"]'::jsonb,
  '["Full online menu with product categories", "Mobile-responsive ordering experience", "Fast doorstep delivery tracking interface", "100% hygienic product showcase with live ordering"]'::jsonb,
  'https://pritamjuice.netlify.app/',
  true,
  'published'
),
(
  'Kasmade Data Corporation',
  'kasmade-data-corporation',
  'Enterprise IT & Retail Solutions',
  'Digital presence and catalog portal for a premier multi-brand computer hardware, networking, CCTV, and technical services enterprise.',
  'Kasmade Data Corporation (KDC) is a comprehensive IT sales and technical service enterprise portal built by GramBytes Nexus. Serving Deola and the broader Nashik region since 2012, the platform showcases multi-brand laptops, desktops, printers, CCTV surveillance solutions, enterprise networking infrastructure, and on-demand repair services.',
  '["HTML5", "CSS3", "JavaScript", "Responsive Design", "GitHub Pages"]'::jsonb,
  '["Comprehensive digital product & services catalog", "Integrated service inquiry and quotation channels", "Showcase of enterprise CCTV, networking & hardware sales", "Optimized regional search & local customer reach"]'::jsonb,
  'https://omsuryanwanshi-ctrl.github.io/Kasmade-Computers/',
  true,
  'published'
),
(
  'New Baglan Bakery',
  'new-baglan-bakery',
  'FoodTech & Local Retail',
  'Digital catalog and ordering showcase for a premier regional bakery brand across Satana & Taharabad.',
  'New Baglan Bakery (न्यू बागलाण बेकरी) is a digital storefront and product showcase built by GramBytes Nexus for a well-known artisanal bakery in Satana & Taharabad. The portal showcases freshly baked breads, khari, jeera butter, cakes, donuts, and traditional bakery delicacies, connecting local customers directly with the bakery.',
  '["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "GitHub Pages"]'::jsonb,
  '["Digital showcase of daily fresh baked goods", "Bilingual Marathi & English regional localization", "Direct order and inquiry routing for retail and bulk orders", "Coverage across Satana and Taharabad regional hubs"]'::jsonb,
  'https://techrevolute.github.io/Baglan-Bakery/',
  true,
  'published'
),
(
  'Siddhi Pawar - Clinical Psychologist',
  'siddhi-pawar-psychologist',
  'Healthcare & Professional Services',
  'Digital consulting and mental health support platform for an M.A. Clinical Psychologist based in Pune.',
  'A clinical practice and consulting web platform engineered by GramBytes Nexus for Siddhi Pawar, an M.A. Clinical Psychologist based in Pune. The platform facilitates confidential appointment bookings, mental health guidance, and structured therapy pathways for individuals, students, children, families, and corporate professionals.',
  '["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "GitHub Pages"]'::jsonb,
  '["Digital consultation and session booking workflow", "Specialized pathways for student, child & family counselling", "Confidential and secure inquiry management", "SEO-optimized regional reach across Pune and online counselling"]'::jsonb,
  'https://techrevolute.github.io/siddhi_pawar/',
  true,
  'published'
)
ON CONFLICT (slug) DO NOTHING;

-- 3. SEED JOBS / CAREERS
INSERT INTO public.jobs (title, slug, department, location, employment_type, experience, description, requirements, responsibilities, deadline, status)
VALUES
(
  'Product Development Lead',
  'product-development-lead',
  'Engineering',
  'Nashik / Remote',
  'Full-time',
  '3-5 Years',
  'Lead our core engineering team building enterprise SaaS and GovTech platforms. You will guide software architecture, code reviews, and cross-functional feature deployment.',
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
  'Join our flagship associate track! Work alongside seasoned architects building real-world digital ecosystems, GovTech apps, and AI solutions.',
  '["B.E. / B.Tech / MCA in Computer Science or related branch", "Solid understanding of HTML, CSS, JavaScript, and React basics", "Knowledge of relational databases and SQL", "Passion for building impactful technology for regional communities"]'::jsonb,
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
  'Analyze user telemetry, conduct field user interviews across AgriTech and CivicTech deployments, and define high-impact product roadmaps.',
  '["Strong analytical and problem-solving skills", "Experience with BI visualization tools (Tableau, Power BI, Metabase)", "Ability to translate complex user feedback into clear PRDs", "Exceptional written and oral communication"]'::jsonb,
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
  'Drive institutional partnerships with universities, municipal departments, and enterprise clients. Expand GramBytes Nexus’s footprint across target districts.',
  '["Demonstrated track record in B2B or institutional sales/partnerships", "Understanding of technology services and SaaS business models", "High relationship-building prowess and executive presence", "Self-starter attitude with structured reporting habits"]'::jsonb,
  '["Identify and cultivate relationships with academic institutions and civic bodies", "Draft proposals, statements of work, and partnership agreements", "Coordinate pilot deployments and client onboarding", "Drive revenue goals for our B2B services portfolio"]'::jsonb,
  '2026-12-25',
  'active'
)
ON CONFLICT (slug) DO NOTHING;

-- 4. SEED TESTIMONIALS
INSERT INTO public.testimonials (client_name, company_name, designation, testimonial, rating, status, display_order)
VALUES
(
  'Dr. Rajesh Patil',
  'Regional Polytechnic & Engineering Institute',
  'Dean of Academic Affairs',
  'GramBytes Nexus transformed how our graduating students connect with practical industry engineering. The AptiQuest engine and mentorship delivered tangible career outcomes for our students from non-metro areas.',
  5,
  'published',
  1
),
(
  'Sunil Deshmukh',
  'Kisan Utthan Producer Company',
  'Managing Director',
  'The Tatyashree Farmer platform built by GramBytes Nexus is built with deep understanding of grassroot reality. Simple, fast, and remarkably reliable. It has empowered over 500 of our member farmers with transparent pricing.',
  5,
  'published',
  2
),
(
  'Pooja Kulkarni',
  'Smart City Solutions Initiative',
  'Program Director',
  'Their attention to data integrity and responsive UI design is world-class. Working with the GramBytes team on Bharat Ecotrack was seamless from sprint planning to production rollout.',
  5,
  'published',
  3
)
ON CONFLICT DO NOTHING;

-- 5. SEED SITE SETTINGS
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
