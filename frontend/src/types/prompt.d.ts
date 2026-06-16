import { ModelType, PromptCategory } from '../constants/enums';
import type { Variable } from './variable';

export interface PromptTemplate {
  id: string;
  title: string;
  content: string;
  description: string;
  category: PromptCategory;
  tags: string[];
  variables: Variable[];
  model: ModelType;
  isPublic: boolean;
  version: number;
  parentId: string | null;
  likes: number;
  forks: number;
  createdAt: string;
  updatedAt: string;
}

export type PromptVersion = PromptTemplate & {
  sourceId: string;
};
