import { useMemo } from 'react';
import { useExecutionStore } from '../stores/executionStore';

export const useExecution = () => {
  const store = useExecutionStore();
  const stats = useMemo(() => {
    const totalCost = store.executions.reduce((sum, item) => sum + item.cost, 0);
    const averageRating = store.executions.length ? store.executions.reduce((sum, item) => sum + item.rating, 0) / store.executions.length : 0;
    return { totalRuns: store.executions.length, totalCost, averageRating };
  }, [store.executions]);
  return { ...store, stats };
};
