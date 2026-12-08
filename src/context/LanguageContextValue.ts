import { createContext } from 'react';
import type { Language, TranslationDictionary } from '../data/translations';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationDictionary;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
