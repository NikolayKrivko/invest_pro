/**
 * @file TabBar.tsx
 * @description Кастомный TabBar с адаптивным дизайном
 */

import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { NavigationRoute, ParamListBase } from '@react-navigation/native';
import {
  Archive,
  ArchiveRestore,
  ArrowLeftRight,
  ArrowRightLeft,
  Briefcase,
  Settings2,
} from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { memo, useCallback, useMemo } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../contexts/ThemeContext';
import { useDevice, useScaleSize, useSpacing } from '../hooks/useDevice';
import { useContainerStyle } from './Container';

// ==================== ТИПЫ ====================

import type { TabBarItemProps, TabIconConfig, TabIconProps } from '@/types/tabbar.types';

// ==================== КОНФИГУРАЦИЯ ====================

const TAB_ICONS: Record<string, TabIconConfig> = {
  '(home)': { default: Briefcase, focused: Briefcase },
  deals: { default: ArrowLeftRight, focused: ArrowRightLeft },
  closed: { default: Archive, focused: ArchiveRestore },
  settings: { default: Settings2, focused: Settings2 },
} as const;

const HIDDEN_ROUTES = new Set(['_sitemap', '+not-found']);

// ==================== TAB ICON ====================

const TabIcon = memo<TabIconProps>(({ routeName, isFocused, activeColor, inactiveColor, size }) => {
  const config = TAB_ICONS[routeName];

  if (__DEV__ && !config) {
    console.warn(`[TabBar] Нет иконки для маршрута: ${routeName}`);
  }

  if (!config) return null;

  const Icon = isFocused ? config.focused : config.default;
  return (
    <Icon
      size={size}
      color={isFocused ? activeColor : inactiveColor}
      strokeWidth={isFocused ? 2.2 : 1.8}
    />
  );
});

TabIcon.displayName = 'TabIcon';

// ==================== TAB BAR ITEM ====================

