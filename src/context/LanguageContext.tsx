import { useEffect, useState } from 'react';
import { TRANSLATIONS, type Language } from '../data/translations';
import { LanguageContext, type LanguageContextValue } from './LanguageContextValue';

const LANGUAGE_STORAGE_KEY = 'portfolio-language';

function getStoredLanguage(): Language {
  if (typeof window === 'undefined') return 'id';
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return stored === 'en' || stored === 'id' ? stored : 'id';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(getStoredLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  const value: LanguageContextValue = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
