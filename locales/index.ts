/**
 * @file locales/index.ts
 * @description Aggregated i18next resources.
 *              Each language is split into isolated namespaces:
 *                common   — shared UI labels (cancel, save, close …)
 *                settings — settings screen & modals
 *                home     — HomeScreen, PlanScreen, BookmarkScreen
 *
 * To add a new language (e.g. 'de'):
 *   1. Create locales/de/common.ts, settings.ts, home.ts
 *   2. Import them below and add { common, settings, home } entry
 *   3. Add 'de' to LanguageCode in types/language.types.ts
 *   4. Add an entry to LANGUAGE_OPTIONS in constants/languageConfig.ts
 */

import enCommon from './en/common';
import enHome from './en/home';
import enSettings from './en/settings';
import ruCommon from './ru/common';
import ruHome from './ru/home';
import ruSettings from './ru/settings';
import zhCommon from './zh/common';
import zhHome from './zh/home';
import zhSettings from './zh/settings';

// ==================== RESOURCES ====================
// Shape: { [languageCode]: { [namespace]: TranslationObject } }
// Never merge namespaces into a flat object — that breaks type-safety.

export const resources = {
  ru: {
    common: ruCommon,
    settings: ruSettings,
    home: ruHome,
  },
  en: {
    common: enCommon,
    settings: enSettings,
    home: enHome,
  },
  zh: {
    common: zhCommon,
    settings: zhSettings,
    home: zhHome,
  },
} as const;

// ==================== NAMESPACE TYPE ====================
// Derived from English (canonical source of truth for keys).

export type Namespace = keyof typeof resources.en;
