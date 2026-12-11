import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import enDict from './en.json';

export type Lang = 'en' | 'ar' | 'fr' | 'de' | 'nl';

export interface LanguageOption {
  code: Lang;
  shortLabel: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'ar', shortLabel: 'AR', nativeName: 'العربية' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch' },
  { code: 'nl', shortLabel: 'NL', nativeName: 'Nederlands' },
];

const INTL_LOCALES: Record<Lang, string> = {
  en: 'en-US',
  ar: 'ar-AE',
  fr: 'fr-FR',
  de: 'de-DE',
  nl: 'nl-NL',
};

export const getIntlLocale = (lang: Lang): string => INTL_LOCALES[lang] ?? 'en-US';

const STORAGE_KEY = 'adget-lang';

const dictionaries: Partial<Record<Lang, Record<string, string>>> = {
  en: enDict,
};

const dictionaryLoaders: Record<Exclude<Lang, 'en'>, () => Promise<Record<string, string>>> = {
  ar: () => import('./ar.json').then((mod) => mod.default),
  fr: () => import('./fr.json').then((mod) => mod.default),
  de: () => import('./de.json').then((mod) => mod.default),
  nl: () => import('./nl.json').then((mod) => mod.default),
};

const inFlightLoads: Partial<Record<Lang, Promise<void>>> = {};
let arabicFontsLoaded = false;

const loadArabicFonts = (): Promise<void> => {
  if (arabicFontsLoaded || typeof window === 'undefined') return Promise.resolve();
  arabicFontsLoaded = true;
  return import('./arabicFonts').then(() => undefined);
};

const loadLanguageDictionary = async (targetLang: Lang): Promise<void> => {
  if (targetLang === 'ar') {
    void loadArabicFonts();
  }
  if (targetLang === 'en' || dictionaries[targetLang]) return;
  const loader = dictionaryLoaders[targetLang];
  if (!loader) return;
  if (!inFlightLoads[targetLang]) {
    inFlightLoads[targetLang] = loader().then((dict) => {
      dictionaries[targetLang] = dict;
    });
  }
  await inFlightLoads[targetLang];
};

const isSupportedLang = (value: string | null | undefined): value is Lang =>
  value === 'en' || value === 'ar' || value === 'fr' || value === 'de' || value === 'nl';

const interpolate = (template: string, vars?: Record<string, string | number>): string => {
  if (!vars) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
  );
};

interface I18nContextValue {
  lang: Lang;
  setLang: (nextLang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

const readInitialClientLang = (): Lang => {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase().trim();
  if (isSupportedLang(queryLang)) {
    try {
      window.localStorage.setItem(STORAGE_KEY, queryLang);
    } catch {
      // Ignore storage access errors (private browsing / restricted context)
    }
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)?.toLowerCase().trim();
    if (isSupportedLang(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  return 'en';
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Always start in 'en' during SSR/initial hydration so prerendered HTML stays English without hydration mismatch.
  const [lang, setLangState] = useState<Lang>('en');
  const [dictVersion, setDictVersion] = useState(0);

  const activateLang = useCallback(async (nextLang: Lang) => {
    if (nextLang !== 'en' && !dictionaries[nextLang]) {
      await loadLanguageDictionary(nextLang);
      setDictVersion((v) => v + 1);
    } else if (nextLang === 'ar') {
      void loadArabicFonts();
    }
    setLangState(nextLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLang;
      document.documentElement.dir = nextLang === 'ar' ? 'rtl' : 'ltr';
    }
  }, []);

  useEffect(() => {
    const detected = readInitialClientLang();
    if (detected !== 'en') {
      void activateLang(detected);
    }
  }, [activateLang]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = useCallback(
    (nextLang: Lang) => {
      if (!isSupportedLang(nextLang)) return;
      try {
        window.localStorage.setItem(STORAGE_KEY, nextLang);
      } catch {
        // Ignore storage access errors
      }
      void activateLang(nextLang);
    },
    [activateLang]
  );

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const dict = dictionaries[lang] ?? enDict;
      const raw = dict[key] ?? enDict[key] ?? key;
      return interpolate(raw, vars);
    },
    // dictVersion triggers re-memoization once a lazily imported dictionary finishes loading
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang, dictVersion]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t,
    }),
    [lang, setLang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = (): I18nContextValue => {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      lang: 'en',
      setLang: () => {},
      t: (key: string, vars?: Record<string, string | number>) =>
        interpolate(enDict[key] ?? key, vars),
    };
  }
  return ctx;
};
