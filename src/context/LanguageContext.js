import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { getLanguageLabel, getTranslation, normalizeLanguage, SUPPORTED_LANGUAGES } from '../services/i18n';

const STORAGE_KEY = '@soccer-life-language-v1';
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const deviceLocale = normalizeLanguage(Localization.getLocales?.()?.[0]?.languageTag || Localization.locale);
  const [language, setLanguageState] = useState(deviceLocale);
  const [loadingLanguage, setLoadingLanguage] = useState(true);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved && SUPPORTED_LANGUAGES.includes(saved) && active) {
          setLanguageState(saved);
        }
      } catch (error) {
        // Ignore storage failures and keep device locale.
      } finally {
        if (active) {
          setLoadingLanguage(false);
        }
      }
    }

    hydrate();

    return () => {
      active = false;
    };
  }, []);

  async function setLanguage(nextLanguage) {
    const normalized = SUPPORTED_LANGUAGES.includes(nextLanguage) ? nextLanguage : 'en';
    setLanguageState(normalized);

    try {
      await AsyncStorage.setItem(STORAGE_KEY, normalized);
    } catch (error) {
      // Non-blocking.
    }
  }

  const value = useMemo(
    () => ({
      language,
      loadingLanguage,
      setLanguage,
      languageLabel: getLanguageLabel(language),
      t: (key) => getTranslation(language, key),
      supportedLanguages: SUPPORTED_LANGUAGES,
    }),
    [language, loadingLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider.');
  }
  return context;
}
