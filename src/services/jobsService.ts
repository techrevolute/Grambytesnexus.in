import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { JobItem } from '../types';
import { initialJobs } from './fallbackData';

const LOCAL_STORAGE_KEY = 'gb_jobs_cache';

function getLocalJobs(): JobItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialJobs;
}

function saveLocalJobs(jobs: JobItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(jobs));
  } catch {}
}

export const jobsService = {
  async getAllJobs(includeInactive = false): Promise<JobItem[]> {
    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('jobs').select('*').order('created_at', { ascending: false });
        if (!includeInactive) {
          query = query.eq('status', 'active');
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          saveLocalJobs(data as JobItem[]);
          return data as JobItem[];
        }
      } catch (e) {
        console.warn('Supabase jobs fetch failed:', e);
      }
    }
    const local = getLocalJobs();
    return includeInactive ? local : local.filter(j => j.status === 'active');
  },

  async getJobBySlug(slug: string): Promise<JobItem | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('jobs').select('*').eq('slug', slug).single();
        if (!error && data) return data as JobItem;
      } catch (e) {
        console.warn('Supabase job fetch by slug failed:', e);
      }
    }
    const local = getLocalJobs();
    return local.find(j => j.slug === slug) || null;
  },

  async createJob(job: Omit<JobItem, 'id' | 'created_at' | 'updated_at'>): Promise<JobItem> {
    const newItem: JobItem = {
      ...job,
      id: crypto.randomUUID ? crypto.randomUUID() : `j-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('jobs').insert([job]).select().single();
        if (!error && data) return data as JobItem;
      } catch (e) {
        console.warn('Supabase createJob failed:', e);
      }
    }

    const local = getLocalJobs();
    const updated = [newItem, ...local];
    saveLocalJobs(updated);
    return newItem;
  },

  async updateJob(id: string, updates: Partial<JobItem>): Promise<JobItem> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('jobs').update(updates).eq('id', id).select().single();
        if (!error && data) return data as JobItem;
      } catch (e) {
        console.warn('Supabase updateJob failed:', e);
      }
    }

    const local = getLocalJobs();
    const index = local.findIndex(j => j.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates, updated_at: new Date().toISOString() };
      saveLocalJobs(local);
      return local[index];
    }
    throw new Error('Job not found');
  },

  async deleteJob(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('jobs').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase deleteJob error:', e);
      }
    }

    const local = getLocalJobs().filter(j => j.id !== id);
    saveLocalJobs(local);
  },
};
