import type { PromptTemplate, PromptVersion } from '../types/prompt';
import { promisify, runDb } from './database';
import { logOperation } from './logRepository';

export const getPrompts = () => runDb<PromptTemplate[]>('读取 Prompt', async (db) => promisify(db.transaction('prompts').objectStore('prompts').getAll()));

export const savePrompt = (prompt: PromptTemplate, action: 'CREATE' | 'UPDATE' = 'UPDATE') =>
  runDb('保存 Prompt', async (db) => {
    const tx = db.transaction('prompts', 'readwrite');
    await promisify(tx.objectStore('prompts').put(prompt));
    await logOperation(action, 'PromptTemplate', prompt.id, prompt);
  });

export const deletePrompt = (id: string) =>
  runDb('删除 Prompt', async (db) => {
    const tx = db.transaction('prompts', 'readwrite');
    await promisify(tx.objectStore('prompts').delete(id));
    await logOperation('DELETE', 'PromptTemplate', id, { id });
  });

export const savePromptVersion = (version: PromptVersion) =>
  runDb('保存 Prompt 版本', async (db) => {
    const tx = db.transaction('promptVersions', 'readwrite');
    await promisify(tx.objectStore('promptVersions').put(version));
  });

export const getPromptVersions = (promptId: string) =>
  runDb<PromptVersion[]>('读取版本历史', async (db) => {
    const all = await promisify<PromptVersion[]>(db.transaction('promptVersions').objectStore('promptVersions').getAll());
    return all.filter((item) => item.sourceId === promptId).sort((a, b) => b.version - a.version);
  });

export const importPrompts = (prompts: PromptTemplate[]) =>
  runDb('导入 Prompt', async (db) => {
    const tx = db.transaction('prompts', 'readwrite');
    await Promise.all(prompts.map((prompt) => promisify(tx.objectStore('prompts').put(prompt))));
  });
