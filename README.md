<div align="center">

<h1>InvestPro</h1>

<p>
  <strong>Мобильное приложение для отслеживания инвестиционного портфеля</strong>
</p>

<p>
  <img src="https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/Expo-54.0.33-000020?logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/TypeScript-5.9.2-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/i18n-3%20languages-26A17B?logo=googletranslate&logoColor=white" alt="Languages" />
</p>

<p>
  <a href="#-функционал">Функционал</a> •
  <a href="#-установка">Установка</a> •
  <a href="#-архитектура">Архитектура</a> •
  <a href="#-темы-и-кастомизация">Темы</a>
</p>

</div>

---

## О проекте

**InvestPro** — это кроссплатформенное мобильное приложение для управления инвестиционным портфелем. Отслеживайте активы, анализируйте прибыль и убытки (P&L), просматривайте историю сделок и визуализируйте распределение капитала — всё в одном приложении с адаптивным интерфейсом.

Приложение построено на **Expo** с использованием **Expo Router** для навигации и **React Context API** для управления состоянием. Полностью типизировано на TypeScript и поддерживает адаптивный дизайн для телефонов, планшетов и складных устройств.

---

## Функционал

### Портфель и активы
- Сводка портфеля: общая стоимость, вложенные средства, P&L в абсолютном и процентном выражении
- Список активов с текущей ценой, количеством и долей в портфеле
- Визуализация распределения активов (график + легенда)
- История сделок по каждому активу с детализацией комиссий
- Бейджи типов активов (акции, облигации, ETF, фьючерсы, валюта)

### Настройки и персонализация
- **Темы**: светлая, тёмная, системная (автоматически следует за ОС)
- **Языки**: Русский, English, 中文 (3 языка, легко расширяется)
- **Размер шрифта**: маленький, средний, большой
- Живое превью размера шрифта перед применением

### UI / UX
- Кастомный анимированный **TabBar** с эффектами пружины (Spring)
- Модальные окна с **BlurView** и анимированным появлением (Moti)
- Адаптивная вёрстка: телефон → планшет → складное устройство → десктоп
- Дизайн-система на основе **тематических токенов** (единый источник правды для всех цветов)
- Поддержка **Safe Area** и разных ориентаций экрана

### Технические особенности
- Полная типизация TypeScript (строгий режим)
- Мемоизация стилей и вычислений (`useMemo`, `useCallback`)
- Контекст-ориентированная архитектура (Theme, Language, FontSize, Device, Portfolio)
- Сохранение настроек в AsyncStorage
- Форматирование валют, чисел и процентов

---

## Установка

### Требования
- Node.js >= 18
- npm или yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio / Xcode (для эмуляторов) или физическое устройство с Expo Go

### Быстрый старт

```bash
# 1. Клонируйте репозиторий
git clone https://github.com/NikolayKrivko/invest_pro.git
cd invest_pro

# 2. Установите зависимости
npm install

# 3. Запустите приложение
npm start        # Metro bundler
# или
npm run android  # Android эмулятор/устройство
npm run ios      # iOS эмулятор/устройство
npm run web      # Веб-версия
```

### Сборка

```bash
# Preview сборка (EAS)
npx eas build --profile preview

# Production сборка
npx eas build --profile production
```

> Для сборки требуется настроенный **EAS** (Expo Application Services) аккаунт.

---

## Архитектура

### Стек технологий

