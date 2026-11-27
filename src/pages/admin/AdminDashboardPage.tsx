import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../../components/common/SEO';
import { servicesService } from '../../services/servicesService';
import { projectsService } from '../../services/projectsService';
import { jobsService } from '../../services/jobsService';
import { applicationsService } from '../../services/applicationsService';
import { inquiriesService } from '../../services/inquiriesService';
import { blogService } from '../../services/blogService';
import { ApplicationItem, InquiryItem, DashboardMetrics } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatDate } from '../../lib/utils';
import {
  Layers,
  FolderGit2,
  Briefcase,
  Users,
  Inbox,
  FileText,
  Plus,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalServices: 0,
    totalProjects: 0,
    activeJobs: 0,
    totalApplications: 0,
    newInquiries: 0,
    publishedBlogs: 0,
  });
  const [recentApplications, setRecentApplications] = useState<ApplicationItem[]>([]);
  const [recentInquiries, setRecentInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [services, projects, jobs, applications, inquiries, blogs] = await Promise.all([
          servicesService.getAllServices(true),
          projectsService.getAllProjects(true),
          jobsService.getAllJobs(true),
          applicationsService.getAllApplications(),
          inquiriesService.getAllInquiries(),
          blogService.getAllPosts(true),
        ]);

        setMetrics({
          totalServices: services.length,
          totalProjects: projects.length,
          activeJobs: jobs.filter((j) => j.status === 'active').length,
          totalApplications: applications.length,
          newInquiries: inquiries.filter((i) => i.inquiry_status === 'New').length,
          publishedBlogs: blogs.filter((b) => b.status === 'published').length,
        });

        setRecentApplications(applications.slice(0, 5));
        setRecentInquiries(inquiries.slice(0, 5));
      } catch (e) {
        console.error('Error fetching dashboard data:', e);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, []);

  const metricCards = [
    { label: 'Total Services', value: metrics.totalServices, icon: Layers, path: '/admin/services', color: 'text-blue-600 bg-blue-50' },
    { label: 'Live Projects', value: metrics.totalProjects, icon: FolderGit2, path: '/admin/projects', color: 'text-indigo-600 bg-indigo-50' },
    { label: 'Active Jobs', value: metrics.activeJobs, icon: Briefcase, path: '/admin/jobs', color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Candidate Submissions', value: metrics.totalApplications, icon: Users, path: '/admin/applications', color: 'text-sky-600 bg-sky-50' },
    { label: 'New Inquiries', value: metrics.newInquiries, icon: Inbox, path: '/admin/inquiries', color: 'text-amber-600 bg-amber-50' },
    { label: 'Published Articles', value: metrics.publishedBlogs, icon: FileText, path: '/admin/blog', color: 'text-purple-600 bg-purple-50' },
  ];

  if (loading) return <LoadingSpinner size="lg" />;

  return (
    <>
      <SEO title="System Overview | GramBytes Nexus Admin" />
      <div className="space-y-8">
        {/* Welcome header & quick actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card p-6 rounded-2xl border border-border shadow-xs">
          <div>
            <span className="text-xs font-bold text-accent uppercase tracking-wider">
              OPERATIONAL TELEMETRY
            </span>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">
              GramBytes Nexus Command Dashboard
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Real-time synchronization with Supabase PostgreSQL database tables.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link to="/admin/services">
              <Button size="sm" className="gap-1.5">
                <Plus className="w-4 h-4" />
                <span>New Service</span>
              </Button>
            </Link>
            <Link to="/admin/projects">
              <Button size="sm" variant="outline" className="gap-1.5">
                <Plus className="w-4 h-4" />
                <span>New Project</span>
              </Button>
            </Link>
            <Link to="/admin/jobs">
              <Button size="sm" variant="secondary" className="gap-1.5">
                <Plus className="w-4 h-4" />
                <span>Post Job</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* 6 Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {metricCards.map((mc, idx) => {
            const Icon = mc.icon;
            return (
              <Link key={idx} to={mc.path}>
                <Card hoverable className="p-4 bg-card border border-border h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${mc.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-foreground tracking-tight">
                      {mc.value}
                    </div>
                    <div className="text-[11px] font-medium text-muted-foreground truncate">
                      {mc.label}
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Dual Panels: Recent Applications & Recent Inquiries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Candidate Applications */}
          <Card className="p-6 bg-card border border-border flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                <div>
                  <h3 className="text-base font-bold text-foreground">Recent Candidate Applications</h3>
                  <p className="text-xs text-muted-foreground">Encrypted candidate submissions</p>
                </div>
                <Link to="/admin/applications" className="text-xs font-semibold text-accent hover:underline flex items-center gap-1">
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {recentApplications.length === 0 ? (
                <div className="text-center py-8 text-xs text-muted-foreground">
                  No candidate submissions recorded yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {recentApplications.map((app) => (
                    <div key={app.id} className="p-3 rounded-lg bg-secondary/50 border border-border flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{app.full_name}</div>
                        <div className="text-[11px] text-muted-foreground truncate">
                          {app.job_title || 'General Application'} • {app.email}
                        </div>
                      </div>
                      <Badge variant={app.application_status === 'New' ? 'accent' : 'secondary'}>
                        {app.application_status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-border mt-4 text-center">
              <Link to="/admin/applications">
                <Button variant="outline" size="sm" className="w-full">
                  Manage Candidate Pipeline
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recent Inquiries */}
          <Card className="p-6 bg-card border border-border flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                <div>
                  <h3 className="text-base font-bold text-foreground">Recent Client Inquiries</h3>
                  <p className="text-xs text-muted-foreground">Direct customer & institutional inquiries</p>
                </div>
                <Link to="/admin/inquiries" className="text-xs font-semibold text-accent hover:underline flex items-center gap-1">
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {recentInquiries.length === 0 ? (
                <div className="text-center py-8 text-xs text-muted-foreground">
                  No inquiries received yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {recentInquiries.map((inq) => (
                    <div key={inq.id} className="p-3 rounded-lg bg-secondary/50 border border-border flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{inq.full_name}</div>
                        <div className="text-[11px] text-muted-foreground truncate">
                          {inq.subject} • {inq.company_name || 'Individual'}
                        </div>
                      </div>
                      <Badge variant={inq.inquiry_status === 'New' ? 'warning' : 'secondary'}>
                        {inq.inquiry_status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-border mt-4 text-center">
              <Link to="/admin/inquiries">
                <Button variant="outline" size="sm" className="w-full">
                  Manage Inquiries Inbox
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};
