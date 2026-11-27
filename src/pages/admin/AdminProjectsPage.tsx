import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { projectsService } from '../../services/projectsService';
import { activityService } from '../../services/activityService';
import { ProjectItem, ContentStatus } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { slugify } from '../../lib/utils';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, Star, StarOff } from 'lucide-react';

export const AdminProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'AgriTech',
    short_description: '',
    description: '',
    technologiesText: '',
    outcomesText: '',
    project_url: '',
    is_featured: true,
    is_product: true,
    status: 'published' as ContentStatus,
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    setLoading(true);
    try {
      const data = await projectsService.getAllProjects(true);
      setProjects(data);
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
      category: 'AgriTech',
      short_description: '',
      description: '',
      technologiesText: 'React, TypeScript, PostgreSQL',
      outcomesText: '500+ Active Users\n99.8% Uptime',
      project_url: '',
      is_featured: true,
      is_product: true,
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: ProjectItem) => {
    setEditingId(p.id);
    setFormData({
      title: p.title,
      slug: p.slug,
      category: p.category,
      short_description: p.short_description,
      description: p.description,
      technologiesText: (p.technologies || []).join(', '),
      outcomesText: (p.outcomes || []).join('\n'),
      project_url: p.project_url || '',
      is_featured: p.is_featured,
      is_product: p.is_product !== undefined ? p.is_product : true,
      status: p.status,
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
      const technologies = formData.technologiesText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const outcomes = formData.outcomesText
        .split('\n')
        .map((o) => o.trim())
        .filter(Boolean);

      if (editingId) {
        await projectsService.updateProject(editingId, {
          title: formData.title,
          slug: formData.slug || slugify(formData.title),
          category: formData.category,
          short_description: formData.short_description,
          description: formData.description,
          technologies,
          outcomes,
          project_url: formData.project_url || null,
          is_featured: formData.is_featured,
          is_product: formData.is_product,
          status: formData.status,
        });
        await activityService.logAction('update_project', 'project', editingId, { title: formData.title });
      } else {
        const created = await projectsService.createProject({
          title: formData.title,
          slug: formData.slug || slugify(formData.title),
          category: formData.category,
          short_description: formData.short_description,
          description: formData.description,
          gallery: [],
          technologies,
          outcomes,
          project_url: formData.project_url || null,
          is_featured: formData.is_featured,
          is_product: formData.is_product,
          status: formData.status,
        });
        await activityService.logAction('create_project', 'project', created.id, { title: created.title });
      }
      setIsModalOpen(false);
      loadProjects();
    } catch (err: any) {
      alert(err.message || 'Failed to save project');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleFeatured = async (p: ProjectItem) => {
    await projectsService.updateProject(p.id, { is_featured: !p.is_featured });
    await activityService.logAction('toggle_project_featured', 'project', p.id, { is_featured: !p.is_featured });
    loadProjects();
  };

  const handleToggleStatus = async (p: ProjectItem) => {
    const nextStatus: ContentStatus = p.status === 'published' ? 'draft' : 'published';
    await projectsService.updateProject(p.id, { status: nextStatus });
    await activityService.logAction('toggle_project_status', 'project', p.id, { status: nextStatus });
    loadProjects();
  };

  const handleDelete = async (id: string) => {
    await projectsService.deleteProject(id);
    await activityService.logAction('delete_project', 'project', id);
    setDeleteConfirmId(null);
    loadProjects();
  };

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <SEO title="Products & Projects Management | GramBytes Nexus Admin" />
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Products & Projects Portfolio</h1>
            <p className="text-xs text-muted-foreground">
              Add and manage live web products, client websites, flagship deployments, and architecture case studies.
            </p>
          </div>
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="w-4 h-4" />
            <span>Add New Product / Project</span>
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
              placeholder="Search projects..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Total Projects: <strong className="text-foreground">{projects.length}</strong>
          </div>
        </div>

        {/* Table */}
        <Card className="overflow-hidden border border-border bg-card">
          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              No projects found. Click "Add New Project" to add one.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground uppercase font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3">Featured</th>
                    <th className="px-4 py-3">Project Title & Slug</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleToggleFeatured(p)}
                          className="p-1 rounded text-amber-500 hover:scale-110 transition-transform"
                          title="Toggle featured status"
                        >
                          {p.is_featured ? (
                            <Star className="w-4 h-4 fill-amber-500" />
                          ) : (
                            <StarOff className="w-4 h-4 text-muted-foreground" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground text-sm">{p.title}</div>
                        <div className="text-[11px] text-muted-foreground font-mono">/projects/{p.slug}</div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">{p.category}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleToggleStatus(p)}
                          className="cursor-pointer group flex items-center gap-1.5"
                          title="Click to toggle publish status"
                        >
                          <Badge variant={p.status === 'published' ? 'success' : 'secondary'}>
                            {p.status === 'published' ? 'Published' : 'Draft'}
                          </Badge>
                          {p.status === 'published' ? (
                            <Eye className="w-3.5 h-3.5 text-emerald-600 group-hover:scale-110" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-muted-foreground group-hover:scale-110" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(p.id)}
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
        title={editingId ? 'Edit Product / Project' : 'Add New Product / Project'}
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
                placeholder="e.g. Bharat Ecotrack"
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
              <label className="block text-xs font-semibold text-foreground mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              >
                <option value="AgriTech">AgriTech</option>
                <option value="CivicTech">CivicTech</option>
                <option value="GovTech">GovTech</option>
                <option value="EdTech & Talent Infrastructure">EdTech & Talent Infrastructure</option>
                <option value="Enterprise SaaS">Enterprise SaaS</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Live URL (Optional)</label>
              <input
                type="url"
                value={formData.project_url}
                onChange={(e) => setFormData({ ...formData, project_url: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Publication</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as ContentStatus })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-secondary/40 rounded-lg border border-border">
            <input
              type="checkbox"
              id="is_product_checkbox"
              checked={formData.is_product}
              onChange={(e) => setFormData({ ...formData, is_product: e.target.checked })}
              className="w-4 h-4 rounded text-accent focus:ring-accent"
            />
            <label htmlFor="is_product_checkbox" className="text-xs font-semibold text-foreground cursor-pointer">
              Show on Products Page (/products)
            </label>
            <span className="text-[11px] text-muted-foreground ml-auto">
              (Tick if this is a web product)
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Short Summary *</label>
            <textarea
              required
              rows={2}
              value={formData.short_description}
              onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Full Architectural Overview *</label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Technologies (Comma separated)
              </label>
              <input
                type="text"
                value={formData.technologiesText}
                onChange={(e) => setFormData({ ...formData, technologiesText: e.target.value })}
                placeholder="React, TypeScript, Supabase, GIS"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Outcomes / Metrics (One per line)
              </label>
              <textarea
                rows={2}
                value={formData.outcomesText}
                onChange={(e) => setFormData({ ...formData, outcomesText: e.target.value })}
                placeholder="500+ Farmers Onboarded&#10;99.8% System Uptime"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {editingId ? 'Update Project' : 'Create Project'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={Boolean(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Project Deletion"
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground">
            Are you sure you want to permanently delete this project? This will remove its public case study page.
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
