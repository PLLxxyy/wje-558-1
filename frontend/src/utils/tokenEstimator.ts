export const estimateTokens = (text: string) => {
  const asciiWords = text.match(/[A-Za-z0-9_]+/g)?.length ?? 0;
  const cjkChars = text.match(/[\u4e00-\u9fa5]/g)?.length ?? 0;
  return Math.max(1, Math.ceil(asciiWords * 1.35 + cjkChars * 0.65 + text.length * 0.05));
};
