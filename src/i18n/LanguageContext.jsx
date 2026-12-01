import React, { useState, useEffect, useMemo } from 'react';
import { LANGUAGES, uiTranslations } from './uiTranslations';
import { getLocalizedContent } from './contentTranslations';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'portfolio2026_lang';
const DEFAULT_LANG = 'en';

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && uiTranslations[saved]) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_LANG;
  });

  const setLang = (nextLang) => {
    if (!uiTranslations[nextLang]) return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
    document.documentElement.lang = meta.htmlLang;
    document.title = uiTranslations[lang]?.pageTitle || uiTranslations.en.pageTitle;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      languages: LANGUAGES,
      t: uiTranslations[lang] || uiTranslations.en,
      content: getLocalizedContent(lang)
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
