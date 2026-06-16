import { useEffect, useState } from 'react';
import { Trash2, Upload, Download } from 'lucide-react';
import { ModelSelector } from '../components/common/ModelSelector';
import { ThemeToggle } from '../components/common/ThemeToggle';
import { ModelType } from '../constants/enums';
import { getOperationLogs } from '../db/logRepository';
import { useExport } from '../hooks/useExport';
import { useSettingsStore } from '../stores/settingsStore';
import type { OperationLog } from '../types/collection';

export const Settings = () => {
  const { defaultModel, setDefaultModel } = useSettingsStore();
  const { exportAll, importAll } = useExport();
  const [logs, setLogs] = useState<OperationLog[]>([]);
  useEffect(() => { void getOperationLogs().then(setLogs); }, []);
  const clearData = () => {
    indexedDB.deleteDatabase('PromptVaultDB');
    localStorage.removeItem('promptvault-settings');
    location.reload();
  };
  return (
    <main className="page">
      <header className="page-header"><div><p className="eyebrow">Local controls</p><h1>设置</h1></div></header>
      <section className="split">
        <div className="panel stack">
          <h2>偏好</h2>
          <div className="setting-line"><span>主题</span><ThemeToggle /></div>
          <ModelSelector value={defaultModel} onChange={(value) => setDefaultModel(value as ModelType)} />
        </div>
        <div className="panel stack">
          <h2>数据管理</h2>
          <button onClick={() => void exportAll()}><Download size={16} /> 导出全部数据</button>
          <label className="upload-button"><Upload size={16} /> 导入 JSON<input hidden type="file" accept="application/json" onChange={(event) => event.target.files?.[0] && void importAll(event.target.files[0])} /></label>
          <button className="danger" onClick={clearData}><Trash2 size={16} /> 清除本地数据</button>
        </div>
      </section>
      <section className="panel">
        <h2>操作日志</h2>
        <div className="log-table">{logs.slice(0, 50).map((log) => <code key={log.id}>{log.timestamp} · {log.action} · {log.entity}</code>)}</div>
      </section>
    </main>
  );
};
