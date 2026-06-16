import type { OperationLog } from '../types/collection';
import { createId } from '../utils/id';
import { nowIso } from '../utils/date';
import { promisify, runDb } from './database';

export const logOperation = (action: OperationLog['action'], entity: string, entityId: string, snapshot: unknown) =>
  runDb('写入操作日志', async (db) => {
    const tx = db.transaction('operationLogs', 'readwrite');
    const log: OperationLog = { id: createId('log'), action, entity, entityId, timestamp: nowIso(), snapshot };
    await promisify(tx.objectStore('operationLogs').put(log));
  });

export const getOperationLogs = () =>
  runDb<OperationLog[]>('读取操作日志', async (db) => promisify(db.transaction('operationLogs').objectStore('operationLogs').getAll()));

export const importOperationLogs = (logs: OperationLog[]) =>
  runDb('导入操作日志', async (db) => {
    const tx = db.transaction('operationLogs', 'readwrite');
    await Promise.all(logs.map((log) => promisify(tx.objectStore('operationLogs').put(log))));
  });
