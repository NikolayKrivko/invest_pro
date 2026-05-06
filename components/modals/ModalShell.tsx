/**
 * @file ModalShell.tsx
 * @description Base wrapper for every modal window.
 *              Renders: RN Modal → overlay → backdrop → sheet (header + content).
 *              All three selectors (Theme, Language, FontSize) use this shell,
 *              so overlay/backdrop/sheet/header/close logic lives here once.
 * @dependencies useTheme, useDevice, useSpacing, useFontSize, useScaleSize
 * @created 2026-05-05
 */

import { useTheme } from '@/contexts/ThemeContext';
import { useDevice, useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import type { ModalShellProps } from '@/types/modal.types';
import { BlurView } from 'expo-blur';
import { X } from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { memo, useMemo } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

// ==================== MAX WIDTH PER DEVICE ====================

/**
 * Maximum sheet width for each device class and orientation.
 */
const SHEET_MAX_WIDTH = {
  phone_portrait: '100%',
  phone_landscape: 480,
  foldable_portrait: 480,
  foldable_landscape: 560,
  tablet_small: 600,
  tablet_large: 680,
  desktop: 560,
} as const;

// ==================== COMPONENT ====================

const ModalShell = memo<ModalShellProps>(({ isOpen, onClose, title, children }) => {
  const { theme } = useTheme();
  const device = useDevice();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();
  const closeIconSize = useScaleSize(20);

  const sheetMaxWidth: number | '100%' = useMemo(() => {
    if (device.isDesktop) return SHEET_MAX_WIDTH.desktop;
    if (device.type === 'tablet_large') return SHEET_MAX_WIDTH.tablet_large;
    if (device.type === 'tablet_small') return SHEET_MAX_WIDTH.tablet_small;
    if (device.type === 'foldable') {
      return device.isLandscape
        ? SHEET_MAX_WIDTH.foldable_landscape
        : SHEET_MAX_WIDTH.foldable_portrait;
    }
    return device.isLandscape ? SHEET_MAX_WIDTH.phone_landscape : SHEET_MAX_WIDTH.phone_portrait;
  }, [device.type, device.isLandscape, device.isDesktop]);

  const dynamicStyles = useMemo(
    (): {
      overlay: ViewStyle;
      sheet: ViewStyle;
      header: ViewStyle;
      title: TextStyle;
      closeButton: ViewStyle;
      scrollContent: ViewStyle;
    } => ({
      overlay: {
        paddingHorizontal: sp.lg,
      },
      sheet: {
        borderRadius: sp.xxl,
        paddingHorizontal: sp.lg,
        paddingTop: sp.lg,
        paddingBottom: sp.lg,
        maxWidth: sheetMaxWidth,
        maxHeight: '85%',
      },
      header: { marginBottom: sp.md },
      title: { fontSize: fs.lg },
      closeButton: {
        padding: sp.md,
        borderRadius: sp.md,
      },
      scrollContent: {
        paddingBottom: sp.sm,
      },
    }),
    [sp, fs, sheetMaxWidth]
  );

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="none"
      onRequestClose={onClose}
      supportedOrientations={[
        'portrait',
        'portrait-upside-down',
        'landscape',
        'landscape-left',
        'landscape-right',
      ]}
      statusBarTranslucent
    >
      <View style={[styles.overlay, dynamicStyles.overlay]}>
        {/* Dimmed backdrop with blur — animates in/out, tap closes */}
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: 'timing', duration: 200 }}
          style={styles.backdropFill}
        >
          <BlurView
            intensity={40}
            tint="dark"
            experimentalBlurMethod="dimezisBlurView"
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.backdropDimming, { backgroundColor: theme.overlay }]} />
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onClose}
            accessibilityLabel="Close modal"
            accessibilityRole="button"
          />
        </MotiView>

        {/* Sheet — slides up + fades in */}
        <MotiView
          from={{ opacity: 0, translateY: 24 }}
          animate={{ opacity: 1, translateY: 0 }}
          exit={{ opacity: 0, translateY: 16 }}
          transition={{
            type: 'spring',
            damping: 22,
            stiffness: 260,
            mass: 0.8,
          }}
          style={[
            styles.sheet,
            dynamicStyles.sheet,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              shadowColor: theme.shadow,
            },
          ]}
        >
          {/* Header */}
          <View style={[styles.header, dynamicStyles.header]}>
            <Text style={[styles.title, dynamicStyles.title, { color: theme.textPrimary }]}>
              {title}
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClose}
              accessibilityLabel="Close"
              accessibilityRole="button"
              style={[
                styles.closeButton,
                dynamicStyles.closeButton,
                { backgroundColor: theme.controlBg },
              ]}
            >
              <X size={closeIconSize} color={theme.controlIcon} />
            </TouchableOpacity>
          </View>

          {/* Modal-specific content — scrollable so it never overflows */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={dynamicStyles.scrollContent}
          >
            {children}
          </ScrollView>
        </MotiView>
      </View>
    </Modal>
  );
});

ModalShell.displayName = 'ModalShell';
export default ModalShell;

// ==================== STYLES ====================

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdropFill: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropDimming: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    width: '100%',
    alignSelf: 'center',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontWeight: 'bold',
  },
  closeButton: {},
});
