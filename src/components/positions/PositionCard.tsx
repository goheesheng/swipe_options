"use client";

import { TrendingUp, TrendingDown, Clock } from "lucide-react";
import { Card, CardContent, Button, Badge } from "@/components/ui";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";
import type { Position } from "@/types";

interface PositionCardProps {
  position: Position;
  onClose: (position: Position) => void;
}

export function PositionCard({ position, onClose }: PositionCardProps) {
  const isProfit = position.unrealizedPnL >= 0;
  const isCall = position.option.optionType === "call";
  const timeToExpiry = position.expiresAt - Date.now();
  const hoursToExpiry = Math.max(0, Math.floor(timeToExpiry / (1000 * 60 * 60)));

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Position Info */}
          <div className="flex items-start gap-4">
            <div
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-lg",
                isCall ? "bg-profit/10" : "bg-loss/10"
              )}
            >
              {isCall ? (
                <TrendingUp className="h-5 w-5 text-profit" />
              ) : (
                <TrendingDown className="h-5 w-5 text-loss" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">
                  {position.option.underlying}{" "}
                  {position.option.optionType.toUpperCase()}
                </span>
                <Badge variant={isCall ? "profit" : "loss"}>
                  {formatCurrency(position.option.strike, 0)}
                </Badge>
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <span>Size: {position.size}</span>
                <span>|</span>
                <span>Entry: {formatCurrency(position.entryPrice)}</span>
              </div>
            </div>
          </div>

          {/* P/L Display */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Unrealized P/L</div>
              <div
                className={cn(
                  "font-mono font-bold text-lg",
                  isProfit ? "text-profit" : "text-loss"
                )}
              >
                {isProfit ? "+" : ""}
                {formatCurrency(position.unrealizedPnL)}
              </div>
              <div
                className={cn(
                  "text-xs",
                  isProfit ? "text-profit" : "text-loss"
                )}
              >
                {formatPercent(position.unrealizedPnLPercent / 100)}
              </div>
            </div>

            {/* Time to Expiry */}
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{hoursToExpiry}h</span>
            </div>

            {/* Close Button */}
            <Button variant="outline" size="sm" onClick={() => onClose(position)}>
              Close
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
