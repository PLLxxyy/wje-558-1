export const variableTokenPattern = /\{\{\s*[\w\u4e00-\u9fa5-]+\s*\}\}/g;

export const highlightPromptVariables = (content: string) =>
  content.replace(variableTokenPattern, (match) => `<mark>${match}</mark>`);
