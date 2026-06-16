import { create } from 'zustand';
import { VariableType } from '../constants/enums';
import type { Variable } from '../types/variable';
import { createId } from '../utils/id';
import { extractVariableNames } from '../utils/promptRenderer';
import { getVariables, importVariables, saveVariablesForPrompt } from '../db/variableRepository';

interface VariableState {
  variables: Variable[];
  load: () => Promise<void>;
  syncForPrompt: (promptId: string, content: string, previous?: Variable[]) => Promise<Variable[]>;
  updateVariable: (id: string, patch: Partial<Variable>) => Promise<void>;
  exportData: () => Variable[];
  importData: (variables: Variable[]) => Promise<void>;
}

export const useVariableStore = create<VariableState>((set, get) => ({
  variables: [],
  load: async () => set({ variables: await getVariables() }),
  syncForPrompt: async (promptId, content, previous = get().variables.filter((item) => item.promptId === promptId)) => {
    const names = extractVariableNames(content);
    const next = names.map((name) => {
      const existing = previous.find((item) => item.name === name);
      return existing ?? {
        id: createId('var'),
        promptId,
        name,
        type: VariableType.TEXT,
        defaultValue: '',
        options: [],
        required: true,
        placeholder: `填写${name}`,
      };
    });
    await saveVariablesForPrompt(promptId, next);
    set({ variables: [...get().variables.filter((item) => item.promptId !== promptId), ...next] });
    return next;
  },
  updateVariable: async (id, patch) => {
    const next = get().variables.map((item) => (item.id === id ? { ...item, ...patch } : item));
    const promptId = next.find((item) => item.id === id)?.promptId;
    if (promptId) await saveVariablesForPrompt(promptId, next.filter((item) => item.promptId === promptId));
    set({ variables: next });
  },
  exportData: () => get().variables,
  importData: async (variables) => {
    await importVariables(variables);
    set({ variables });
  },
}));
