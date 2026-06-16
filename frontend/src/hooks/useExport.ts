import { toast } from 'sonner';
import { getOperationLogs, importOperationLogs } from '../db/logRepository';
import { useCollectionStore } from '../stores/collectionStore';
import { useExecutionStore } from '../stores/executionStore';
import { usePromptStore } from '../stores/promptStore';
import { useSettingsStore } from '../stores/settingsStore';
import { useVariableStore } from '../stores/variableStore';
import { validateImportPayload } from '../utils/schemaValidator';

export const useExport = () => {
  const exportAll = async () => {
    const data = {
      prompts: usePromptStore.getState().exportData(),
      variables: useVariableStore.getState().exportData(),
      executions: useExecutionStore.getState().exportData(),
      collections: useCollectionStore.getState().exportData(),
      settings: useSettingsStore.getState().exportData(),
      operationLogs: await getOperationLogs(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `promptvault-export-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importAll = async (file: File) => {
    const parsed = JSON.parse(await file.text());
    const validation = validateImportPayload(parsed);
    if (!validation.valid || !validation.data) {
      toast.error(validation.errors.join('\n'));
      return;
    }
    const data = validation.data;
    if (data.prompts) await usePromptStore.getState().importData(data.prompts as never);
    if (data.variables) await useVariableStore.getState().importData(data.variables as never);
    if (data.executions) await useExecutionStore.getState().importData(data.executions as never);
    if (data.collections) await useCollectionStore.getState().importData(data.collections as never);
    if (data.settings) useSettingsStore.getState().importData(data.settings as never);
    if (data.operationLogs) await importOperationLogs(data.operationLogs as never);
    toast.success('数据导入完成');
  };

  return { exportAll, importAll };
};
