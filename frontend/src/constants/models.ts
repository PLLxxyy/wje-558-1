import { ModelType } from './enums';

export const MODEL_CONFIG: Record<ModelType, { icon: string; ratePer1k: number; context: number; tone: string }> = {
  [ModelType.GPT4]: { icon: '◎', ratePer1k: 0.03, context: 128000, tone: '严谨推理' },
  [ModelType.CLAUDE]: { icon: '◇', ratePer1k: 0.024, context: 200000, tone: '长文写作' },
  [ModelType.GEMINI]: { icon: '✦', ratePer1k: 0.012, context: 1000000, tone: '多模态分析' },
  [ModelType.GENERAL]: { icon: '□', ratePer1k: 0.005, context: 32000, tone: '通用任务' },
};
