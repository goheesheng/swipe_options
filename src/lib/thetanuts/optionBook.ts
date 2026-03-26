import { getThetanutsClient } from "./client";

export function previewFillOrder(order: any, premiumAmount: bigint) {
  const client = getThetanutsClient();
  if (!client) throw new Error("Client not initialized");

  return client.optionBook.previewFillOrder(order, premiumAmount);
}

export async function fillOrder(order: any, premiumAmount: bigint) {
  const client = getThetanutsClient();
  if (!client) throw new Error("Client not initialized");

  return await client.optionBook.fillOrder(order, premiumAmount);
}

export function encodeFillOrder(
  order: any,
  premiumAmount: bigint,
  referrerAddress?: string
) {
  const client = getThetanutsClient();
  if (!client) throw new Error("Client not initialized");

  return client.optionBook.encodeFillOrder(order, premiumAmount, referrerAddress);
}
