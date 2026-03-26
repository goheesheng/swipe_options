import { getThetanutsClient } from "./client";
import type { Option } from "@/types";
import type { UnderlyingAsset } from "@/lib/constants";

export async function fetchOrders(
  asset?: UnderlyingAsset,
  expiry?: number
): Promise<Option[]> {
  const client = getThetanutsClient();
  if (!client) {
    console.warn("Thetanuts client not initialized");
    return [];
  }

  try {
    const orders = await client.api.fetchOrders();
    // Transform to our Option type
    return orders.map((order: any) => ({
      id: order.id,
      underlying: order.underlying as UnderlyingAsset,
      optionType: order.optionType,
      strike: Number(client.utils.strikeFromChain(order.strike)),
      expiry: order.expiry,
      premium: Number(client.utils.fromBigInt(order.premium, 6)),
      iv: order.iv || 0,
      delta: order.delta || 0,
      gamma: order.gamma || 0,
      theta: order.theta || 0,
      vega: order.vega || 0,
      bidPrice: Number(client.utils.fromBigInt(order.bidPrice || BigInt(0), 6)),
      askPrice: Number(client.utils.fromBigInt(order.askPrice || BigInt(0), 6)),
      volume: order.volume || 0,
      openInterest: order.openInterest || 0,
    }));
  } catch (error) {
    console.error("Error fetching orders:", error);
    return [];
  }
}

export async function fetchMarketData(asset: UnderlyingAsset) {
  const client = getThetanutsClient();
  if (!client) return null;

  try {
    const data = await client.api.getMarketData();
    return data;
  } catch (error) {
    console.error("Error fetching market data:", error);
    return null;
  }
}

export async function fetchPositions(address: string) {
  const client = getThetanutsClient();
  if (!client) return [];

  try {
    // Use fetchOrders and filter by address if getPositions is not available
    // The actual method may vary based on SDK version
    const api = client.api as any;
    if (typeof api.getPositions === "function") {
      const positions = await api.getPositions({ address });
      return positions;
    }
    // Fallback: return empty for now
    console.warn("getPositions not available in SDK");
    return [];
  } catch (error) {
    console.error("Error fetching positions:", error);
    return [];
  }
}

export async function getStats() {
  const client = getThetanutsClient();
  if (!client) return null;

  try {
    const api = client.api as any;
    if (typeof api.getStats === "function") {
      return await api.getStats();
    }
    return null;
  } catch (error) {
    console.error("Error fetching stats:", error);
    return null;
  }
}
