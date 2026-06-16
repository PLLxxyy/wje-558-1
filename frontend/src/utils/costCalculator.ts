import { MODEL_CONFIG } from '../constants/models';
import type { ModelType } from '../constants/enums';

export const calculateCost = (model: ModelType, tokens: number) =>
  Number(((tokens / 1000) * MODEL_CONFIG[model].ratePer1k).toFixed(4));
