/**
 * @file useSettingsModal.ts
 * @description Aggregated hook for the Settings screen and its modals.
 *              Combines theme, language and font-size state.
 *              Translations via i18next useTranslation() — type-safe, no `any`.
 */

import { LANGUAGE_NATIVE_NAMES } from '@/constants/languageConfig';
import { useFontSizeContext } from '@/contexts/FontSizeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import type { FontSizeType, Language, Settings, Theme } from '@/types/settings.types';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

// Re-export types for consumers that imported from this file
export type { FontSizeType, Language, Settings, Theme } from '@/types/settings.types';

// ==================== HOOK ====================

export const useSettingsModal = () => {
  const { isDarkTheme, themeMode, setThemeMode } = useTheme();
  const { currentLanguage, setLanguage } = useLanguage();
  const { preference, setPreference } = useFontSizeContext();
  const { t } = useTranslation('settings');

  const settings: Settings = useMemo(
    () => ({
      theme: themeMode,
      language: currentLanguage,
      fontSize: preference,
    }),
    [themeMode, currentLanguage, preference]
  );

  const updateTheme = (newTheme: Theme) => setThemeMode(newTheme);

  const updateLanguage = (language: Language) => setLanguage(language);

  const setFontSize = (size: FontSizeType) => setPreference(size);

  return {
    settings,
    isDark: isDarkTheme,
    updateTheme,
    updateLanguage,
    setFontSize,
    t,
  };
};

/** Native name lookup — re-exported for direct use in settings UI. */
export const languageNames = LANGUAGE_NATIVE_NAMES;
