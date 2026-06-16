import { Moon, Sun } from 'lucide-react';
import { ThemeType } from '../../constants/enums';
import { useTheme } from '../../hooks/useTheme';

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const dark = theme === ThemeType.DARK;
  return (
    <button className="icon-button" onClick={() => setTheme(dark ? ThemeType.LIGHT : ThemeType.DARK)} title="切换主题">
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};