const TabBarItem = memo<TabBarItemProps>(
  ({
    route,
    isFocused,
    options,
    colors,
    iconSize,
    itemWidth,
    itemHeight,
    borderRadius,
    index,
    onPress,
    onLongPress,
  }) => {
    const handlePress = useCallback(() => onPress(route, isFocused), [route, isFocused, onPress]);

    const handleLongPress = useCallback(() => onLongPress(route), [route, onLongPress]);

    return (
      // Появление при монтировании — staggered по индексу
      <MotiView
        from={{ opacity: 0, translateY: 8 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{
          type: 'spring',
          damping: 20,
          stiffness: 280,
          mass: 0.7,
          delay: index * 60,
        }}
        style={styles.tabbarItem}
      >
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityState={isFocused ? { selected: true } : {}}
          accessibilityLabel={options.tabBarAccessibilityLabel}
          testID={options.tabBarButtonTestID}
          onPress={handlePress}
          onLongPress={handleLongPress}
          style={styles.tabbarItemTouch}
          activeOpacity={1}
        >
          {/* Анимированный фон активного таба */}
          <MotiView
            animate={{
              scale: isFocused ? 1 : 0.85,
              opacity: isFocused ? 1 : 0,
              backgroundColor: colors.activeBackground,
            }}
            transition={{
              type: 'spring',
              damping: 18,
              stiffness: 300,
              mass: 0.6,
            }}
            style={[styles.tabActiveBg, { width: itemWidth, height: itemHeight, borderRadius }]}
          />
          {/* Иконка — анимированный scale при нажатии */}
          <MotiView
            animate={{ scale: isFocused ? 1.1 : 1 }}
            transition={{
              type: 'spring',
              damping: 16,
              stiffness: 320,
              mass: 0.5,
            }}
            style={styles.tabIconWrapper}
          >
            <TabIcon
              routeName={route.name}
              isFocused={isFocused}
              activeColor={colors.activeIcon}
              inactiveColor={colors.inactiveIcon}
              size={iconSize}
            />
          </MotiView>
        </TouchableOpacity>
      </MotiView>
    );
  }
);

TabBarItem.displayName = 'TabBarItem';

// ==================== TAB BAR ====================

const TabBar: React.FC<BottomTabBarProps> = memo(({ state, descriptors, navigation }) => {
  // ========== ХУКИ ==========
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  // ✅ Новый адаптив
  const device = useDevice();
  const paddingH = useSpacing('sm'); // горизонтальный padding
  const iconSize = useScaleSize(26); // 26 phone → 35 tablet_large
  const itemWidth = useScaleSize(60); // 60 phone → 81 tablet_large
  const itemHeight = useScaleSize(40); // 40 phone → 54 tablet_large
  const tabHeight = useScaleSize(60); // 60 phone → 81 tablet_large
  const radius = useScaleSize(10); // 10 phone → 13 tablet_large

  // ✅ Используем Container для ограничения ширины
  const { containerStyle } = useContainerStyle({
    constrained: true,
    withPadding: false,
    maxWidth: device.isTablet || device.type === 'foldable' ? 450 : undefined,
  });

  // ========== ЦВЕТА ==========
  const colors = useMemo(
    () => ({
      tabBarBackground: theme.tabBarBg,
      tabBarShadow: theme.tabBarShadow,
      tabBarShadowOpacity: theme.tabBarShadowOpacity,
      tabBarBorder: theme.tabBarBorder,
      activeBackground: theme.tabActiveBg,
      activeIcon: theme.tabActiveIcon,
      inactiveIcon: theme.tabInactiveIcon,
    }),
    [theme]
  );

  // ========== РАЗМЕР ТАББАРА ==========
  const tabBarWidth = useMemo(() => {
    // Используем maxWidth из containerStyle
    return containerStyle.maxWidth === '100%' ? device.width * 0.92 : containerStyle.maxWidth;
  }, [containerStyle.maxWidth, device.width]);

  // ========== ОТСТУП СНИЗУ ==========
  const bottomOffset = useMemo(() => {
    const base = device.isTablet ? 20 : 6;
    const safeArea = device.isTablet ? insets.bottom + 8 : insets.bottom + 2;
    return insets.bottom > 0 ? safeArea : base;
  }, [insets.bottom, device.isTablet]);

  // ========== SHADOW ==========
  // iOS: shadowColor должен быть HEX (не rgba), opacity — отдельно
  // Android: elevation работает, но нужен shadowColor для цвета (API 28+)
  // overflow: 'hidden' убран — он блокирует elevation/shadow
  const shadowStyle = useMemo(
    () =>
      Platform.select({
        ios: {
          shadowColor: colors.tabBarShadow,
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: colors.tabBarShadowOpacity,
          shadowRadius: 12,
        },
        android: {
          elevation: 16,
          shadowColor: colors.tabBarShadow,
        },
        web: {
          boxShadow: `0px -3px 12px 0px rgba(0,0,0,${colors.tabBarShadowOpacity})`,
        },
        default: {},
      }),
    [colors.tabBarShadow, colors.tabBarShadowOpacity]
  );

  // ========== ОБРАБОТЧИКИ ==========
  const handleTabPress = useCallback(
    (route: NavigationRoute<ParamListBase, string>, isFocused: boolean) => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });

      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name, route.params);
      }
    },
    [navigation]
  );

  const handleTabLongPress = useCallback(
    (route: NavigationRoute<ParamListBase, string>) => {
      navigation.emit({
        type: 'tabLongPress',
        target: route.key,
      });
    },
    [navigation]
  );

  // ========== МАРШРУТЫ ==========
  // Фильтруем скрытые маршруты один раз
  const visibleRoutes = useMemo(
    () => state.routes.filter((route) => !HIDDEN_ROUTES.has(route.name)),
    [state.routes]
  );

  // ========== РЕНДЕР ==========
  return (
    <View style={[styles.tabbarContainer, { bottom: bottomOffset }]}>
      <View
        style={[
          styles.tabbar,
          shadowStyle,
          {
            backgroundColor: colors.tabBarBackground,
            borderColor: colors.tabBarBorder,
            width: tabBarWidth,
            height: tabHeight,
            paddingHorizontal: paddingH,
            borderRadius: radius,
          },
        ]}
      >
        {visibleRoutes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.routes[state.index]?.key === route.key;

          return (
            <TabBarItem
              key={route.key}
              route={route}
              isFocused={isFocused}
              options={options}
              colors={colors}
              iconSize={iconSize}
              itemWidth={itemWidth}
              itemHeight={itemHeight}
              borderRadius={radius}
              index={index}
              onPress={handleTabPress}
              onLongPress={handleTabLongPress}
            />
          );
        })}
      </View>
    </View>
  );
});

TabBar.displayName = 'TabBar';

// ==================== СТИЛИ ====================

const styles = StyleSheet.create({
  tabbarContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  tabbar: {
    flexDirection: 'row',
    borderWidth: 1,
    // overflow: 'hidden' намеренно убран — он блокирует elevation (Android) и shadow (iOS)
  },
  tabbarItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabbarItemTouch: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  tabActiveBg: {
    position: 'absolute',
  },
  tabIconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TabBar;
