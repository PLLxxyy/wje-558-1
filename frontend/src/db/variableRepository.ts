import type { Variable } from '../types/variable';
import { promisify, runDb } from './database';
import { logOperation } from './logRepository';

export const getVariables = () => runDb<Variable[]>('读取变量', async (db) => promisify(db.transaction('variables').objectStore('variables').getAll()));

export const saveVariablesForPrompt = (promptId: string, variables: Variable[]) =>
  runDb('保存变量', async (db) => {
    const tx = db.transaction('variables', 'readwrite');
    const store = tx.objectStore('variables');
    const existing = await promisify<Variable[]>(store.getAll());
    await Promise.all(existing.filter((item) => item.promptId === promptId).map((item) => promisify(store.delete(item.id))));
    await Promise.all(variables.map((variable) => promisify(store.put(variable))));
    await logOperation('UPDATE', 'Variable', promptId, variables);
  });

export const importVariables = (variables: Variable[]) =>
  runDb('导入变量', async (db) => {
    const tx = db.transaction('variables', 'readwrite');
    await Promise.all(variables.map((variable) => promisify(tx.objectStore('variables').put(variable))));
  });
