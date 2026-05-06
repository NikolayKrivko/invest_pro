/**
 * @file FontSizeModal.tsx
 * @description Modal for selecting the text font size (small / medium / large).
 *              All chrome is handled by ModalShell.
 *              Renders a live text-preview below the grid via OptionGrid's `footer` slot.
 * @dependencies ModalShell, OptionGrid, useTheme, useSettingsModal
 * @created 2026-05-05
 */

import { useTheme } from '@/contexts/ThemeContext';
import { useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import type { BaseModalProps, OptionItem } from '@/types/modal.types';
import { Type } from 'lucide-react-native';
import React, { memo, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSettingsModal, type FontSizeType } from '../settings/useSettingsModal';
import ModalShell from './ModalShell';
import OptionGrid from './OptionGrid';

// ==================== COMPONENT ====================

const FontSizeModal = memo<BaseModalProps>(({ isOpen, onClose }) => {
  const { settings, setFontSize, t } = useSettingsModal();
  const { theme } = useTheme();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();

  // Icon sizes per option
  const smallIconSize = useScaleSize(14);
  const mediumIconSize = useScaleSize(20);
  const largeIconSize = useScaleSize(28);

  // Preview font size driven by current selection
  const previewFontSize =
    settings.fontSize === 'small' ? fs.sm : settings.fontSize === 'large' ? fs.lg : fs.md;

  const iconSizeMap: Record<FontSizeType, number> = useMemo(
    () => ({
      small: smallIconSize,
      medium: mediumIconSize,
      large: largeIconSize,
    }),
    [smallIconSize, mediumIconSize, largeIconSize]
  );

  const items = useMemo<OptionItem<FontSizeType>[]>(
    () =>
      (['small', 'medium', 'large'] as FontSizeType[]).map((id) => ({
        id,
        label: t(id),
        icon: (
          <Type
            size={iconSizeMap[id]}
            color={settings.fontSize === id ? theme.accent : theme.textPrimary}
          />
        ),
      })),
    [t, iconSizeMap, settings.fontSize, theme.accent, theme.textPrimary]
  );

  const footer = useMemo(
    () => (
      <View style={[styles.previewContainer, { marginTop: sp.md }]}>
        <View
          style={[
            styles.previewBox,
            {
              padding: sp.md,
              borderRadius: sp.md,
              backgroundColor: theme.previewBg,
            },
          ]}
        >
          <Text
            style={[
              styles.previewText,
              {
                fontSize: previewFontSize,
                lineHeight: sp.lg + sp.xs,
                color: theme.previewText,
              },
            ]}
          >
            {t('fontPreview')}
          </Text>
        </View>
      </View>
    ),
    [sp, theme.previewBg, theme.previewText, previewFontSize, t]
  );

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title={t('fontSize')}>
      <OptionGrid
        items={items}
        selectedId={settings.fontSize}
        onSelect={setFontSize}
        footer={footer}
      />
    </ModalShell>
  );
});

FontSizeModal.displayName = 'FontSizeModal';
export default FontSizeModal;

// ==================== STYLES ====================

const styles = StyleSheet.create({
  previewContainer: {},
  previewBox: {
    alignItems: 'center',
  },
  previewText: {
    textAlign: 'center',
  },
});
