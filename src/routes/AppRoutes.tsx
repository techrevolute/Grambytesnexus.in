import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

// Public pages
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { EcosystemPage } from '../pages/EcosystemPage';
import { TalentProgramsPage } from '../pages/TalentProgramsPage';
import { TalentProgramDetailPage } from '../pages/TalentProgramDetailPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ServicesPage } from '../pages/ServicesPage';
import { ServiceDetailPage } from '../pages/ServiceDetailPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ProjectDetailPage } from '../pages/ProjectDetailPage';
import { InvestorsPage } from '../pages/InvestorsPage';
import { MediaPage } from '../pages/MediaPage';
import { CareersPage } from '../pages/CareersPage';
import { JobDetailPage } from '../pages/JobDetailPage';
import { ContactPage } from '../pages/ContactPage';
import { BlogPage } from '../pages/BlogPage';
import { BlogDetailPage } from '../pages/BlogDetailPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { TermsPage } from '../pages/TermsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

// Admin pages
import { AdminLoginPage } from '../pages/admin/AdminLoginPage';
import { AdminLayout } from '../components/admin/AdminLayout';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { AdminServicesPage } from '../pages/admin/AdminServicesPage';
import { AdminProjectsPage } from '../pages/admin/AdminProjectsPage';
import { AdminJobsPage } from '../pages/admin/AdminJobsPage';
import { AdminApplicationsPage } from '../pages/admin/AdminApplicationsPage';
import { AdminInquiriesPage } from '../pages/admin/AdminInquiriesPage';
import { AdminBlogPage } from '../pages/admin/AdminBlogPage';
import { AdminTestimonialsPage } from '../pages/admin/AdminTestimonialsPage';
import { AdminSettingsPage } from '../pages/admin/AdminSettingsPage';
import { AdminActivityPage } from '../pages/admin/AdminActivityPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/ecosystem" element={<EcosystemPage />} />
      <Route path="/talent-programs" element={<TalentProgramsPage />} />
      <Route path="/talent-programs/:slug" element={<TalentProgramDetailPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:slug" element={<ProjectDetailPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/:slug" element={<ServiceDetailPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      <Route path="/investors" element={<InvestorsPage />} />
      <Route path="/media" element={<MediaPage />} />
      <Route path="/careers" element={<CareersPage />} />
      <Route path="/careers/:slug" element={<JobDetailPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogDetailPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />

      {/* Admin Authentication */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Protected Admin Portal */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="services" element={<AdminServicesPage />} />
        <Route path="projects" element={<AdminProjectsPage />} />
        <Route path="jobs" element={<AdminJobsPage />} />
        <Route path="applications" element={<AdminApplicationsPage />} />
        <Route path="inquiries" element={<AdminInquiriesPage />} />
        <Route path="blog" element={<AdminBlogPage />} />
        <Route path="testimonials" element={<AdminTestimonialsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="activity" element={<AdminActivityPage />} />
      </Route>

      {/* Catch-all 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
