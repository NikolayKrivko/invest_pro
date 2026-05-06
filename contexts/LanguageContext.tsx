/**
 * @file contexts/LanguageContext.tsx
 * @description Language context — wraps i18next and exposes a clean API
 *              for reading / changing the current language.
 *
 *              On mount:
 *                1. Load persisted language from AsyncStorage
 *                2. Fall back to device locale (expo-localization)
 *                3. Fall back to DEFAULT_LANGUAGE ('en')
 *              Then call initI18n() so i18next is ready before first render.
 */

import * as Localization from 'expo-localization';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_OPTIONS,
  SUPPORTED_LANGUAGES,
} from '../constants/languageConfig';
import { initI18n } from '../i18n';
import type { LanguageCode, LanguageContextType } from '../types/language.types';
import { storage } from '../utils/storage';

// ==================== CONTEXT ====================

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// ==================== HELPERS ====================

/** Detect device locale and return it if supported, else DEFAULT_LANGUAGE. */
const detectDeviceLanguage = (): LanguageCode => {
  try {
    const locales = Localization.getLocales();
    if (locales.length > 0) {
      const code = locales[0].languageCode;
      if (code && SUPPORTED_LANGUAGES.includes(code as LanguageCode)) {
        return code as LanguageCode;
      }
    }
  } catch {
    // Silently fall through to default
  }
  return DEFAULT_LANGUAGE;
};

// ==================== PROVIDER ====================

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [isReady, setIsReady] = useState(false);

  // Load persisted preference → detect device → fall back to default
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const saved = await storage.getLanguage();
        const lng =
          saved && SUPPORTED_LANGUAGES.includes(saved as LanguageCode)
            ? (saved as LanguageCode)
            : detectDeviceLanguage();

        setCurrentLanguage(lng);
        initI18n(lng);
      } catch {
        initI18n(DEFAULT_LANGUAGE);
      } finally {
        setIsReady(true);
      }
    };

    void bootstrap();
  }, []);

  const setLanguage = useCallback(async (code: LanguageCode) => {
    try {
      setCurrentLanguage(code);
      await storage.setLanguage(code);
      // i18next.changeLanguage triggers re-render in all useTranslation() consumers
      const i18n = (await import('../i18n')).default;
      await i18n.changeLanguage(code);
    } catch (err) {
      console.error('[LanguageContext] Failed to change language:', err);
    }
  }, []);

  const value = useMemo<LanguageContextType>(
    () => ({
      currentLanguage,
      setLanguage,
      availableLanguages: LANGUAGE_OPTIONS,
    }),
    [currentLanguage, setLanguage]
  );

  // Don't render children until i18next is initialised —
  // prevents a flash of untranslated content
  if (!isReady) return null;

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// ==================== HOOK ====================

export const useLanguage = (): LanguageContextType => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within <LanguageProvider>');
  }
  return ctx;
};
