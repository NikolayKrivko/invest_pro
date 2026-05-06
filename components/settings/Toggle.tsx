import { useTheme } from '@/contexts/ThemeContext';
import { useSpacing } from '@/hooks/useDevice';
import type { ToggleProps } from '@/types/settings.types';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

export default function Toggle({ enabled, onToggle }: ToggleProps) {
  const { theme } = useTheme();

  // Адаптивные размеры
  const toggleWidth = useSpacing('xxl') * 2;
  const toggleHeight = useSpacing('lg') + useSpacing('xs');
  const thumbSize = useSpacing('md') + useSpacing('xs');
  const padding = useSpacing('xs');
  const translateDistance = toggleWidth - thumbSize - padding * 2;

  const dynamicStyles = useMemo(
    () => ({
      container: {
        width: toggleWidth,
        height: toggleHeight,
        borderRadius: toggleHeight / 2,
        padding: padding,
      },
      thumb: {
        width: thumbSize,
        height: thumbSize,
        borderRadius: thumbSize / 2,
      },
    }),
    [toggleWidth, toggleHeight, thumbSize, padding]
  );

  return (
    <Pressable onPress={onToggle}>
      <View style={[styles.container, dynamicStyles.container]}>
        {enabled ? (
          <LinearGradient
            colors={[theme.toggleGradientStart, theme.toggleGradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.controlBg }]} />
        )}

        <MotiView
          animate={{
            translateX: enabled ? translateDistance : 0,
          }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 30,
          }}
          style={[
            styles.thumb,
            dynamicStyles.thumb,
            {
              backgroundColor: theme.toggleThumb,
              shadowColor: theme.shadow,
            },
          ]}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumb: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
