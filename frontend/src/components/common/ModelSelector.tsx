import { ModelType } from '../../constants/enums';
import { MODEL_CONFIG } from '../../constants/models';

interface Props {
  value: ModelType | 'ALL';
  onChange: (value: ModelType | 'ALL') => void;
  includeAll?: boolean;
}

export const ModelSelector = ({ value, onChange, includeAll = false }: Props) => (
  <label className="field">
    <span>模型</span>
    <select value={value} onChange={(event) => onChange(event.target.value as ModelType | 'ALL')}>
      {includeAll && <option value="ALL">全部模型</option>}
      {Object.values(ModelType).map((model) => (
        <option key={model} value={model}>
          {MODEL_CONFIG[model].icon} {model} · ${MODEL_CONFIG[model].ratePer1k}/1K
        </option>
      ))}
    </select>
  </label>
);
