// ==================== ИНТЕРФЕЙСЫ ДЛЯ ТЕМЫ ====================

/**
 * Full colour palette for the app.
 * Every hardcoded colour literal in every component must map to a token here.
 *
 * Groups:
 *  - App shell      : background, backgroundElevated, surface
 *  - Accent (purple): accent, accentLight, accentBg, accentGradientStart/End
 *  - Text           : textPrimary, textSecondary, textMuted, textOnAccent
 *  - Borders        : border, borderStrong, borderSubtle
 *  - Interactive    : controlBg, controlIcon (close-button, chips, badges)
 *  - Selection      : selectedBg, selectedText, selectedSublabel
 *  - Cards / modals : itemBg, itemBorder
 *  - Preview        : previewBg, previewText
 *  - Tab bar        : tabBarBg, tabActiveBg, tabActiveIcon, tabInactiveIcon
 *  - Donate card    : donateGradientStart, donateGradientEnd, donateBtnBg, donateBtnText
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
  /** Gradient start for donate card / top shimmer */
  accentGradientStart: string;
  /** Gradient end for donate card */
  accentGradientEnd: string;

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

  // ── Preview box (FontSizeModal) ───────────────────────────
  previewBg: string;
  previewText: string;

  // ── Tab bar ───────────────────────────────────────────────
  tabBarBg: string;
  /** Shadow base colour (hex, not rgba — required for iOS shadowColor) */
  tabBarShadow: string;
  /** Shadow opacity — separate from color for correct iOS shadow rendering */
  tabBarShadowOpacity: number;
  /** Top border / separator colour for the tab bar */
  tabBarBorder: string;
  tabActiveBg: string;
  tabActiveIcon: string;
  tabInactiveIcon: string;

  // ── Donate card ───────────────────────────────────────────
  donateGradientStart: string;
  donateGradientEnd: string;
  donateBtnBg: string;
  donateBtnText: string;

  // ── Settings icon backgrounds ─────────────────────────────
  /** Background for theme icon (purple) */
  settingsIconThemeBg: string;
  /** Background for language icon (blue) */
  settingsIconLanguageBg: string;
  /** Background for font-size / contact icon (green) */
  settingsIconGreenBg: string;
  /** Background for report-bug icon (orange) */
  settingsIconBugBg: string;

  // ── Overlay / shadow ──────────────────────────────────────
  /** Dimmed modal backdrop overlay */
  overlay: string;
  /** Generic shadow colour (hex — required by iOS shadowColor) */
  shadow: string;

  // ── Toggle switch ─────────────────────────────────────────
  /** Toggle ON gradient start */
  toggleGradientStart: string;
  /** Toggle ON gradient end */
  toggleGradientEnd: string;
  /** Toggle thumb / knob colour */
  toggleThumb: string;

  // ── Theme modal icon colours (unselected state) ───────────
  /** Sun icon tint when not selected */
  themeIconLight: string;
  /** Moon icon tint when not selected */
  themeIconDark: string;
  /** Monitor icon tint when not selected */
  themeIconSystem: string;

  // ── Semantic states ───────────────────────────────────────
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
