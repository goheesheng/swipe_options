"use client";

import { useQuery } from "@tanstack/react-query";
import type { UnderlyingAsset } from "@/lib/constants";

interface VolatilityData {
  current: number; // Current volatility (0-1 scale, for weather display)
  change: number; // Change from previous period
  high24h: number;
  low24h: number;
  priceChange24h: number; // Actual 24h price change percentage
}

// Fetch real market data from CoinGecko
async function fetchRealVolatility(
  asset: UnderlyingAsset
): Promise<VolatilityData> {
  const coinId = asset === "ETH" ? "ethereum" : "bitcoin";

  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`,
      { next: { revalidate: 60 } }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch market data");
    }

    const data = await response.json();
    const marketData = data.market_data;

    // Use price change percentages to estimate volatility
    // Higher absolute price changes = higher volatility
    const priceChange24h = marketData.price_change_percentage_24h || 0;
    const priceChange7d = marketData.price_change_percentage_7d || 0;

    // Normalize volatility to 0-1 scale (based on typical crypto movements)
    // 5%+ daily move = high vol (1.0), 0% move = low vol (0.2)
    const normalizedVol = Math.min(1, Math.max(0.2, Math.abs(priceChange24h) / 5));

    // Calculate high/low from 24h data
    const currentPrice = marketData.current_price?.usd || 0;
    const high24h = marketData.high_24h?.usd || currentPrice;
    const low24h = marketData.low_24h?.usd || currentPrice;

    // Volatility change based on 7d vs 24h movement
    const volChange =
      Math.abs(priceChange24h) > Math.abs(priceChange7d / 7) ? 0.1 : -0.1;

    return {
      current: Math.round(normalizedVol * 100) / 100,
      change: Math.round(volChange * 100) / 100,
      high24h,
      low24h,
      priceChange24h: Math.round(priceChange24h * 100) / 100,
    };
  } catch (error) {
    console.warn("Failed to fetch real volatility, using fallback:", error);
    // Fallback to estimated values
    const baseVol = asset === "ETH" ? 0.6 : 0.5;
    return {
      current: baseVol,
      change: 0,
      high24h: 0,
      low24h: 0,
      priceChange24h: 0,
    };
  }
}

export function useVolatility(asset: UnderlyingAsset) {
  return useQuery<VolatilityData>({
    queryKey: ["volatility", asset],
    queryFn: () => fetchRealVolatility(asset),
    staleTime: 60000, // 1 minute
    refetchInterval: 60000, // Refresh every minute
  });
}
