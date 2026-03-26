import { base } from "wagmi/chains";

export const SUPPORTED_CHAINS = [base] as const;

export const BASE_CHAIN_ID = 8453;

export const CHAIN_CONFIG = {
  [BASE_CHAIN_ID]: {
    name: "Base",
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: {
      default: "https://mainnet.base.org",
      public: "https://mainnet.base.org",
    },
    blockExplorer: "https://basescan.org",
  },
} as const;

export const DEFAULT_CHAIN = base;
