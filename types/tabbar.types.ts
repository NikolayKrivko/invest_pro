/**
 * @file types/tabbar.types.ts
 * @description Types for the custom TabBar component.
 * @created 2026-05-05
 */

import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import type { NavigationRoute, ParamListBase } from '@react-navigation/native';
import type { LucideProps } from 'lucide-react-native';

// ==================== ICON CONFIG ====================

export type LucideIcon = React.FC<LucideProps>;

export interface TabIconConfig {
  default: LucideIcon;
  focused: LucideIcon;
}

// ==================== TAB COLORS ====================

export interface TabColors {
  tabBarBackground: string;
  tabBarShadow: string;
  tabBarShadowOpacity: number;
  tabBarBorder: string;
  activeBackground: string;
  activeIcon: string;
  inactiveIcon: string;
}

// ==================== TAB ICON ====================

export interface TabIconProps {
  routeName: string;
  isFocused: boolean;
  activeColor: string;
  inactiveColor: string;
  size: number;
}

// ==================== TAB BAR ITEM ====================

export interface TabBarItemProps {
  route: NavigationRoute<ParamListBase, string>;
  isFocused: boolean;
  options: BottomTabNavigationOptions;
  colors: TabColors;
  iconSize: number;
  itemWidth: number;
  itemHeight: number;
  borderRadius: number;
  index: number;
  onPress: (route: NavigationRoute<ParamListBase, string>, isFocused: boolean) => void;
  onLongPress: (route: NavigationRoute<ParamListBase, string>) => void;
}
