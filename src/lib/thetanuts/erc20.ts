import { getThetanutsClient } from "./client";

export async function getBalance(
  tokenAddress: string,
  userAddress: string
): Promise<bigint> {
  const client = getThetanutsClient();
  if (!client) return BigInt(0);

  try {
    return await client.erc20.getBalance(tokenAddress, userAddress);
  } catch (error) {
    console.error("Error getting balance:", error);
    return BigInt(0);
  }
}

export async function getAllowance(
  tokenAddress: string,
  ownerAddress: string,
  spenderAddress: string
): Promise<bigint> {
  const client = getThetanutsClient();
  if (!client) return BigInt(0);

  try {
    return await client.erc20.getAllowance(
      tokenAddress,
      ownerAddress,
      spenderAddress
    );
  } catch (error) {
    console.error("Error getting allowance:", error);
    return BigInt(0);
  }
}

export async function approve(
  tokenAddress: string,
  spenderAddress: string,
  amount: bigint
) {
  const client = getThetanutsClient();
  if (!client) throw new Error("Client not initialized");

  return await client.erc20.approve(tokenAddress, spenderAddress, amount);
}

export async function ensureAllowance(
  tokenAddress: string,
  spenderAddress: string,
  amount: bigint
) {
  const client = getThetanutsClient();
  if (!client) throw new Error("Client not initialized");

  return await client.erc20.ensureAllowance(
    tokenAddress,
    spenderAddress,
    amount
  );
}
