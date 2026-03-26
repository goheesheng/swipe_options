// Expiry period definitions (matching Odette.fi)
// Options are filtered by time remaining until expiry

export const EXPIRY_PERIODS = {
  "1day": { min: 0, max: 25 * 60 * 60, label: "1 Day" },
  "2day": { min: 25 * 60 * 60, max: 49 * 60 * 60, label: "2 Days" },
  "3day": { min: 49 * 60 * 60, max: 73 * 60 * 60, label: "3 Days" },
} as const;

export type ExpiryPeriod = keyof typeof EXPIRY_PERIODS;

// Settlement occurs at 8:00 AM UTC daily
export const SETTLEMENT_HOUR_UTC = 8;

// Price decimals for on-chain values (8 decimals like Odette)
export const PRICE_DECIMALS = 8;

// Refresh interval for options data (30 seconds)
export const REFRESH_INTERVAL_MS = 30000;

// Calculate next settlement time
export function getNextSettlementTime(): Date {
  const now = new Date();
  const settlement = new Date(now);

  // Set to 8:00 UTC today
  settlement.setUTCHours(SETTLEMENT_HOUR_UTC, 0, 0, 0);

  // If we're past today's settlement, move to tomorrow
  if (now >= settlement) {
    settlement.setUTCDate(settlement.getUTCDate() + 1);
  }

  return settlement;
}

// Calculate settlement time for a specific number of days out
export function getSettlementTimeForDays(days: number): Date {
  const settlement = getNextSettlementTime();
  settlement.setUTCDate(settlement.getUTCDate() + (days - 1));
  return settlement;
}

// Get seconds until a given expiry timestamp
export function getSecondsUntilExpiry(expiryTimestamp: number): number {
  const now = Math.floor(Date.now() / 1000);
  return Math.max(0, expiryTimestamp - now);
}

// Format seconds as HH:MM:SS
export function formatCountdown(totalSeconds: number): string {
  if (totalSeconds <= 0) return "00:00:00";

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    hours.toString().padStart(2, "0"),
    minutes.toString().padStart(2, "0"),
    seconds.toString().padStart(2, "0"),
  ].join(":");
}

// Determine which expiry period an option falls into
export function getExpiryPeriod(expiryTimestamp: number): ExpiryPeriod | null {
  const secondsUntilExpiry = getSecondsUntilExpiry(expiryTimestamp);

  for (const [period, limits] of Object.entries(EXPIRY_PERIODS)) {
    if (secondsUntilExpiry >= limits.min && secondsUntilExpiry < limits.max) {
      return period as ExpiryPeriod;
    }
  }

  return null;
}

// Check if an option is expired
export function isExpired(expiryTimestamp: number): boolean {
  return getSecondsUntilExpiry(expiryTimestamp) <= 0;
}

// Parse 8-decimal price to number
export function parsePrice(rawPrice: string | bigint, decimals = PRICE_DECIMALS): number {
  const value = typeof rawPrice === "string" ? BigInt(rawPrice) : rawPrice;
  return Number(value) / Math.pow(10, decimals);
}

// Format price to 8-decimal string
export function formatPriceRaw(price: number, decimals = PRICE_DECIMALS): string {
  return Math.round(price * Math.pow(10, decimals)).toString();
}
