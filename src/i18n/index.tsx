import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { ba } from "./ba";
import { en } from "./en";
import { ru, type Dict } from "./ru";

export type Lang = "ru" | "en" | "ba";
export const LANGS: { code: Lang; short: string; name: string }[] = [
  { code: "ru", short: "RU", name: "Русский" },
  { code: "en", short: "EN", name: "English" },
  { code: "ba", short: "БА", name: "Башҡортса" },
];

const DICTS: Record<Lang, Dict> = { ru, en, ba };
const STORAGE_KEY = "site_lang";

function isLang(value: string | null): value is Lang {
  return value === "ru" || value === "en" || value === "ba";
}

type I18n = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };
const I18nContext = createContext<I18n>({ lang: "ru", t: ru, setLang: () => {} });

export function I18nProvider({ children }: { children: ReactNode }) {
  // The server always renders Russian; the saved language is applied after hydration.
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {
      // Storage is unavailable: keep Russian.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still holds for this visit.
    }
  }, []);

  const value = useMemo(() => ({ lang, t: DICTS[lang], setLang }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  return useContext(I18nContext);
}
