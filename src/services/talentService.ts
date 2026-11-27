import { initialTalentPrograms, TalentProgramItem } from './talentData';

const LOCAL_STORAGE_KEY = 'gb_talent_programs';

function getLocalPrograms(): TalentProgramItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return initialTalentPrograms;
}

function saveLocalPrograms(items: TalentProgramItem[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export const talentService = {
  async getAllPrograms(includeDrafts = false): Promise<TalentProgramItem[]> {
    const local = getLocalPrograms();
    return includeDrafts ? local : local.filter(p => p.status === 'published');
  },

  async getProgramBySlug(slug: string): Promise<TalentProgramItem | null> {
    const local = getLocalPrograms();
    return local.find(p => p.slug === slug) || null;
  },

  async createProgram(item: Omit<TalentProgramItem, 'id'>): Promise<TalentProgramItem> {
    const newItem: TalentProgramItem = {
      ...item,
      id: crypto.randomUUID ? crypto.randomUUID() : `tp-${Date.now()}`,
    };
    const local = getLocalPrograms();
    saveLocalPrograms([newItem, ...local]);
    return newItem;
  },

  async updateProgram(id: string, updates: Partial<TalentProgramItem>): Promise<TalentProgramItem> {
    const local = getLocalPrograms();
    const index = local.findIndex(p => p.id === id);
    if (index !== -1) {
      local[index] = { ...local[index], ...updates };
      saveLocalPrograms(local);
      return local[index];
    }
    throw new Error('Program not found');
  },

  async deleteProgram(id: string): Promise<void> {
    const local = getLocalPrograms().filter(p => p.id !== id);
    saveLocalPrograms(local);
  },
};
