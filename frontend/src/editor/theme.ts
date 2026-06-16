import { ThemeType } from '../constants/enums';

export const getEditorTheme = (theme: ThemeType) => (theme === ThemeType.DARK ? 'vs-dark' : 'vs');
