/**
 * @file locales/en/home.ts
 * @description English — home namespace
 *              Translations for HomeScreen, PlanScreen, BookmarkScreen.
 */

const home = {
  // Home
  home: 'Home',
  welcomeTitle: 'Portfolio',
  welcomeSubtitle: 'Track bonds, stocks and other investments in one place',
  // Portfolio
  portfolio: 'Portfolio',
  totalValue: 'Total Value',
  dailyChange: 'Daily Change',
  // Assets
  assets: 'Assets',
  bonds: 'Bonds',
  stocks: 'Stocks',
  etf: 'ETF',
  currencies: 'Currencies',
  crypto: 'Crypto',
  addAsset: 'Add Asset',
  // Plan
  plan: 'Plan',
  planEmpty: 'No active plan',
  planStart: 'Create Plan',
  // Bookmarks / Watchlist
  bookmarks: 'Watchlist',
  bookmarksEmpty: 'Watchlist is empty',
  bookmarksAdd: 'Add to Watchlist',
  // Navigation
  search: 'Search',
  history: 'History',
  analytics: 'Analytics',
} as const;

export default home;
