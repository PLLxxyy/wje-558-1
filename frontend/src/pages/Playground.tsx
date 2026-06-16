import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { ModelSelector } from '../components/common/ModelSelector';
import { TokenCounter } from '../components/common/TokenCounter';
import { VariableInput } from '../components/common/VariableInput';
import { useExecution } from '../hooks/useExecution';
import { useVariable } from '../hooks/useVariable';
import { usePromptStore } from '../stores/promptStore';
import { useSettingsStore } from '../stores/settingsStore';
import { estimateTokens } from '../utils/tokenEstimator';

export const Playground = () => {
  const prompts = usePromptStore((state) => state.prompts);
  const defaultModel = useSettingsStore((state) => state.defaultModel);
  const [promptId, setPromptId] = useState(prompts[0]?.id ?? '');
  const [model, setModel] = useState(defaultModel);
  const [values, setValues] = useState<Record<string, unknown>>({});
  const { runPrompt, executions, rate } = useExecution();
  const { validateValues } = useVariable();
  const prompt = prompts.find((item) => item.id === promptId) ?? prompts[0];
  const tokens = useMemo(() => estimateTokens(prompt?.content ?? ''), [prompt?.content]);
  const latest = executions[0];
  const errors = prompt ? validateValues(prompt.variables, values) : [];

  return (
    <main className="page">
      <header className="page-header"><div><p className="eyebrow">Prompt test bench</p><h1>Playground</h1></div></header>
      <section className="split">
        <div className="panel">
          <label className="field"><span>Prompt</span><select value={prompt?.id ?? ''} onChange={(event) => setPromptId(event.target.value)}>{prompts.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
          <ModelSelector value={model} onChange={(value) => setModel(value as typeof model)} />
          <TokenCounter tokens={tokens} model={model} />
          {prompt?.variables.map((variable) => <VariableInput key={variable.id} variable={variable} value={values[variable.name]} onChange={(value) => setValues({ ...values, [variable.name]: value })} />)}
          {errors.map((error) => <p className="error-text" key={error}>{error}</p>)}
          <button className="primary" disabled={!prompt || errors.length > 0} onClick={() => prompt && void runPrompt(prompt, values, model)}><Play size={16} /> 执行</button>
        </div>
        <div className="panel result-panel">
          <h2>执行结果</h2>
          {latest ? (
            <>
              <pre>{latest.renderedPrompt}</pre>
              <p>{latest.result}</p>
              <TokenCounter tokens={latest.tokens} model={latest.model} />
              <div className="stars">{[1, 2, 3, 4, 5].map((star) => <button key={star} onClick={() => void rate(latest.id, star as never)}>{star <= latest.rating ? '★' : '☆'}</button>)}</div>
            </>
          ) : <p className="muted">执行后将在这里看到渲染 Prompt、模拟结果和成本。</p>}
        </div>
      </section>
      <section className="panel history-strip">{executions.slice(0, 5).map((item) => <span key={item.id}>{item.model} · ${item.cost.toFixed(4)}</span>)}</section>
    </main>
  );
};
