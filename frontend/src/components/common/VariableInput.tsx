import { VariableType } from '../../constants/enums';
import type { Variable } from '../../types/variable';

interface Props {
  variable: Variable;
  value?: unknown;
  onChange: (value: unknown) => void;
  mode?: 'fill' | 'configure';
  onConfigChange?: (patch: Partial<Variable>) => void;
}

export const VariableInput = ({ variable, value, onChange, mode = 'fill', onConfigChange }: Props) => {
  if (mode === 'configure') {
    return (
      <div className="variable-box">
        <strong>{variable.name}</strong>
        <select value={variable.type} onChange={(event) => onConfigChange?.({ type: event.target.value as VariableType })}>
          {Object.values(VariableType).map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        <input value={variable.defaultValue} placeholder="默认值" onChange={(event) => onConfigChange?.({ defaultValue: event.target.value })} />
        <input value={variable.placeholder} placeholder="输入提示" onChange={(event) => onConfigChange?.({ placeholder: event.target.value })} />
        <input value={variable.options.join(',')} placeholder="选项，逗号分隔" onChange={(event) => onConfigChange?.({ options: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} />
        <label className="check-line"><input type="checkbox" checked={variable.required} onChange={(event) => onConfigChange?.({ required: event.target.checked })} /> 必填</label>
      </div>
    );
  }

  if (variable.type === VariableType.SELECT) {
    return (
      <label className="field">
        <span>{variable.name}</span>
        <select value={String(value ?? variable.defaultValue)} onChange={(event) => onChange(event.target.value)}>
          <option value="">选择</option>
          {variable.options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
    );
  }
  if (variable.type === VariableType.MULTI_SELECT) {
    const values = Array.isArray(value) ? value : [];
    return (
      <label className="field">
        <span>{variable.name}</span>
        <select multiple value={values as string[]} onChange={(event) => onChange(Array.from(event.target.selectedOptions, (item) => item.value))}>
          {variable.options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
    );
  }
  return (
    <label className="field">
      <span>{variable.name}</span>
      <input
        type={variable.type === VariableType.NUMBER ? 'number' : 'text'}
        value={String(value ?? variable.defaultValue)}
        placeholder={variable.placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
};
