import { useEffect } from 'react';
import { useSettingsStore } from '../stores/settingsStore';

export const useTheme = () => {
  const store = useSettingsStore();
  useEffect(() => {
    document.documentElement.dataset.theme = store.theme;
  }, [store.theme]);
  return store;
};
