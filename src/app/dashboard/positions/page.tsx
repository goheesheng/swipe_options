"use client";

import { useState } from "react";
import Link from "next/link";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Wallet, ArrowRight, TrendingUp, TrendingDown, History } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui";
import { PositionCard } from "@/components/positions";
import { formatCurrency, cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import type { Position } from "@/types";

// Mock positions for development
const mockPositions: Position[] = [
  {
    id: "pos-1",
    option: {
      id: "opt-1",
      underlying: "ETH",
      optionType: "call",
      strike: 3500,
      expiry: Date.now() + 24 * 60 * 60 * 1000,
      premium: 45,
      iv: 48,
      delta: 0.55,
      gamma: 0.015,
      theta: -0.12,
      vega: 0.15,
      bidPrice: 42,
      askPrice: 48,
      volume: 250,
      openInterest: 500,
    },
    side: "long",
    size: 0.5,
    entryPrice: 45,
    currentPrice: 62,
    unrealizedPnL: 8.5,
    unrealizedPnLPercent: 18.9,
    openedAt: Date.now() - 8 * 60 * 60 * 1000,
    expiresAt: Date.now() + 16 * 60 * 60 * 1000,
  },
  {
    id: "pos-2",
    option: {
      id: "opt-2",
      underlying: "BTC",
      optionType: "put",
      strike: 65000,
      expiry: Date.now() + 48 * 60 * 60 * 1000,
      premium: 320,
      iv: 52,
      delta: -0.42,
      gamma: 0.012,
      theta: -0.15,
      vega: 0.18,
      bidPrice: 310,
      askPrice: 330,
      volume: 180,
      openInterest: 420,
    },
    side: "long",
    size: 0.2,
    entryPrice: 320,
    currentPrice: 285,
    unrealizedPnL: -7,
    unrealizedPnLPercent: -10.9,
    openedAt: Date.now() - 4 * 60 * 60 * 1000,
    expiresAt: Date.now() + 44 * 60 * 60 * 1000,
  },
];

export default function PositionsPage() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState("open");
  const [positions] = useState<Position[]>(mockPositions);

  const totalUnrealizedPnL = positions.reduce(
    (sum, pos) => sum + pos.unrealizedPnL,
    0
  );
  const totalValue = positions.reduce(
    (sum, pos) => sum + pos.currentPrice * pos.size,
    0
  );

  const handleClosePosition = (position: Position) => {
    console.log("Closing position:", position);
    alert("Close position functionality will be implemented with SDK integration!");
  };

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="text-center">
          <Wallet className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">Connect Your Wallet</h1>
          <p className="text-muted-foreground max-w-md">
            Connect your wallet to view your positions and trading history.
          </p>
        </div>
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Positions</h1>
          <p className="text-muted-foreground">
            Manage your open positions and view history
          </p>
        </div>
        <Link href={ROUTES.TRADE}>
          <Button>
            Open New Position
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Portfolio Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Open Positions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{positions.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Unrealized P/L
            </CardTitle>
            {totalUnrealizedPnL >= 0 ? (
              <TrendingUp className="h-4 w-4 text-profit" />
            ) : (
              <TrendingDown className="h-4 w-4 text-loss" />
            )}
          </CardHeader>
          <CardContent>
            <div
              className={cn(
                "text-2xl font-bold",
                totalUnrealizedPnL >= 0 ? "text-profit" : "text-loss"
              )}
            >
              {totalUnrealizedPnL >= 0 ? "+" : ""}
              {formatCurrency(totalUnrealizedPnL)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Positions Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="open">
            Open Positions ({positions.length})
          </TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="open" className="mt-4">
          {positions.length > 0 ? (
            <div className="space-y-4">
              {positions.map((position) => (
                <PositionCard
                  key={position.id}
                  position={position}
                  onClose={handleClosePosition}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <History className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="font-semibold mb-2">No Open Positions</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    You don&apos;t have any open positions yet.
                  </p>
                  <Link href={ROUTES.TRADE}>
                    <Button>Start Trading</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <Card>
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center">
                <History className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">No Trading History</h3>
                <p className="text-sm text-muted-foreground">
                  Your closed positions and settlements will appear here.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
