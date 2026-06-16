import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Share2, GitFork } from 'lucide-react';
import { ModelSelector } from '../components/common/ModelSelector';
import { VariableInput } from '../components/common/VariableInput';
import { ModelType, PromptCategory } from '../constants/enums';
import { highlightPromptVariables } from '../editor/promptLanguage';
import { getEditorTheme } from '../editor/theme';
import { usePromptStore } from '../stores/promptStore';
import { useSettingsStore } from '../stores/settingsStore';
import { useVariableStore } from '../stores/variableStore';

export const PromptEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { prompts, versions, updatePrompt, forkPrompt, loadVersions, restoreVersion } = usePromptStore();
  const { updateVariable } = useVariableStore();
  const theme = useSettingsStore((state) => state.theme);
  const prompt = prompts.find((item) => item.id === id);
  const [draft, setDraft] = useState(prompt);

  useEffect(() => {
    setDraft(prompt);
    if (id) void loadVersions(id);
  }, [id, prompt, loadVersions]);

  const highlighted = useMemo(() => highlightPromptVariables(draft?.content ?? ''), [draft?.content]);
  if (!draft || !id) return <main className="page"><h1>Prompt 不存在</h1></main>;

  const save = async () => {
    await updatePrompt(id, draft);
    await loadVersions(id);
  };

  return (
    <main className="page editor-page">
      <header className="page-header">
        <div><p className="eyebrow">Editor · {getEditorTheme(theme)}</p><input className="title-input" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></div>
        <div className="action-row">
          <button onClick={() => void forkPrompt(id)}><GitFork size={16} /> Fork</button>
          <button onClick={() => setDraft({ ...draft, isPublic: !draft.isPublic })}><Share2 size={16} /> {draft.isPublic ? '取消分享' : '分享'}</button>
          <button className="primary" onClick={save}><Save size={16} /> 保存 v{draft.version + 1}</button>
        </div>
      </header>
      <section className="editor-grid">
        <div className="panel editor-panel">
          <div className="form-grid">
            <textarea className="prompt-editor" value={draft.content} onChange={(event) => setDraft({ ...draft, content: event.target.value })} />
            <div className="highlight-preview" dangerouslySetInnerHTML={{ __html: highlighted }} />
          </div>
          <input value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="描述" />
          <div className="form-row">
            <select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value as PromptCategory })}>{Object.values(PromptCategory).map((item) => <option key={item}>{item}</option>)}</select>
            <ModelSelector value={draft.model} onChange={(model) => setDraft({ ...draft, model: model as ModelType })} />
            <input value={draft.tags.join(',')} onChange={(event) => setDraft({ ...draft, tags: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} placeholder="标签，逗号分隔" />
          </div>
        </div>
        <aside className="panel variable-panel">
          <h2>变量配置</h2>
          {draft.variables.map((variable) => (
            <VariableInput key={variable.id} variable={variable} mode="configure" value="" onChange={() => undefined} onConfigChange={(patch) => {
              void updateVariable(variable.id, patch);
              setDraft({ ...draft, variables: draft.variables.map((item) => item.id === variable.id ? { ...item, ...patch } : item) });
            }} />
          ))}
        </aside>
      </section>
      <section className="panel timeline">
        <h2>版本历史</h2>
        {versions.map((version) => <button key={version.id} onClick={() => void restoreVersion(id, version)}>恢复 v{version.version} · {version.updatedAt.slice(0, 10)}</button>)}
      </section>
    </main>
  );
};
