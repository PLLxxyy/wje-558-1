import { ModelType } from '../constants/enums';

export interface ExecutionLog {
  id: string;
  promptId: string;
  promptVersion: number;
  variables: Record<string, unknown>;
  model: ModelType;
  renderedPrompt: string;
  result: string;
  tokens: number;
  cost: number;
  rating: 1 | 2 | 3 | 4 | 5;
  createdAt: string;
}
