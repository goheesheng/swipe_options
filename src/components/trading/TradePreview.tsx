"use client";

import { ArrowUp, ArrowDown, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, Button } from "@/components/ui";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { useExpiryCountdown } from "@/hooks";
import type { Option } from "@/types";

interface TradePreviewProps {
  option: Option | null;
  amount: number;
  balance: number;
  spotPrice: number;
  onConfirm: () => void;
  isLoading?: boolean;
  isConnected?: boolean;
  remainingLiquidity?: number;
}

export function TradePreview({
  option,
  amount,
  balance,
  spotPrice,
  onConfirm,
  isLoading,
  isConnected,
  remainingLiquidity = 50000, // Default mock value
}: TradePreviewProps) {
  // Get countdown for option expiry
  const expiryTimestamp = option?.expiry ? Math.floor(option.expiry / 1000) : null;
  const countdown = useExpiryCountdown(expiryTimestamp);

  if (!option) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Your Trade Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground gap-2">
            <div className="text-sm">Select an option to see trade preview</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const cost = amount;
  const contracts = option.premium > 0 ? cost / option.premium : 0;
  const impliedLeverage = option.premium > 0 ? spotPrice / option.premium : 0;
  const maxPayout = contracts * option.strike;
  const isCall = option.optionType === "call";

  // Payout per $1 move (like Odette)
  const payoutPerDollar = contracts;

  // Format option name (like Odette: "BUY ETH CALL 3,500")
  const optionName = `BUY ${option.underlying} ${option.optionType.toUpperCase()} ${option.strike.toLocaleString()}`;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Your Trade Preview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Option Info */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Option</span>
            <span
              className={`text-sm font-semibold px-2 py-0.5 rounded ${
                isCall
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {optionName}
            </span>
          </div>

          {/* Expiry Countdown */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Expires in</span>
            <span className="flex items-center gap-1.5 font-mono text-sm">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              {countdown.formatted}
            </span>
          </div>
        </div>

        <div className="border-t border-border" />

        {/* Key Metrics (Odette-style layout) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Cost</span>
            <span className="font-mono font-semibold">
              {cost > 0 ? formatCurrency(cost) : "0.00 USDC"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Position Size</span>
            <span className="font-mono text-sm">
              {contracts > 0 ? formatNumber(contracts, 4) : "---"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Implied Leverage</span>
            <span className="font-mono font-semibold text-primary">
              {impliedLeverage > 0 ? `${formatNumber(impliedLeverage, 2)}x` : "---"}
            </span>
          </div>
        </div>

        <div className="border-t border-border" />

        {/* Payout Display (Odette-style) */}
        <div className="p-3 rounded-lg bg-black/20">
          <div className="text-sm text-muted-foreground mb-1">Payout</div>
          <div className="text-sm">
            <span className="font-mono font-semibold text-green-400">
              ${formatNumber(payoutPerDollar, 4)}
            </span>
            <span className="text-muted-foreground">
              {" "}for every $1 {isCall ? ">" : "<"} ${option.strike.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Settlement Scenarios */}
        <div className="space-y-2">
          {/* Profit Scenario */}
          <div className="flex items-center justify-between p-2 rounded bg-green-500/5 border border-green-500/10">
            <div className="flex items-center gap-2 text-sm">
              <ArrowUp className="h-3.5 w-3.5 text-green-400" />
              <span>
                If {option.underlying} {isCall ? ">" : "<"} ${option.strike.toLocaleString()}
              </span>
            </div>
            <span className="font-mono text-sm text-green-400">
              Max: {formatCurrency(maxPayout)}
            </span>
          </div>

          {/* Loss Scenario */}
          <div className="flex items-center justify-between p-2 rounded bg-red-500/5 border border-red-500/10">
            <div className="flex items-center gap-2 text-sm">
              <ArrowDown className="h-3.5 w-3.5 text-red-400" />
              <span>
                If {option.underlying} {isCall ? "<" : ">"} ${option.strike.toLocaleString()}
              </span>
            </div>
            <span className="font-mono text-sm text-red-400">
              -{formatCurrency(cost)}
            </span>
          </div>
        </div>

        {/* Confirm Button */}
        <Button
          onClick={onConfirm}
          disabled={!isConnected || isLoading || amount <= 0}
          className="w-full"
          size="lg"
          variant={isCall ? "profit" : "loss"}
        >
          {!isConnected
            ? "Connect Wallet"
            : isLoading
            ? "Processing..."
            : cost > 0
            ? `Confirm Trade (${formatCurrency(cost)})`
            : "Enter Amount"}
        </Button>

        {/* Liquidity Notice (like Odette) */}
        <div className="text-center space-y-1">
          <div className="text-xs text-muted-foreground/60 border-t border-border pt-3">
            <span className="text-muted-foreground">PUBLIC BETA</span>
          </div>
          <div className="text-[10px] text-muted-foreground/50">
            Remaining maker liquidity for today:
          </div>
          <div className="text-xs font-mono text-muted-foreground">
            {formatNumber(remainingLiquidity, 0)} USDC
          </div>
          <div className="text-[10px] text-muted-foreground/50">
            Liquidity renewed daily at 09:00 UTC
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
