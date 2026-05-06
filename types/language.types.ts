/**
 * @file types/language.types.ts
 * @description Language-related types for the app.
 *              LanguageCode is the single source of truth for supported locales.
 *
 * To add a language:
 *   1. Extend LanguageCode below
 *   2. Create locales/<code>/common.ts, settings.ts, home.ts
 *   3. Register in locales/index.ts → resources
 *   4. Add entry to LANGUAGE_OPTIONS in constants/languageConfig.ts
 */

// ==================== LANGUAGE CODE ====================

/**
 * Supported locale codes (BCP-47).
 *
 * Active  : ru | en | zh
 * Planned : ar | es | de | fr | pt | ko  (add here once translations are ready)
 */
export type LanguageCode = 'ru' | 'en' | 'zh';

// ==================== LANGUAGE OPTION ====================

/** One entry in the language-picker list. */
export interface LanguageOption {
  /** BCP-47 language code */
  code: LanguageCode;
  /** Language name written in that language */
  nativeName: string;
  /** Short greeting shown as sublabel in the picker card */
  greeting: string;
}

// ==================== CONTEXT ====================

export interface LanguageContextType {
  /** Currently active language code */
  currentLanguage: LanguageCode;
  /** Change the active language and persist it to storage */
  setLanguage: (code: LanguageCode) => Promise<void>;
  /** All languages available for selection */
  availableLanguages: LanguageOption[];
}
