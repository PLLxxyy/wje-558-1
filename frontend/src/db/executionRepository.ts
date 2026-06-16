import type { ExecutionLog } from '../types/execution';
import { promisify, runDb } from './database';
import { logOperation } from './logRepository';

export const getExecutions = () => runDb<ExecutionLog[]>('读取执行记录', async (db) => promisify(db.transaction('executions').objectStore('executions').getAll()));

export const saveExecution = (execution: ExecutionLog) =>
  runDb('保存执行记录', async (db) => {
    const tx = db.transaction('executions', 'readwrite');
    await promisify(tx.objectStore('executions').put(execution));
    await logOperation('CREATE', 'ExecutionLog', execution.id, execution);
  });

export const importExecutions = (executions: ExecutionLog[]) =>
  runDb('导入执行记录', async (db) => {
    const tx = db.transaction('executions', 'readwrite');
    await Promise.all(executions.map((execution) => promisify(tx.objectStore('executions').put(execution))));
  });