| Категория | Технология |
|-----------|------------|
| Фреймворк | [Expo](https://expo.dev) + [React Native](https://reactnative.dev) |
| Навигация | [Expo Router](https://docs.expo.dev/router/introduction/) (File-based) |
| Анимации | [Moti](https://moti.fyi) |
| Иконки | [Lucide React Native](https://lucide.dev) |
| Градиенты | [Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) |
| Локализация | [i18next](https://www.i18next.com) + react-i18next |
| Хранение | AsyncStorage (через обёртку `utils/storage`) |
| Стили | StyleSheet + Dynamic Styles с адаптивными токенами |

### Структура проекта

```
invest_pro/
├── app/                        # Экраны приложения (Expo Router)
│   ├── (home)/                 # Группа маршрутов
│   │   ├── index.tsx           # Экран портфеля (HomeScreen)
│   │   ├── DealHistory.tsx     # История сделок по активу
│   │   └── _layout.tsx         # Layout группы
│   ├── settings.tsx            # Экран настроек
│   ├── deals.tsx               # Экран сделок (заглушка)
│   ├── closed.tsx              # Закрытые позиции (заглушка)
│   └── _layout.tsx             # Корневой layout с провайдерами
│
├── components/                 # Компоненты
│   ├── modals/                 # Модальные окна
│   │   ├── ModalShell.tsx      # Базовая обёртка модалки
│   │   ├── ThemeModal.tsx      # Выбор темы
│   │   ├── FontSizeModal.tsx   # Выбор размера шрифта
│   │   ├── LanguageModal.tsx   # Выбор языка
│   │   └── OptionCard.tsx      # Карточка опции в сетке
│   ├── settings/               # Компоненты настроек
│   │   ├── SettingsItem.tsx    # Элемент настройки
│   │   ├── SettingsGroup.tsx   # Группа настроек
│   │   ├── Toggle.tsx          # Анимированный переключатель
│   │   └── useSettingsModal.ts # Хук для управления модалками
│   ├── TabBar.tsx              # Кастомный TabBar
│   ├── Container.tsx           # Адаптивный контейнер
│   └── AssetTypeBadge.tsx      # Бейдж типа актива
│
├── contexts/                   # React Context провайдеры
│   ├── ThemeContext.tsx          # Тема (light / dark / system)
│   ├── LanguageContext.tsx       # Язык и локализация
│   ├── FontSizeContext.tsx       # Размер шрифта
│   └── DeviceProvider.tsx        # Информация об устройстве
│
├── store/                      # Состояние приложения
│   ├── portfolioStore.tsx      # Портфель, сделки, P&L
│   └── types.ts                # Типы портфеля и сделок
│
├── constants/                  # Константы
│   ├── themes.ts               # Палитры цветов (light / dark)
│   ├── device.ts               # Токены отступов и шрифтов
│   ├── config.ts               # Конфигурация приложения
│   └── languageConfig.ts       # Конфигурация языков
│
├── types/                      # Глобальные TypeScript типы
│   ├── theme.types.ts          # Интерфейс ThemeColors
│   ├── tabbar.types.ts         # Типы для TabBar
│   ├── modal.types.ts          # Типы для модалок
│   └── ...
│
├── locales/                    # Переводы (i18n)
│   ├── ru/                     # Русский
│   ├── en/                     # English
│   └── zh/                     # 中文
│
├── hooks/                      # Кастомные хуки
│   └── useDevice.ts            # Адаптивные токены
│
└── utils/                      # Утилиты
    ├── storage.ts              # AsyncStorage обёртка
    └── format.ts               # Форматирование чисел/валют
```

---

## Темы и кастомизация

### Цветовая система

Все цвета приложения определены в едином файле `constants/themes.ts`. Нет ни одного "захардкоженного" цвета в компонентах — всё читается через хук `useTheme()`.

#### Семантические токены

| Группа | Примеры | Описание |
|--------|---------|----------|
| **App Shell** | `background`, `backgroundElevated`, `surface` | Фоны экранов и карточек |
| **Accent** | `accent`, `accentLight`, `accentBg` | Фиолетовый акцент |
| **Gradients** | `gradientPrimaryStart/End`, `gradientSecondaryStart/End` | Градиенты заголовков и CTA |
| **Text** | `textPrimary`, `textSecondary`, `textMuted` | Иерархия текста |
| **Navigation** | `navBarBg`, `navActiveIcon`, `navInactiveIcon` | TabBar |
| **Switch** | `switchGradientStart/End`, `switchThumb` | Переключатели |
| **Icon** | `iconAccentBg`, `iconInfoBg`, `iconSuccessBg` | Фоны иконок в настройках |
| **Semantic** | `error`, `success`, `disabled` | Состояния (ошибка, успех, отключено) |

### Режимы темы

- **Light**: светлые фоны, тёмный текст, фиолетовый акцент
- **Dark**: тёмные фоны, белый текст, приглушённый фиолетовый
- **System**: автоматически следует за настройками ОС

---

## Разработка

### Линтинг и типизация

```bash
# Проверка TypeScript
npx tsc --noEmit

# Линтинг
npm run lint

# Форматирование
npx prettier --write .
```

### Добавление нового языка

1. Создайте папку `locales/xx/` с файлами `common.ts`, `settings.ts`, `home.ts`
2. Импортируйте в `locales/index.ts`
3. Добавьте код языка в `types/language.types.ts`
4. Добавьте опцию в `constants/languageConfig.ts`

### Добавление новой темы

1. Добавьте новый ключ в `THEMES` в `constants/themes.ts`
2. Расширьте `ThemeMode` в `types/theme.types.ts`

---

## Лицензия

Этот проект распространяется под лицензией **MIT**.

---

<div align="center">

Сделано с помощью [Expo](https://expo.dev) и [React Native](https://reactnative.dev)

</div>
