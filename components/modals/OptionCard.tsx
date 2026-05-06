/**
 * @file OptionCard.tsx
 * @description Single selectable card inside an OptionGrid.
 *              Handles selected/default visual state (background, border, text colors,
 *              check-badge) in one place — no duplication across modals.
 * @dependencies useTheme, useSpacing, useFontSize
 * @created 2026-05-05
 */

import { useTheme } from '@/contexts/ThemeContext';
import { useFontSizeAll, useSpacingAll } from '@/hooks/useDevice';
import type { OptionCardProps } from '@/types/modal.types';
import { MotiView } from 'moti';
import React, { memo, useCallback, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// ==================== COMPONENT ====================

/**
 * OptionCard — one card in a horizontal option grid.
 *
 * Renders:
 *  - optional check-badge (top-right) when selected
 *  - icon slot (any ReactNode)
 *  - primary label
 *  - optional sublabel
 */
function OptionCard<TId extends string>({
  item,
  isSelected,
  onPress,
  minHeight,
}: OptionCardProps<TId>) {
  const { theme } = useTheme();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();

  const handlePress = useCallback(() => onPress(item.id), [onPress, item.id]);

  const dynamicStyles = useMemo(
    () => ({
      card: {
        minHeight,
        paddingVertical: sp.md,
        paddingHorizontal: sp.sm,
        borderRadius: sp.md,
      },
      iconWrapper: {
        height: sp.xxl,
        marginBottom: sp.sm,
      },
      label: {
        fontSize: fs.sm,
      },
      sublabel: {
        fontSize: fs.xs,
        marginTop: sp.xs,
      },
    }),
    [minHeight, sp, fs]
  );

  return (
    <MotiView
      animate={{
        scale: 1,
        backgroundColor: isSelected ? theme.selectedBg : theme.itemBg,
        borderColor: isSelected ? theme.accent : theme.itemBorder,
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 300, mass: 0.7 }}
      onTouchStart={() => {}}
      style={[styles.card, dynamicStyles.card]}
      accessibilityLabel={item.label}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
    >
      <MotiView
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 18, stiffness: 320, mass: 0.6 }}
        style={styles.inner}
        onTouchEnd={handlePress}
      >
        {/* Icon */}
        {item.icon !== undefined && (
          <View style={[styles.iconWrapper, dynamicStyles.iconWrapper]}>{item.icon}</View>
        )}

        {/* Label */}
        <Text
          style={[
            styles.label,
            dynamicStyles.label,
            { color: isSelected ? theme.selectedText : theme.textPrimary },
          ]}
        >
          {item.label}
        </Text>

        {/* Sublabel */}
        {item.sublabel !== undefined && (
          <Text
            style={[
              styles.sublabel,
              dynamicStyles.sublabel,
              { color: isSelected ? theme.selectedSublabel : theme.textSecondary },
            ]}
          >
            {item.sublabel}
          </Text>
        )}
      </MotiView>
    </MotiView>
  );
}

export default memo(OptionCard) as typeof OptionCard;

// ==================== STYLES ====================

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 2,
    overflow: 'hidden',
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  sublabel: {
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
