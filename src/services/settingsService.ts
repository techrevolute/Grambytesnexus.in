import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { SiteSettings } from '../types';
import { defaultSettings } from './fallbackData';

const LOCAL_STORAGE_KEY = 'gb_settings_cache';

function getLocalSettings(): SiteSettings {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.general?.email === 'contact@grambytes.com') {
        parsed.general.email = 'hr@grambytesnexus.in';
      }
      if (parsed.general?.phone === '+91 84916 29651') {
        parsed.general.phone = '+91 9404905336';
      }
      return parsed;
    }
  } catch {}
  return defaultSettings;
}

function saveLocalSettings(settings: SiteSettings) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(settings));
  } catch {}
}

export const settingsService = {
  async getSettings(): Promise<SiteSettings> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.from('site_settings').select('*');
        if (!error && data && data.length > 0) {
          const merged: Record<string, any> = { ...defaultSettings };
          data.forEach((row: any) => {
            merged[row.setting_key] = row.setting_value;
          });
          saveLocalSettings(merged as SiteSettings);
          return merged as SiteSettings;
        }
      } catch (e) {
        console.warn('Supabase settings fetch failed:', e);
      }
    }
    return getLocalSettings();
  },

  async updateSetting(key: 'general' | 'social' | 'seo', value: any): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('site_settings')
          .upsert({ setting_key: key, setting_value: value }, { onConflict: 'setting_key' });
      } catch (e) {
        console.warn('Supabase updateSetting failed:', e);
      }
    }

    const current = getLocalSettings();
    current[key] = value;
    saveLocalSettings(current);
  },
};
