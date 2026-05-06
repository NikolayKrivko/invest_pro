/**
 * @file types/settings.types.ts
 * @description Types for the Settings screen components and hooks.
 * @created 2026-05-05
 */

import type { FontSizePreference } from './fontSize.types';
import type { LanguageCode } from './language.types';
import type { ThemeMode } from './theme.types';

// ==================== SETTINGS STATE ====================

export type Theme = ThemeMode;
export type Language = LanguageCode;
export type FontSizeType = FontSizePreference;

export interface Settings {
  theme: Theme;
  language: Language;
  fontSize: FontSizeType;
}

// ==================== SETTINGS ITEM ====================

export interface SettingsItemProps {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value?: string;
  toggle?: boolean;
  toggleValue?: boolean;
  onToggle?: () => void;
  onPress?: () => void;
  showChevron?: boolean;
  isLast?: boolean;
}

// ==================== SETTINGS GROUP ====================

export interface SettingsGroupProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

// ==================== TOGGLE ====================

export interface ToggleProps {
  enabled: boolean;
  onToggle: () => void;
}
