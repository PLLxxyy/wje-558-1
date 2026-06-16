import { useMemo } from 'react';
import { ModelType, PromptCategory } from '../constants/enums';
import { usePromptStore } from '../stores/promptStore';

export const usePrompt = (filters?: { query?: string; category?: PromptCategory | 'ALL'; tags?: string[]; model?: ModelType | 'ALL' }) => {
  const store = usePromptStore();
  const filteredPrompts = useMemo(() => {
    const query = filters?.query?.trim().toLowerCase();
    return store.prompts.filter((prompt) => {
      const matchesQuery = !query || [prompt.title, prompt.description, prompt.tags.join(' ')].join(' ').toLowerCase().includes(query);
      const matchesCategory = !filters?.category || filters.category === 'ALL' || prompt.category === filters.category;
      const matchesModel = !filters?.model || filters.model === 'ALL' || prompt.model === filters.model;
      const matchesTags = !filters?.tags?.length || filters.tags.every((tag) => prompt.tags.includes(tag));
      return matchesQuery && matchesCategory && matchesModel && matchesTags;
    });
  }, [filters?.category, filters?.model, filters?.query, filters?.tags, store.prompts]);
  const allTags = useMemo(() => Array.from(new Set(store.prompts.flatMap((prompt) => prompt.tags))).sort(), [store.prompts]);
  return { ...store, filteredPrompts, allTags };
};
