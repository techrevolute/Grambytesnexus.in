import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { jobsService } from '../../services/jobsService';
import { activityService } from '../../services/activityService';
import { JobItem, JobStatus } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { slugify } from '../../lib/utils';
import { Plus, Edit2, Trash2, Search, CheckCircle, Archive, AlertOctagon } from 'lucide-react';

export const AdminJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    department: 'Engineering',
    location: 'Nashik / Hybrid',
    employment_type: 'Full-time',
    experience: '1-3 Years',
    description: '',
    requirementsText: '',
    responsibilitiesText: '',
    deadline: '',
    status: 'active' as JobStatus,
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    setLoading(true);
    try {
      const data = await jobsService.getAllJobs(true);
      setJobs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      title: '',
      slug: '',
      department: 'Engineering',
      location: 'Nashik / Hybrid',
      employment_type: 'Full-time',
      experience: '1-3 Years',
      description: '',
      requirementsText: 'Strong knowledge of TypeScript\nExperience with React & PostgreSQL',
      responsibilitiesText: 'Build reusable UI components\nMaintain API routes & tests',
      deadline: '2026-12-31',
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (j: JobItem) => {
    setEditingId(j.id);
    setFormData({
      title: j.title,
      slug: j.slug,
      department: j.department,
      location: j.location,
      employment_type: j.employment_type,
      experience: j.experience,
      description: j.description,
      requirementsText: (j.requirements || []).join('\n'),
      responsibilitiesText: (j.responsibilities || []).join('\n'),
      deadline: j.deadline || '',
      status: j.status,
    });
    setIsModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setFormData((prev) => ({
      ...prev,
      title: val,
      slug: editingId ? prev.slug : slugify(val),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const requirements = formData.requirementsText
        .split('\n')
        .map((r) => r.trim())
        .filter(Boolean);
      const responsibilities = formData.responsibilitiesText
        .split('\n')
        .map((r) => r.trim())
        .filter(Boolean);

      if (editingId) {
        await jobsService.updateJob(editingId, {
          title: formData.title,
          slug: formData.slug || slugify(formData.title),
          department: formData.department,
          location: formData.location,
          employment_type: formData.employment_type,
          experience: formData.experience,
          description: formData.description,
          requirements,
          responsibilities,
          deadline: formData.deadline || null,
          status: formData.status,
        });
        await activityService.logAction('update_job', 'job', editingId, { title: formData.title });
      } else {
        const created = await jobsService.createJob({
          title: formData.title,
          slug: formData.slug || slugify(formData.title),
          department: formData.department,
          location: formData.location,
          employment_type: formData.employment_type,
          experience: formData.experience,
          description: formData.description,
          requirements,
          responsibilities,
          deadline: formData.deadline || null,
          status: formData.status,
        });
        await activityService.logAction('create_job', 'job', created.id, { title: created.title });
      }
      setIsModalOpen(false);
      loadJobs();
    } catch (err: any) {
      alert(err.message || 'Failed to save job vacancy');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusChange = async (j: JobItem, nextStatus: JobStatus) => {
    await jobsService.updateJob(j.id, { status: nextStatus });
    await activityService.logAction('change_job_status', 'job', j.id, { status: nextStatus });
    loadJobs();
  };

  const handleDelete = async (id: string) => {
    await jobsService.deleteJob(id);
    await activityService.logAction('delete_job', 'job', id);
    setDeleteConfirmId(null);
    loadJobs();
  };

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <SEO title="Career Vacancies | GramBytes Nexus Admin" />
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Careers & Vacancies</h1>
            <p className="text-xs text-muted-foreground">
              Create, edit, close, or archive job postings and manage application deadlines.
            </p>
          </div>
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="w-4 h-4" />
            <span>Post New Vacancy</span>
          </Button>
        </div>

        {/* Filter bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search positions..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Total Positions: <strong className="text-foreground">{jobs.length}</strong>
          </div>
        </div>

        {/* Table */}
        <Card className="overflow-hidden border border-border bg-card">
          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              No vacancies listed. Click "Post New Vacancy" to add an opening.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground uppercase font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3">Role Title</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Location & Type</th>
                    <th className="px-4 py-3">Deadline</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((j) => (
                    <tr key={j.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground text-sm">{j.title}</div>
                        <div className="text-[11px] text-muted-foreground font-mono">/careers/{j.slug}</div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">{j.department}</Badge>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {j.location} • {j.employment_type}
                      </td>
                      <td className="px-4 py-3 font-mono text-muted-foreground">
                        {j.deadline || 'Open'}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={j.status}
                          onChange={(e) => handleStatusChange(j, e.target.value as JobStatus)}
                          className="text-xs px-2 py-1 rounded border border-border bg-background text-foreground focus:ring-1 focus:ring-accent"
                        >
                          <option value="active">Active</option>
                          <option value="closed">Closed</option>
                          <option value="archived">Archived</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEdit(j)}
                          className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(j.id)}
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

      {/* Edit / Create Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Vacancy' : 'Post New Vacancy'}
        maxWidth="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Slug *</label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: slugify(e.target.value) })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              >
                <option value="Engineering">Engineering</option>
                <option value="Product & Growth">Product & Growth</option>
                <option value="Business Operations">Business Operations</option>
                <option value="AI Research">AI Research</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Nashik / Hybrid / Remote"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Experience</label>
              <input
                type="text"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                placeholder="e.g. 2-4 Years"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Deadline Date</label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as JobStatus })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              >
                <option value="active">Active</option>
                <option value="closed">Closed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Role Description *</label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Key Responsibilities (One per line)
              </label>
              <textarea
                rows={3}
                value={formData.responsibilitiesText}
                onChange={(e) => setFormData({ ...formData, responsibilitiesText: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Qualifications & Skills (One per line)
              </label>
              <textarea
                rows={3}
                value={formData.requirementsText}
                onChange={(e) => setFormData({ ...formData, requirementsText: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {editingId ? 'Update Vacancy' : 'Post Vacancy'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={Boolean(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Vacancy Deletion"
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground">
            Are you sure you want to permanently delete this job listing? Existing candidate
            applications linked to this job will be retained.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
