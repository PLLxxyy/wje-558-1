import { Navigate, createBrowserRouter } from 'react-router-dom';
import App from '../App';
import { Collections } from '../pages/Collections';
import { History } from '../pages/History';
import { Playground } from '../pages/Playground';
import { PromptEditor } from '../pages/PromptEditor';
import { PromptList } from '../pages/PromptList';
import { Settings } from '../pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/prompts" replace /> },
      { path: 'prompts', element: <PromptList /> },
      { path: 'prompts/:id', element: <PromptEditor /> },
      { path: 'execute', element: <Playground /> },
      { path: 'collections', element: <Collections /> },
      { path: 'history', element: <History /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
]);
