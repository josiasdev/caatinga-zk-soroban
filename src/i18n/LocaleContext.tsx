import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SUPPORTED_LOCALES, translations, type Locale, type TranslationSchema } from "./translations.js";

const STORAGE_KEY = "caatinga-zk-locale";

function isLocale(value: string | null): value is Locale {
  return SUPPORTED_LOCALES.some((item) => item.code === value);
}

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "en";
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors (e.g. private mode restrictions).
  }

  const browserLang = window.navigator.language.toLowerCase();
  if (browserLang.startsWith("pt")) {
    return "pt";
  }
  if (browserLang.startsWith("es")) {
    return "es";
  }
  return "en";
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationSchema;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(detectInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors.
    }
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: translations[locale],
    }),
    [locale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useI18n must be used within a LocaleProvider");
  }
  return context;
}
