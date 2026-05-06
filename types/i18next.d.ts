/**
 * @file types/i18next.d.ts
 * @description Augments i18next types so that useTranslation() is type-safe:
 *              - t('key') autocompletes and errors on unknown keys
 *              - namespace is validated at compile time
 *
 * Uses the English translations as the canonical source of truth for keys.
 * All other languages must have the same keys (TypeScript will catch gaps).
 */

import type enCommon from '../locales/en/common';
import type enHome from '../locales/en/home';
import type enSettings from '../locales/en/settings';

declare module 'i18next' {
  interface CustomTypeOptions {
    /**
     * Default namespace — used when useTranslation() is called without a namespace argument.
     * Matches the defaultNS set in i18n.ts.
     */
    defaultNS: 'common';

    /**
     * Resources shape — keys are namespaces, values are translation objects.
     * TypeScript will enforce that t('key') only accepts valid keys for the
     * given namespace.
     */
    resources: {
      common: typeof enCommon;
      settings: typeof enSettings;
      home: typeof enHome;
    };
  }
}
