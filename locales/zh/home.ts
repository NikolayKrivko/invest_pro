/**
 * @file locales/zh/home.ts
 * @description Chinese Simplified — home namespace
 *              Translations for HomeScreen, PlanScreen, BookmarkScreen.
 */

const home = {
  // Home
  home: '首页',
  welcomeTitle: '投资组合',
  welcomeSubtitle: '在一处管理债券、股票和其他投资',
  // Portfolio
  portfolio: '投资组合',
  totalValue: '总价值',
  dailyChange: '日变动',
  // Assets
  assets: '资产',
  bonds: '债券',
  stocks: '股票',
  etf: 'ETF',
  currencies: '外汇',
  crypto: '加密货币',
  addAsset: '添加资产',
  // Plan
  plan: '计划',
  planEmpty: '没有进行中的计划',
  planStart: '创建计划',
  // Bookmarks / Watchlist
  bookmarks: '自选',
  bookmarksEmpty: '自选列表为空',
  bookmarksAdd: '添加到自选',
  // Navigation
  search: '搜索',
  history: '历史',
  analytics: '分析',
} as const;

export default home;
