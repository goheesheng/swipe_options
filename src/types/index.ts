import type { OptionType, UnderlyingAsset } from "@/lib/constants";

export type { OptionType, UnderlyingAsset };

export interface Option {
  id: string;
  underlying: UnderlyingAsset;
  optionType: OptionType;
  strike: number;
  expiry: number; // Unix timestamp
  premium: number;
  iv: number; // Implied volatility
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
  bidPrice: number;
  askPrice: number;
  volume: number;
  openInterest: number;
}

export interface Order {
  id: string;
  option: Option;
  side: "buy" | "sell";
  size: number;
  price: number;
  status: "pending" | "filled" | "cancelled" | "expired";
  createdAt: number;
  filledAt?: number;
  txHash?: string;
}

export interface Position {
  id: string;
  option: Option;
  side: "long" | "short";
  size: number;
  entryPrice: number;
  currentPrice: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  openedAt: number;
  expiresAt: number;
}

export interface MarketData {
  asset: UnderlyingAsset;
  price: number;
  change24h: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  lastUpdated: number;
}

export interface TradePreview {
  cost: number;
  positionSize: number;
  impliedLeverage: number;
  maxPayout: number;
  maxLoss: number;
  breakEven: number;
  payoutRatio: number;
  profitScenario: {
    condition: string;
    pnl: number;
    pnlPercent: number;
  };
  lossScenario: {
    condition: string;
    pnl: number;
    pnlPercent: number;
  };
}

export interface Greeks {
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
  rho?: number;
}

export interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  isConnecting: boolean;
  balance: {
    usdc: number;
    eth: number;
  };
}

export interface TradingState {
  selectedAsset: UnderlyingAsset;
  selectedExpiry: number; // Days until expiry
  selectedOptionType: OptionType;
  selectedStrike: number | null;
  selectedOption: Option | null;
  orderSize: number;
  orderSide: "buy" | "sell";
  sliderPercent: number;
}

export interface UIState {
  theme: "dark" | "light";
  isTradeModalOpen: boolean;
  isConfirmModalOpen: boolean;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  message?: string;
  timestamp: number;
}
