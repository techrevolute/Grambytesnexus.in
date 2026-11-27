import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { TestimonialItem } from '../types';
import { initialTestimonials } from './fallbackData';

const LOCAL_STORAGE_KEY = 'gb_testimonials_cache';

function getLocalTestimonials(): TestimonialItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialTestimonials;
}

function saveLocalTestimonials(items: TestimonialItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export const testimonialsService = {
  async getAllTestimonials(includeDrafts = false): Promise<TestimonialItem[]> {
    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('testimonials').select('*').order('display_order', { ascending: true });
        if (!includeDrafts) {
          query = query.eq('status', 'published');
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          saveLocalTestimonials(data as TestimonialItem[]);
          return data as TestimonialItem[];
        }
      } catch (e) {
        console.warn('Supabase testimonials fetch failed:', e);
      }
    }
    const local = getLocalTestimonials();
    return includeDrafts ? local : local.filter(t => t.status === 'published');
  },

  async createTestimonial(item: Omit<TestimonialItem, 'id' | 'created_at'>): Promise<TestimonialItem> {
    const newItem: TestimonialItem = {
      ...item,
      id: crypto.randomUUID ? crypto.randomUUID() : `t-${Date.now()}`,
      created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('testimonials').insert([item]).select().single();
        if (!error && data) return data as TestimonialItem;
      } catch (e) {
        console.warn('Supabase createTestimonial failed:', e);
      }
    }

    const local = getLocalTestimonials();
    const updated = [newItem, ...local];
    saveLocalTestimonials(updated);
    return newItem;
  },

  async updateTestimonial(id: string, updates: Partial<TestimonialItem>): Promise<TestimonialItem> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('testimonials').update(updates).eq('id', id).select().single();
        if (!error && data) return data as TestimonialItem;
      } catch (e) {
        console.warn('Supabase updateTestimonial failed:', e);
      }
    }

    const local = getLocalTestimonials();
    const index = local.findIndex(t => t.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates };
      saveLocalTestimonials(local);
      return local[index];
    }
    throw new Error('Testimonial not found');
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('testimonials').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase deleteTestimonial error:', e);
      }
    }

    const local = getLocalTestimonials().filter(t => t.id !== id);
    saveLocalTestimonials(local);
  },
};
