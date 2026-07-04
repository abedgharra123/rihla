import { createContext, useContext } from 'react';
import type { Surah } from './quran';
import type { UiLang, Strings } from '../i18n/strings';

export interface AppState {
  lang: string;
  setLang: (lang: string) => void;
  quran: Surah[] | null; // loaded data for the current language
  loadError: string;
  showTranslit: boolean;
  setShowTranslit: (v: boolean) => void;
  uiLang: UiLang;
  setUiLang: (lang: UiLang) => void;
  t: Strings;
}

export const AppContext = createContext<AppState>(null!);
export const useApp = () => useContext(AppContext);
