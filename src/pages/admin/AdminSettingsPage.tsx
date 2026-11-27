import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { settingsService } from '../../services/settingsService';
import { activityService } from '../../services/activityService';
import { SiteSettings } from '../../types';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Save, CheckCircle2, Globe, Building2, Share2, Search } from 'lucide-react';

export const AdminSettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await settingsService.getSettings();
        setSettings(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleGeneralChange = (field: string, value: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      general: {
        ...(settings.general as any),
        [field]: value,
      },
    });
  };

  const handleSocialChange = (field: string, value: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      social: {
        ...(settings.social as any),
        [field]: value,
      },
    });
  };

  const handleSEOChange = (field: string, value: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      seo: {
        ...(settings.seo as any),
        [field]: value,
      },
    });
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      if (settings.general) await settingsService.updateSetting('general', settings.general);
      if (settings.social) await settingsService.updateSetting('social', settings.social);
      if (settings.seo) await settingsService.updateSetting('seo', settings.seo);

      await activityService.logAction('update_site_settings', 'settings');
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      alert('Failed to save settings: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return <LoadingSpinner size="lg" />;
  if (!settings) return null;

  return (
    <>
      <SEO title="System & Website Settings | GramBytes Nexus Admin" />
      <div className="space-y-6 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground tracking-tight">Website Settings</h1>
            <p className="text-xs text-muted-foreground">
              Configure global contact channels, headquarters address, social media links, and SEO defaults.
            </p>
          </div>
          <Button onClick={handleSaveAll} isLoading={isSaving} className="gap-2">
            <Save className="w-4 h-4" />
            <span>Save All Settings</span>
          </Button>
        </div>

        {saveSuccess && (
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>All site settings and metadata updated successfully!</span>
          </div>
        )}

        <form onSubmit={handleSaveAll} className="space-y-6">
          {/* General Company Information */}
          <Card className="p-6 bg-card border border-border space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border">
              <Building2 className="w-5 h-5 text-accent" />
              <h2 className="text-sm font-bold text-foreground uppercase tracking-wide">
                Company & Contact Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Company Legal Name</label>
                <input
                  type="text"
                  value={settings.general?.company_name || ''}
                  onChange={(e) => handleGeneralChange('company_name', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Brand Tagline</label>
                <input
                  type="text"
                  value={settings.general?.tagline || ''}
                  onChange={(e) => handleGeneralChange('tagline', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Corporate Phone</label>
                <input
                  type="text"
                  value={settings.general?.phone || ''}
                  onChange={(e) => handleGeneralChange('phone', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Primary Email</label>
                <input
                  type="email"
                  value={settings.general?.email || ''}
                  onChange={(e) => handleGeneralChange('email', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-foreground mb-1">Registered Address</label>
                <input
                  type="text"
                  value={settings.general?.address || ''}
                  onChange={(e) => handleGeneralChange('address', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Working Hours</label>
                <input
                  type="text"
                  value={settings.general?.working_hours || ''}
                  onChange={(e) => handleGeneralChange('working_hours', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>
            </div>
          </Card>

          {/* Social Profiles */}
          <Card className="p-6 bg-card border border-border space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border">
              <Share2 className="w-5 h-5 text-accent" />
              <h2 className="text-sm font-bold text-foreground uppercase tracking-wide">
                Social Profiles & Networks
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">LinkedIn URL</label>
                <input
                  type="url"
                  value={settings.social?.linkedin || ''}
                  onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                  placeholder="https://linkedin.com/company/grambytes-nexus"
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Twitter / X URL</label>
                <input
                  type="url"
                  value={settings.social?.twitter || ''}
                  onChange={(e) => handleSocialChange('twitter', e.target.value)}
                  placeholder="https://twitter.com/grambytes"
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">GitHub URL</label>
                <input
                  type="url"
                  value={settings.social?.github || ''}
                  onChange={(e) => handleSocialChange('github', e.target.value)}
                  placeholder="https://github.com/grambytes-nexus"
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Instagram URL</label>
                <input
                  type="url"
                  value={settings.social?.instagram || ''}
                  onChange={(e) => handleSocialChange('instagram', e.target.value)}
                  placeholder="https://instagram.com/grambytesnexus"
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>
            </div>
          </Card>

          {/* SEO Defaults */}
          <Card className="p-6 bg-card border border-border space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-border">
              <Search className="w-5 h-5 text-accent" />
              <h2 className="text-sm font-bold text-foreground uppercase tracking-wide">
                Global SEO & OpenGraph Defaults
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Default Meta Title</label>
                <input
                  type="text"
                  value={settings.seo?.meta_title || ''}
                  onChange={(e) => handleSEOChange('meta_title', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Default Meta Description</label>
                <textarea
                  rows={3}
                  value={settings.seo?.meta_description || ''}
                  onChange={(e) => handleSEOChange('meta_description', e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" isLoading={isSaving} size="lg" className="gap-2">
              <Save className="w-4 h-4" />
              <span>Save All Settings</span>
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};
