import { PortfolioProvider } from '@/store/portfolioStore';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Tabs } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useCallback, useMemo } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TabBar from '../components/TabBar';
import { DeviceProvider } from '../contexts/DeviceProvider';
import { FontSizeProvider } from '../contexts/FontSizeContext';
import { LanguageProvider } from '../contexts/LanguageContext';
import { ThemeProvider } from '../contexts/ThemeContext';

// ==================== КОНФИГУРАЦИЯ SPLASHSCREEN ====================
// Настройка параметров заставки (splash screen)
SplashScreen.setOptions({
  duration: 1000, // Длительность показа в миллисекундах
  fade: true, // Плавное исчезновение
});

// ==================== КОНФИГУРАЦИЯ ТАБОВ ====================
// Массив названий экранов для табов (соответствуют файлам в app/)
const TAB_SCREENS = ['(home)', 'deals', 'closed', 'settings'] as const;

// ==================== КОМПОНЕНТ TABS LAYOUT ====================
// Внутренний компонент для отрисовки табов
// Вынесен отдельно для доступа к контекстам (Theme, Language)
function TabsLayout() {
  // Мемоизация компонента TabBar - не пересоздаётся при каждом рендере
  const renderTabBar = useCallback((props: BottomTabBarProps) => <TabBar {...props} />, []);

  // Мемоизация настроек экранов - объект создаётся один раз
  const screenOptions = useMemo(
    () => ({
      headerShown: false, // Скрываем стандартный заголовок
    }),
    []
  );

  return (
    <Tabs tabBar={renderTabBar} screenOptions={screenOptions}>
      {/* Динамическое создание экранов из массива TAB_SCREENS */}
      {TAB_SCREENS.map((name) => (
        <Tabs.Screen key={name} name={name} />
      ))}
    </Tabs>
  );
}

// ==================== ROOT LAYOUT ====================
// Корневой компонент приложения с провайдерами контекста
export default function RootLayout() {
  return (
    <DeviceProvider>
      <SafeAreaProvider>
        <LanguageProvider>
          <FontSizeProvider>
            <ThemeProvider>
              <PortfolioProvider>
                <TabsLayout />
              </PortfolioProvider>
            </ThemeProvider>
          </FontSizeProvider>
        </LanguageProvider>
      </SafeAreaProvider>
    </DeviceProvider>
  );
}
