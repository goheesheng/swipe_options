import { create } from "zustand";
import type { UnderlyingAsset, OptionType } from "@/lib/constants";
import type { Option, TradingState } from "@/types";

interface TradingStore extends TradingState {
  setAsset: (asset: UnderlyingAsset) => void;
  setExpiry: (expiry: number) => void;
  setOptionType: (type: OptionType) => void;
  setStrike: (strike: number | null) => void;
  setSelectedOption: (option: Option | null) => void;
  setOrderSize: (size: number) => void;
  setOrderSide: (side: "buy" | "sell") => void;
  setSliderPercent: (percent: number) => void;
  reset: () => void;
}

const initialState: TradingState = {
  selectedAsset: "ETH",
  selectedExpiry: 1,
  selectedOptionType: "call",
  selectedStrike: null,
  selectedOption: null,
  orderSize: 0,
  orderSide: "buy",
  sliderPercent: 0,
};

export const useTradingStore = create<TradingStore>((set) => ({
  ...initialState,

  setAsset: (asset) =>
    set({
      selectedAsset: asset,
      selectedStrike: null,
      selectedOption: null,
    }),

  setExpiry: (expiry) =>
    set({
      selectedExpiry: expiry,
      selectedStrike: null,
      selectedOption: null,
    }),

  setOptionType: (type) =>
    set({
      selectedOptionType: type,
      selectedStrike: null,
      selectedOption: null,
    }),

  setStrike: (strike) => set({ selectedStrike: strike }),

  setSelectedOption: (option) =>
    set({
      selectedOption: option,
      selectedStrike: option?.strike ?? null,
    }),

  setOrderSize: (size) => set({ orderSize: size }),

  setOrderSide: (side) => set({ orderSide: side }),

  setSliderPercent: (percent) => set({ sliderPercent: percent }),

  reset: () => set(initialState),
}));
