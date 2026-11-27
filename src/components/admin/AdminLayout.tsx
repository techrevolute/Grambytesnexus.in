import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  Layers,
  FolderGit2,
  Briefcase,
  Users,
  Inbox,
  FileText,
  MessageSquare,
  Settings,
  History,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Shield,
  Bell
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { userEmail, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard },
    { label: 'Services', path: '/admin/services', icon: Layers },
    { label: 'Products & Projects', path: '/admin/projects', icon: FolderGit2 },
    { label: 'Careers', path: '/admin/jobs', icon: Briefcase },
    { label: 'Applications', path: '/admin/applications', icon: Users },
    { label: 'Inquiries', path: '/admin/inquiries', icon: Inbox },
    { label: 'Blog & Insights', path: '/admin/blog', icon: FileText },
    { label: 'Testimonials', path: '/admin/testimonials', icon: MessageSquare },
    { label: 'Site Settings', path: '/admin/settings', icon: Settings },
    { label: 'Activity Logs', path: '/admin/activity', icon: History },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const isActive = (path: string) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-secondary/30 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-navy-deep text-white border-r border-navy-mid shrink-0">
        {/* Brand */}
        <div className="h-20 flex items-center gap-3 px-6 border-b border-navy-mid">
          <img src="/grambytes-logo.png" alt="GramBytes" className="h-8 w-auto brightness-200" />
          <div>
            <div className="text-base font-bold text-white tracking-tight">
              Nexus <span className="text-sky text-xs font-mono font-semibold uppercase">Admin</span>
            </div>
            <div className="text-[10px] text-gray-400">Institutional Management</div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-accent text-white font-semibold shadow-xs'
                    : 'text-gray-300 hover:text-white hover:bg-navy-mid'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User profile & logout */}
        <div className="p-4 border-t border-navy-mid space-y-3">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-full bg-accent/20 text-sky flex items-center justify-center font-bold text-xs">
              <Shield className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate">{userEmail || 'Admin User'}</div>
              <div className="text-[10px] text-gray-400">Authorized Master</div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-navy-mid/60">
            <Link
              to="/"
              target="_blank"
              className="flex-1 flex items-center justify-center gap-1.5 text-xs text-gray-300 hover:text-white py-1.5 rounded-md hover:bg-navy-mid"
              title="Open Public Site"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs text-rose-300 hover:text-rose-200 py-1.5 rounded-md hover:bg-rose-950/40"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-background border-b border-border px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-sm font-semibold text-foreground">
                GramBytes Nexus System Management
              </h2>
              <p className="text-[11px] text-muted-foreground">
                Supabase PostgreSQL Database & Real-Time Vaults
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1 text-xs text-accent font-semibold hover:underline"
            >
              <span>View Public Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg border border-rose-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-deep/60 backdrop-blur-xs"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className="relative w-72 bg-navy-deep text-white flex flex-col z-10 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-navy-mid pb-4">
              <span className="text-base font-bold text-white">GramBytes Nexus Admin</span>
              <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                      active ? 'bg-accent text-white font-semibold' : 'text-gray-300 hover:bg-navy-mid'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-navy-mid space-y-2">
              <Link to="/" target="_blank" className="block text-center text-xs text-sky py-2">
                Open Public Website →
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-rose-300 bg-rose-950/50 py-2.5 rounded-lg"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
