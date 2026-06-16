import { create } from 'zustand';
import type { Collection } from '../types/collection';
import { deleteCollection, getCollections, importCollections, saveCollection } from '../db/collectionRepository';
import { createId } from '../utils/id';
import { nowIso } from '../utils/date';

interface CollectionState {
  collections: Collection[];
  load: () => Promise<void>;
  createCollection: (draft: Pick<Collection, 'name' | 'description' | 'coverImage'>) => Promise<void>;
  updateCollection: (id: string, patch: Partial<Collection>) => Promise<void>;
  removeCollection: (id: string) => Promise<void>;
  exportData: () => Collection[];
  importData: (collections: Collection[]) => Promise<void>;
}

export const useCollectionStore = create<CollectionState>((set, get) => ({
  collections: [],
  load: async () => set({ collections: await getCollections() }),
  createCollection: async (draft) => {
    const timestamp = nowIso();
    const collection: Collection = { id: createId('collection'), promptIds: [], isPublic: false, createdAt: timestamp, updatedAt: timestamp, ...draft };
    await saveCollection(collection, 'CREATE');
    set({ collections: [collection, ...get().collections] });
  },
  updateCollection: async (id, patch) => {
    const next = get().collections.map((item) => (item.id === id ? { ...item, ...patch, updatedAt: nowIso() } : item));
    const changed = next.find((item) => item.id === id);
    if (changed) await saveCollection(changed, 'UPDATE');
    set({ collections: next });
  },
  removeCollection: async (id) => {
    await deleteCollection(id);
    set({ collections: get().collections.filter((item) => item.id !== id) });
  },
  exportData: () => get().collections,
  importData: async (collections) => {
    await importCollections(collections);
    set({ collections });
  },
}));
