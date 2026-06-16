import { useState } from 'react';
import { LayoutGrid, List, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { ModelSelector } from '../components/common/ModelSelector';
import { PromptCard } from '../components/common/PromptCard';
import { StatsDashboard } from '../components/common/StatsDashboard';
import { ModelType, PromptCategory } from '../constants/enums';
import { usePrompt } from '../hooks/usePrompt';

export const PromptList = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<PromptCategory | 'ALL'>('ALL');
  const [model, setModel] = useState<ModelType | 'ALL'>('ALL');
  const [tags, setTags] = useState<string[]>([]);
  const [mode, setMode] = useState<'grid' | 'list'>('grid');
  const { filteredPrompts, allTags, createPrompt } = usePrompt({ query, category, tags, model });
  const navigate = useNavigate();
  const create = async () => navigate(`/prompts/${(await createPrompt()).id}`);

  return (
    <main className="page">
      <header className="page-header">
        <div><p className="eyebrow">Local prompt workspace</p><h1>Prompt 模板库</h1></div>
        <button className="primary" onClick={create}><Plus size={16} /> 新建 Prompt</button>
      </header>
      <StatsDashboard />
      <section className="toolbar">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索标题、描述、标签" />
        <select value={category} onChange={(event) => setCategory(event.target.value as PromptCategory | 'ALL')}>
          <option value="ALL">全部分类</option>
          {Object.values(PromptCategory).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <ModelSelector value={model} onChange={setModel} includeAll />
        <button className="icon-button" onClick={() => setMode(mode === 'grid' ? 'list' : 'grid')} title="切换视图">{mode === 'grid' ? <List /> : <LayoutGrid />}</button>
      </section>
      <div className="tag-row">{allTags.map((tag) => <button key={tag} className={tags.includes(tag) ? 'tag active' : 'tag'} onClick={() => setTags(tags.includes(tag) ? tags.filter((item) => item !== tag) : [...tags, tag])}>{tag}</button>)}</div>
      {filteredPrompts.length ? <section className={`prompt-layout ${mode}`}>{filteredPrompts.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} mode={mode} />)}</section> : <EmptyState title="没有匹配的 Prompt" />}
    </main>
  );
};
