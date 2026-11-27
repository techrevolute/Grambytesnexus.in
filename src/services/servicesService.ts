import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ServiceItem } from '../types';
import { initialServices } from './fallbackData';

const LOCAL_STORAGE_KEY = 'gb_services_cache';

function getLocalServices(): ServiceItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialServices;
}

function saveLocalServices(services: ServiceItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(services));
  } catch {}
}

export const servicesService = {
  async getAllServices(includeDrafts = false): Promise<ServiceItem[]> {
    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('services').select('*').order('display_order', { ascending: true });
        if (!includeDrafts) {
          query = query.eq('status', 'published');
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          saveLocalServices(data as ServiceItem[]);
          return data as ServiceItem[];
        }
      } catch (e) {
        console.warn('Supabase services fetch failed, using fallback:', e);
      }
    }
    const local = getLocalServices();
    return includeDrafts ? local : local.filter(s => s.status === 'published');
  },

  async getServiceBySlug(slug: string): Promise<ServiceItem | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('services').select('*').eq('slug', slug).single();
        if (!error && data) return data as ServiceItem;
      } catch (e) {
        console.warn('Supabase service fetch by slug failed:', e);
      }
    }
    const local = getLocalServices();
    return local.find(s => s.slug === slug) || null;
  },

  async createService(service: Omit<ServiceItem, 'id' | 'created_at' | 'updated_at'>): Promise<ServiceItem> {
    const newItem: ServiceItem = {
      ...service,
      id: crypto.randomUUID ? crypto.randomUUID() : `s-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('services').insert([service]).select().single();
        if (!error && data) return data as ServiceItem;
      } catch (e) {
        console.warn('Supabase createService failed, saving locally:', e);
      }
    }

    const local = getLocalServices();
    const updated = [newItem, ...local];
    saveLocalServices(updated);
    return newItem;
  },

  async updateService(id: string, updates: Partial<ServiceItem>): Promise<ServiceItem> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('services').update(updates).eq('id', id).select().single();
        if (!error && data) return data as ServiceItem;
      } catch (e) {
        console.warn('Supabase updateService failed, saving locally:', e);
      }
    }

    const local = getLocalServices();
    const index = local.findIndex(s => s.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates, updated_at: new Date().toISOString() };
      saveLocalServices(local);
      return local[index];
    }
    throw new Error('Service not found');
  },

  async deleteService(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('services').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase deleteService error:', e);
      }
    }

    const local = getLocalServices().filter(s => s.id !== id);
    saveLocalServices(local);
  },
};
