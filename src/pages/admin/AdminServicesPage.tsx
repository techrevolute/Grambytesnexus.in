import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { servicesService } from '../../services/servicesService';
import { activityService } from '../../services/activityService';
import { ServiceItem, ContentStatus } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { slugify } from '../../lib/utils';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, Check } from 'lucide-react';

export const AdminServicesPage: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Engineering',
    short_description: '',
    description: '',
    featuresText: '',
    benefitsText: '',
    cta_text: 'Request a Consultation',
    display_order: 1,
    status: 'published' as ContentStatus,
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadServices();
  }, []);

  async function loadServices() {
    setLoading(true);
    try {
      const data = await servicesService.getAllServices(true);
      setServices(data);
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
      category: 'Engineering',
      short_description: '',
      description: '',
      featuresText: '',
      benefitsText: '',
      cta_text: 'Request a Consultation',
      display_order: services.length + 1,
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (s: ServiceItem) => {
    setEditingId(s.id);
    setFormData({
      title: s.title,
      slug: s.slug,
      category: s.category,
      short_description: s.short_description,
      description: s.description,
      featuresText: (s.features || []).join('\n'),
      benefitsText: (s.benefits || []).join('\n'),
      cta_text: s.cta_text || 'Request a Consultation',
      display_order: s.display_order || 1,
      status: s.status,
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
      const features = formData.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean);
      const benefits = formData.benefitsText
        .split('\n')
        .map((b) => b.trim())
        .filter(Boolean);

      if (editingId) {
        await servicesService.updateService(editingId, {
          title: formData.title,
          slug: formData.slug || slugify(formData.title),
          category: formData.category,
          short_description: formData.short_description,
          description: formData.description,
          features,
          benefits,
          cta_text: formData.cta_text,
          display_order: Number(formData.display_order),
          status: formData.status,
        });
        await activityService.logAction('update_service', 'service', editingId, { title: formData.title });
      } else {
        const created = await servicesService.createService({
          title: formData.title,
          slug: formData.slug || slugify(formData.title),
          category: formData.category,
          short_description: formData.short_description,
          description: formData.description,
          features,
          benefits,
          cta_text: formData.cta_text,
          display_order: Number(formData.display_order),
          is_featured: true,
          status: formData.status,
        });
        await activityService.logAction('create_service', 'service', created.id, { title: created.title });
      }
      setIsModalOpen(false);
      loadServices();
    } catch (err: any) {
      alert(err.message || 'Failed to save service');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleStatus = async (s: ServiceItem) => {
    const nextStatus: ContentStatus = s.status === 'published' ? 'draft' : 'published';
    await servicesService.updateService(s.id, { status: nextStatus });
    await activityService.logAction('toggle_service_status', 'service', s.id, { status: nextStatus });
    loadServices();
  };

  const handleDelete = async (id: string) => {
    await servicesService.deleteService(id);
    await activityService.logAction('delete_service', 'service', id);
    setDeleteConfirmId(null);
    loadServices();
  };

  const filtered = services.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <SEO title="Services Management | GramBytes Nexus Admin" />
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Services Directory</h1>
            <p className="text-xs text-muted-foreground">
              Manage all B2B technology offerings, descriptions, features, and publication status.
            </p>
          </div>
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="w-4 h-4" />
            <span>Add New Service</span>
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
              placeholder="Search services..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Total Services: <strong className="text-foreground">{services.length}</strong>
          </div>
        </div>

        {/* Table */}
        <Card className="overflow-hidden border border-border bg-card">
          {loading ? (
            <LoadingSpinner />
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              No services found. Click "Add New Service" to create one.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground uppercase font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Title & Slug</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((s) => (
                    <tr key={s.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-muted-foreground">
                        #{s.display_order}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground text-sm">{s.title}</div>
                        <div className="text-[11px] text-muted-foreground font-mono">/services/{s.slug}</div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">{s.category}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleToggleStatus(s)}
                          className="cursor-pointer group flex items-center gap-1.5"
                          title="Click to toggle publish status"
                        >
                          <Badge variant={s.status === 'published' ? 'success' : 'secondary'}>
                            {s.status === 'published' ? 'Published' : 'Draft'}
                          </Badge>
                          {s.status === 'published' ? (
                            <Eye className="w-3.5 h-3.5 text-emerald-600 group-hover:scale-110" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-muted-foreground group-hover:scale-110" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEdit(s)}
                          className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(s.id)}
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
        title={editingId ? 'Edit Service' : 'Create New Service'}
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
                placeholder="e.g. AI Automation"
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
                <option value="Engineering">Engineering</option>
                <option value="Web & Digital">Web & Digital</option>
                <option value="Data & AI">Data & AI</option>
                <option value="Operations">Operations</option>
                <option value="GovTech & Operations">GovTech & Operations</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Display Order</label>
              <input
                type="number"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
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

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Short Description *</label>
            <textarea
              required
              rows={2}
              value={formData.short_description}
              onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Full Scope & Overview *</label>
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
                Features (One per line)
              </label>
              <textarea
                rows={3}
                value={formData.featuresText}
                onChange={(e) => setFormData({ ...formData, featuresText: e.target.value })}
                placeholder="High-throughput ETL&#10;Anomaly detection&#10;Role-based security"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Benefits (One per line)
              </label>
              <textarea
                rows={3}
                value={formData.benefitsText}
                onChange={(e) => setFormData({ ...formData, benefitsText: e.target.value })}
                placeholder="99.9% Uptime&#10;Strict Data Isolation&#10;Sub-second queries"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {editingId ? 'Update Service' : 'Create Service'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={Boolean(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Service Deletion"
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground">
            Are you sure you want to permanently delete this service offering? This action cannot be
            undone.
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
