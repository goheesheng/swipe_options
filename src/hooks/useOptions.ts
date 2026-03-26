"use client";

import { useQuery } from "@tanstack/react-query";
import { useThetanutsClient } from "./useThetanutsClient";
import { thetanutsApi } from "@/lib/thetanuts";
import type { UnderlyingAsset } from "@/lib/constants";
import type { Option } from "@/types";

// Generate mock options based on real spot price
const generateMockOptions = (
  asset: UnderlyingAsset,
  expiry: number,
  spotPrice?: number
): Option[] => {
  // Use provided spot or fallback
  const basePrice = spotPrice || (asset === "ETH" ? 3500 : 67000);

  // Generate strikes around current spot price
  const step = asset === "ETH" ? 50 : 1000;
  const roundedSpot = Math.round(basePrice / step) * step;
  const strikes = [
    roundedSpot - 3 * step,
    roundedSpot - 2 * step,
    roundedSpot - step,
    roundedSpot,
    roundedSpot + step,
    roundedSpot + 2 * step,
    roundedSpot + 3 * step,
  ];

  const options: Option[] = [];
  const expiryTime = Date.now() + expiry * 24 * 60 * 60 * 1000;

  strikes.forEach((strike) => {
    const isATM = Math.abs(strike - basePrice) / basePrice < 0.02;
    const isOTM = strike > basePrice;
    const moneyness = (strike - basePrice) / basePrice;

    // Call option
    const callPremium = Math.max(
      0.001,
      isOTM ? 0.02 - moneyness * 0.5 : 0.05 - moneyness * 0.3
    ) * basePrice;
    const callDelta = isOTM ? 0.3 - moneyness * 2 : 0.7 - moneyness * 0.5;

    options.push({
      id: `${asset}-call-${strike}-${expiry}`,
      underlying: asset,
      optionType: "call",
      strike,
      expiry: expiryTime,
      premium: Math.round(callPremium * 100) / 100,
      iv: 45 + Math.random() * 15,
      delta: Math.max(0.05, Math.min(0.95, callDelta)),
      gamma: 0.01 + Math.random() * 0.02,
      theta: -(0.1 + Math.random() * 0.1),
      vega: 0.1 + Math.random() * 0.1,
      bidPrice: Math.round(callPremium * 0.95 * 100) / 100,
      askPrice: Math.round(callPremium * 1.05 * 100) / 100,
      volume: Math.floor(Math.random() * 500) + 50,
      openInterest: Math.floor(Math.random() * 1000) + 100,
    });

    // Put option
    const putPremium = Math.max(
      0.001,
      !isOTM ? 0.02 + moneyness * 0.5 : 0.05 + moneyness * 0.3
    ) * basePrice;
    const putDelta = !isOTM ? -0.7 - moneyness * 0.5 : -0.3 - moneyness * 2;

    options.push({
      id: `${asset}-put-${strike}-${expiry}`,
      underlying: asset,
      optionType: "put",
      strike,
      expiry: expiryTime,
      premium: Math.round(putPremium * 100) / 100,
      iv: 45 + Math.random() * 15,
      delta: Math.max(-0.95, Math.min(-0.05, putDelta)),
      gamma: 0.01 + Math.random() * 0.02,
      theta: -(0.1 + Math.random() * 0.1),
      vega: 0.1 + Math.random() * 0.1,
      bidPrice: Math.round(putPremium * 0.95 * 100) / 100,
      askPrice: Math.round(putPremium * 1.05 * 100) / 100,
      volume: Math.floor(Math.random() * 500) + 50,
      openInterest: Math.floor(Math.random() * 1000) + 100,
    });
  });

  return options;
};

export function useOptions(asset: UnderlyingAsset, expiry: number) {
  const { isReady } = useThetanutsClient();

  return useQuery<Option[]>({
    queryKey: ["options", asset, expiry],
    queryFn: async () => {
      // Try fetching from API first
      if (isReady) {
        try {
          const options = await thetanutsApi.fetchOrders(asset, expiry);
          if (options.length > 0) return options;
        } catch (error) {
          console.warn("Failed to fetch from API, using mock data:", error);
        }
      }

      // Fetch real spot price for more accurate mock data
      let spotPrice: number | undefined;
      try {
        spotPrice = await fetchRealPrice(asset);
      } catch {
        // Use default if fetch fails
      }

      // Fall back to mock data for development
      return generateMockOptions(asset, expiry, spotPrice);
    },
    staleTime: 10000, // 10 seconds
    refetchInterval: 30000, // Refresh every 30 seconds (like Odette)
  });
}

// Fetch real prices from CoinGecko API
async function fetchRealPrice(asset: UnderlyingAsset): Promise<number> {
  const coinId = asset === "ETH" ? "ethereum" : "bitcoin";

  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`,
      { next: { revalidate: 10 } }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch price");
    }

    const data = await response.json();
    return data[coinId]?.usd ?? (asset === "ETH" ? 3500 : 67000);
  } catch (error) {
    console.warn("Failed to fetch real price, using fallback:", error);
    // Fallback prices
    return asset === "ETH" ? 3500 : 67000;
  }
}

export function useMarketPrice(asset: UnderlyingAsset) {
  return useQuery({
    queryKey: ["marketPrice", asset],
    queryFn: () => fetchRealPrice(asset),
    staleTime: 5000,
    refetchInterval: 10000, // Refresh every 10 seconds
  });
}
