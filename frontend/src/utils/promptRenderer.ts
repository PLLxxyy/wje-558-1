export const extractVariableNames = (content: string) => {
  const matches = content.matchAll(/\{\{\s*([\w\u4e00-\u9fa5-]+)\s*\}\}/g);
  return Array.from(new Set(Array.from(matches, (match) => match[1])));
};

export const renderPrompt = (content: string, values: Record<string, unknown>) =>
  content.replace(/\{\{\s*([\w\u4e00-\u9fa5-]+)\s*\}\}/g, (_, key: string) => String(values[key] ?? ''));
