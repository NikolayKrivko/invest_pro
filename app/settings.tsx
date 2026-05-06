import { LinearGradient } from 'expo-linear-gradient';
import { Bug, Globe, Heart, MessageCircle, Palette, Type } from 'lucide-react-native';
import { MotiText, MotiView } from 'moti';
import React, { useCallback, useMemo, useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useContainerStyle } from '@/components/Container';
import { APP_CONFIG } from '@/constants/config';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import { FontSizeModal, LanguageModal, ThemeModal } from '../components/modals';
import SettingsGroup from '../components/settings/SettingsGroup';
import SettingsItem from '../components/settings/SettingsItem';
import { languageNames, useSettingsModal } from '../components/settings/useSettingsModal';

export default function SettingsPage() {
  const { settings, t } = useSettingsModal();
  const { theme } = useTheme();
  const [showTheme, setShowTheme] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const [showFontSize, setShowFontSize] = useState(false);

  // Container style
  const { containerStyle } = useContainerStyle({
    constrained: true,
    withPadding: false,
  });

  // Адаптивные размеры — один вызов на тип токенов
  const insets = useSafeAreaInsets();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();
  const heartIconSize = useScaleSize(24);
  const iconSize = useScaleSize(20);

  const themeLabels: Record<string, string> = {
    light: t('light'),
    dark: t('dark'),
    system: t('system'),
  };
  const fontSizeLabels: Record<string, string> = {
    small: t('small'),
    medium: t('medium'),
    large: t('large'),
  };

  // ========== ОБРАБОТЧИКИ ==========

  const handleContactUs = useCallback(() => {
    Linking.openURL(APP_CONFIG.contactUrl).catch(() => {
      Alert.alert(t('error', { ns: 'common' }));
    });
  }, [t]);

  const handleReportBug = useCallback(() => {
    const url = `mailto:${APP_CONFIG.supportEmail}?subject=${encodeURIComponent(t('reportBug'))}`;
    Linking.openURL(url).catch(() => {
      Alert.alert(t('error', { ns: 'common' }));
    });
  }, [t]);

  const handleDonate = useCallback(() => {
    Linking.openURL(APP_CONFIG.paypalUrl).catch(() => {
      Alert.alert(t('error', { ns: 'common' }));
    });
  }, [t]);

  const dynamicStyles = useMemo(
    () => ({
      topGradient: {
        height: sp.xxl * 12,
      },
      scrollContent: {
        paddingTop: Math.max(insets.top, sp.lg),
        paddingBottom: insets.bottom + sp.xxl * 3,
      },
      header: {
        paddingHorizontal: sp.lg,
        paddingTop: sp.xxl,
        paddingBottom: sp.md,
      },
      title: {
        fontSize: fs.xxl,
      },
      titleUnderline: {
        width: sp.xxl * 1.5,
        height: sp.xs + 2,
        marginTop: sp.sm,
        borderRadius: sp.xs,
      },
      groupsContainer: {
        paddingHorizontal: sp.xs,
      },
      donateMargin: {
        marginHorizontal: sp.md,
        marginTop: sp.lg,
      },
      donateCard: {
        borderRadius: sp.lg,
        padding: sp.lg,
      },
      heartCircle: {
        width: sp.xxl * 2.3,
        height: sp.xxl * 2.3,
        borderRadius: sp.xxl * 1.15,
        marginBottom: sp.md,
      },
      donateTitle: {
        fontSize: fs.lg,
      },
      donateDesc: {
        fontSize: fs.sm,
        marginTop: sp.sm,
        maxWidth: sp.xxl * 10,
      },
      donateButton: {
        marginTop: sp.lg,
        paddingVertical: sp.md,
        borderRadius: sp.md,
      },
      donateButtonText: {
        fontSize: fs.sm,
      },
      footer: {
        paddingVertical: sp.xxl * 1.5,
      },
      logoBox: {
        width: sp.xxl * 2,
        height: sp.xxl * 2,
        borderRadius: sp.lg,
        marginBottom: sp.md,
      },
      logoText: {
        fontSize: fs.md,
      },
      footerCompany: {
        fontSize: fs.sm,
      },
      footerVersion: {
        fontSize: fs.xs,
        marginTop: sp.xs,
      },
    }),
    [sp, fs, insets]
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={[`${theme.accentGradientStart}30`, 'transparent']}
        style={[styles.topGradient, dynamicStyles.topGradient]}
      />

      <ScrollView contentContainerStyle={dynamicStyles.scrollContent}>
        <View style={containerStyle}>
          <View style={dynamicStyles.header}>
            <MotiText
              from={{ opacity: 0, translateX: -12 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'spring', damping: 22, stiffness: 260, mass: 0.8 }}
              style={[styles.title, dynamicStyles.title, { color: theme.textPrimary }]}
            >
              {t('settings')}
            </MotiText>
            <MotiView
              from={{ opacity: 0, translateX: -8 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'spring', damping: 18, stiffness: 220, mass: 0.8, delay: 150 }}
              style={[
                styles.titleUnderline,
                dynamicStyles.titleUnderline,
                { backgroundColor: theme.accent },
              ]}
            />
          </View>

          <View style={dynamicStyles.groupsContainer}>
            <SettingsGroup title={t('appearance')} delay={50}>
              <SettingsItem
                icon={<Palette size={iconSize} color={theme.textOnAccent} />}
                iconBg={theme.settingsIconThemeBg}
                label={t('theme')}
                value={themeLabels[settings.theme]}
                onPress={() => setShowTheme(true)}
                showChevron
              />
              <SettingsItem
                icon={<Globe size={iconSize} color={theme.textOnAccent} />}
                iconBg={theme.settingsIconLanguageBg}
                label={t('language')}
                value={languageNames[settings.language]}
                onPress={() => setShowLanguage(true)}
                showChevron
              />
              <SettingsItem
                icon={<Type size={iconSize} color={theme.textOnAccent} />}
                iconBg={theme.settingsIconGreenBg}
                label={t('fontSize')}
                value={fontSizeLabels[settings.fontSize]}
                onPress={() => setShowFontSize(true)}
                showChevron
                isLast
              />
            </SettingsGroup>

            <SettingsGroup title={t('support')} delay={150}>
              <SettingsItem
                icon={<MessageCircle size={iconSize} color={theme.textOnAccent} />}
                iconBg={theme.settingsIconGreenBg}
                label={t('contactUs')}
                onPress={handleContactUs}
                showChevron
              />
              <SettingsItem
                icon={<Bug size={iconSize} color={theme.textOnAccent} />}
                iconBg={theme.settingsIconBugBg}
                label={t('reportBug')}
                onPress={handleReportBug}
                showChevron
                isLast
              />
            </SettingsGroup>

            <MotiView
              from={{ opacity: 0, translateY: 16 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 240, mass: 0.8, delay: 250 }}
              style={dynamicStyles.donateMargin}
            >
              <LinearGradient
                colors={[theme.donateGradientStart, theme.donateGradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.donateCard, dynamicStyles.donateCard, { shadowColor: theme.accent }]}
              >
                <View
                  style={[
                    styles.heartCircle,
                    dynamicStyles.heartCircle,
                    {
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      borderColor: 'rgba(255,255,255,0.3)',
                    },
                  ]}
                >
                  <Heart
                    size={heartIconSize}
                    color={theme.textOnAccent}
                    fill={theme.textOnAccent}
                  />
                </View>
                <Text
                  style={[
                    styles.donateTitle,
                    dynamicStyles.donateTitle,
                    { color: theme.textOnAccent },
                  ]}
                >
                  {t('donateTitle')}
                </Text>
                <Text
                  style={[
                    styles.donateDesc,
                    dynamicStyles.donateDesc,
                    { color: `${theme.textOnAccent}CC` },
                  ]}
                >
                  {t('donateDesc')}
                </Text>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleDonate}
                  style={[
                    styles.donateButton,
                    dynamicStyles.donateButton,
                    { backgroundColor: theme.donateBtnBg },
                  ]}
                >
                  <Text
                    style={[
                      styles.donateButtonText,
                      dynamicStyles.donateButtonText,
                      { color: theme.donateBtnText },
                    ]}
                  >
                    {t('donateButton')}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </MotiView>
          </View>

          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ type: 'timing', duration: 400, delay: 350 }}
            style={[styles.footer, dynamicStyles.footer]}
          >
            <View
              style={[styles.logoBox, dynamicStyles.logoBox, { backgroundColor: theme.accent }]}
            >
              <Text
                style={[styles.logoText, dynamicStyles.logoText, { color: theme.textOnAccent }]}
              >
                AS
              </Text>
            </View>
            <Text
              style={[
                styles.footerCompany,
                dynamicStyles.footerCompany,
                { color: theme.textSecondary },
              ]}
            >
              {APP_CONFIG.developer}
            </Text>
            <Text
              style={[
                styles.footerVersion,
                dynamicStyles.footerVersion,
                { color: theme.textMuted },
              ]}
            >
              © 2026 — v{APP_CONFIG.version}
            </Text>
          </MotiView>
        </View>
      </ScrollView>

      <ThemeModal isOpen={showTheme} onClose={() => setShowTheme(false)} />
      <LanguageModal isOpen={showLanguage} onClose={() => setShowLanguage(false)} />
      <FontSizeModal isOpen={showFontSize} onClose={() => setShowFontSize(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  title: {
    fontWeight: '900',
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  },
  titleUnderline: {
    alignSelf: 'flex-start',
  },
  donateCard: {
    alignItems: 'center',
    overflow: 'hidden',
    elevation: 8,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  heartCircle: {
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donateTitle: {
    fontWeight: '900',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  donateDesc: {
    textAlign: 'center',
  },
  donateButton: {
    width: '100%',
    alignItems: 'center',
  },
  donateButtonText: {
    fontWeight: '900',
  },
  footer: {
    alignItems: 'center',
  },
  logoBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontWeight: '900',
  },
  footerCompany: {
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  footerVersion: {
    fontWeight: '700',
  },
});
