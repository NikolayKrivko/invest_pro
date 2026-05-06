import type { FontSizePreference } from '@/types/fontSize.types';
import type { LanguageCode } from '@/types/language.types';
import type { ThemeMode } from '@/types/theme.types';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ==================== КЛЮЧИ ДЛЯ ХРАНИЛИЩА ====================
// Константы для ключей AsyncStorage
const STORAGE_KEYS = {
  THEME: '@finance_app:theme',
  LANGUAGE: '@finance_app:language',
  FONT_SIZE: '@finance_app:font_size',
} as const;

// ==================== УТИЛИТЫ ДЛЯ РАБОТЫ С ХРАНИЛИЩЕМ ====================
export const storage = {
  // ========== ТЕМА ==========
  /**
   * Получить сохранённый режим темы.
   * Поддерживает миграцию старого boolean-формата: true → 'dark', false → 'light'.
   * @returns {Promise<ThemeMode | null>} 'light' | 'dark' | 'system', или null если не сохранено
   */
  async getTheme(): Promise<ThemeMode | null> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
      if (value === null) return null;

      // Миграция: старый формат был JSON.stringify(boolean)
      if (value === 'true') return 'dark';
      if (value === 'false') return 'light';

      // Новый формат: строка 'light' | 'dark' | 'system'
      if (value === 'light' || value === 'dark' || value === 'system') {
        return value;
      }

      return null;
    } catch (error) {
      console.error('Error reading theme from storage:', error);
      return null;
    }
  },

  /**
   * Сохранить режим темы
   * @param {ThemeMode} mode - 'light' | 'dark' | 'system'
   */
  async setTheme(mode: ThemeMode): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, mode);
    } catch (error) {
      console.error('Error saving theme to storage:', error);
    }
  },

  // ========== ЯЗЫК ==========
  /**
   * Получить сохраненный язык
   * @returns {Promise<LanguageCode | null>} Код языка ('ru', 'en', 'zh') или null
   */
  async getLanguage(): Promise<LanguageCode | null> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
      return value as LanguageCode | null;
    } catch (error) {
      console.error('Error reading language from storage:', error);
      return null;
    }
  },

  /**
   * Сохранить язык
   * @param {LanguageCode} code - Код языка ('ru', 'en', 'zh')
   */
  async setLanguage(code: LanguageCode): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, code);
    } catch (error) {
      console.error('Error saving language to storage:', error);
    }
  },

  // ========== РАЗМЕР ШРИФТА ==========
  /**
   * Получить сохраненный размер шрифта
   * @returns {Promise<FontSizePreference | null>} 'small', 'medium', 'large' или null
   */
  async getFontSize(): Promise<FontSizePreference | null> {
    try {
      const value = await AsyncStorage.getItem(STORAGE_KEYS.FONT_SIZE);
      return value as FontSizePreference | null;
    } catch (error) {
      console.error('Error reading font size from storage:', error);
      return null;
    }
  },

  /**
   * Сохранить размер шрифта
   * @param {FontSizePreference} size - 'small', 'medium', 'large'
   */
  async setFontSize(size: FontSizePreference): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.FONT_SIZE, size);
    } catch (error) {
      console.error('Error saving font size to storage:', error);
    }
  },
};
