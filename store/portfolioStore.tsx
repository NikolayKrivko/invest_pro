import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from 'react';
import { AssetType, ClosedAsset, Deal, PortfolioAsset, PortfolioState } from './types';

// ─────────────────────────────────────────────
// Вычисление портфеля из списка сделок
// ─────────────────────────────────────────────

function computeState(deals: Deal[]): {
  portfolio: PortfolioAsset[];
  closed: ClosedAsset[];
} {
  const assetMap: Record<
    string,
    {
      ticker: string;
      name: string;
      assetType: AssetType;
      deals: Deal[];
      qty: number;
      totalBuyCost: number;
      totalBuyQty: number;
      totalSellRevenue: number;
    }
  > = {};

  // Сортируем сделки по дате
  const sorted = [...deals].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  for (const deal of sorted) {
    const key = deal.assetTicker;

    if (!assetMap[key]) {
      assetMap[key] = {
        ticker: deal.assetTicker,
        name: deal.assetName,
        assetType: deal.assetType,
        deals: [],
        qty: 0,
        totalBuyCost: 0,
        totalBuyQty: 0,
        totalSellRevenue: 0,
      };
    }

    assetMap[key].deals.push(deal);

    if (deal.type === 'buy') {
      assetMap[key].qty += deal.quantity;
      assetMap[key].totalBuyCost += deal.totalCost;
      assetMap[key].totalBuyQty += deal.quantity;
    } else {
      assetMap[key].qty -= deal.quantity;
      assetMap[key].totalSellRevenue +=
        deal.quantity * deal.price -
        deal.commission -
        deal.exchangeCommission -
        deal.clearingCommission;
    }
  }

  const portfolio: PortfolioAsset[] = [];
  const closed: ClosedAsset[] = [];

  for (const key of Object.keys(assetMap)) {
    const a = assetMap[key];

    if (a.qty > 0) {
      const avgPrice = a.totalBuyQty > 0 ? a.totalBuyCost / a.totalBuyQty : 0;
      const currentPrice = a.deals[a.deals.length - 1].price;
      const totalValue = currentPrice * a.qty;
      const costBasis = avgPrice * a.qty;
      const pnl = totalValue - costBasis;
      const pnlPercent = costBasis !== 0 ? (pnl / costBasis) * 100 : 0;

      portfolio.push({
        ticker: a.ticker,
        name: a.name,
        assetType: a.assetType,
        quantity: a.qty,
        avgPrice,
        currentPrice,
        totalCost: a.totalBuyCost,
        totalValue,
        deals: a.deals,
        pnl,
        pnlPercent,
      });
    } else if (a.qty === 0 && a.deals.length > 0) {
      const pnl = a.totalSellRevenue - a.totalBuyCost;
      const lastSell = [...a.deals].reverse().find((d) => d.type === 'sell');

      closed.push({
        ticker: a.ticker,
        name: a.name,
        assetType: a.assetType,
        deals: a.deals,
        totalBuyCost: a.totalBuyCost,
        totalSellRevenue: a.totalSellRevenue,
        pnl,
        closedAt: lastSell?.date ?? a.deals[a.deals.length - 1].date,
      });
    }
  }

  return { portfolio, closed };
}

// ─────────────────────────────────────────────
// Seed данные
// ─────────────────────────────────────────────

