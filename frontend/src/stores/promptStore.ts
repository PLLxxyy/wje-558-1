import { create } from 'zustand';
import { DEFAULT_PROMPTS } from '../constants/default-prompts';
import { ModelType, PromptCategory } from '../constants/enums';
import type { PromptTemplate, PromptVersion } from '../types/prompt';
import { deletePrompt, getPrompts, getPromptVersions, importPrompts, savePrompt, savePromptVersion } from '../db/promptRepository';
import { createId } from '../utils/id';
import { nowIso } from '../utils/date';
import { useVariableStore } from './variableStore';

interface PromptState {
  prompts: PromptTemplate[];
  versions: PromptVersion[];
  load: () => Promise<void>;
  createPrompt: (draft?: Partial<PromptTemplate>) => Promise<PromptTemplate>;
  updatePrompt: (id: string, patch: Partial<PromptTemplate>) => Promise<void>;
  removePrompt: (id: string) => Promise<void>;
  forkPrompt: (id: string) => Promise<void>;
  loadVersions: (id: string) => Promise<void>;
  restoreVersion: (id: string, version: PromptVersion) => Promise<void>;
  exportData: () => PromptTemplate[];
  importData: (prompts: PromptTemplate[]) => Promise<void>;
}

export const usePromptStore = create<PromptState>((set, get) => ({
  prompts: [],
  versions: [],
  load: async () => {
    let prompts = await getPrompts();
    if (!prompts.length) {
      await Promise.all(DEFAULT_PROMPTS.map((prompt) => savePrompt(prompt, 'CREATE')));
      const variableStore = useVariableStore.getState();
      await variableStore.importData(DEFAULT_PROMPTS.flatMap((prompt) => prompt.variables));
      prompts = DEFAULT_PROMPTS;
    }
    set({ prompts });
  },
  createPrompt: async (draft) => {
    const timestamp = nowIso();
    const prompt: PromptTemplate = {
      id: createId('prompt'),
      title: draft?.title ?? '未命名 Prompt',
      content: draft?.content ?? '请基于 {{主题}} 输出结构化建议。',
      description: draft?.description ?? '新的模板草稿',
      category: draft?.category ?? PromptCategory.WRITING,
      tags: draft?.tags ?? ['草稿'],
      variables: [],
      model: draft?.model ?? ModelType.GENERAL,
      isPublic: false,
      version: 1,
      parentId: null,
      likes: 0,
      forks: 0,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    prompt.variables = await useVariableStore.getState().syncForPrompt(prompt.id, prompt.content, []);
    await savePrompt(prompt, 'CREATE');
    set({ prompts: [prompt, ...get().prompts] });
    return prompt;
  },
  updatePrompt: async (id, patch) => {
    const existing = get().prompts.find((prompt) => prompt.id === id);
    if (!existing) return;
    const archived: PromptVersion = { ...existing, id: createId('version'), sourceId: id };
    await savePromptVersion(archived);
    const variables = patch.content ? await useVariableStore.getState().syncForPrompt(id, patch.content, existing.variables) : existing.variables;
    const next = { ...existing, ...patch, variables, version: existing.version + 1, parentId: existing.id, updatedAt: nowIso() };
    await savePrompt(next, 'UPDATE');
    set({ prompts: get().prompts.map((prompt) => (prompt.id === id ? next : prompt)) });
  },
  removePrompt: async (id) => {
    await deletePrompt(id);
    set({ prompts: get().prompts.filter((prompt) => prompt.id !== id) });
  },
  forkPrompt: async (id) => {
    const source = get().prompts.find((prompt) => prompt.id === id);
    if (!source) return;
    await get().updatePrompt(id, { forks: source.forks + 1 });
    await get().createPrompt({ ...source, id: undefined, title: `${source.title} Fork`, parentId: source.id, isPublic: false, likes: 0, forks: 0 });
  },
  loadVersions: async (id) => set({ versions: await getPromptVersions(id) }),
  restoreVersion: async (id, version) => get().updatePrompt(id, { ...version, id, version: undefined }),
  exportData: () => get().prompts,
  importData: async (prompts) => {
    await importPrompts(prompts);
    set({ prompts });
  },
}));
