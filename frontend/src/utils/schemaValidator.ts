export interface ImportPayload {
  prompts?: unknown[];
  variables?: unknown[];
  executions?: unknown[];
  collections?: unknown[];
  settings?: unknown;
  operationLogs?: unknown[];
}

export const validateImportPayload = (value: unknown): { valid: boolean; errors: string[]; data?: ImportPayload } => {
  const errors: string[] = [];
  if (!value || typeof value !== 'object') {
    return { valid: false, errors: ['导入内容不是 JSON 对象'] };
  }
  const data = value as ImportPayload;
  ['prompts', 'variables', 'executions', 'collections', 'operationLogs'].forEach((key) => {
    const item = data[key as keyof ImportPayload];
    if (item !== undefined && !Array.isArray(item)) {
      errors.push(`${key} 必须是数组`);
    }
  });
  if (Array.isArray(data.prompts)) {
    data.prompts.forEach((prompt, index) => {
      if (!prompt || typeof prompt !== 'object' || !('id' in prompt) || !('title' in prompt)) {
        errors.push(`prompts[${index}] 缺少 id 或 title`);
      }
    });
  }
  return { valid: errors.length === 0, errors, data };
};
