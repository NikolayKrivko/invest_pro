// ─────────────────────────────────────────────
// Проверка доступности Intl
// ─────────────────────────────────────────────

const intlAvailable = typeof Intl !== 'undefined' && typeof Intl.NumberFormat !== 'undefined';

const dateIntlAvailable = typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat !== 'undefined';

// ─────────────────────────────────────────────
// Кэш форматтеров (создаём один раз — переиспользуем)
// ─────────────────────────────────────────────

const currencyFormatters: Record<number, Intl.NumberFormat> = {};
const numberFormatters: Record<number, Intl.NumberFormat> = {};

function getCurrencyFormatter(decimals: number): Intl.NumberFormat {
  if (!currencyFormatters[decimals]) {
    currencyFormatters[decimals] = new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return currencyFormatters[decimals];
}

function getNumberFormatter(decimals: number): Intl.NumberFormat {
  if (!numberFormatters[decimals]) {
    numberFormatters[decimals] = new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return numberFormatters[decimals];
}

// ─────────────────────────────────────────────
// Fallback-форматирование без Intl
// ─────────────────────────────────────────────

/**
 * Разбивает целую часть числа на группы по 3 с разделителем
 * Пример: 1234567 → "1 234 567"
 */
function groupDigits(intPart: string): string {
  let result = '';
  const len = intPart.length;

  for (let i = 0; i < len; i++) {
    if (i > 0 && (len - i) % 3 === 0) {
      result += '\u00A0'; // неразрывный пробел — стандарт для ru-RU
    }
    result += intPart[i];
  }

  return result;
}

function fallbackFormatNumber(value: number, decimals: number): string {
  const fixed = Math.abs(value).toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const grouped = groupDigits(intPart);
  const sign = value < 0 ? '-' : '';
  return decPart !== undefined ? `${sign}${grouped},${decPart}` : `${sign}${grouped}`;
}

function fallbackFormatCurrency(value: number, decimals: number): string {
  return `${fallbackFormatNumber(value, decimals)}\u00A0₽`;
}

// ─────────────────────────────────────────────
// Названия месяцев для fallback форматирования дат
// ─────────────────────────────────────────────

const MONTHS_SHORT: readonly string[] = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
] as const;

const MONTHS_LONG: readonly string[] = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
] as const;

function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

// ─────────────────────────────────────────────
// Публичные функции
// ─────────────────────────────────────────────

/**
 * Форматирует число как валюту в рублях
 * Пример: 28655.64 → "28 655,64 ₽"
 */
export function formatCurrency(value: number, decimals = 2): string {
  if (!isFinite(value)) return '— ₽';

  try {
    if (intlAvailable) {
      return getCurrencyFormatter(decimals).format(value);
    }
  } catch {
    // fallback ниже
  }

  return fallbackFormatCurrency(value, decimals);
}

/**
 * Форматирует число с разделителями групп разрядов
 * Пример: 1234.5 → "1 234,50"
 */
export function formatNumber(value: number, decimals = 2): string {
  if (!isFinite(value)) return '—';

  try {
    if (intlAvailable) {
      return getNumberFormatter(decimals).format(value);
    }
  } catch {
    // fallback ниже
  }

  return fallbackFormatNumber(value, decimals);
}

/**
 * Форматирует процент со знаком
 * Пример: 5.23 → "+5.23%", -1.5 → "-1.50%"
 */
export function formatPercent(value: number, decimals = 2): string {
  if (!isFinite(value)) return '—%';
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Форматирует ISO-дату в длинный формат
 * Пример: "2024-01-15" → "15.01.2024"
 */
export function formatDate(iso: string): string {
  if (!iso) return '—';

  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';

  try {
    if (dateIntlAvailable) {
      return d.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    }
  } catch {
    // fallback ниже
  }

  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

/**
 * Форматирует ISO-дату в короткий формат с месяцем словом
 * Пример: "2024-01-15" → "15 янв"
 */
export function formatDateShort(iso: string): string {
  if (!iso) return '—';

  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';

  try {
    if (dateIntlAvailable) {
      return d.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: 'short',
      });
    }
  } catch {
    // fallback ниже
  }

  return `${pad(d.getDate())} ${MONTHS_SHORT[d.getMonth()]}`;
}

/**
 * Форматирует ISO-дату в длинный формат с месяцем словом
 * Пример: "2024-01-15" → "15 января 2024"
 */
export function formatDateLong(iso: string): string {
  if (!iso) return '—';

  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';

  try {
    if (dateIntlAvailable) {
      return d.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    }
  } catch {
    // fallback ниже
  }

  return `${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Возвращает цвет для отображения P&L
 * Зелёный — прибыль, красный — убыток, серый — ноль
 */
export function getPnlColor(
  value: number,
  colors = { positive: '#22C55E', negative: '#EF4444', neutral: '#9CA3AF' }
): string {
  if (value > 0) return colors.positive;
  if (value < 0) return colors.negative;
  return colors.neutral;
}
