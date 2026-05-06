/**
 * @file ThemeModal.tsx
 * @description Modal for selecting the app colour theme (light / dark / system).
 *              All chrome (overlay, backdrop, sheet, header) is handled by ModalShell.
 *              Only theme-specific data lives here.
 * @dependencies ModalShell, OptionGrid, useSettingsModal
 * @created 2026-05-05
 */

import { useTheme } from '@/contexts/ThemeContext';
import { useScaleSize } from '@/hooks/useDevice';
import type { BaseModalProps, OptionItem } from '@/types/modal.types';
import { Monitor, Moon, Sun } from 'lucide-react-native';
import React, { memo, useMemo } from 'react';
import { useSettingsModal, type Theme } from '../settings/useSettingsModal';
import ModalShell from './ModalShell';
import OptionGrid from './OptionGrid';

// ==================== COMPONENT ====================

const ThemeModal = memo<BaseModalProps>(({ isOpen, onClose }) => {
  const { settings, updateTheme, t } = useSettingsModal();
  const { theme } = useTheme();
  const iconSize = useScaleSize(32);

  const items = useMemo<OptionItem<Theme>[]>(
    () => [
      {
        id: 'light',
        label: t('light'),
        icon: (
          <Sun
            size={iconSize}
            color={settings.theme === 'light' ? theme.accent : theme.themeIconLight}
          />
        ),
      },
      {
        id: 'dark',
        label: t('dark'),
        icon: (
          <Moon
            size={iconSize}
            color={settings.theme === 'dark' ? theme.accent : theme.themeIconDark}
          />
        ),
      },
      {
        id: 'system',
        label: t('system'),
        icon: (
          <Monitor
            size={iconSize}
            color={settings.theme === 'system' ? theme.accent : theme.themeIconSystem}
          />
        ),
      },
    ],
    [
      t,
      iconSize,
      settings.theme,
      theme.accent,
      theme.themeIconLight,
      theme.themeIconDark,
      theme.themeIconSystem,
    ]
  );

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title={t('theme')}>
      <OptionGrid items={items} selectedId={settings.theme} onSelect={updateTheme} />
    </ModalShell>
  );
});

ThemeModal.displayName = 'ThemeModal';
export default ThemeModal;
