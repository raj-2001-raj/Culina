'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Language, getTranslation, Translations } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: getTranslation('en'),
});

function detectLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang') as Language | null;
  const validLangs: Language[] = ['en', 'it', 'fr', 'es', 'de', 'pt'];
  if (urlLang && validLangs.includes(urlLang)) return urlLang;
  const stored = localStorage.getItem('culina_lang') as Language | null;
  if (stored && validLangs.includes(stored)) return stored;
  const browserLang = navigator.language.slice(0, 2) as Language;
  if (validLangs.includes(browserLang)) return browserLang;
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const detected = detectLanguage();
    setLanguageState(detected);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('culina_lang', lang);
    const url = new URL(window.location.href);
    if (lang === 'en') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', lang);
    }
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: getTranslation(language) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
