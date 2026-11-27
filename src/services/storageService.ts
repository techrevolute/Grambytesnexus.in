import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface UploadOptions {
  bucket: 'public-assets' | 'project-images' | 'service-images' | 'team-images' | 'blog-images' | 'resumes';
  file: File;
  maxSizeMB?: number;
  allowedTypes?: string[];
}

export const storageService = {
  validateFile(file: File, maxSizeMB = 5, allowedTypes?: string[]) {
    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > maxSizeMB) {
      throw new Error(`File size (${sizeInMB.toFixed(2)} MB) exceeds limit of ${maxSizeMB} MB`);
    }

    if (allowedTypes && allowedTypes.length > 0) {
      const isAllowed = allowedTypes.some(type => {
        if (type.endsWith('/*')) {
          const prefix = type.replace('/*', '');
          return file.type.startsWith(prefix);
        }
        return file.type === type || file.name.toLowerCase().endsWith(type.toLowerCase());
      });

      if (!isAllowed) {
        throw new Error(`File type ${file.type || file.name} is not permitted. Allowed: ${allowedTypes.join(', ')}`);
      }
    }
  },

  async uploadFile({ bucket, file, maxSizeMB = 5, allowedTypes }: UploadOptions): Promise<{ path: string; url: string }> {
    this.validateFile(file, maxSizeMB, allowedTypes);

    const fileExt = file.name.split('.').pop() || 'bin';
    const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filePath = `${Date.now()}_${cleanFileName}`;

    if (isSupabaseConfigured) {
      try {
        const { error: uploadError } = await supabase.storage.from(bucket).upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

        if (uploadError) throw uploadError;

        if (bucket === 'resumes') {
          return { path: filePath, url: '' };
        }

        const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
        return { path: filePath, url: data.publicUrl };
      } catch (e: any) {
        console.warn(`Supabase storage upload error for bucket ${bucket}:`, e);
      }
    }

    // Local / offline simulation: create object URL
    const objectUrl = URL.createObjectURL(file);
    return {
      path: `local_${filePath}`,
      url: objectUrl,
    };
  },

  async getSecureResumeUrl(filePath: string): Promise<string> {
    if (filePath.startsWith('blob:') || filePath.startsWith('http')) {
      return filePath;
    }

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.storage.from('resumes').createSignedUrl(filePath, 3600); // 1 hour expiry
        if (!error && data?.signedUrl) {
          return data.signedUrl;
        }
      } catch (e) {
        console.warn('Failed to generate signed URL for resume:', e);
      }
    }

    return '#';
  },
};
