// ==================== ИНТЕРФЕЙСЫ ДЛЯ ТЕМЫ ====================

/**
 * Full colour palette for the app.
 * Every hardcoded colour literal in every component must map to a token here.
 *
 * Naming rules:
 *  - No component-specific names (e.g. no "donate", "tabBar", "toggle").
 *  - Use semantic / structural names: nav*, switch*, promo*, sample*, icon*.
 *  - Re-used literal colours are declared once as constants in themes.ts.
 *
 * Groups:
 *  - App shell      : background, backgroundElevated, surface
 *  - Accent (purple): accent, accentLight, accentBg
 *  - Gradients      : gradientPrimaryStart/End, gradientSecondaryStart/End
 *  - Text           : textPrimary, textSecondary, textMuted, textOnAccent
 *  - Borders        : border, borderStrong, borderSubtle
 *  - Interactive    : controlBg, controlIcon (close-button, chips, badges)
 *  - Selection      : selectedBg, selectedText, selectedSublabel
 *  - Cards / modals : itemBg, itemBorder
 *  - Sample box     : sampleBg, sampleText (e.g. font-size preview)
 *  - Navigation     : navBarBg, navShadowColor, navShadowOpacity, navBorder,
 *                     navActiveBg, navActiveIcon, navInactiveIcon
 *  - Promo / CTA    : promoBtnBg, promoBtnText
 *  - Icon accents   : iconAccentBg, iconInfoBg, iconSuccessBg, iconWarningBg
 *  - Chart / misc   : colorAmber, colorIndigo, colorEmerald
 *  - Overlay        : overlay, shadow
 *  - Switch         : switchGradientStart/End, switchThumb
 *  - Semantic states: error, errorBg, success, successBg, disabled, disabledBg
 */
export interface ThemeColors {
  // ── App shell ─────────────────────────────────────────────
  /** Main screen background */
  background: string;
  /** Slightly elevated background (e.g. top gradient base) */
  backgroundElevated: string;
  /** Card / sheet / modal surface */
  surface: string;

  // ── Accent (purple family) ────────────────────────────────
  /** Primary accent — borders, selected text, underlines */
  accent: string;
  /** Lighter accent — selected sublabel, secondary accent text */
  accentLight: string;
  /** Very faint accent fill — selected card background */
  accentBg: string;

  // ── Gradients ─────────────────────────────────────────────
  /** Primary gradient start (used in headers, top shimmer) */
  gradientPrimaryStart: string;
  /** Primary gradient end */
  gradientPrimaryEnd: string;
  /** Secondary gradient start (used in promo cards, donate) */
  gradientSecondaryStart: string;
  /** Secondary gradient end */
  gradientSecondaryEnd: string;

  // ── Text ──────────────────────────────────────────────────
  /** Main body / title text */
  textPrimary: string;
  /** Secondary / description text */
  textSecondary: string;
  /** Muted / placeholder text */
  textMuted: string;
  /** Text rendered on top of accent surfaces (always white) */
  textOnAccent: string;

  // ── Borders ───────────────────────────────────────────────
  /** Default divider / card border */
  border: string;
  /** Stronger border (modal sheet outline) */
  borderStrong: string;
  /** Subtle separator (row divider inside cards) */
  borderSubtle: string;

  // ── Interactive controls ───────────────────────────────────
  /** Background of close-button / chip / badge */
  controlBg: string;
  /** Icon colour inside close-button / chip */
  controlIcon: string;

  // ── Selection state ───────────────────────────────────────
  /** Background of a selected option card */
  selectedBg: string;
  /** Primary text of a selected option card (= accent) */
  selectedText: string;
  /** Sublabel of a selected option card (= accentLight) */
  selectedSublabel: string;
  /** Background of an unselected option card */
  itemBg: string;
  /** Border of an unselected option card */
  itemBorder: string;

  // ── Sample box (e.g. FontSizeModal preview) ──────────────
  /** Background of a demo / preview box */
  sampleBg: string;
  /** Text colour inside a demo / preview box */
  sampleText: string;

  // ── Navigation bar (tab bar) ──────────────────────────────
  navBarBg: string;
  /** Shadow base colour (hex, not rgba — required for iOS shadowColor) */
  navShadowColor: string;
  /** Shadow opacity — separate from color for correct iOS shadow rendering */
  navShadowOpacity: number;
  /** Top border / separator colour for the nav bar */
  navBorder: string;
  navActiveBg: string;
  navActiveIcon: string;
  navInactiveIcon: string;

  // ── Promo / CTA card ─────────────────────────────────────
  /** Promo card button background */
  promoBtnBg: string;
  /** Promo card button text colour */
  promoBtnText: string;

  // ── Icon accent backgrounds ───────────────────────────────
  /** Purple icon background (theme, branding) */
  iconAccentBg: string;
  /** Blue icon background (language, info) */
  iconInfoBg: string;
  /** Green icon background (success, contact) */
  iconSuccessBg: string;
  /** Orange icon background (warning, bug report) */
  iconWarningBg: string;

  // ── Overlay / shadow ──────────────────────────────────────
  /** Dimmed modal backdrop overlay */
  overlay: string;
  /** Generic shadow colour (hex — required by iOS shadowColor) */
  shadow: string;

  // ── Switch / toggle ─────────────────────────────────────
  /** Switch ON gradient start */
  switchGradientStart: string;
  /** Switch ON gradient end */
  switchGradientEnd: string;
  /** Switch thumb / knob colour */
  switchThumb: string;

  // ── Extra palette colours (charts, misc icons) ──────────
  /** Amber / orange — sun icon, chart slice */
  colorAmber: string;
  /** Indigo — moon icon, chart slice */
  colorIndigo: string;
  /** Emerald / green — monitor icon, chart slice */
  colorEmerald: string;

  // ── Semantic states ─────────────────────────────────────
  /** Error / destructive colour (red family) */
  error: string;
  /** Faint error background (for input borders, banners) */
  errorBg: string;
  /** Success / confirmation colour (green family) */
  success: string;
  /** Faint success background */
  successBg: string;
  /** Disabled element foreground (text, icon) */
  disabled: string;
  /** Disabled element background (button fill, card fill) */
  disabledBg: string;
}

/**
 * User-selected theme preference.
 * 'system' follows the OS colour scheme via useColorScheme().
 */
export type ThemeMode = 'light' | 'dark' | 'system';

/**
 * Theme context shape
 */
export interface ThemeContextType {
  /** Resolved colour palette (always light or dark — never 'system') */
  theme: ThemeColors;
  /** The user's explicit preference ('light' | 'dark' | 'system') */
  themeMode: ThemeMode;
  /** True when the resolved palette is the dark one */
  isDarkTheme: boolean;
  /** Change the user preference and persist it */
  setThemeMode: (mode: ThemeMode) => void;
}
