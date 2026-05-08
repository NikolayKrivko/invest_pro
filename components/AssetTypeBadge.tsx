/**
 * @file AssetTypeBadge.tsx
 * @description Coloured pill badge that shows the asset type label.
 *              Background / text / border adapt to light / dark theme
 *              via isDarkTheme. Sizes adapt to device via
 *              useSpacingAll / useFontSizeAll.
 * @dependencies useTheme, useSpacingAll, useFontSizeAll
 */

import { useTheme } from '@/contexts/ThemeContext';
import { useFontSizeAll, useSpacingAll } from '@/hooks/useDevice';
import type { ThemeColors } from '@/types/theme.types';
import React, { memo, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AssetType } from '../store/types';

// ==================== LABELS ====================

const labels: Record<AssetType, string> = {
  stock: 'Акция',
  bond: 'Облигация',
  etf: 'ETF',
  futures: 'Фьючерс',
  currency: 'Валюта',
  other: 'Прочее',
};

// ==================== THEME COLOUR MAP ====================

/** Maps each asset type to an existing theme colour key — no new colours added. */
const typeToThemeKey: Record<AssetType, keyof ThemeColors> = {
  stock: 'iconInfoBg',
  bond: 'success',
  etf: 'accent',
  futures: 'iconWarningBg',
  currency: 'colorAmber',
  other: 'textSecondary',
};

/** Apply an alpha channel to a hex or rgba colour string. */
function withOpacity(color: string, opacity: number): string {
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    const alpha = Math.round(opacity * 255)
      .toString(16)
      .padStart(2, '0');
    return `#${hex}${alpha}`;
  }
  if (color.startsWith('rgba')) {
    return color.replace(/,\s*[\d.]+\)$/, `, ${opacity})`);
  }
  if (color.startsWith('rgb(')) {
    return color.replace(')', `, ${opacity})`).replace('rgb(', 'rgba(');
  }
  return color;
}

// ==================== PROPS ====================

interface Props {
  type: AssetType;
  small?: boolean;
}

// ==================== COMPONENT ====================

function AssetTypeBadge({ type, small = false }: Props) {
  const { theme } = useTheme();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();

  const baseColor = theme[typeToThemeKey[type]] as string;
  const bg = withOpacity(baseColor, 0.15);
  const border = withOpacity(baseColor, 0.3);

  const dynamicStyles = useMemo(
    () => ({
      badge: {
        paddingHorizontal: small ? sp.sm : sp.md,
        paddingVertical: sp.xs,
        backgroundColor: bg,
        borderColor: border,
      },
      label: {
        fontSize: small ? fs.xs : fs.sm,
        color: baseColor,
      },
    }),
    [small, sp, fs, bg, border, baseColor]
  );

  return (
    <View style={[styles.badge, dynamicStyles.badge]}>
      <Text style={[styles.label, dynamicStyles.label]}>{labels[type]}</Text>
    </View>
  );
}

export default memo(AssetTypeBadge);

// ==================== STYLES ====================

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 999,
  },
  label: {
    fontWeight: '500',
  },
});
