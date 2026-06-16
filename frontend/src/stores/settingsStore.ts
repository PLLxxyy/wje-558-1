import { create } from 'zustand';
import { ModelType, ThemeType } from '../constants/enums';

export interface SettingsState {
  theme: ThemeType;
  defaultModel: ModelType;
  setTheme: (theme: ThemeType) => void;
  setDefaultModel: (model: ModelType) => void;
  exportData: () => Pick<SettingsState, 'theme' | 'defaultModel'>;
  importData: (settings: Partial<Pick<SettingsState, 'theme' | 'defaultModel'>>) => void;
}

const stored = localStorage.getItem('promptvault-settings');
const initial = stored ? JSON.parse(stored) : {};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  theme: initial.theme ?? ThemeType.LIGHT,
  defaultModel: initial.defaultModel ?? ModelType.GENERAL,
  setTheme: (theme) => {
    set({ theme });
    localStorage.setItem('promptvault-settings', JSON.stringify(get().exportData()));
  },
  setDefaultModel: (defaultModel) => {
    set({ defaultModel });
    localStorage.setItem('promptvault-settings', JSON.stringify(get().exportData()));
  },
  exportData: () => ({ theme: get().theme, defaultModel: get().defaultModel }),
  importData: (settings) => {
    set({ ...settings });
    localStorage.setItem('promptvault-settings', JSON.stringify(get().exportData()));
  },
}));
