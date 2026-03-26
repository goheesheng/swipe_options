export * from "./chains";
export * from "./tokens";
export * from "./options";
export * from "./expiry";

export const APP_NAME = "1Mvolt";
export const APP_DESCRIPTION = "Trade Daily Options with Maximum Leverage and Zero Liquidation Risk";

export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  TRADE: "/dashboard/trade",
  POSITIONS: "/dashboard/positions",
} as const;
