import { ThetanutsClient } from "@thetanuts-finance/thetanuts-client";
import { BrowserProvider, JsonRpcSigner } from "ethers";
import { BASE_CHAIN_ID } from "@/lib/constants";

let clientInstance: ThetanutsClient | null = null;
let currentSigner: JsonRpcSigner | null = null;

export async function initThetanutsClient(
  provider: BrowserProvider,
  signer?: JsonRpcSigner
): Promise<ThetanutsClient> {
  // Only reinitialize if signer changed
  if (signer && currentSigner !== signer) {
    clientInstance = new ThetanutsClient({
      chainId: BASE_CHAIN_ID,
      provider,
      signer,
      referrer: process.env.NEXT_PUBLIC_REFERRER_ADDRESS,
    });
    currentSigner = signer;
  } else if (!clientInstance) {
    clientInstance = new ThetanutsClient({
      chainId: BASE_CHAIN_ID,
      provider,
    });
  }

  return clientInstance;
}

export function getThetanutsClient(): ThetanutsClient | null {
  return clientInstance;
}

export function resetThetanutsClient(): void {
  clientInstance = null;
  currentSigner = null;
}
