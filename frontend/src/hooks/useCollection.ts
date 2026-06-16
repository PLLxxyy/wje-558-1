import { useCollectionStore } from '../stores/collectionStore';
import { usePromptStore } from '../stores/promptStore';

export const useCollection = () => {
  const store = useCollectionStore();
  const prompts = usePromptStore((state) => state.prompts);
  const exportCollection = (id: string) => {
    const collection = store.collections.find((item) => item.id === id);
    if (!collection) return null;
    return {
      collection,
      prompts: prompts.filter((prompt) => collection.promptIds.includes(prompt.id)),
    };
  };
  return { ...store, prompts, exportCollection };
};
