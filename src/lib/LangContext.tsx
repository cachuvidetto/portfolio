"use client";

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { translations, Locale } from "@/lib/translations";

type TranslationType = (typeof translations)[Locale];

interface LangContextType {
  locale: Locale;
  t: TranslationType;
  dir: "ltr" | "rtl";
  toggleLocale: () => void;
}

const LangContext = createContext<LangContextType | null>(null);

const STORAGE_KEY = "portfolio-locale";

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "ar") setLocale(stored);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next = prev === "en" ? "ar" : "en";
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const t = translations[locale];
  const dir = t.dir;

  return (
    <LangContext.Provider value={{ locale, t, dir, toggleLocale }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
