/**
 * @file locales/ru/home.ts
 * @description Russian — home namespace
 *              Translations for HomeScreen, PlanScreen, BookmarkScreen.
 */

const home = {
  // Home
  home: 'Главная',
  welcomeTitle: 'Портфель',
  welcomeSubtitle: 'Учёт облигаций, акций и других инвестиций в одном месте',
  // Portfolio
  portfolio: 'Портфель',
  totalValue: 'Общая стоимость',
  dailyChange: 'Изменение за день',
  // Assets
  assets: 'Активы',
  bonds: 'Облигации',
  stocks: 'Акции',
  etf: 'ETF',
  currencies: 'Валюты',
  crypto: 'Крипто',
  addAsset: 'Добавить актив',
  // Plan
  plan: 'План',
  planEmpty: 'Нет активного плана',
  planStart: 'Создать план',
  // Bookmarks / Watchlist
  bookmarks: 'Избранное',
  bookmarksEmpty: 'Список избранного пуст',
  bookmarksAdd: 'Добавить в избранное',
  // Navigation
  search: 'Поиск',
  history: 'История',
  analytics: 'Аналитика',
} as const;

export default home;
