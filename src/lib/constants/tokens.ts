export const TOKENS = {
  USDC: {
    address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" as const,
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
    icon: "/images/usdc.svg",
  },
  WETH: {
    address: "0x4200000000000000000000000000000000000006" as const,
    symbol: "WETH",
    name: "Wrapped Ether",
    decimals: 18,
    icon: "/images/eth.svg",
  },
  cbBTC: {
    address: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf" as const,
    symbol: "cbBTC",
    name: "Coinbase Wrapped BTC",
    decimals: 8,
    icon: "/images/btc.svg",
  },
} as const;

export const UNDERLYING_ASSETS = ["ETH", "BTC"] as const;

export type UnderlyingAsset = (typeof UNDERLYING_ASSETS)[number];

export const ASSET_CONFIG = {
  ETH: {
    name: "Ethereum",
    symbol: "ETH",
    icon: "/images/eth.svg",
    priceDecimals: 2,
  },
  BTC: {
    name: "Bitcoin",
    symbol: "BTC",
    icon: "/images/btc.svg",
    priceDecimals: 2,
  },
} as const;
