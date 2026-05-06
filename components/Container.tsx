/**
 * @file Container.tsx
 * @version 2.0.0
 */

import { useDevice, useSpacing } from '@/hooks/useDevice';
import type { ContainerProps } from '@/types/container.types';
import React, { memo } from 'react';
import { View, type ViewStyle } from 'react-native';

// ==================== HOOK ====================

export const useContainerStyle = (options?: {
  constrained?: boolean;
  withPadding?: boolean;
  maxWidth?: number;
}): { containerStyle: ViewStyle; paddingH: number } => {
  const { constrained = true, withPadding = true, maxWidth } = options ?? {};

  const device = useDevice();
  const paddingH = useSpacing('md');

  const getMaxWidth = (): number | '100%' => {
    // Если ограничение не нужно — всегда на всю ширину
    if (!constrained) return '100%';

    // Если передана кастомная ширина
    if (maxWidth) return maxWidth;

    // Телефон portrait — на всю ширину (экран узкий, ограничение не нужно)
    if (device.type === 'phone' && device.isPortrait) return '100%';

    // Телефон landscape — экран широкий (~667–896px), ограничиваем контент
    if (device.type === 'phone' && device.isLandscape) return 560;

    // Foldable и маленькие планшеты
    if (device.type === 'foldable' || device.type === 'tablet_small') {
      return device.isLandscape ? 720 : 680;
    }

    // Большие планшеты
    if (device.type === 'tablet_large') {
      return device.isLandscape ? 960 : 900;
    }

    // Desktop
    if (device.isDesktop) return 1200;

    return '100%';
  };

  const resolvedMaxWidth = getMaxWidth();

  const containerStyle: ViewStyle = {
    width: '100%',
    // ✅ alignSelf: 'center' — ключевое для центрирования
    alignSelf: 'center',
    maxWidth: resolvedMaxWidth,
    paddingHorizontal: withPadding ? paddingH : 0,
  };

  return { containerStyle, paddingH };
};

// ==================== VIEW CONTAINER ====================

export const Container = memo<ContainerProps>(
  ({ constrained = true, withPadding = true, maxWidth, style, children, ...props }) => {
    const { containerStyle } = useContainerStyle({
      constrained,
      withPadding,
      maxWidth,
    });

    return (
      <View style={[containerStyle, style]} {...props}>
        {children}
      </View>
    );
  }
);

Container.displayName = 'Container';
