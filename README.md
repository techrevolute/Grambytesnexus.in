# GramBytes Nexus – Production Dynamic Website & Management Platform

A modern, scalable, B2B technology website and dynamic management ecosystem built for **GramBytes Nexus Pvt. Ltd.** Headquartered in Nashik, Maharashtra, GramBytes Nexus provides institutional innovation infrastructure, applied AI research, and scalable digital transformation frameworks.

---

## 🌟 Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, React Router DOM v6
- **Backend & Database:** Supabase PostgreSQL with strict Row Level Security (RLS)
- **Authentication:** Supabase Auth (Email/Password with role verification in database profiles)
- **Storage:** Supabase Storage (Public assets for images, private encrypted bucket for candidate resumes)
- **API & Services:** Modular service functions with graceful offline/setup fallback data

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js (v18.0 or higher)
- npm or pnpm
- A free account at [Supabase](https://supabase.com)

### 2. Local Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd "grambytes nexus"

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### 3. Configure Supabase Environment Variables
Edit your `.env` file with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://<your-project-id>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<your-supabase-anon-key>
```

### 4. Run SQL Migrations in Supabase
Navigate to your Supabase Project Dashboard -> **SQL Editor** -> **New Query**:
1. Copy and execute `supabase/migrations/20260226000001_initial_schema.sql` to initialize all 12 tables, indexes, triggers, storage buckets, and RLS policies.
2. Copy and execute `supabase/migrations/20260226000002_seed_data.sql` to populate services, projects, vacancies, testimonials, and settings.

### 5. Start Development Server
```bash
npm run dev
```
Visit `http://localhost:5173` in your browser.

---

## 🛡️ Admin Dashboard & Initial Setup Credentials

To access the administrator command center:
1. Navigate to `/admin/login` or click **Admin Portal** in the navigation header.
2. Default initial administrator credentials:
   - **Email:** `admin@grambytes.com`
   - **Password:** `GramBytes@2026!`
3. Once logged in, you can manage:
   - **Services:** Full CRUD, publication toggle, drag/order prioritization
   - **Projects / Case Studies:** Add deployments, manage technologies, outcomes, featured flags
   - **Careers & Vacancies:** Post new openings, close/reopen listings, set application deadlines
   - **Candidate Applications:** Review submissions, filter by role, download private resumes via signed URLs, update hiring statuses, record private interview feedback
   - **Client Inquiries:** View contact submissions, update lead statuses, direct email reply
   - **Insights & Blog:** Draft, format, and publish technical papers
   - **Testimonials:** Client feedback and 5-star rating management
   - **Website Settings:** Update corporate phones, emails, registered address, social profiles, and SEO defaults
   - **Audit Logs:** Immutable audit trail of administrative modifications

---

## 📂 Project Architecture

```
grambytes nexus/
├── dist/                          # Production-ready minified build
├── public/                        # Public static assets (Logo, favicon)
├── supabase/
│   └── migrations/
│       ├── 20260226000001_initial_schema.sql   # Complete PostgreSQL schema, triggers & RLS
│       └── 20260226000002_seed_data.sql        # High-impact seed records
├── src/
│   ├── components/
│   │   ├── admin/                # Admin layout, sidebar, stat cards
│   │   ├── common/               # Navbar, Footer, Button, Card, Badge, Modal, SEO
│   │   └── home/                 # Hero, Ecosystem, Services, Portfolio, Stats, Testimonials
│   ├── contexts/                 # AuthContext (Supabase Auth & Session Management)
│   ├── lib/                      # Supabase client, cn utility, formatting helpers
│   ├── pages/
│   │   ├── admin/                # Admin Overview, Services, Projects, Jobs, Applications, Inquiries
│   │   ├── HomePage.tsx          # Dynamic homepage with metrics and live data
│   │   ├── AboutPage.tsx         # Mission, Vision, and Institutional story
│   │   ├── EcosystemPage.tsx     # 4-Layer Architecture Blueprint
│   │   ├── ServicesPage.tsx      # All 11 B2B services with filtering
│   │   ├── ServiceDetailPage.tsx # Dynamic slug detail page
│   │   ├── ProjectsPage.tsx      # Case studies (Tatyashree, Bharat Ecotrack, Digital Deola)
│   │   ├── ProjectDetailPage.tsx # Deep-dive deployment outcomes
│   │   ├── CareersPage.tsx       # Live vacancies & working resume upload modal
│   │   ├── JobDetailPage.tsx     # Single position requirements & application form
│   │   ├── ContactPage.tsx       # Working contact form linked to inquiries table
│   │   ├── BlogPage.tsx          # Engineering insights & publications
│   │   └── Legal Pages           # Privacy Policy & Terms of Service
│   ├── services/                 # Reusable Supabase query functions & fallback caches
│   ├── types/                    # Strongly-typed TypeScript interfaces
│   └── routes/                   # App routing & ProtectedRoute guards
├── vercel.json                    # Single-Page-App rewrite rules for Vercel
├── vite.config.ts                 # Vite bundler configuration with manual chunking
└── test_suite.cjs                 # 84-point automated integration & security test harness
```

---

## 🔒 Security & Data Isolation Architecture

- **PostgreSQL Row Level Security (RLS):** Enabled on all 12 exposed tables.
- **Candidate Privacy:** Anonymous public visitors can only INSERT applications. They cannot query or read existing applications. Only authenticated admins have SELECT, UPDATE, and DELETE privileges.
- **Private Resumes:** Resumes are vaulted in the non-public `resumes` storage bucket. Secure temporary signed URLs with 1-hour expiration are generated exclusively for authenticated admins upon request.
- **Client Inquiries:** Contact submissions are strictly private to administrators.
- **Role Verification:** Admin privileges are checked against trusted `profiles` table records (`is_admin()`), preventing client JWT claim spoofing.

---

## 🧪 Testing

Run the automated integration test suite:
```bash
node test_suite.cjs
```
This runs 84 comprehensive checks verifying:
- Production bundle integrity
- Schema syntax, table constraints, and foreign keys
- RLS policy definitions and security definer functions
- Seed data completeness for all 11 services and 4 flagship projects
- All 25 public and admin routes
- Workflow simulation (Auth, upload validation, status transitions)

---

## 🌐 Production Deployment

### Deploying to Vercel
1. Push your repository to GitHub.
2. Import the project into your Vercel Dashboard.
3. In Project Settings -> **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Click **Deploy**. (The included `vercel.json` ensures all deep routes like `/services/:slug` and `/admin/*` resolve properly).

### Deploying to Hostinger / Static Web Server
1. Run `npm run build` locally or on CI/CD.
2. Upload the contents of the generated `dist/` directory to `public_html`.
3. Configure URL rewriting to `index.html` via `.htaccess`.
