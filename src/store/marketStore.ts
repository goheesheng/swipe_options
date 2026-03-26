import { create } from "zustand";
import type { MarketData, Option } from "@/types";
import type { UnderlyingAsset } from "@/lib/constants";

interface MarketStore {
  prices: Record<UnderlyingAsset, number>;
  marketData: Record<UnderlyingAsset, MarketData | null>;
  options: Option[];
  isLoading: boolean;
  lastUpdated: number | null;
  error: string | null;

  setPrice: (asset: UnderlyingAsset, price: number) => void;
  setMarketData: (asset: UnderlyingAsset, data: MarketData) => void;
  setOptions: (options: Option[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useMarketStore = create<MarketStore>((set) => ({
  prices: {
    ETH: 0,
    BTC: 0,
  },
  marketData: {
    ETH: null,
    BTC: null,
  },
  options: [],
  isLoading: false,
  lastUpdated: null,
  error: null,

  setPrice: (asset, price) =>
    set((state) => ({
      prices: { ...state.prices, [asset]: price },
      lastUpdated: Date.now(),
    })),

  setMarketData: (asset, data) =>
    set((state) => ({
      marketData: { ...state.marketData, [asset]: data },
      lastUpdated: Date.now(),
    })),

  setOptions: (options) =>
    set({
      options,
      lastUpdated: Date.now(),
    }),

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),
}));
