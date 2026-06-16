import { VariableType } from '../constants/enums';

export interface Variable {
  id: string;
  promptId: string;
  name: string;
  type: VariableType;
  defaultValue: string;
  options: string[];
  required: boolean;
  placeholder: string;
}
