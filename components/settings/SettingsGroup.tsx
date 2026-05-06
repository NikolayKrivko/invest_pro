import { useTheme } from '@/contexts/ThemeContext';
import { useFontSizeAll, useSpacingAll } from '@/hooks/useDevice';
import type { SettingsGroupProps } from '@/types/settings.types';
import { MotiView } from 'moti';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SettingsGroup({ title, children, delay = 0 }: SettingsGroupProps) {
  const { theme } = useTheme();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();

  const dynamicStyles = useMemo(
    () => ({
      container: { marginBottom: sp.lg },
      title: {
        fontSize: fs.sm,
        paddingHorizontal: sp.md,
        marginTop: sp.sm,
        marginBottom: sp.sm,
      },
      card: {
        borderRadius: sp.lg,
        marginHorizontal: sp.md,
      },
    }),
    [sp, fs]
  );

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        type: 'timing',
        duration: 400,
        delay: delay,
      }}
      style={dynamicStyles.container}
    >
      <Text style={[styles.title, dynamicStyles.title, { color: theme.textSecondary }]}>
        {title.toUpperCase()}
      </Text>

      <View
        style={[
          styles.card,
          dynamicStyles.card,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        {children}
      </View>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontWeight: '600',
    letterSpacing: 1,
  },
  card: {
    overflow: 'hidden',
    borderWidth: 1,
  },
});
