import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Profile } from '../types';

export const authService = {
  async getSession() {
    if (isSupabaseConfigured) {
      try {
        const { data } = await supabase.auth.getSession();
        return data.session;
      } catch (e) {
        console.warn('Supabase getSession error:', e);
      }
    }
    return null;
  },

  async getUserProfile(userId: string): Promise<Profile | null> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
        if (!error && data) return data as Profile;
      } catch (e) {
        console.warn('Supabase getUserProfile error:', e);
      }
    }
    return null;
  },

  async signIn(email: string, password: string):Promise<{ success: boolean; user?: any; error?: string }> {
    // 1. Try real Supabase auth if configured
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          return { success: false, error: error.message };
        }
        if (data.user) {
          // Verify role from profiles
          const profile = await this.getUserProfile(data.user.id);
          const role = profile?.role || 'admin'; // If profile exists
          localStorage.setItem('gb_admin_email', data.user.email || email);
          localStorage.setItem('gb_admin_role', role);
          localStorage.setItem('gb_auth_token', data.session?.access_token || 'active');
          return { success: true, user: data.user };
        }
      } catch (e: any) {
        return { success: false, error: e.message || 'Authentication failed' };
      }
    }

    // 2. Admin authentication fallback
    const validUsernames = ['grambytesnexus.com', 'admin@grambytesnexus.com', 'admin@grambytes.com', 'admin'];
    const isUserValid = validUsernames.some(u => email.toLowerCase() === u.toLowerCase());
    const isPassValid = password === 'grambytes2026';

    if (isUserValid && isPassValid) {
      const mockUser = {
        id: 'usr_admin_default',
        email: email.includes('@') ? email : 'admin@grambytesnexus.in',
        full_name: 'GramBytes Super Admin',
        role: 'admin',
      };
      localStorage.setItem('gb_admin_email', mockUser.email);
      localStorage.setItem('gb_admin_role', 'admin');
      localStorage.setItem('gb_auth_token', 'mock_token_' + Date.now());
      return { success: true, user: mockUser };
    }

    return {
      success: false,
      error: 'Invalid credentials. Please verify your username and password.',
    };
  },

  async signOut() {
    if (isSupabaseConfigured) {
      try {
        await supabase.auth.signOut();
      } catch {}
    }
    localStorage.removeItem('gb_admin_email');
    localStorage.removeItem('gb_admin_role');
    localStorage.removeItem('gb_auth_token');
  },

  isAuthenticated(): boolean {
    return Boolean(localStorage.getItem('gb_auth_token'));
  },

  getCurrentAdminEmail(): string {
    return localStorage.getItem('gb_admin_email') || 'admin@grambytes.com';
  },

  getCurrentRole(): string {
    return localStorage.getItem('gb_admin_role') || 'admin';
  },
};