const SEED_DEALS: Deal[] = [
  {
    id: '1',
    assetTicker: 'SBER',
    assetName: 'Сбербанк',
    assetType: 'stock',
    type: 'buy',
    quantity: 100,
    price: 285.5,
    nkd: 0,
    commission: 71.375,
    exchangeCommission: 28.55,
    clearingCommission: 5.71,
    date: '2024-01-15',
    totalCost: 28550 + 71.375 + 28.55 + 5.71,
  },
  {
    id: '2',
    assetTicker: 'GAZP',
    assetName: 'Газпром',
    assetType: 'stock',
    type: 'buy',
    quantity: 200,
    price: 148.2,
    nkd: 0,
    commission: 148.2,
    exchangeCommission: 29.64,
    clearingCommission: 5.93,
    date: '2024-01-20',
    totalCost: 29640 + 148.2 + 29.64 + 5.93,
  },
  {
    id: '3',
    assetTicker: 'OFZ26238',
    assetName: 'ОФЗ-26238',
    assetType: 'bond',
    type: 'buy',
    quantity: 50,
    price: 960,
    nkd: 18.5,
    commission: 24,
    exchangeCommission: 4.8,
    clearingCommission: 0.96,
    date: '2024-02-01',
    totalCost: 50 * 960 + 50 * 18.5 + 24 + 4.8 + 0.96,
  },
  {
    id: '4',
    assetTicker: 'TMOS',
    assetName: 'Тинькофф Индекс МосБиржи',
    assetType: 'etf',
    type: 'buy',
    quantity: 500,
    price: 6.82,
    nkd: 0,
    commission: 17.05,
    exchangeCommission: 3.41,
    clearingCommission: 0.68,
    date: '2024-02-10',
    totalCost: 500 * 6.82 + 17.05 + 3.41 + 0.68,
  },
  {
    id: '5',
    assetTicker: 'YNDX',
    assetName: 'Яндекс',
    assetType: 'stock',
    type: 'buy',
    quantity: 10,
    price: 3850,
    nkd: 0,
    commission: 192.5,
    exchangeCommission: 38.5,
    clearingCommission: 7.7,
    date: '2024-03-05',
    totalCost: 10 * 3850 + 192.5 + 38.5 + 7.7,
  },
  {
    id: '6',
    assetTicker: 'LKOH',
    assetName: 'Лукойл',
    assetType: 'stock',
    type: 'buy',
    quantity: 15,
    price: 7100,
    nkd: 0,
    commission: 532.5,
    exchangeCommission: 106.5,
    clearingCommission: 21.3,
    date: '2024-03-15',
    totalCost: 15 * 7100 + 532.5 + 106.5 + 21.3,
  },
  {
    id: '7',
    assetTicker: 'LKOH',
    assetName: 'Лукойл',
    assetType: 'stock',
    type: 'sell',
    quantity: 15,
    price: 7450,
    nkd: 0,
    commission: 558.75,
    exchangeCommission: 111.75,
    clearingCommission: 22.35,
    date: '2024-05-20',
    totalCost: 0,
  },
  {
    id: '8',
    assetTicker: 'SBER',
    assetName: 'Сбербанк',
    assetType: 'stock',
    type: 'buy',
    quantity: 50,
    price: 295.0,
    nkd: 0,
    commission: 73.75,
    exchangeCommission: 29.5,
    clearingCommission: 5.9,
    date: '2024-04-10',
    totalCost: 50 * 295 + 73.75 + 29.5 + 5.9,
  },
];

// ─────────────────────────────────────────────
// Reducer
// ─────────────────────────────────────────────

type Action = { type: 'ADD_DEAL'; payload: Deal } | { type: 'RECOMPUTE' };

function portfolioReducer(state: PortfolioState, action: Action): PortfolioState {
  switch (action.type) {
    case 'ADD_DEAL': {
      const newDeals = [...state.deals, action.payload];
      const { portfolio, closed } = computeState(newDeals);
      return { deals: newDeals, portfolio, closed };
    }

    case 'RECOMPUTE': {
      const { portfolio, closed } = computeState(state.deals);
      return { ...state, portfolio, closed };
    }

    default:
      return state;
  }
}

// ─────────────────────────────────────────────
// Начальное состояние
// ─────────────────────────────────────────────

function buildInitialState(): PortfolioState {
  const { portfolio, closed } = computeState(SEED_DEALS);
  return {
    deals: SEED_DEALS,
    portfolio,
    closed,
  };
}

// ─────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────

interface PortfolioContextValue {
  state: PortfolioState;
  addDeal: (deal: Omit<Deal, 'id' | 'totalCost'>) => void;
  recompute: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

// ─────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────

interface PortfolioProviderProps {
  children: ReactNode;
}

export function PortfolioProvider({ children }: PortfolioProviderProps) {
  const [state, dispatch] = useReducer(
    portfolioReducer,
    undefined, // начальный аргумент (не используем)
    buildInitialState // функция-инициализатор (вызывается один раз)
  );

  const addDeal = useCallback((dealData: Omit<Deal, 'id' | 'totalCost'>) => {
    const totalCost =
      dealData.type === 'buy'
        ? dealData.quantity * dealData.price +
          dealData.nkd * dealData.quantity +
          dealData.commission +
          dealData.exchangeCommission +
          dealData.clearingCommission
        : 0;

    const deal: Deal = {
      ...dealData,
      // crypto.randomUUID() доступен в Expo SDK 49+
      // если нужна совместимость со старыми версиями — замените на uuid библиотеку
      id: Math.random().toString(36).slice(2) + Date.now().toString(36),
      totalCost,
    };

    dispatch({ type: 'ADD_DEAL', payload: deal });
  }, []);

  const recompute = useCallback(() => {
    dispatch({ type: 'RECOMPUTE' });
  }, []);

  // Мемоизируем значение контекста, чтобы не вызывать лишних ре-рендеров
  const value = useMemo<PortfolioContextValue>(
    () => ({ state, addDeal, recompute }),
    [state, addDeal, recompute]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

// ─────────────────────────────────────────────
// Хук для использования в компонентах
// ─────────────────────────────────────────────

export function usePortfolioStore(): PortfolioContextValue {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error(
      'usePortfolioStore must be used within a <PortfolioProvider>. ' +
        'Убедитесь, что компонент обёрнут в <PortfolioProvider>.'
    );
  }

  return context;
}
