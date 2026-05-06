/**
 * @file constants/config.ts
 * @description Application configuration — support links, version, contacts.
 *              Single source of truth for all external URLs and app metadata.
 */

// ==================== APP CONFIG ====================

export const APP_CONFIG = {
  /** Support email for feedback and bug reports */
  supportEmail: 'support@example.com',
  /** PayPal donation link */
  paypalUrl: 'https://paypal.me/example',
  /** Contact us URL (social network / community) */
  contactUrl: 'https://vk.ru',
  /** App version displayed in footer */
  version: '1.0.0',
  /** Company / developer name */
  developer: 'AppStudio Inc.',
} as const;
