import { createContext, useContext } from 'react';
import type { Surah } from './quran';

export interface AppState {
  lang: string;
  setLang: (lang: string) => void;
  quran: Surah[] | null; // loaded data for the current language
  loadError: string;
  showTranslit: boolean;
  setShowTranslit: (v: boolean) => void;
}

export const AppContext = createContext<AppState>(null!);
export const useApp = () => useContext(AppContext);
