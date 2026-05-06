import { useDevice, useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import React, { useMemo } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../contexts/ThemeContext';

// ==================== КОНСТАНТЫ ====================

// ==================== ОСНОВНОЙ КОМПОНЕНТ ====================

export default function HomeScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const device = useDevice();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();
  const iconContainerSize = useScaleSize(140);

  // ========== ДИНАМИЧЕСКИЕ СТИЛИ ==========
  const dynamicStyles = useMemo(
    () => ({
      container: {
        backgroundColor: theme.background,
        paddingTop: Platform.OS === 'ios' ? insets.top : 0,
      },
      content: {
        // На планшетах ограничиваем ширину контента через sp токены
        maxWidth: device.isTablet ? sp.xxl * 25 : (device.width as number),
        paddingHorizontal: sp.lg,
        paddingVertical: sp.xxl,
      },
      iconContainer: {
        width: iconContainerSize,
        height: iconContainerSize,
        borderRadius: iconContainerSize / 2,
        backgroundColor: `${theme.accent}15`,
        borderColor: `${theme.accent}30`,
        shadowColor: theme.shadow,
        marginBottom: sp.xxl,
      },
      title: {
        color: theme.textPrimary,
        fontSize: fs.xxl * 1.3,
      },
      subtitle: {
        color: theme.textSecondary,
        fontSize: fs.md,
        lineHeight: fs.md * 1.6,
        maxWidth: sp.xxl * 13,
      },
      headerContainer: {
        marginBottom: sp.xxl,
        gap: sp.md,
      },
      buttonContainer: {
        width: '100%' as const,
        maxWidth: sp.xxl * 13,
      },
      button: {
        backgroundColor: theme.accent,
        borderColor: theme.accent,
        paddingVertical: sp.md,
        paddingHorizontal: sp.lg,
        borderRadius: sp.md,
      },
      buttonText: {
        fontSize: fs.md,
        fontWeight: '600' as const,
        color: theme.textOnAccent,
      },
    }),
    [theme, device.isTablet, device.width, insets.top, sp, fs, iconContainerSize]
  );

  // ========== ОБРАБОТЧИК КНОПКИ ==========

  // ========== JSX ==========
  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <View style={[styles.content, dynamicStyles.content]}>
        <Text style={[styles.subtitle, dynamicStyles.subtitle]}>тест</Text>
      </View>
    </View>
  );
}

// ==================== СТИЛИ ====================
// Только структурные стили, не зависящие от темы/устройства
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  headerContainer: {
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.8,
  },
  button: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  buttonText: {
    letterSpacing: 0.3,
  },
});
