import { useTheme } from '@/contexts/ThemeContext';
import { useFontSizeAll, useScaleSize, useSpacingAll } from '@/hooks/useDevice';
import type { SettingsItemProps } from '@/types/settings.types';
import { ChevronRight } from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Toggle from './Toggle';

export default function SettingsItem({
  icon,
  iconBg,
  label,
  value,
  toggle,
  toggleValue,
  onToggle,
  onPress,
  showChevron = false,
  isLast = false,
}: SettingsItemProps) {
  const { theme } = useTheme();
  const sp = useSpacingAll();
  const fs = useFontSizeAll();
  const chevronSize = useScaleSize(18);

  const dynamicStyles = useMemo(() => {
    const smPlusXs = sp.sm + sp.xs;
    // Ensure minimum 44pt touch target: paddingVertical >= (44 - lineHeight) / 2
    const verticalPadding = Math.max(smPlusXs, sp.md);
    return {
      container: {
        paddingHorizontal: sp.md,
        paddingVertical: verticalPadding,
      },
      iconWrapper: {
        width: sp.xxl * 1.3,
        height: sp.xxl * 1.3,
        borderRadius: smPlusXs,
        marginRight: sp.sm,
      },
      label: {
        fontSize: fs.md,
      },
      value: {
        fontSize: fs.sm,
        marginRight: sp.xs,
      },
      chevron: {
        marginLeft: sp.xs,
      },
    };
  }, [sp, fs]);

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else if (toggle && onToggle) {
      onToggle();
    }
  };

  const isInteractive = !!(onPress || toggle);
  const [pressed, setPressed] = useState(false);

  return (
    <MotiView
      animate={{ scale: pressed && isInteractive ? 0.97 : 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 340, mass: 0.6 }}
    >
      <TouchableOpacity
        activeOpacity={isInteractive ? 0.7 : 1}
        onPress={handlePress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[
          styles.container,
          dynamicStyles.container,
          !isLast && {
            borderBottomWidth: 1,
            borderBottomColor: theme.borderSubtle,
          },
        ]}
      >
        <View style={[styles.iconWrapper, dynamicStyles.iconWrapper, { backgroundColor: iconBg }]}>
          {icon}
        </View>

        <Text style={[styles.label, dynamicStyles.label, { color: theme.textPrimary }]}>
          {label}
        </Text>

        {value && (
          <Text style={[styles.value, dynamicStyles.value, { color: theme.textSecondary }]}>
            {value}
          </Text>
        )}

        {toggle && onToggle && <Toggle enabled={toggleValue || false} onToggle={onToggle} />}

        {showChevron && (
          <ChevronRight size={chevronSize} color={theme.textMuted} style={dynamicStyles.chevron} />
        )}
      </TouchableOpacity>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
    fontWeight: '500',
  },
  value: {},
  chevron: {},
});
