import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { BlogPostItem } from '../types';
import { initialBlogPosts } from './fallbackData';

const LOCAL_STORAGE_KEY = 'gb_blogs_cache';

function getLocalBlogs(): BlogPostItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialBlogPosts;
}

function saveLocalBlogs(blogs: BlogPostItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(blogs));
  } catch {}
}

export const blogService = {
  async getAllPosts(includeDrafts = false): Promise<BlogPostItem[]> {
    if (isSupabaseConfigured) {
      try {
        let query = supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
        if (!includeDrafts) {
          query = query.eq('status', 'published');
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          saveLocalBlogs(data as BlogPostItem[]);
          return data as BlogPostItem[];
        }
      } catch (e) {
        console.warn('Supabase blog fetch failed:', e);
      }
    }
    const local = getLocalBlogs();
    return includeDrafts ? local : local.filter(b => b.status === 'published');
  },

  async getPostBySlug(slug: string): Promise<BlogPostItem | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('blog_posts').select('*').eq('slug', slug).single();
        if (!error && data) return data as BlogPostItem;
      } catch (e) {
        console.warn('Supabase blog fetch by slug failed:', e);
      }
    }
    const local = getLocalBlogs();
    return local.find(b => b.slug === slug) || null;
  },

  async createPost(post: Omit<BlogPostItem, 'id' | 'created_at' | 'updated_at'>): Promise<BlogPostItem> {
    const newItem: BlogPostItem = {
      ...post,
      id: crypto.randomUUID ? crypto.randomUUID() : `b-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('blog_posts').insert([post]).select().single();
        if (!error && data) return data as BlogPostItem;
      } catch (e) {
        console.warn('Supabase createPost failed:', e);
      }
    }

    const local = getLocalBlogs();
    const updated = [newItem, ...local];
    saveLocalBlogs(updated);
    return newItem;
  },

  async updatePost(id: string, updates: Partial<BlogPostItem>): Promise<BlogPostItem> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('blog_posts').update(updates).eq('id', id).select().single();
        if (!error && data) return data as BlogPostItem;
      } catch (e) {
        console.warn('Supabase updatePost failed:', e);
      }
    }

    const local = getLocalBlogs();
    const index = local.findIndex(b => b.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates, updated_at: new Date().toISOString() };
      saveLocalBlogs(local);
      return local[index];
    }
    throw new Error('Blog post not found');
  },

  async deletePost(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('blog_posts').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase deletePost error:', e);
      }
    }

    const local = getLocalBlogs().filter(b => b.id !== id);
    saveLocalBlogs(local);
  },
};
