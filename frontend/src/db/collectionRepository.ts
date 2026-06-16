import type { Collection } from '../types/collection';
import { promisify, runDb } from './database';
import { logOperation } from './logRepository';

export const getCollections = () => runDb<Collection[]>('读取集合', async (db) => promisify(db.transaction('collections').objectStore('collections').getAll()));

export const saveCollection = (collection: Collection, action: 'CREATE' | 'UPDATE' = 'UPDATE') =>
  runDb('保存集合', async (db) => {
    const tx = db.transaction('collections', 'readwrite');
    await promisify(tx.objectStore('collections').put(collection));
    await logOperation(action, 'Collection', collection.id, collection);
  });

export const deleteCollection = (id: string) =>
  runDb('删除集合', async (db) => {
    const tx = db.transaction('collections', 'readwrite');
    await promisify(tx.objectStore('collections').delete(id));
    await logOperation('DELETE', 'Collection', id, { id });
  });

export const importCollections = (collections: Collection[]) =>
  runDb('导入集合', async (db) => {
    const tx = db.transaction('collections', 'readwrite');
    await Promise.all(collections.map((collection) => promisify(tx.objectStore('collections').put(collection))));
  });
