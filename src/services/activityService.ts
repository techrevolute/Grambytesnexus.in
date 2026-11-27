import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ActivityLog } from '../types';

const LOCAL_STORAGE_KEY = 'gb_activity_logs';

function getLocalLogs(): ActivityLog[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveLocalLogs(logs: ActivityLog[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(logs.slice(0, 100)));
  } catch {}
}

export const activityService = {
  async getRecentLogs(limit = 20): Promise<ActivityLog[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('activity_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(limit);

        if (!error && data) {
          saveLocalLogs(data as ActivityLog[]);
          return data as ActivityLog[];
        }
      } catch (e) {
        console.warn('Supabase activity logs fetch failed:', e);
      }
    }
    return getLocalLogs().slice(0, limit);
  },

  async logAction(action: string, entity_type: string, entity_id?: string, metadata?: Record<string, any>): Promise<void> {
    const newLog: ActivityLog = {
      id: crypto.randomUUID ? crypto.randomUUID() : `log-${Date.now()}`,
      action,
      entity_type,
      entity_id,
      metadata,
      admin_email: localStorage.getItem('gb_admin_email') || 'admin@grambytes.com',
      created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured) {
      try {
        await supabase.from('activity_logs').insert([{
          action,
          entity_type,
          entity_id,
          metadata,
          admin_email: newLog.admin_email,
        }]);
      } catch (e) {
        console.warn('Supabase logAction failed:', e);
      }
    }

    const current = getLocalLogs();
    saveLocalLogs([newLog, ...current]);
  },
};
