/**
 * @file themes.ts
 * @description Single source of truth for every colour in the app.
 *              All components read colours from here via useTheme().
 *              No hardcoded colour literals anywhere else.
 */

import { ThemeColors } from '../types/theme.types';

// ==================== SHARED CONSTANTS ====================
// These colours are reused across both themes or inside a single theme.
// Declaring them once eliminates duplication and makes updates trivial.

const ACCENT = '#8b5cf6';
const ACCENT_LIGHT = '#a78bfa';
const ACCENT_BG_DARK = 'rgba(139, 92, 246, 0.1)';
const ACCENT_BG_LIGHT = '#f5f3ff';
const TEXT_ON_ACCENT = '#ffffff';
const BLACK = '#000000';

// Semantic palette — used for icons, badges, chart slices, etc.
const AMBER = '#f59e0b';
const INDIGO = '#818cf8';
const EMERALD = '#10b981';
const ORANGE = '#f97316';
const BLUE = '#3b82f6';
const PINK = '#ec4899';
const INDIGO_DEEP = '#6366f1';

// ==================== PALETTES ====================

export const THEMES: Record<'light' | 'dark', ThemeColors> = {
  // ╔══════════════════════════════════════════════╗
  // ║              LIGHT THEME                     ║
  // ╚══════════════════════════════════════════════╝
  light: {
    // ── App shell ──────────────────────────────────
    background: '#f9fafb',
    backgroundElevated: '#f0f4f8',
    surface: TEXT_ON_ACCENT,

    // ── Accent ─────────────────────────────────────
    accent: ACCENT,
    accentLight: ACCENT_LIGHT,
    accentBg: ACCENT_BG_LIGHT,

    // ── Gradients ──────────────────────────────────
    gradientPrimaryStart: ACCENT,
    gradientPrimaryEnd: PINK,
    gradientSecondaryStart: ACCENT,
    gradientSecondaryEnd: PINK,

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

    // ── Sample / preview box ───────────────────────
    sampleBg: '#f9fafb',
    sampleText: '#4b5563',

    // ── Navigation bar ─────────────────────────────
    navBarBg: TEXT_ON_ACCENT,
    navShadowColor: BLACK,
    navShadowOpacity: 0.1,
    navBorder: 'rgba(0, 0, 0, 0.08)',
    navActiveBg: `${ACCENT}18`,
    navActiveIcon: ACCENT,
    navInactiveIcon: '#9ca3af',

    // ── Promo / CTA card ───────────────────────────
    promoBtnBg: TEXT_ON_ACCENT,
    promoBtnText: '#7c3aed',

    // ── Icon accent backgrounds ───────────────────
    iconAccentBg: ACCENT,
    iconInfoBg: BLUE,
    iconSuccessBg: EMERALD,
    iconWarningBg: ORANGE,

    // ── Overlay / shadow ──────────────────────────
    overlay: 'rgba(0,0,0,0.6)',
    shadow: BLACK,

    // ── Switch / toggle ───────────────────────────
    switchGradientStart: ACCENT,
    switchGradientEnd: INDIGO_DEEP,
    switchThumb: TEXT_ON_ACCENT,

    // ── Extra palette colours ─────────────────────
    colorAmber: AMBER,
    colorIndigo: INDIGO,
    colorEmerald: EMERALD,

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

    // ── Gradients ──────────────────────────────────
    gradientPrimaryStart: '#312e81',
    gradientPrimaryEnd: '#4c1d95',
    gradientSecondaryStart: '#312e81',
    gradientSecondaryEnd: '#7c3aed',

    // ── Text ───────────────────────────────────────
    textPrimary: TEXT_ON_ACCENT,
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

    // ── Sample / preview box ───────────────────────
    sampleBg: 'rgba(55, 65, 81, 0.3)',
    sampleText: '#d1d5db',

    // ── Navigation bar ─────────────────────────────
    navBarBg: '#1e293b',
    navShadowColor: BLACK,
    navShadowOpacity: 0.4,
    navBorder: 'rgba(255, 255, 255, 0.08)',
    navActiveBg: `${ACCENT}20`,
    navActiveIcon: ACCENT,
    navInactiveIcon: '#94a3b8',

    // ── Promo / CTA card ───────────────────────────
    promoBtnBg: ACCENT,
    promoBtnText: TEXT_ON_ACCENT,

    // ── Icon accent backgrounds ───────────────────
    iconAccentBg: ACCENT,
    iconInfoBg: BLUE,
    iconSuccessBg: EMERALD,
    iconWarningBg: ORANGE,

    // ── Overlay / shadow ──────────────────────────
    overlay: 'rgba(0,0,0,0.6)',
    shadow: BLACK,

    // ── Switch / toggle ───────────────────────────
    switchGradientStart: ACCENT,
    switchGradientEnd: INDIGO_DEEP,
    switchThumb: TEXT_ON_ACCENT,

    // ── Extra palette colours ─────────────────────
    colorAmber: AMBER,
    colorIndigo: INDIGO,
    colorEmerald: EMERALD,

    // ── Semantic states ────────────────────────────
    error: '#f87171',
    errorBg: 'rgba(239, 68, 68, 0.12)',
    success: '#4ade80',
    successBg: 'rgba(34, 197, 94, 0.12)',
    disabled: '#4b5563',
    disabledBg: '#1f2937',
  },
};
