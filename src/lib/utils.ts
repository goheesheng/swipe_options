import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, decimals = 2): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPercent(value: number, decimals = 2): string {
  return `${value >= 0 ? "+" : ""}${(value * 100).toFixed(decimals)}%`;
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
  }).format(value);
}

export function shortenAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function formatGreek(value: number): string {
  if (Math.abs(value) < 0.001) return "0.00";
  return value.toFixed(2);
}

export function calculatePayoutRatio(premium: number, strike: number, spotPrice: number, isCall: boolean): number {
  // Simplified payout ratio calculation
  const intrinsicValue = isCall
    ? Math.max(0, spotPrice - strike)
    : Math.max(0, strike - spotPrice);
  return premium > 0 ? (intrinsicValue + premium) / premium : 0;
}

export function calculateBreakEven(strike: number, premium: number, isCall: boolean): number {
  return isCall ? strike + premium : strike - premium;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
