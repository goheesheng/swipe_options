"use client";

import { useEffect, useState, useCallback } from "react";
import { useAccount, useWalletClient } from "wagmi";
import { BrowserProvider, JsonRpcSigner } from "ethers";
import {
  initThetanutsClient,
  getThetanutsClient,
  resetThetanutsClient,
} from "@/lib/thetanuts";
import { BASE_CHAIN_ID } from "@/lib/constants";

export function useThetanutsClient() {
  const { address, isConnected, chainId } = useAccount();
  const { data: walletClient } = useWalletClient();
  const [isReady, setIsReady] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const initialize = useCallback(async () => {
    if (!walletClient || isInitializing) return;

    setIsInitializing(true);
    setError(null);

    try {
      // Create ethers provider from wallet client
      const provider = new BrowserProvider(walletClient.transport, {
        chainId: BASE_CHAIN_ID,
        name: "Base",
      });

      const signer = await provider.getSigner();

      await initThetanutsClient(provider, signer);
      setIsReady(true);
    } catch (err) {
      console.error("Failed to initialize Thetanuts client:", err);
      setError(err instanceof Error ? err : new Error("Failed to initialize"));
      setIsReady(false);
    } finally {
      setIsInitializing(false);
    }
  }, [walletClient, isInitializing]);

  useEffect(() => {
    if (isConnected && walletClient && chainId === BASE_CHAIN_ID) {
      initialize();
    } else {
      resetThetanutsClient();
      setIsReady(false);
    }
  }, [isConnected, walletClient, chainId, initialize]);

  useEffect(() => {
    return () => {
      resetThetanutsClient();
    };
  }, []);

  return {
    client: isReady ? getThetanutsClient() : null,
    isReady,
    isInitializing,
    error,
    isWrongNetwork: isConnected && chainId !== BASE_CHAIN_ID,
    address,
    isConnected,
  };
}
