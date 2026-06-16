import { VariableType } from '../constants/enums';
import { useVariableStore } from '../stores/variableStore';
import type { Variable } from '../types/variable';
import { extractVariableNames, renderPrompt } from '../utils/promptRenderer';

export const useVariable = () => {
  const store = useVariableStore();
  const validateValues = (variables: Variable[], values: Record<string, unknown>) => {
    const errors: string[] = [];
    variables.forEach((variable) => {
      const value = values[variable.name];
      if (variable.required && (value === undefined || value === '' || (Array.isArray(value) && !value.length))) {
        errors.push(`${variable.name} 为必填`);
      }
      if (variable.type === VariableType.NUMBER && value !== '' && Number.isNaN(Number(value))) {
        errors.push(`${variable.name} 必须是数字`);
      }
    });
    return errors;
  };
  return { ...store, extractVariableNames, renderPrompt, validateValues };
};
