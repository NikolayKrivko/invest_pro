/**
 * @file useDevice.ts
 * @version 3.1.0
 */

import { FONT_SCALE, FONT_SIZES, SCALE, SPACING } from '@/constants/device';
import { useDeviceContext } from '@/contexts/DeviceProvider';
import { useFontSizeContext } from '@/contexts/FontSizeContext';
import type {
  DeviceInfo,
  DeviceType,
  FontSize,
  ResponsiveValue,
  SpacingSize,
} from '@/types/device.types';
import { useMemo } from 'react';

export const useDevice = (): DeviceInfo => useDeviceContext();

/** Single spacing token — use when you need just one value. */
export const useSpacing = (size: SpacingSize): number => {
  const { type } = useDeviceContext();
  return SPACING[type][size];
};

/**
 * Returns the full spacing map for the current device type.
 * Prefer this over multiple useSpacing() calls in the same component —
 * one useContext read instead of N.
 *
 * @example
 * const sp = useSpacingAll();
 * const style = { padding: sp.md, margin: sp.lg };
 */
export const useSpacingAll = (): Record<SpacingSize, number> => {
  const { type } = useDeviceContext();
  return SPACING[type]; // stable reference — SPACING is `as const`
};

/** Single font-size token — use when you need just one value. */
export const useFontSize = (size: FontSize): number => {
  const { type } = useDeviceContext();
  const { multiplier } = useFontSizeContext();
  return Math.round(FONT_SIZES[type][size] * FONT_SCALE.current * multiplier);
};

/**
 * Returns the full font-size map for the current device type, scaled by
 * the system font-scale factor and user font-size preference.
 * Prefer this over multiple useFontSize() calls in the same component.
 *
 * @example
 * const fs = useFontSizeAll();
 * const titleStyle = { fontSize: fs.xxl };
 */
export const useFontSizeAll = (): Record<FontSize, number> => {
  const { type } = useDeviceContext();
  const { multiplier } = useFontSizeContext();
  const scale = FONT_SCALE.current * multiplier;
  return useMemo(() => {
    const raw = FONT_SIZES[type];
    return {
      xs: Math.round(raw.xs * scale),
      sm: Math.round(raw.sm * scale),
      md: Math.round(raw.md * scale),
      lg: Math.round(raw.lg * scale),
      xl: Math.round(raw.xl * scale),
      xxl: Math.round(raw.xxl * scale),
    };
  }, [type, scale]);
};

export const useScaleSize = (
  base: number,
  custom?: Partial<Record<DeviceType, number>>
): number => {
  const { type } = useDeviceContext();
  const factor = custom?.[type] ?? SCALE[type];
  return Math.round(base * factor);
};

export const useResponsive = <T>(values: ResponsiveValue<T>): T => {
  const { type } = useDeviceContext();

  return useMemo(
    () => values[type] ?? values.default,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      type,
      values.default,
      values.small_phone,
      values.phone,
      values.foldable,
      values.tablet_small,
      values.tablet_large,
      values.desktop,
    ]
  );
};
