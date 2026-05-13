import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { en } from './en';
import { it } from './it';

export type Lang = 'en' | 'it';
export type Translations = typeof en;

interface LangContextValue {
  lang: Lang;
  t: Translations;
  setLang: (l: Lang) => void;
}

const translations: Record<Lang, Translations> = { en, it };

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  t: en,
  setLang: () => {},
});

function detectLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'it' || param === 'en') return param;
  const stored = localStorage.getItem('zena_lang');
  if (stored === 'it' || stored === 'en') return stored as Lang;
  const browser = navigator.language?.slice(0, 2).toLowerCase();
  if (browser === 'it') return 'it';
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('zena_lang', l);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', l);
    window.history.replaceState({}, '', url.toString());
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useTranslation() {
  return useContext(LangContext);
}
