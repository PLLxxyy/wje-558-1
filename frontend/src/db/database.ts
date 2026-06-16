import { toast } from 'sonner';

export const DB_NAME = 'PromptVaultDB';
export const DB_VERSION = 1;
export const STORES = ['prompts', 'promptVersions', 'variables', 'executions', 'collections', 'settings', 'operationLogs'] as const;
export type StoreName = (typeof STORES)[number];

let dbPromise: Promise<IDBDatabase> | null = null;

export const openDatabase = () => {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      STORES.forEach((store) => {
        if (!db.objectStoreNames.contains(store)) {
          db.createObjectStore(store, { keyPath: 'id' });
        }
      });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      toast.error('IndexedDB 初始化失败');
      reject(request.error);
    };
  });
  return dbPromise;
};

export const runDb = async <T>(label: string, task: (db: IDBDatabase) => Promise<T>) => {
  try {
    return await task(await openDatabase());
  } catch (error) {
    toast.error(`${label}失败`);
    throw error;
  }
};

export const promisify = <T = unknown>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
