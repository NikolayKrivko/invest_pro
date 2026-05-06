/**
 * @file themes.ts
 * @description Single source of truth for every colour in the app.
 *              All components read colours from here via useTheme().
 *              No hardcoded colour literals anywhere else.
 */

import { ThemeColors } from '../types/theme.types';

// ==================== ACCENT CONSTANTS ====================
// Shared across both themes — accent is always purple.

const ACCENT = '#8b5cf6';
const ACCENT_LIGHT = '#a78bfa';
const ACCENT_BG_DARK = 'rgba(139, 92, 246, 0.1)';
const ACCENT_BG_LIGHT = '#f5f3ff';
const TEXT_ON_ACCENT = '#ffffff';

// ==================== PALETTES ====================

export const THEMES: Record<'light' | 'dark', ThemeColors> = {
  // ╔══════════════════════════════════════════════╗
  // ║              LIGHT THEME                     ║
  // ╚══════════════════════════════════════════════╝
  light: {
    // ── App shell ──────────────────────────────────
    background: '#f9fafb',
    backgroundElevated: '#f0f4f8',
    surface: '#ffffff',

    // ── Accent ─────────────────────────────────────
    accent: ACCENT,
    accentLight: ACCENT_LIGHT,
    accentBg: ACCENT_BG_LIGHT,
    accentGradientStart: '#8b5cf6',
    accentGradientEnd: '#ec4899',

    // ── Text ───────────────────────────────────────
    textPrimary: '#111827',
    textSecondary: '#6b7280',
    textMuted: '#9ca3af',
    textOnAccent: TEXT_ON_ACCENT,

    // ── Borders ────────────────────────────────────
    border: '#e5e7eb',
    borderStrong: '#d1d5db',
    borderSubtle: '#f3f4f6',

    // ── Interactive controls ───────────────────────
    controlBg: '#f3f4f6',
    controlIcon: '#6b7280',

    // ── Selection state ────────────────────────────
    selectedBg: ACCENT_BG_LIGHT,
    selectedText: ACCENT,
    selectedSublabel: ACCENT_LIGHT,
    itemBg: '#f9fafb',
    itemBorder: '#f3f4f6',

    // ── Preview box ────────────────────────────────
    previewBg: '#f9fafb',
    previewText: '#4b5563',

    // ── Tab bar ────────────────────────────────────
    tabBarBg: '#ffffff',
    tabBarShadow: '#000000',
    tabBarShadowOpacity: 0.1,
    tabBarBorder: 'rgba(0, 0, 0, 0.08)',
    tabActiveBg: `${ACCENT}18`,
    tabActiveIcon: ACCENT,
    tabInactiveIcon: '#9ca3af',

    // ── Donate card ────────────────────────────────
    donateGradientStart: '#8b5cf6',
    donateGradientEnd: '#ec4899',
    donateBtnBg: '#ffffff',
    donateBtnText: '#7c3aed',

    // ── Settings icon backgrounds ─────────────────
    settingsIconThemeBg: '#8b5cf6',
    settingsIconLanguageBg: '#3b82f6',
    settingsIconGreenBg: '#10b981',
    settingsIconBugBg: '#f97316',

    // ── Overlay / shadow ──────────────────────────
    overlay: 'rgba(0,0,0,0.6)',
    shadow: '#000000',

    // ── Toggle switch ─────────────────────────────
    toggleGradientStart: '#8b5cf6',
    toggleGradientEnd: '#6366f1',
    toggleThumb: '#ffffff',

    // ── Theme modal icon colours ──────────────────
    themeIconLight: '#f59e0b',
    themeIconDark: '#818cf8',
    themeIconSystem: '#10b981',

    // ── Semantic states ────────────────────────────
    error: '#ef4444',
    errorBg: '#fef2f2',
    success: '#22c55e',
    successBg: '#f0fdf4',
    disabled: '#9ca3af',
    disabledBg: '#f3f4f6',
  },

  // ╔══════════════════════════════════════════════╗
  // ║              DARK THEME                      ║
  // ╚══════════════════════════════════════════════╝
  dark: {
    // ── App shell ──────────────────────────────────
    background: '#020617',
    backgroundElevated: '#0f172a',
    surface: '#111827',

    // ── Accent ─────────────────────────────────────
    accent: ACCENT,
    accentLight: ACCENT_LIGHT,
    accentBg: ACCENT_BG_DARK,
    accentGradientStart: '#312e81',
    accentGradientEnd: '#4c1d95',

    // ── Text ───────────────────────────────────────
    textPrimary: '#ffffff',
    textSecondary: '#9ca3af',
    textMuted: '#6b7280',
    textOnAccent: TEXT_ON_ACCENT,

    // ── Borders ────────────────────────────────────
    border: '#374151',
    borderStrong: '#4b5563',
    borderSubtle: 'rgba(55, 65, 81, 0.4)',

    // ── Interactive controls ───────────────────────
    controlBg: '#374151',
    controlIcon: '#9ca3af',

    // ── Selection state ────────────────────────────
    selectedBg: ACCENT_BG_DARK,
    selectedText: ACCENT,
    selectedSublabel: ACCENT_LIGHT,
    itemBg: 'rgba(55, 65, 81, 0.3)',
    itemBorder: '#374151',

    // ── Preview box ────────────────────────────────
    previewBg: 'rgba(55, 65, 81, 0.3)',
    previewText: '#d1d5db',

    // ── Tab bar ────────────────────────────────────
    tabBarBg: '#1e293b',
    tabBarShadow: '#000000',
    tabBarShadowOpacity: 0.4,
    tabBarBorder: 'rgba(255, 255, 255, 0.08)',
    tabActiveBg: `${ACCENT}20`,
    tabActiveIcon: ACCENT,
    tabInactiveIcon: '#94a3b8',

    // ── Donate card ────────────────────────────────
    donateGradientStart: '#312e81',
    donateGradientEnd: '#7c3aed',
    donateBtnBg: ACCENT,
    donateBtnText: '#ffffff',

    // ── Settings icon backgrounds ─────────────────
    settingsIconThemeBg: '#8b5cf6',
    settingsIconLanguageBg: '#3b82f6',
    settingsIconGreenBg: '#10b981',
    settingsIconBugBg: '#f97316',

    // ── Overlay / shadow ──────────────────────────
    overlay: 'rgba(0,0,0,0.6)',
    shadow: '#000000',

    // ── Toggle switch ─────────────────────────────
    toggleGradientStart: '#8b5cf6',
    toggleGradientEnd: '#6366f1',
    toggleThumb: '#ffffff',

    // ── Theme modal icon colours ──────────────────
    themeIconLight: '#f59e0b',
    themeIconDark: '#818cf8',
    themeIconSystem: '#10b981',

    // ── Semantic states ────────────────────────────
    error: '#f87171',
    errorBg: 'rgba(239, 68, 68, 0.12)',
    success: '#4ade80',
    successBg: 'rgba(34, 197, 94, 0.12)',
    disabled: '#4b5563',
    disabledBg: '#1f2937',
  },
};
