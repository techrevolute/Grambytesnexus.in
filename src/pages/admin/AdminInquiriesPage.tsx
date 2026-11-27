import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { inquiriesService } from '../../services/inquiriesService';
import { activityService } from '../../services/activityService';
import { InquiryItem, InquiryStatus } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatDate } from '../../lib/utils';
import { Search, Mail, Phone, Trash2, Eye, Building2, Send, CheckCircle2, MessageCircle } from 'lucide-react';

export const AdminInquiriesPage: React.FC = () => {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Detail Modal
  const [selectedInq, setSelectedInq] = useState<InquiryItem | null>(null);
  const [internalNotes, setInternalNotes] = useState('');
  const [isUpdatingNotes, setIsUpdatingNotes] = useState(false);

  useEffect(() => {
    loadInquiries();
  }, []);

  async function loadInquiries() {
    setLoading(true);
    try {
      const data = await inquiriesService.getAllInquiries();
      setInquiries(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleStatusChange = async (inq: InquiryItem, newStatus: InquiryStatus) => {
    try {
      await inquiriesService.updateStatus(inq.id, newStatus);
      await activityService.logAction('update_inquiry_status', 'inquiry', inq.id, {
        from: inq.full_name,
        status: newStatus,
      });
      loadInquiries();
      if (selectedInq && selectedInq.id === inq.id) {
        setSelectedInq({ ...selectedInq, inquiry_status: newStatus });
      }
    } catch (err) {
      alert('Failed to update inquiry status');
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedInq) return;
    setIsUpdatingNotes(true);
    try {
      await inquiriesService.updateStatus(selectedInq.id, selectedInq.inquiry_status, internalNotes);
      await activityService.logAction('update_inquiry_notes', 'inquiry', selectedInq.id);
      setSelectedInq({ ...selectedInq, internal_notes: internalNotes });
      loadInquiries();
    } catch (err) {
      alert('Failed to save notes');
    } finally {
      setIsUpdatingNotes(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this inquiry record?')) {
      await inquiriesService.deleteInquiry(id);
      await activityService.logAction('delete_inquiry', 'inquiry', id);
      if (selectedInq?.id === id) setSelectedInq(null);
      loadInquiries();
    }
  };

  const openDetails = (inq: InquiryItem) => {
    setSelectedInq(inq);
    setInternalNotes(inq.internal_notes || '');
  };

  const statusOptions: InquiryStatus[] = ['New', 'In Review', 'Contacted', 'Resolved', 'Archived'];

  const getStatusBadge = (status: InquiryStatus) => {
    switch (status) {
      case 'New':
        return <Badge variant="warning">New Lead</Badge>;
      case 'In Review':
        return <Badge variant="accent">In Review</Badge>;
      case 'Contacted':
        return <Badge variant="default">Contacted</Badge>;
      case 'Resolved':
        return <Badge variant="success">Resolved</Badge>;
      case 'Archived':
        return <Badge variant="outline">Archived</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filtered = inquiries.filter((inq) => {
    const matchesStatus = selectedStatus === 'All' || inq.inquiry_status === selectedStatus;
    const matchesSearch =
      inq.full_name.toLowerCase().includes(search.toLowerCase()) ||
      inq.email.toLowerCase().includes(search.toLowerCase()) ||
      inq.subject.toLowerCase().includes(search.toLowerCase()) ||
      (inq.company_name || '').toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <>
      <SEO title="Client Inquiries Inbox | GramBytes Nexus Admin" />
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Client Inquiries Inbox</h1>
          <p className="text-xs text-muted-foreground">
            Manage incoming consultation requests, institutional proposals, and technical lead communications.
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
              All ({inquiries.length})
            </button>
            {statusOptions.map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                  selectedStatus === st ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                }`}
              >
                {st} ({inquiries.filter((i) => i.inquiry_status === st).length})
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, organization, subject..."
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
              No inquiries found in this view.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground uppercase font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3">Client / Organization</th>
                    <th className="px-4 py-3">Subject & Interest</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((inq) => (
                    <tr key={inq.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-bold text-foreground text-sm">{inq.full_name}</div>
                        <div className="text-[11px] text-muted-foreground flex items-center gap-2">
                          <span>{inq.company_name || 'Individual'}</span>
                          <span>•</span>
                          <span>{inq.email}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-foreground">{inq.subject}</div>
                        <div className="text-[10px] text-accent font-medium">
                          {inq.service_interested || 'General Inquiry'}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-muted-foreground">
                        {formatDate(inq.created_at)}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={inq.inquiry_status}
                          onChange={(e) => handleStatusChange(inq, e.target.value as InquiryStatus)}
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
                          onClick={() => openDetails(inq)}
                          className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
                          title="View Message"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <a
                          href={`mailto:${inq.email}?subject=Re: ${encodeURIComponent(inq.subject)}`}
                          className="p-1.5 rounded hover:bg-accent/10 text-accent inline-block"
                          title="Reply via Email"
                        >
                          <Send className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => handleDelete(inq.id)}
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

      {/* Inquiry Detail Modal */}
      {selectedInq && (
        <Modal
          isOpen={Boolean(selectedInq)}
          onClose={() => setSelectedInq(null)}
          title={`Inquiry from ${selectedInq.full_name}`}
          maxWidth="lg"
        >
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-secondary/50 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-base font-bold text-foreground">{selectedInq.full_name}</div>
                <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-3 mt-1">
                  <span>{selectedInq.email}</span>
                  {selectedInq.phone && <span>• {selectedInq.phone}</span>}
                  {selectedInq.company_name && <span>• {selectedInq.company_name}</span>}
                </div>
              </div>
              <div>{getStatusBadge(selectedInq.inquiry_status)}</div>
            </div>

            <div>
              <span className="text-xs font-semibold text-muted-foreground uppercase block mb-1">
                Capability Interest
              </span>
              <div className="text-xs font-medium text-accent">
                {selectedInq.service_interested || 'General Inquiry'}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-muted-foreground uppercase block mb-1">
                Subject
              </span>
              <div className="text-sm font-bold text-foreground">{selectedInq.subject}</div>
            </div>

            <div>
              <span className="text-xs font-semibold text-muted-foreground uppercase block mb-1">
                Message Body
              </span>
              <div className="text-xs text-foreground/90 bg-secondary/30 p-4 rounded-lg border border-border whitespace-pre-line leading-relaxed">
                {selectedInq.message}
              </div>
            </div>

            <div className="pt-2 border-t border-border">
              <span className="text-xs font-semibold text-foreground uppercase block mb-1">
                Internal Account Notes
              </span>
              <textarea
                rows={3}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Record call outcome, agreed budget, next follow-up date..."
                className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
              />
              <div className="flex flex-wrap justify-between items-center gap-3 mt-3">
                <div className="flex items-center gap-4">
                  <a
                    href={`mailto:${selectedInq.email}?subject=Re: ${encodeURIComponent(selectedInq.subject)}`}
                    className="inline-flex items-center gap-1.5 text-xs text-accent font-semibold hover:underline"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Reply via Email</span>
                  </a>

                  {selectedInq.phone && (
                    <a
                      href={`https://wa.me/${selectedInq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Hello ${selectedInq.full_name}, this is GramBytes Nexus regarding your inquiry about: "${selectedInq.subject}".`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-semibold hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Reply on WhatsApp</span>
                    </a>
                  )}
                </div>

                <Button size="sm" onClick={handleSaveNotes} isLoading={isUpdatingNotes}>
                  Save Notes
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
