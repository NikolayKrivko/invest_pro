import { useDevice, useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import React, { useMemo } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';

// ==================== ОСНОВНОЙ КОМПОНЕНТ ====================
export default function BookmarkScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const device = useDevice();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();
  const iconContainerSize = useScaleSize(140);

  // ========== МЕМОИЗИРОВАННЫЕ СТИЛИ ==========
  const dynamicStyles = useMemo(
    () => ({
      container: {
        backgroundColor: theme.background,
        paddingTop: Platform.OS === 'ios' ? insets.top : 0,
      },
      content: {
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
      headerContainer: {
        marginBottom: sp.xxl,
        gap: sp.md,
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
    }),
    [theme, device.isTablet, device.width, insets.top, sp, fs, iconContainerSize]
  );

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <View style={[styles.content, dynamicStyles.content]}>
        <Text style={[styles.subtitle, dynamicStyles.subtitle]}>тест</Text>
      </View>
    </View>
  );
}

// ==================== СТИЛИ ====================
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
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.8,
  },
});
