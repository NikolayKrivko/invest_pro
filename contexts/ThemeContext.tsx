/**
 * @file ThemeContext.tsx
 * @description Manages the app colour theme.
 *              Supports three modes:
 *                - 'light'  — always light palette
 *                - 'dark'   — always dark palette
 *                - 'system' — follows the OS colour scheme via useColorScheme()
 *
 *              The resolved palette (ThemeColors) is always either light or dark.
 *              themeMode keeps the user's explicit preference.
 * @dependencies THEMES, storage, useColorScheme
 */

import React, { createContext, ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { THEMES } from '../constants/themes';
import { ThemeColors, ThemeContextType, ThemeMode } from '../types/theme.types';
import { storage } from '../utils/storage';

// ==================== КОНТЕКСТ ====================

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// ==================== ТИПЫ ====================

interface ThemeProviderProps {
  children: ReactNode;
}

// ==================== ПРОВАЙДЕР ====================

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Системная схема цветов (обновляется автоматически при смене темы ОС)
  const systemColorScheme = useColorScheme(); // 'light' | 'dark' | null | undefined

  // Явный выбор пользователя: 'light' | 'dark' | 'system'
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // ========== ЗАГРУЗКА СОХРАНЁННОГО РЕЖИМА ==========
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const saved = await storage.getTheme();
        if (saved !== null) {
          setThemeModeState(saved);
        }
        // Если ничего не сохранено — остаёмся на 'system' (дефолт)
      } catch (error) {
        console.error('Error loading theme:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, []);

  // ========== СМЕНА РЕЖИМА ==========
  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    storage.setTheme(mode).catch((error) => {
      console.error('Error saving theme:', error);
    });
  }, []);

  // ========== РАЗРЕШЕНИЕ ПАЛИТРЫ ==========
  // 'system' → смотрим на ОС (если ОС вернула null — fallback на 'light')
  const isDarkTheme: boolean = useMemo(() => {
    if (themeMode === 'dark') return true;
    if (themeMode === 'light') return false;
    // system
    return systemColorScheme === 'dark';
  }, [themeMode, systemColorScheme]);

  const theme: ThemeColors = useMemo(
    () => (isDarkTheme ? THEMES.dark : THEMES.light),
    [isDarkTheme]
  );

  // ========== ЗНАЧЕНИЕ КОНТЕКСТА ==========
  const value = useMemo(
    () => ({
      theme,
      themeMode,
      isDarkTheme,
      setThemeMode,
    }),
    [theme, themeMode, isDarkTheme, setThemeMode]
  );

  if (isLoading) {
    return null;
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// ==================== ХУК ====================

export const useTheme = (): ThemeContextType => {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
