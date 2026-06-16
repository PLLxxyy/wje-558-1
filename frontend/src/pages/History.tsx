import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { ModelSelector } from '../components/common/ModelSelector';
import { TokenCounter } from '../components/common/TokenCounter';
import { ModelType } from '../constants/enums';
import { useExecution } from '../hooks/useExecution';
import { usePromptStore } from '../stores/promptStore';
import { formatDateTime } from '../utils/date';

export const History = () => {
  const { executions, stats } = useExecution();
  const prompts = usePromptStore((state) => state.prompts);
  const [model, setModel] = useState<ModelType | 'ALL'>('ALL');
  const [rating, setRating] = useState(1);
  const filtered = executions.filter((item) => (model === 'ALL' || item.model === model) && item.rating >= rating);
  return (
    <main className="page">
      <header className="page-header"><div><p className="eyebrow">Execution ledger</p><h1>执行历史</h1></div></header>
      <section className="stats">
        <div><strong>{stats.totalRuns}</strong><span>总执行</span></div>
        <div><strong>${stats.totalCost.toFixed(4)}</strong><span>总费用</span></div>
        <div><strong>{stats.averageRating.toFixed(1)}</strong><span>平均评分</span></div>
      </section>
      <section className="toolbar"><ModelSelector value={model} onChange={setModel} includeAll /><label className="field"><span>最低评分</span><input type="range" min="1" max="5" value={rating} onChange={(event) => setRating(Number(event.target.value))} /></label></section>
      {!filtered.length && <EmptyState title="暂无执行记录" />}
      <section className="log-list">{filtered.map((item) => {
        const prompt = prompts.find((candidate) => candidate.id === item.promptId);
        return <details className="panel" key={item.id}><summary><Link to={`/prompts/${item.promptId}`}>{prompt?.title ?? item.promptId}</Link><span>{formatDateTime(item.createdAt)}</span><TokenCounter tokens={item.tokens} model={item.model} /></summary><pre>{JSON.stringify(item.variables, null, 2)}</pre><pre>{item.renderedPrompt}</pre></details>;
      })}</section>
    </main>
  );
};
