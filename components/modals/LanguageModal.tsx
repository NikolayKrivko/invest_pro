/**
 * @file LanguageModal.tsx
 * @description Modal for selecting the app language.
 *              All chrome is handled by ModalShell.
 *              Language list is driven by LANGUAGE_OPTIONS — single source of truth.
 * @dependencies ModalShell, OptionGrid, useSettingsModal, languageConfig
 * @created 2026-05-05
 */

import { LANGUAGE_OPTIONS } from '@/constants/languageConfig';
import type { LanguageCode } from '@/types/language.types';
import type { BaseModalProps, OptionItem } from '@/types/modal.types';
import React, { memo, useMemo } from 'react';
import { useSettingsModal } from '../settings/useSettingsModal';
import ModalShell from './ModalShell';
import OptionGrid from './OptionGrid';

// ==================== COMPONENT ====================

const LanguageModal = memo<BaseModalProps>(({ isOpen, onClose }) => {
  const { settings, updateLanguage, t } = useSettingsModal();

  const items = useMemo<OptionItem<LanguageCode>[]>(
    () =>
      LANGUAGE_OPTIONS.map((lang) => ({
        id: lang.code,
        label: lang.nativeName,
        sublabel: lang.greeting,
      })),
    []
  );

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title={t('language')}>
      <OptionGrid items={items} selectedId={settings.language} onSelect={updateLanguage} />
    </ModalShell>
  );
});

LanguageModal.displayName = 'LanguageModal';
export default LanguageModal;
