import { Link } from 'react-router-dom';
import type { PromptTemplate } from '../../types/prompt';
import { MODEL_CONFIG } from '../../constants/models';
import { GitFork, Heart } from 'lucide-react';

export const PromptCard = ({ prompt, mode = 'grid' }: { prompt: PromptTemplate; mode?: 'grid' | 'list' }) => (
  <Link className={`prompt-card ${mode}`} to={`/prompts/${prompt.id}`}>
    <div>
      <div className="card-kicker">
        <span>{prompt.category}</span>
        <span>{MODEL_CONFIG[prompt.model].icon} {prompt.model}</span>
      </div>
      <h3>{prompt.title}</h3>
      <p>{prompt.description}</p>
    </div>
    <div className="tag-row">
      {prompt.tags.map((tag) => (
        <span className="tag" key={tag}>{tag}</span>
      ))}
    </div>
    <div className="card-meta">
      <span><Heart size={14} /> {prompt.likes}</span>
      <span><GitFork size={14} /> {prompt.forks}</span>
      <span>v{prompt.version}</span>
    </div>
  </Link>
);
