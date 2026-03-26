# 1Mvolt Options Trading Platform

A high-leverage options trading platform built on Base, featuring daily options with up to 2000x leverage.

## Screenshots

### Calls Trading
![Calls Trading Interface](/public/calls.png)

### Puts Trading
![Puts Trading Interface](/public/put.png)

### Range Bets (Rangers)
![Range Bets Interface](/public/range.png)

## Features

- **Daily Options**: Trade 1-day, 2-day, and 3-day expiry options
- **High Leverage**: Up to 2000x leverage on options trades
- **Range Bets (Rangers)**: Profit when price stays within a zone at expiry
- **Real-time Data**: Live price feeds and market volatility indicators
- **Intuitive UI**: Slider-based strike selection with spot price indicator

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Wallet Connection**: RainbowKit + wagmi
- **Blockchain**: Base (Coinbase L2)

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── dashboard/       # Trading dashboard
│   │   ├── trade/       # Options trading page
│   │   └── positions/   # User positions
├── components/
│   ├── trading/         # Trading components (StrikeSlider, TradePreview, etc.)
│   ├── layout/          # Layout components (Header, Sidebar)
│   └── ui/              # Base UI components
├── hooks/               # React hooks (useOptions, useMarketPrice, etc.)
├── lib/                 # Utilities and constants
│   ├── constants/       # App constants and expiry definitions
│   └── thetanuts/       # Thetanuts SDK integration
├── store/               # Zustand stores
└── types/               # TypeScript type definitions
```

## Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
NEXT_PUBLIC_REFERRER_ADDRESS=your_referrer_address
```

## License

MIT
