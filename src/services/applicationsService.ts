import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ApplicationItem, ApplicationStatus } from '../types';

const LOCAL_STORAGE_KEY = 'gb_applications_cache';

function getLocalApplications(): ApplicationItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveLocalApplications(apps: ApplicationItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(apps));
  } catch {}
}

export const applicationsService = {
  async getAllApplications(): Promise<ApplicationItem[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('applications')
          .select('*, jobs(title)')
          .order('created_at', { ascending: false });

        if (!error && data) {
          const formatted = data.map((item: any) => ({
            ...item,
            job_title: item.jobs?.title || 'General Application',
          }));
          saveLocalApplications(formatted);
          return formatted;
        }
      } catch (e) {
        console.warn('Supabase applications fetch failed:', e);
      }
    }
    return getLocalApplications();
  },

  async submitApplication(app: Omit<ApplicationItem, 'id' | 'application_status' | 'created_at' | 'updated_at'>): Promise<ApplicationItem> {
    const newItem: ApplicationItem = {
      ...app,
      id: crypto.randomUUID ? crypto.randomUUID() : `app-${Date.now()}`,
      application_status: 'New',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('applications').insert([{
          job_id: app.job_id || null,
          full_name: app.full_name,
          email: app.email,
          phone: app.phone,
          experience: app.experience,
          skills: app.skills,
          cover_letter: app.cover_letter,
          resume_path: app.resume_path,
        }]).select().single();

        if (!error && data) return data as ApplicationItem;
      } catch (e) {
        console.warn('Supabase submitApplication failed, saving local copy:', e);
      }
    }

    const local = getLocalApplications();
    const updated = [newItem, ...local];
    saveLocalApplications(updated);
    return newItem;
  },

  async updateStatus(id: string, status: ApplicationStatus, internalNotes?: string): Promise<ApplicationItem> {
    const updates: Partial<ApplicationItem> = {
      application_status: status,
      ...(internalNotes !== undefined ? { internal_notes: internalNotes } : {}),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('applications')
          .update({
            application_status: status,
            ...(internalNotes !== undefined ? { internal_notes: internalNotes } : {}),
          })
          .eq('id', id)
          .select()
          .single();

        if (!error && data) return data as ApplicationItem;
      } catch (e) {
        console.warn('Supabase update application status failed:', e);
      }
    }

    const local = getLocalApplications();
    const index = local.findIndex(a => a.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates };
      saveLocalApplications(local);
      return local[index];
    }
    throw new Error('Application not found');
  },

  async deleteApplication(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('applications').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase deleteApplication error:', e);
      }
    }

    const local = getLocalApplications().filter(a => a.id !== id);
    saveLocalApplications(local);
  },
};
