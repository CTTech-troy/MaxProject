import React, { useEffect, useState, createContext, useContext } from 'react';
import type { Language, TranslationStrings } from '../data/translations';
import { translations } from '../data/translations';
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationStrings;
  hasSelectedLanguage: boolean;
  setHasSelectedLanguage: (val: boolean) => void;
}
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);
export function LanguageProvider({ children }: {children: React.ReactNode;}) {
  const [language, setLanguageState] = useState<Language>('en');
  const [hasSelectedLanguage, setHasSelectedLanguageState] = useState(false);
  useEffect(() => {
    const savedLang = localStorage.getItem('aura_language') as Language;
    const hasSelected =
    localStorage.getItem('aura_has_selected_lang') === 'true';
    if (savedLang && translations[savedLang]) {
      setLanguageState(savedLang);
    }
    if (hasSelected) {
      setHasSelectedLanguageState(true);
    }
  }, []);
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('aura_language', lang);
  };
  const setHasSelectedLanguage = (val: boolean) => {
    setHasSelectedLanguageState(val);
    localStorage.setItem('aura_has_selected_lang', String(val));
  };
  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        hasSelectedLanguage,
        setHasSelectedLanguage
      }}>
      
      {children}
    </LanguageContext.Provider>);

}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}