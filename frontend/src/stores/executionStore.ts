import { create } from 'zustand';
import { ModelType } from '../constants/enums';
import type { ExecutionLog } from '../types/execution';
import type { PromptTemplate } from '../types/prompt';
import { getExecutions, importExecutions, saveExecution } from '../db/executionRepository';
import { calculateCost } from '../utils/costCalculator';
import { createId } from '../utils/id';
import { nowIso } from '../utils/date';
import { renderPrompt } from '../utils/promptRenderer';
import { estimateTokens } from '../utils/tokenEstimator';

interface ExecutionState {
  executions: ExecutionLog[];
  load: () => Promise<void>;
  runPrompt: (prompt: PromptTemplate, values: Record<string, unknown>, model: ModelType) => Promise<ExecutionLog>;
  rate: (id: string, rating: ExecutionLog['rating']) => Promise<void>;
  exportData: () => ExecutionLog[];
  importData: (executions: ExecutionLog[]) => Promise<void>;
}

export const useExecutionStore = create<ExecutionState>((set, get) => ({
  executions: [],
  load: async () => set({ executions: await getExecutions() }),
  runPrompt: async (prompt, values, model) => {
    const renderedPrompt = renderPrompt(prompt.content, values);
    const tokens = estimateTokens(renderedPrompt);
    const execution: ExecutionLog = {
      id: createId('exec'),
      promptId: prompt.id,
      promptVersion: prompt.version,
      variables: values,
      model,
      renderedPrompt,
      result: `模拟结果：已根据「${prompt.title}」生成 ${Math.max(2, Math.ceil(tokens / 40))} 条建议。重点关注输入变量、上下文完整性和可复用表达。`,
      tokens,
      cost: calculateCost(model, tokens),
      rating: 5,
      createdAt: nowIso(),
    };
    await saveExecution(execution);
    set({ executions: [execution, ...get().executions] });
    return execution;
  },
  rate: async (id, rating) => {
    const next = get().executions.map((item) => (item.id === id ? { ...item, rating } : item));
    const changed = next.find((item) => item.id === id);
    if (changed) await saveExecution(changed);
    set({ executions: next });
  },
  exportData: () => get().executions,
  importData: async (executions) => {
    await importExecutions(executions);
    set({ executions });
  },
}));
