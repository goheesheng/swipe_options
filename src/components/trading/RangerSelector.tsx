"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

// Ranger option has 4 strikes: [callLower, zoneStart, zoneEnd, putUpper]
export interface RangerOption {
  id: string;
  strikes: [number, number, number, number]; // [callLower, zoneStart, zoneEnd, putUpper]
  premium: number;
  expiry: number;
  maxPayout: number; // k * contracts where k = zoneStart - callLower
}

interface RangerSelectorProps {
  rangers: RangerOption[];
  spotPrice: number;
  selectedId: string | null;
  onSelect: (ranger: RangerOption) => void;
  className?: string;
}

function formatStrikeCompact(strike: number): string {
  if (strike >= 1000) {
    const k = strike / 1000;
    return k % 1 === 0 ? `$${k}k` : `$${k.toFixed(1)}k`;
  }
  return `$${strike}`;
}

export function RangerSelector({
  rangers,
  spotPrice,
  selectedId,
  onSelect,
  className,
}: RangerSelectorProps) {
  // Sort rangers by zone center
  const sortedRangers = useMemo(() => {
    return [...rangers].sort((a, b) => {
      const centerA = (a.strikes[1] + a.strikes[2]) / 2;
      const centerB = (b.strikes[1] + b.strikes[2]) / 2;
      return centerA - centerB;
    });
  }, [rangers]);

  // Calculate multiplier for each ranger
  const rangerWithMultipliers = useMemo(() => {
    return sortedRangers.map((ranger) => {
      const k = ranger.strikes[1] - ranger.strikes[0]; // spread width
      const multiplier = ranger.premium > 0 ? k / ranger.premium : 0;
      const isSpotInZone =
        spotPrice >= ranger.strikes[1] && spotPrice <= ranger.strikes[2];
      return { ...ranger, multiplier, isSpotInZone };
    });
  }, [sortedRangers, spotPrice]);

  if (rangers.length === 0) {
    return (
      <div className={cn("py-4 text-center text-muted-foreground", className)}>
        No range bets available
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {/* Header */}
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Range Bets (Rangers)</span>
        <span className="text-xs text-muted-foreground">
          Profit if price stays in zone at expiry
        </span>
      </div>

      {/* Ranger Options Grid */}
      <div className="grid gap-2">
        {rangerWithMultipliers.map((ranger) => {
          const isSelected = ranger.id === selectedId;
          const zoneLabel = `${formatStrikeCompact(ranger.strikes[1])}-${formatStrikeCompact(ranger.strikes[2])}`;

          return (
            <button
              key={ranger.id}
              onClick={() => onSelect(ranger)}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg border transition-all",
                isSelected
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50 hover:bg-purple-500/5",
                ranger.isSpotInZone && !isSelected && "border-yellow-500/30"
              )}
            >
              {/* Zone Label */}
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "px-2 py-1 rounded text-xs font-mono font-semibold",
                    isSelected
                      ? "bg-purple-500/20 text-purple-400"
                      : "bg-white/5 text-foreground"
                  )}
                >
                  {zoneLabel}
                </div>

                {/* Spot Indicator */}
                {ranger.isSpotInZone && (
                  <span className="text-[10px] text-yellow-400 bg-yellow-400/10 px-1.5 py-0.5 rounded">
                    SPOT IN ZONE
                  </span>
                )}
              </div>

              {/* Multiplier */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Multiplier:</span>
                <span
                  className={cn(
                    "font-mono font-semibold",
                    ranger.multiplier >= 2
                      ? "text-green-400"
                      : ranger.multiplier >= 1.5
                      ? "text-yellow-400"
                      : "text-muted-foreground"
                  )}
                >
                  {ranger.multiplier.toFixed(1)}x
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Ranger Details */}
      {selectedId && (
        <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20 space-y-2">
          {(() => {
            const ranger = rangerWithMultipliers.find((r) => r.id === selectedId);
            if (!ranger) return null;

            return (
              <>
                <div className="text-sm font-medium text-purple-400">
                  Range Bet: {formatStrikeCompact(ranger.strikes[1])} - {formatStrikeCompact(ranger.strikes[2])}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Full Boundaries:</span>
                    <span className="ml-1 font-mono">
                      {formatStrikeCompact(ranger.strikes[0])} - {formatStrikeCompact(ranger.strikes[3])}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Premium:</span>
                    <span className="ml-1 font-mono">${ranger.premium.toFixed(2)}</span>
                  </div>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  <strong>Payout:</strong> Full payout if price is between {formatStrikeCompact(ranger.strikes[1])} and {formatStrikeCompact(ranger.strikes[2])} at expiry.
                  Partial payout in transition zones. Zero if outside {formatStrikeCompact(ranger.strikes[0])} or {formatStrikeCompact(ranger.strikes[3])}.
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
