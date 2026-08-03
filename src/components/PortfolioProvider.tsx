"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { content, languages, type Language } from "@/data/profile";

type Theme = "dark" | "light";
type Dictionary = (typeof content)[Language];

type PortfolioContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  dict: Dictionary;
  isRtl: boolean;
};

const PortfolioContext = createContext<PortfolioContextValue | null>(null);
const DEFAULT_LANGUAGE: Language = "en";
const DEFAULT_THEME: Theme = "dark";
const LANGUAGE_STORAGE_KEY = "portfolio-language-v2";
const THEME_STORAGE_KEY = "portfolio-theme-v2";

function isLanguage(value: string | null): value is Language {
  return !!value && languages.includes(value as Language);
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedLanguage = params.get("lang");
    const requestedTheme = params.get("theme");
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    if (isLanguage(requestedLanguage)) {
      setLanguage(requestedLanguage);
    } else if (isLanguage(savedLanguage)) {
      setLanguage(savedLanguage);
    }

    if (requestedTheme === "dark" || requestedTheme === "light") {
      setTheme(requestedTheme);
    } else if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
  }, []);

  const dict: Dictionary = content[language];
  const isRtl = dict.dir === "rtl";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
    document.documentElement.dir = dict.dir;
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [dict.dir, language, theme]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      theme,
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
      dict,
      isRtl
    }),
    [dict, isRtl, language, theme]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }

  return context;
}
