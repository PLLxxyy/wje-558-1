import { ModelType } from '../../constants/enums';
import { MODEL_CONFIG } from '../../constants/models';
import { calculateCost } from '../../utils/costCalculator';

export const TokenCounter = ({ tokens, model }: { tokens: number; model: ModelType }) => (
  <div className="token-counter">
    <span>{tokens} tokens</span>
    <span>${calculateCost(model, tokens).toFixed(4)}</span>
    <span>{MODEL_CONFIG[model].context.toLocaleString()} ctx</span>
  </div>
);
