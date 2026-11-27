import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { applicationsService } from '../../services/applicationsService';
import { storageService } from '../../services/storageService';
import { activityService } from '../../services/activityService';
import { ApplicationItem, ApplicationStatus } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatDate } from '../../lib/utils';
import { Search, Download, Trash2, Eye, FileText, Phone, Mail, User, CheckCircle2 } from 'lucide-react';

export const AdminApplicationsPage: React.FC = () => {
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Detail Modal
  const [selectedApp, setSelectedApp] = useState<ApplicationItem | null>(null);
  const [internalNotes, setInternalNotes] = useState('');
  const [isUpdatingNotes, setIsUpdatingNotes] = useState(false);

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    setLoading(true);
    try {
      const data = await applicationsService.getAllApplications();
      setApplications(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleStatusChange = async (app: ApplicationItem, newStatus: ApplicationStatus) => {
    try {
      await applicationsService.updateStatus(app.id, newStatus);
      await activityService.logAction('update_application_status', 'application', app.id, {
        candidate: app.full_name,
        status: newStatus,
      });
      loadApplications();
      if (selectedApp && selectedApp.id === app.id) {
        setSelectedApp({ ...selectedApp, application_status: newStatus });
      }
    } catch (err: any) {
      alert('Failed to update status');
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedApp) return;
    setIsUpdatingNotes(true);
    try {
      await applicationsService.updateStatus(selectedApp.id, selectedApp.application_status, internalNotes);
      await activityService.logAction('update_application_notes', 'application', selectedApp.id);
      setSelectedApp({ ...selectedApp, internal_notes: internalNotes });
      loadApplications();
    } catch (err) {
      alert('Failed to save notes');
    } finally {
      setIsUpdatingNotes(false);
    }
  };

  const handleDownloadResume = async (app: ApplicationItem) => {
    try {
      const url = await storageService.getSecureResumeUrl(app.resume_path);
      if (url && url !== '#') {
        window.open(url, '_blank');
      } else {
        alert('Resume file is securely vaulted in private storage.');
      }
    } catch (e: any) {
      alert('Error fetching secure resume download link: ' + e.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this candidate record?')) {
      await applicationsService.deleteApplication(id);
      await activityService.logAction('delete_application', 'application', id);
      if (selectedApp?.id === id) setSelectedApp(null);
      loadApplications();
    }
  };

  const openDetails = (app: ApplicationItem) => {
    setSelectedApp(app);
    setInternalNotes(app.internal_notes || '');
  };

  const statusOptions: ApplicationStatus[] = [
    'New',
    'Under Review',
    'Shortlisted',
    'Interview',
    'Selected',
    'Rejected',
  ];

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'New':
        return <Badge variant="accent">New</Badge>;
      case 'Under Review':
        return <Badge variant="warning">Under Review</Badge>;
      case 'Shortlisted':
        return <Badge variant="default">Shortlisted</Badge>;
      case 'Interview':
        return <Badge variant="secondary">Interview</Badge>;
      case 'Selected':
        return <Badge variant="success">Selected</Badge>;
      case 'Rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const filtered = applications.filter((app) => {
    const matchesStatus = selectedStatus === 'All' || app.application_status === selectedStatus;
    const matchesSearch =
      app.full_name.toLowerCase().includes(search.toLowerCase()) ||
      app.email.toLowerCase().includes(search.toLowerCase()) ||
      (app.skills || '').toLowerCase().includes(search.toLowerCase()) ||
      (app.job_title || '').toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <>
      <SEO title="Candidate Applications | GramBytes Nexus Admin" />
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Candidate Submissions</h1>
          <p className="text-xs text-muted-foreground">
            Review applicant profiles, manage hiring stages, download private resumes securely, and document review notes.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setSelectedStatus('All')}
              className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                selectedStatus === 'All' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
              }`}
            >
              All ({applications.length})
            </button>
            {statusOptions.map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                  selectedStatus === st ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                }`}
              >
                {st} ({applications.filter((a) => a.application_status === st).length})
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate name, email, skills..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        {/* Table */}
        <Card className="overflow-hidden border border-border bg-card">
          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              No candidate applications found matching this criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground uppercase font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3">Candidate</th>
                    <th className="px-4 py-3">Target Role</th>
                    <th className="px-4 py-3">Experience & Skills</th>
                    <th className="px-4 py-3">Applied On</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((app) => (
                    <tr key={app.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground text-sm">{app.full_name}</div>
                        <div className="text-[11px] text-muted-foreground flex items-center gap-2">
                          <span>{app.email}</span>
                          <span>•</span>
                          <span>{app.phone}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-foreground">{app.job_title || 'General Application'}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-foreground">{app.experience || 'Not specified'}</div>
                        <div className="text-[10px] text-muted-foreground truncate max-w-xs">
                          {app.skills || '-'}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-muted-foreground">
                        {formatDate(app.created_at)}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={app.application_status}
                          onChange={(e) => handleStatusChange(app, e.target.value as ApplicationStatus)}
                          className="text-xs px-2 py-1 rounded border border-border bg-background text-foreground focus:ring-1 focus:ring-accent"
                        >
                          {statusOptions.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right space-x-1.5">
                        <button
                          onClick={() => openDetails(app)}
                          className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
                          title="View Full Profile"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownloadResume(app)}
                          className="p-1.5 rounded hover:bg-accent/10 text-accent"
                          title="Download Secure Resume"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="p-1.5 rounded hover:bg-rose-50 text-muted-foreground hover:text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Candidate Detail Modal */}
      {selectedApp && (
        <Modal
          isOpen={Boolean(selectedApp)}
          onClose={() => setSelectedApp(null)}
          title={`Candidate Profile: ${selectedApp.full_name}`}
          maxWidth="xl"
        >
          <div className="space-y-6">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-secondary/50 border border-border">
              <div>
                <h3 className="text-lg font-bold text-foreground">{selectedApp.full_name}</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" />
                    {selectedApp.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    {selectedApp.phone}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getStatusBadge(selectedApp.application_status)}
                <Button size="sm" onClick={() => handleDownloadResume(selectedApp)} className="gap-1.5">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </Button>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-lg border border-border bg-card">
                <span className="font-semibold text-muted-foreground uppercase block mb-1">Position</span>
                <span className="font-bold text-foreground text-sm">{selectedApp.job_title || 'General'}</span>
              </div>
              <div className="p-3 rounded-lg border border-border bg-card">
                <span className="font-semibold text-muted-foreground uppercase block mb-1">Experience</span>
                <span className="font-bold text-foreground text-sm">{selectedApp.experience || 'Fresher'}</span>
              </div>
            </div>

            {/* Skills */}
            {selectedApp.skills && (
              <div>
                <h4 className="text-xs font-bold uppercase text-foreground mb-1">Reported Skills</h4>
                <p className="text-xs text-muted-foreground bg-secondary/30 p-3 rounded-lg border border-border">
                  {selectedApp.skills}
                </p>
              </div>
            )}

            {/* Cover letter */}
            {selectedApp.cover_letter && (
              <div>
                <h4 className="text-xs font-bold uppercase text-foreground mb-1">Candidate Cover Note</h4>
                <p className="text-xs text-muted-foreground bg-secondary/30 p-3 rounded-lg border border-border whitespace-pre-line leading-relaxed">
                  {selectedApp.cover_letter}
                </p>
              </div>
            )}

            {/* Internal Review Notes */}
            <div className="pt-2 border-t border-border">
              <h4 className="text-xs font-bold uppercase text-foreground mb-1">
                Internal Interview & Evaluation Notes
              </h4>
              <textarea
                rows={3}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Add confidential feedback, technical interview ratings, salary expectations..."
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
              <div className="flex justify-end mt-2">
                <Button size="sm" onClick={handleSaveNotes} isLoading={isUpdatingNotes}>
                  Save Evaluation Notes
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
