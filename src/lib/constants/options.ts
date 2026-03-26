export const OPTION_TYPES = ["call", "put", "range"] as const;

export type OptionType = (typeof OPTION_TYPES)[number];

export const EXPIRY_OPTIONS = [
  { label: "1 Day", value: 1 },
  { label: "2 Days", value: 2 },
  { label: "3 Days", value: 3 },
] as const;

export const SETTLEMENT_TIME_UTC = "08:00";

export const STRIKE_DECIMALS = 8; // On-chain strike prices use 8 decimals

export const MIN_TRADE_PERCENTAGE = 1;
export const MAX_TRADE_PERCENTAGE = 100;

export const QUICK_AMOUNTS = [0.01, 0.1, 0.5, 1.0] as const;

export const GREEKS = {
  delta: { label: "Delta", symbol: "Δ", description: "Rate of change in option price per $1 change in underlying" },
  gamma: { label: "Gamma", symbol: "Γ", description: "Rate of change in delta per $1 change in underlying" },
  theta: { label: "Theta", symbol: "Θ", description: "Daily time decay of option value" },
  vega: { label: "Vega", symbol: "V", description: "Sensitivity to 1% change in implied volatility" },
  rho: { label: "Rho", symbol: "ρ", description: "Sensitivity to 1% change in interest rate" },
} as const;
