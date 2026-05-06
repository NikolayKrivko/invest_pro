/**
 * @file device.ts
 * @version 3.0.0
 */

import type { DeviceType, FontSize, SpacingSize } from '@/types/device.types';
import { PixelRatio, Platform } from 'react-native';

// ==================== PLATFORM ====================

export const IS_IOS = Platform.OS === 'ios';
export const IS_ANDROID = Platform.OS === 'android';
export const IS_WEB = Platform.OS === 'web';
export const IS_DESKTOP = ['web', 'macos', 'windows'].includes(Platform.OS);

// ==================== BREAKPOINTS ====================
// min = Math.min(width, height) — shortest side of the screen.
//
// small_phone : min < 375
// phone       : 375 ≤ min < 600
// foldable    : 600 ≤ min < 720  (unfolded width ~600-720 px)
// tablet_small: 720 ≤ min < 900
// tablet_large: 900 ≤ min < 1280
// desktop     : platform is web/macos/windows

export const BP = {
  SMALL_PHONE: 375,
  PHONE: 600,
  FOLDABLE_MAX: 720, // was 900 — same as TABLET_LARGE, caused misclassification
  TABLET_SMALL: 900,
  TABLET_LARGE: 1280,
  DESKTOP: 1280,
} as const;

// ==================== SPACING ====================

export const SPACING: Record<DeviceType, Record<SpacingSize, number>> = {
  small_phone: { xs: 3, sm: 6, md: 10, lg: 14, xl: 18, xxl: 22 },
  phone: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24 },
  foldable: { xs: 5, sm: 10, md: 14, lg: 20, xl: 26, xxl: 32 },
  tablet_small: { xs: 6, sm: 12, md: 16, lg: 24, xl: 32, xxl: 40 },
  tablet_large: { xs: 8, sm: 14, md: 20, lg: 28, xl: 36, xxl: 48 },
  desktop: { xs: 8, sm: 16, md: 24, lg: 32, xl: 48, xxl: 64 },
} as const;

// ==================== FONT SIZES ====================

export const FONT_SIZES: Record<DeviceType, Record<FontSize, number>> = {
  small_phone: { xs: 10, sm: 12, md: 14, lg: 16, xl: 19, xxl: 22 },
  phone: { xs: 11, sm: 13, md: 15, lg: 17, xl: 20, xxl: 24 },
  foldable: { xs: 12, sm: 14, md: 16, lg: 18, xl: 22, xxl: 26 },
  tablet_small: { xs: 13, sm: 15, md: 17, lg: 20, xl: 24, xxl: 28 },
  tablet_large: { xs: 14, sm: 16, md: 18, lg: 22, xl: 26, xxl: 30 },
  desktop: { xs: 12, sm: 14, md: 16, lg: 20, xl: 24, xxl: 32 },
} as const;

// ==================== SCALE FACTORS ====================

export const SCALE: Record<DeviceType, number> = {
  small_phone: 0.9,
  phone: 1.0,
  foldable: 1.2,
  tablet_small: 1.35,
  tablet_large: 1.6,
  desktop: 1.4,
} as const;

// ==================== FONT SCALE ====================

// Ограничения системного масштабирования (accessibility)
export const FONT_SCALE = {
  MIN: 0.85,
  MAX: 1.35,
  current: Math.min(Math.max(PixelRatio.getFontScale(), 0.85), 1.35),
} as const;
