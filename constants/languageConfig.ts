/**
 * @file constants/languageConfig.ts
 * @description Runtime language configuration.
 *              LANGUAGE_OPTIONS is the single source of truth for the picker UI,
 *              native names and greetings — no duplication elsewhere.
 *              SUPPORTED_LANGUAGES drives device-locale detection validation.
 *
 * To add a language: add one entry to LANGUAGE_OPTIONS (SUPPORTED_LANGUAGES
 * is derived automatically).
 */

import type { LanguageCode, LanguageOption } from '../types/language.types';

// ==================== OPTIONS ====================

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ru', nativeName: 'Русский', greeting: 'Привет!' },
  { code: 'en', nativeName: 'English', greeting: 'Hello!' },
  { code: 'zh', nativeName: '中文', greeting: '你好！' },
];

// ==================== DERIVED ====================

/** All supported locale codes — derived from LANGUAGE_OPTIONS, no duplication. */
export const SUPPORTED_LANGUAGES: LanguageCode[] = LANGUAGE_OPTIONS.map((o) => o.code);

/** Native name lookup by code — derived from LANGUAGE_OPTIONS, no duplication. */
export const LANGUAGE_NATIVE_NAMES: Record<LanguageCode, string> = Object.fromEntries(
  LANGUAGE_OPTIONS.map((o) => [o.code, o.nativeName])
) as Record<LanguageCode, string>;

// ==================== DEFAULT ====================

export const DEFAULT_LANGUAGE: LanguageCode = 'en';
