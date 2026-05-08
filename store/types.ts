export type AssetType = 'stock' | 'bond' | 'etf' | 'futures' | 'currency' | 'other';
export type DealType = 'buy' | 'sell';

export interface Deal {
  id: string;
  assetTicker: string;
  assetName: string;
  assetType: AssetType;
  type: DealType;
  quantity: number;
  price: number;
  nkd: number;
  commission: number;
  exchangeCommission: number;
  clearingCommission: number;
  date: string;
  totalCost: number;
}

export interface PortfolioAsset {
  ticker: string;
  name: string;
  assetType: AssetType;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  totalCost: number;
  totalValue: number;
  deals: Deal[];
  pnl: number;
  pnlPercent: number;
}

export interface ClosedAsset {
  ticker: string;
  name: string;
  assetType: AssetType;
  deals: Deal[];
  totalBuyCost: number;
  totalSellRevenue: number;
  pnl: number;
  closedAt: string;
}

export interface PortfolioState {
  deals: Deal[];
  portfolio: PortfolioAsset[];
  closed: ClosedAsset[];
}
