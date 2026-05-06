/**
 * @file i18n.ts
 * @description i18next initialisation.
 *              Call initI18n() once at app startup (inside LanguageProvider)
 *              before rendering any component that uses useTranslation().
 *
 * Namespaces:
 *   common   — shared UI labels (cancel, save, close …)
 *   settings — settings screen & modals
 *   home     — HomeScreen, PlanScreen, BookmarkScreen
 *
 * To add a new language:
 *   1. Create locales/<code>/common.ts, settings.ts, home.ts
 *   2. Import and register in locales/index.ts → resources
 *   3. Add the code to LanguageCode in types/language.types.ts
 *   4. Add an entry to LANGUAGE_OPTIONS in constants/languageConfig.ts
 */

import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE } from './constants/languageConfig';
import { resources } from './locales';

// ==================== NAMESPACES ====================

const NAMESPACES = ['common', 'settings', 'home'] as const;
export type AppNamespace = (typeof NAMESPACES)[number];

// ==================== INIT ====================

/**
 * Initialise i18next with all bundled resources.
 * Pass `lng` to restore the user's saved preference before the first render.
 */
export const initI18n = (lng: string = DEFAULT_LANGUAGE): void => {
  if (i18next.isInitialized) {
    // Already initialised (hot reload / fast refresh) — just switch language
    // eslint-disable-next-line import/no-named-as-default-member
    void i18next.changeLanguage(lng);
    return;
  }

  // eslint-disable-next-line import/no-named-as-default-member
  void i18next.use(initReactI18next).init({
    resources,
    lng,
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: NAMESPACES,
    interpolation: {
      // React already escapes values — no need for i18next to escape again
      escapeValue: false,
    },
    debug: false,
  });
};

export default i18next;
