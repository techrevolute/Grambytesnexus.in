import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { InquiryItem, InquiryStatus } from '../types';

export const COMPANY_CONTACT = {
  email: 'hr@grambytesnexus.in',
  phoneDisplay: '+91 9404905336',
  whatsappNumber: '919404905336', // International format for wa.me
};

const LOCAL_STORAGE_KEY = 'gb_inquiries_cache';

function getLocalInquiries(): InquiryItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveLocalInquiries(inquiries: InquiryItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(inquiries));
  } catch {}
}

/**
 * Formats a clean WhatsApp message text with client inquiry details.
 */
export function formatWhatsAppMessage(inquiry: Partial<InquiryItem>): string {
  const lines = [
    '🔔 *New Client Inquiry | GramBytes Nexus*',
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    `👤 *Name:* ${inquiry.full_name || 'N/A'}`,
    `📧 *Email:* ${inquiry.email || 'N/A'}`,
    `📞 *Phone:* ${inquiry.phone || 'Not provided'}`,
    `🏢 *Company:* ${inquiry.company_name || 'Not provided'}`,
    `💼 *Service:* ${inquiry.service_interested || 'General Inquiry'}`,
    `📝 *Subject:* ${inquiry.subject || 'Inquiry'}`,
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    '💬 *Message Details:*',
    `${inquiry.message || ''}`,
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
    `⏰ *Sent On:* ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`,
  ];
  return lines.join('\n');
}

/**
 * Builds the direct WhatsApp click-to-chat URL.
 */
export function getWhatsAppUrl(inquiry: Partial<InquiryItem>): string {
  const text = formatWhatsAppMessage(inquiry);
  return `https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Formats a mailto URL to send a copy to hr@grambytesnexus.in
 */
export function getEmailMailtoUrl(inquiry: Partial<InquiryItem>): string {
  const subject = `[New Client Inquiry] ${inquiry.subject || 'General'} - ${inquiry.full_name || ''}`;
  const body = `New Client Inquiry Details for GramBytes Nexus:
-------------------------------------------------------
Full Name: ${inquiry.full_name || 'N/A'}
Email: ${inquiry.email || 'N/A'}
Phone: ${inquiry.phone || 'Not provided'}
Organization / Company: ${inquiry.company_name || 'Not provided'}
Service Interested In: ${inquiry.service_interested || 'General'}
Subject: ${inquiry.subject || ''}

Message:
${inquiry.message || ''}
-------------------------------------------------------
Submitted via GramBytes Nexus Portal
Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
`;
  return `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Dispatches an automated email notification to hr@grambytesnexus.in
 * Attempts Supabase Edge Function first, then falls back to public form endpoint.
 */
export async function sendEmailNotification(inquiry: Partial<InquiryItem>): Promise<{ success: boolean; method?: string }> {
  // 1. Try Supabase Edge Function if configured
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.functions.invoke('notify-inquiry', {
        body: {
          recipient: COMPANY_CONTACT.email,
          inquiry,
        },
      });
      if (!error && data) {
        return { success: true, method: 'supabase_edge_function' };
      }
    } catch (e) {
      console.warn('Supabase notify-inquiry function unavailable, proceeding with webhook fallback:', e);
    }
  }

  // 2. Direct Webhook dispatch to deliver email to hr@grambytesnexus.in
  try {
    const payload = {
      _subject: `New Client Inquiry: ${inquiry.subject} from ${inquiry.full_name}`,
      _to: COMPANY_CONTACT.email,
      name: inquiry.full_name,
      email: inquiry.email,
      phone: inquiry.phone || 'Not provided',
      company: inquiry.company_name || 'Not provided',
      service: inquiry.service_interested || 'General Inquiry',
      subject: inquiry.subject,
      message: inquiry.message,
      submitted_at: new Date().toISOString(),
    };

    // Send via FormSubmit AJAX service without redirecting the user
    await fetch(`https://formsubmit.co/ajax/${COMPANY_CONTACT.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return { success: true, method: 'email_webhook' };
  } catch (e) {
    console.warn('Direct email dispatch fallback logged (will also offer mailto button):', e);
    return { success: false, method: 'client_fallback' };
  }
}

export const inquiriesService = {
  async getAllInquiries(): Promise<InquiryItem[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('inquiries')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data) {
          saveLocalInquiries(data as InquiryItem[]);
          return data as InquiryItem[];
        }
      } catch (e) {
        console.warn('Supabase inquiries fetch failed:', e);
      }
    }
    return getLocalInquiries();
  },

  async submitInquiry(inquiry: Omit<InquiryItem, 'id' | 'inquiry_status' | 'created_at'>): Promise<{
    item: InquiryItem;
    whatsappUrl: string;
    emailMailtoUrl: string;
  }> {
    const newItem: InquiryItem = {
      ...inquiry,
      id: crypto.randomUUID ? crypto.randomUUID() : `inq-${Date.now()}`,
      inquiry_status: 'New',
      created_at: new Date().toISOString(),
    };

    // Save to Supabase if configured
    let savedItem = newItem;
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('inquiries').insert([inquiry]).select().single();
        if (!error && data) savedItem = data as InquiryItem;
      } catch (e) {
        console.warn('Supabase submitInquiry failed, saving local copy:', e);
      }
    }

    // Save to local cache
    const local = getLocalInquiries();
    const updated = [savedItem, ...local];
    saveLocalInquiries(updated);

    // Trigger email notification in background
    sendEmailNotification(savedItem).catch((err) => {
      console.warn('Background email notification error:', err);
    });

    const whatsappUrl = getWhatsAppUrl(savedItem);
    const emailMailtoUrl = getEmailMailtoUrl(savedItem);

    return {
      item: savedItem,
      whatsappUrl,
      emailMailtoUrl,
    };
  },

  async updateStatus(id: string, status: InquiryStatus, internalNotes?: string): Promise<InquiryItem> {
    const updates: Partial<InquiryItem> = {
      inquiry_status: status,
      ...(internalNotes !== undefined ? { internal_notes: internalNotes } : {}),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('inquiries')
          .update(updates)
          .eq('id', id)
          .select()
          .single();

        if (!error && data) return data as InquiryItem;
      } catch (e) {
        console.warn('Supabase update inquiry status failed:', e);
      }
    }

    const local = getLocalInquiries();
    const index = local.findIndex((i) => i.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates };
      saveLocalInquiries(local);
      return local[index];
    }
    throw new Error('Inquiry not found');
  },

  async deleteInquiry(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('inquiries').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase deleteInquiry error:', e);
      }
    }

    const local = getLocalInquiries().filter((i) => i.id !== id);
    saveLocalInquiries(local);
  },
};
