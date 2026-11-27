import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ProjectItem } from '../types';
import { initialProjects } from './fallbackData';

const LOCAL_STORAGE_KEY = 'gb_projects_cache';

function getLocalProjects(): ProjectItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialProjects;
}

function saveLocalProjects(projects: ProjectItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(projects));
  } catch {}
}

export const projectsService = {
  async getAllProjects(includeDrafts = false): Promise<ProjectItem[]> {
    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (!includeDrafts) {
          query = query.eq('status', 'published');
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          saveLocalProjects(data as ProjectItem[]);
          return data as ProjectItem[];
        }
      } catch (e) {
        console.warn('Supabase projects fetch failed:', e);
      }
    }
    const local = getLocalProjects();
    return includeDrafts ? local : local.filter(p => p.status === 'published');
  },

  async getProjectBySlug(slug: string): Promise<ProjectItem | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('projects').select('*').eq('slug', slug).single();
        if (!error && data) return data as ProjectItem;
      } catch (e) {
        console.warn('Supabase project fetch by slug failed:', e);
      }
    }
    const local = getLocalProjects();
    return local.find(p => p.slug === slug) || null;
  },

  async createProject(project: Omit<ProjectItem, 'id' | 'created_at' | 'updated_at'>): Promise<ProjectItem> {
    const newItem: ProjectItem = {
      ...project,
      id: crypto.randomUUID ? crypto.randomUUID() : `p-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('projects').insert([project]).select().single();
        if (!error && data) return data as ProjectItem;
      } catch (e) {
        console.warn('Supabase createProject failed:', e);
      }
    }

    const local = getLocalProjects();
    const updated = [newItem, ...local];
    saveLocalProjects(updated);
    return newItem;
  },

  async updateProject(id: string, updates: Partial<ProjectItem>): Promise<ProjectItem> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('projects').update(updates).eq('id', id).select().single();
        if (!error && data) return data as ProjectItem;
      } catch (e) {
        console.warn('Supabase updateProject failed:', e);
      }
    }

    const local = getLocalProjects();
    const index = local.findIndex(p => p.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates, updated_at: new Date().toISOString() };
      saveLocalProjects(local);
      return local[index];
    }
    throw new Error('Project not found');
  },

  async deleteProject(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('projects').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase deleteProject error:', e);
      }
    }

    const local = getLocalProjects().filter(p => p.id !== id);
    saveLocalProjects(local);
  },
};
