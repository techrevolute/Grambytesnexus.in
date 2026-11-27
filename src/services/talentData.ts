import { ServiceItem, ProjectItem, JobItem, TestimonialItem, BlogPostItem, SiteSettings } from '../types';

export interface TalentProgramItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  duration: string;
  level: string;
  curriculum: string[];
  prerequisites: string[];
  outcomes: string[];
  status: 'published' | 'draft';
}

export const initialTalentPrograms: TalentProgramItem[] = [
  {
    id: 'tp-1',
    name: 'Artificial Intelligence & Applied ML',
    slug: 'artificial-intelligence',
    category: 'Advanced Engineering',
    shortDescription: 'Master applied machine learning, neural architectures, computer vision, and model deployment in production environments.',
    longDescription: 'A rigorous engineering track designed to bridge the gap between academic theory and production machine learning. Students train computer vision models for agricultural pest detection, build NLP sentiment pipelines for civic grievances, and deploy containerized inference servers with Docker and FastAPI.',
    duration: '16 Weeks',
    level: 'Intermediate to Advanced',
    curriculum: [
      'Foundations of Linear Algebra & Statistical Learning',
      'Deep Neural Networks with PyTorch & TensorFlow',
      'Computer Vision: Object Detection & Image Segmentation',
      'Natural Language Processing & Transformer Architectures',
      'MLOps: Model Quantization, Docker Packaging & Cloud Inference'
    ],
    prerequisites: ['Proficiency in Python', 'Basic understanding of Linear Algebra', 'Familiarity with Git'],
    outcomes: [
      'Deploy 3 production-grade ML applications to cloud infrastructure',
      'Contribute to GramBytes live open-source research models',
      'Eligibility for Junior AI Engineer associate track'
    ],
    status: 'published',
  },
  {
    id: 'tp-2',
    name: 'Full Stack AI & Enterprise Web Systems',
    slug: 'full-stack-ai',
    category: 'Software Engineering',
    shortDescription: 'End-to-end modern web architecture: React, TypeScript, Node.js, PostgreSQL, and autonomous LLM agent integration.',
    longDescription: 'Learn how modern enterprise SaaS is built from the ground up. This program covers single-page reactive frontends with Tailwind CSS and React, transactional PostgreSQL schemas with Row Level Security, microservice APIs, and integrating LLMs for automated document processing and user workflows.',
    duration: '20 Weeks',
    level: 'Beginner to Intermediate',
    curriculum: [
      'Modern JavaScript (ESNext) & TypeScript Architecture',
      'Reactive Frontend Engineering with React & Tailwind CSS',
      'Backend APIs with Node.js, Express & REST/GraphQL',
      'Relational Database Modeling with PostgreSQL & Supabase',
      'AI Agent Integration: OpenAI/Gemini SDKs, Embeddings & RAG Pipelines'
    ],
    prerequisites: ['Basic programming knowledge in any language', 'Eagerness to build real products'],
    outcomes: [
      'Full-stack portfolio featuring 2 live multi-tenant web applications',
      'Demonstrated expertise with TypeScript and relational data design',
      'Direct interview priority for Product Development Associate positions'
    ],
    status: 'published',
  },
  {
    id: 'tp-3',
    name: 'Data Science & Executive Analytics',
    slug: 'data-science-analytics',
    category: 'Analytics & BI',
    shortDescription: 'Transform raw multi-source organizational telemetry into automated dashboards, statistical projections, and executive BI reports.',
    longDescription: 'Organizations generate vast telemetry that goes unused. This track equips learners with advanced SQL data wrangling, automated ETL pipeline design, Power BI and Tableau visualization engineering, and statistical forecasting models for business decision-making.',
    duration: '12 Weeks',
    level: 'All Levels',
    curriculum: [
      'Advanced SQL: Window Functions, CTEs & Query Optimization',
      'Data Wrangling & Statistical Analysis with Pandas & NumPy',
      'Interactive Dashboard Design with Power BI & Metabase',
      'Predictive Modeling & Time Series Forecasting',
      'Automated Executive Reporting & Data Governance'
    ],
    prerequisites: ['Basic Excel familiarity', 'Analytical aptitude'],
    outcomes: [
      'Build end-to-end automated BI dashboard pipelines',
      'Certification in SQL Data Wrangling and Power BI Architecture',
      'Placement support across regional corporate analytics teams'
    ],
    status: 'published',
  },
  {
    id: 'tp-4',
    name: 'Cyber Security & Infrastructure Resilience',
    slug: 'cyber-security',
    category: 'Security & Systems',
    shortDescription: 'Defensive engineering, vulnerability assessment, cloud infrastructure hardening, and data sovereignty compliance.',
    longDescription: 'In an era of ubiquitous digital systems, infrastructure security is paramount. Learners explore Linux system administration, network penetration testing, web application security (OWASP Top 10), cryptographic protocols, and secure multi-tenant cloud isolation.',
    duration: '14 Weeks',
    level: 'Intermediate',
    curriculum: [
      'Network Protocols, Firewalls & Traffic Analysis',
      'Linux Server Hardening & IAM Role Governance',
      'Web Application Vulnerability Audits (OWASP Top 10)',
      'Applied Cryptography & Secure Token Protocols',
      'Incident Response, SIEM Logging & Compliance Frameworks'
    ],
    prerequisites: ['Basic networking concepts', 'Command line familiarity'],
    outcomes: [
      'Hands-on experience conducting web security audits',
      'Knowledge of enterprise compliance standards',
      'Qualification for Security Associate and DevOps roles'
    ],
    status: 'published',
  }
];

export const initialMediaPress = [
  {
    id: 'm-1',
    title: 'GramBytes Nexus Launches AptiQuest Readiness Engine Across 12 Regional Institutions',
    date: 'February 10, 2026',
    outlet: 'Regional Tech Chronicle',
    category: 'Milestone',
    summary: 'GramBytes Nexus expands its talent infrastructure initiative, allowing over 2,000 engineering students in Maharashtra to benchmark their technical abilities on real-world production challenges.',
    link: '#',
  },
  {
    id: 'm-2',
    title: 'How Tatyashree Farmer App Is Modernizing Mandi Market Linkages for 500+ Producers',
    date: 'January 24, 2026',
    outlet: 'AgriTech Insights India',
    category: 'Case Study',
    summary: 'A feature story detailing how hyper-local pricing transparency and crop advisory built by GramBytes Nexus helped member farmers realize an 18% improvement in crop yield revenue.',
    link: '#',
  },
  {
    id: 'm-3',
    title: 'CivicTech in Action: Bharat Ecotrack Deploys Real-Time Waste Telemetry in Municipal Councils',
    date: 'December 18, 2025',
    outlet: 'Urban Governance Review',
    category: 'GovTech',
    summary: 'Exploring the deployment of IoT sensor telemetry and automated route optimization across municipal solid waste routes in non-metro urban local bodies.',
    link: '#',
  }
];
