/**
 * @file types/fontSize.types.ts
 * @description Types for the font-size preference system.
 * @created 2026-05-05
 */

// ==================== FONT SIZE PREFERENCE ====================

export type FontSizePreference = 'small' | 'medium' | 'large';

export interface FontSizeContextType {
  /** Current user preference */
  preference: FontSizePreference;
  /** Numeric multiplier applied to all font sizes */
  multiplier: number;
  /** Change preference and persist to storage */
  setPreference: (size: FontSizePreference) => Promise<void>;
}
