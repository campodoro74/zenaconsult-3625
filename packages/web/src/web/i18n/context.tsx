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

const COOKIE_NAME = 'zena_lang';
const COOKIE_DAYS = 365;

function setCookie(value: Lang) {
  const expires = new Date();
  expires.setDate(expires.getDate() + COOKIE_DAYS);
  document.cookie = `${COOKIE_NAME}=${value}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

function getCookie(): Lang | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${COOKIE_NAME}=`));
  const val = match?.split('=')[1];
  if (val === 'it' || val === 'en') return val;
  return null;
}

function detectLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  // 1. URL param takes priority (lets us force a language via link)
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'it' || param === 'en') {
    setCookie(param);
    return param;
  }
  // 2. Cookie
  const cookie = getCookie();
  if (cookie) return cookie;
  // 3. localStorage fallback
  const stored = localStorage.getItem('zena_lang');
  if (stored === 'it' || stored === 'en') return stored as Lang;
  // 4. Browser language
  const browser = navigator.language?.slice(0, 2).toLowerCase();
  if (browser === 'it') return 'it';
  return 'en';
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  t: en,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  const setLang = (l: Lang) => {
    setLangState(l);
    setCookie(l);
    localStorage.setItem('zena_lang', l);
    // Remove lang param from URL so it doesn't conflict with future navigations
    const url = new URL(window.location.href);
    url.searchParams.delete('lang');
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
