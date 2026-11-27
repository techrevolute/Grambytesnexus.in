export type UserRole = 'admin' | 'editor' | 'user';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  avatar_url?: string | null;
  created_at: string;
  updated_at: string;
}

export type ContentStatus = 'published' | 'draft' | 'archived';

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  image_url?: string | null;
  category: string;
  features: string[];
  benefits: string[];
  cta_text?: string;
  display_order: number;
  is_featured: boolean;
  status: ContentStatus;
  created_at: string;
  updated_at: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  short_description: string;
  description: string;
  thumbnail_url?: string | null;
  gallery: string[];
  technologies: string[];
  outcomes: string[];
  project_url?: string | null;
  is_featured: boolean;
  is_product?: boolean;
  status: ContentStatus;
  created_at: string;
  updated_at: string;
}

export type JobStatus = 'active' | 'closed' | 'archived';

export interface JobItem {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employment_type: string;
  experience: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  deadline?: string | null;
  status: JobStatus;
  created_at: string;
  updated_at: string;
}

export type ApplicationStatus = 'New' | 'Under Review' | 'Shortlisted' | 'Interview' | 'Selected' | 'Rejected';

export interface ApplicationItem {
  id: string;
  job_id?: string | null;
  job_title?: string | null;
  full_name: string;
  email: string;
  phone: string;
  experience?: string | null;
  skills?: string | null;
  cover_letter?: string | null;
  resume_path: string;
  resume_url?: string | null;
  application_status: ApplicationStatus;
  internal_notes?: string | null;
  created_at: string;
  updated_at: string;
}

export type InquiryStatus = 'New' | 'In Review' | 'Contacted' | 'Resolved' | 'Archived';

export interface InquiryItem {
  id: string;
  full_name: string;
  email: string;
  phone?: string | null;
  company_name?: string | null;
  service_interested?: string | null;
  subject: string;
  message: string;
  inquiry_status: InquiryStatus;
  internal_notes?: string | null;
  created_at: string;
}

export interface TestimonialItem {
  id: string;
  client_name: string;
  company_name: string;
  designation?: string | null;
  testimonial: string;
  image_url?: string | null;
  rating: number;
  status: 'published' | 'draft';
  display_order: number;
  created_at: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string | null;
  category: string;
  author_id?: string | null;
  author_name?: string;
  seo_title?: string | null;
  seo_description?: string | null;
  status: ContentStatus;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  designation: string;
  bio?: string | null;
  image_url?: string | null;
  display_order: number;
  status: 'active' | 'inactive';
  created_at: string;
}

export interface SiteSettings {
  general?: {
    company_name: string;
    tagline: string;
    phone: string;
    email: string;
    support_email: string;
    careers_email: string;
    address: string;
    working_hours: string;
  };
  social?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    instagram?: string;
  };
  seo?: {
    meta_title: string;
    meta_description: string;
    meta_keywords: string;
  };
}

export interface MediaAsset {
  id: string;
  file_name: string;
  file_path: string;
  file_type: string;
  file_size?: number;
  alt_text?: string;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  admin_id?: string | null;
  admin_email?: string | null;
  action: string;
  entity_type: string;
  entity_id?: string | null;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface DashboardMetrics {
  totalServices: number;
  totalProjects: number;
  activeJobs: number;
  totalApplications: number;
  newInquiries: number;
  publishedBlogs: number;
}
