import { useState } from 'react';
import { Download, Plus } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { PromptCard } from '../components/common/PromptCard';
import { useCollection } from '../hooks/useCollection';

export const Collections = () => {
  const { collections, prompts, createCollection, updateCollection, exportCollection } = useCollection();
  const [name, setName] = useState('');
  const download = (id: string) => {
    const data = exportCollection(id);
    if (!data) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${data.collection.name}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <main className="page">
      <header className="page-header"><div><p className="eyebrow">Grouped exports</p><h1>集合管理</h1></div></header>
      <section className="toolbar"><input value={name} onChange={(event) => setName(event.target.value)} placeholder="集合名称" /><button className="primary" onClick={() => { void createCollection({ name: name || '新集合', description: '本地 Prompt 集合', coverImage: '' }); setName(''); }}><Plus size={16} /> 创建集合</button></section>
      {!collections.length && <EmptyState title="还没有集合" />}
      <section className="collection-grid">
        {collections.map((collection) => {
          const selected = prompts.filter((prompt) => collection.promptIds.includes(prompt.id));
          return (
            <article className="panel collection-card" key={collection.id}>
              <header><h2>{collection.name}</h2><button onClick={() => download(collection.id)}><Download size={15} /> 导出</button></header>
              <p>{collection.description}</p>
              <select multiple value={collection.promptIds} onChange={(event) => void updateCollection(collection.id, { promptIds: Array.from(event.target.selectedOptions, (item) => item.value) })}>{prompts.map((prompt) => <option key={prompt.id} value={prompt.id}>{prompt.title}</option>)}</select>
              <div className="mini-list">{selected.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} mode="list" />)}</div>
            </article>
          );
        })}
      </section>
    </main>
  );
};
