/**
 * @file device.types.ts
 * @version 3.0.0
 */

export type DeviceType =
  | 'small_phone' // < 375px
  | 'phone' // < 600px
  | 'foldable' // складной
  | 'tablet_small' // < 900px
  | 'tablet_large' // 900px+
  | 'desktop'; // 1280px+

export type Orientation = 'portrait' | 'landscape';
export type SpacingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
export type FontSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export interface DeviceInfo {
  // Тип
  readonly type: DeviceType;
  readonly isSmallPhone: boolean;
  readonly isPhone: boolean;
  readonly isFoldable: boolean;
  readonly isTablet: boolean;
  readonly isDesktop: boolean;
  // Ориентация
  readonly orientation: Orientation;
  readonly isPortrait: boolean;
  readonly isLandscape: boolean;
  // Экран
  readonly width: number;
  readonly height: number;
  // Платформа
  readonly isIOS: boolean;
  readonly isAndroid: boolean;
  readonly isWeb: boolean;
}

// default обязателен — остальные опциональны
export type ResponsiveValue<T> = {
  readonly default: T;
  readonly small_phone?: T;
  readonly phone?: T;
  readonly foldable?: T;
  readonly tablet_small?: T;
  readonly tablet_large?: T;
  readonly desktop?: T;
};
