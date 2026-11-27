import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { testimonialsService } from '../../services/testimonialsService';
import { activityService } from '../../services/activityService';
import { TestimonialItem } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Plus, Edit2, Trash2, Star, Eye, EyeOff } from 'lucide-react';

export const AdminTestimonialsPage: React.FC = () => {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    client_name: '',
    company_name: '',
    designation: '',
    testimonial: '',
    rating: 5,
    display_order: 1,
    status: 'published' as 'published' | 'draft',
  });

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadTestimonials();
  }, []);

  async function loadTestimonials() {
    setLoading(true);
    try {
      const data = await testimonialsService.getAllTestimonials(true);
      setTestimonials(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      client_name: '',
      company_name: '',
      designation: '',
      testimonial: '',
      rating: 5,
      display_order: testimonials.length + 1,
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (t: TestimonialItem) => {
    setEditingId(t.id);
    setFormData({
      client_name: t.client_name,
      company_name: t.company_name,
      designation: t.designation || '',
      testimonial: t.testimonial,
      rating: t.rating || 5,
      display_order: t.display_order || 1,
      status: t.status,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingId) {
        await testimonialsService.updateTestimonial(editingId, {
          client_name: formData.client_name,
          company_name: formData.company_name,
          designation: formData.designation,
          testimonial: formData.testimonial,
          rating: Number(formData.rating),
          display_order: Number(formData.display_order),
          status: formData.status,
        });
        await activityService.logAction('update_testimonial', 'testimonial', editingId, {
          client: formData.client_name,
        });
      } else {
        const created = await testimonialsService.createTestimonial({
          client_name: formData.client_name,
          company_name: formData.company_name,
          designation: formData.designation,
          testimonial: formData.testimonial,
          rating: Number(formData.rating),
          display_order: Number(formData.display_order),
          status: formData.status,
        });
        await activityService.logAction('create_testimonial', 'testimonial', created.id, {
          client: created.client_name,
        });
      }
      setIsModalOpen(false);
      loadTestimonials();
    } catch (err: any) {
      alert(err.message || 'Failed to save testimonial');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleStatus = async (t: TestimonialItem) => {
    const nextStatus = t.status === 'published' ? 'draft' : 'published';
    await testimonialsService.updateTestimonial(t.id, { status: nextStatus });
    await activityService.logAction('toggle_testimonial_status', 'testimonial', t.id, { status: nextStatus });
    loadTestimonials();
  };

  const handleDelete = async (id: string) => {
    await testimonialsService.deleteTestimonial(id);
    await activityService.logAction('delete_testimonial', 'testimonial', id);
    setDeleteConfirmId(null);
    loadTestimonials();
  };

  return (
    <>
      <SEO title="Testimonial Management | GramBytes Nexus Admin" />
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Partner Testimonials</h1>
            <p className="text-xs text-muted-foreground">
              Manage client endorsements, partner feedback, ratings, and homepage display priority.
            </p>
          </div>
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="w-4 h-4" />
            <span>Add Endorsement</span>
          </Button>
        </div>

        {/* Table */}
        <Card className="overflow-hidden border border-border bg-card">
          {loading ? (
            <LoadingSpinner />
          ) : testimonials.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              No testimonials created yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground uppercase font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Client & Company</th>
                    <th className="px-4 py-3">Rating</th>
                    <th className="px-4 py-3">Testimonial Quote</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {testimonials.map((t) => (
                    <tr key={t.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-muted-foreground">
                        #{t.display_order}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground text-sm">{t.client_name}</div>
                        <div className="text-[11px] text-muted-foreground">
                          {t.designation ? `${t.designation}, ` : ''}{t.company_name}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-0.5 text-amber-500">
                          {[...Array(t.rating || 5)].map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-amber-500" />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 max-w-sm truncate text-muted-foreground">
                        "{t.testimonial}"
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleToggleStatus(t)}
                          className="cursor-pointer group flex items-center gap-1.5"
                        >
                          <Badge variant={t.status === 'published' ? 'success' : 'secondary'}>
                            {t.status === 'published' ? 'Published' : 'Draft'}
                          </Badge>
                          {t.status === 'published' ? (
                            <Eye className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-muted-foreground" />
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEdit(t)}
                          className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(t.id)}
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
        title={editingId ? 'Edit Testimonial' : 'Add Testimonial'}
        maxWidth="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Client Name *</label>
              <input
                type="text"
                required
                value={formData.client_name}
                onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                placeholder="Dr. Rajesh Patil"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Company / Institution *</label>
              <input
                type="text"
                required
                value={formData.company_name}
                onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                placeholder="Polytechnic Institute"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Designation</label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                placeholder="Dean of Academic Affairs"
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Rating (1-5)</label>
              <input
                type="number"
                min={1}
                max={5}
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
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
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Testimonial Quote *</label>
            <textarea
              required
              rows={4}
              value={formData.testimonial}
              onChange={(e) => setFormData({ ...formData, testimonial: e.target.value })}
              placeholder="What did the client say about working with GramBytes Nexus?"
              className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {editingId ? 'Update Endorsement' : 'Save Endorsement'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        isOpen={Boolean(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Deletion"
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground">
            Are you sure you want to permanently delete this testimonial?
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
