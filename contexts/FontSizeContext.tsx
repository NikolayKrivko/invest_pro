/**
 * @file contexts/FontSizeContext.tsx
 * @description Manages user font-size preference (small / medium / large).
 *              Provides a multiplier that hooks (useFontSizeAll, useFontSize)
 *              use to scale all text in the app.
 *
 *              Multipliers:
 *                small  → 0.85
 *                medium → 1.0  (default)
 *                large  → 1.2
 */

import type { FontSizeContextType, FontSizePreference } from '@/types/fontSize.types';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { storage } from '../utils/storage';

// Re-export types for consumers that imported from this file
export type { FontSizeContextType, FontSizePreference } from '@/types/fontSize.types';

// ==================== CONSTANTS ====================

const MULTIPLIERS: Record<FontSizePreference, number> = {
  small: 0.85,
  medium: 1.0,
  large: 1.2,
};

const DEFAULT_PREFERENCE: FontSizePreference = 'medium';

// ==================== CONTEXT ====================

const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined);

// ==================== PROVIDER ====================

export const FontSizeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [preference, setPreferenceState] = useState<FontSizePreference>(DEFAULT_PREFERENCE);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await storage.getFontSize();
        if (saved === 'small' || saved === 'medium' || saved === 'large') {
          setPreferenceState(saved);
        }
      } catch {
        // keep default
      } finally {
        setIsReady(true);
      }
    };
    void load();
  }, []);

  const setPreference = useCallback(async (size: FontSizePreference) => {
    setPreferenceState(size);
    await storage.setFontSize(size);
  }, []);

  const value = useMemo<FontSizeContextType>(
    () => ({
      preference,
      multiplier: MULTIPLIERS[preference],
      setPreference,
    }),
    [preference, setPreference]
  );

  if (!isReady) return null;

  return <FontSizeContext.Provider value={value}>{children}</FontSizeContext.Provider>;
};

// ==================== HOOK ====================

export const useFontSizeContext = (): FontSizeContextType => {
  const ctx = useContext(FontSizeContext);
  if (!ctx) {
    throw new Error('useFontSizeContext must be used within <FontSizeProvider>');
  }
  return ctx;
};
