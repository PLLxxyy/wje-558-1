import { Component, type ErrorInfo, type ReactNode, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Database, FolderKanban, History, Play, Settings, SquarePen } from 'lucide-react';
import { ThemeToggle } from './components/common/ThemeToggle';
import { useCollectionStore } from './stores/collectionStore';
import { useExecutionStore } from './stores/executionStore';
import { usePromptStore } from './stores/promptStore';
import { useVariableStore } from './stores/variableStore';
import { useTheme } from './hooks/useTheme';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info);
  }
  render() {
    if (this.state.hasError) {
      return <main className="error-page"><h1>页面渲染失败</h1><a href="/prompts">返回首页</a></main>;
    }
    return this.props.children;
  }
}

const nav = [
  { to: '/prompts', label: 'Prompts', icon: SquarePen },
  { to: '/execute', label: 'Playground', icon: Play },
  { to: '/collections', label: 'Collections', icon: FolderKanban },
  { to: '/history', label: 'History', icon: History },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function App() {
  useTheme();
  const navigate = useNavigate();
  useEffect(() => {
    void Promise.all([
      useVariableStore.getState().load(),
      usePromptStore.getState().load(),
      useExecutionStore.getState().load(),
      useCollectionStore.getState().load(),
    ]);
  }, []);

  return (
    <ErrorBoundary>
      <div className="shell">
        <aside className="sidebar">
          <button className="brand" onClick={() => navigate('/prompts')}><Database size={22} /> PromptVault</button>
          <nav>
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to}><Icon size={17} /> {label}</NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </aside>
        <Outlet />
      </div>
    </ErrorBoundary>
  );
}
