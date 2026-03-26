import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Add security headers for WalletConnect COOP requirements
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
    ];
  },
  // Handle Node.js-only modules in the Thetanuts SDK and MetaMask SDK
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Don't bundle Node.js-only modules on the client
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        "fs/promises": false,
        path: false,
        crypto: false,
        "@react-native-async-storage/async-storage": false,
      };
    }
    return config;
  },
  // Add empty turbopack config to silence warning when using webpack
  turbopack: {},
};

export default nextConfig;
