/**
 * @file OptionGrid.tsx
 * @description Horizontal grid of OptionCards with an optional footer slot.
 *              Used by ThemeModal, LanguageModal, FontSizeModal.
 * @dependencies OptionCard, useSpacing
 * @created 2026-05-05
 */

import { useSpacingAll } from '@/hooks/useDevice';
import type { OptionGridProps } from '@/types/modal.types';
import { MotiView } from 'moti';
import React, { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import OptionCard from './OptionCard';

// ==================== COMPONENT ====================

/**
 * OptionGrid — renders a row of OptionCards.
 * Accepts an optional `footer` node rendered below the grid
 * (e.g. the text-preview box in FontSizeModal).
 */
function OptionGrid<TId extends string>({
  items,
  selectedId,
  onSelect,
  footer,
}: OptionGridProps<TId>) {
  const sp = useSpacingAll();
  const gridGap = sp.sm + sp.xs;
  const itemMinHeight = sp.xxl * 4;

  const gridStyle = useMemo(() => ({ gap: gridGap }), [gridGap]);

  return (
    <View>
      <View style={[styles.grid, gridStyle]}>
        {items.map((item, index) => (
          <MotiView
            key={item.id}
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{
              type: 'spring',
              damping: 20,
              stiffness: 280,
              mass: 0.7,
              delay: index * 50,
            }}
            style={styles.cardWrapper}
          >
            <OptionCard
              item={item}
              isSelected={selectedId === item.id}
              onPress={onSelect}
              minHeight={itemMinHeight}
            />
          </MotiView>
        ))}
      </View>

      {footer !== undefined && footer}
    </View>
  );
}

export default memo(OptionGrid) as typeof OptionGrid;

// ==================== STYLES ====================

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
  },
  cardWrapper: {
    flex: 1,
  },
});
