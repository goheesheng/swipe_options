"use client";

import { cn } from "@/lib/utils";
import { formatCurrency, formatNumber, formatGreek } from "@/lib/utils";
import type { Option } from "@/types";

interface StrikeTableProps {
  options: Option[];
  selectedId: string | null;
  onSelect: (option: Option) => void;
  spotPrice: number;
}

export function StrikeTable({
  options,
  selectedId,
  onSelect,
  spotPrice,
}: StrikeTableProps) {
  const isATM = (strike: number) => {
    const diff = Math.abs(strike - spotPrice) / spotPrice;
    return diff < 0.02;
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-muted/50 text-xs text-muted-foreground">
            <th className="px-4 py-3 text-left font-medium">STRIKE</th>
            <th className="px-4 py-3 text-right font-medium">PREMIUM</th>
            <th className="px-4 py-3 text-right font-medium">PAYOUT</th>
            <th className="px-4 py-3 text-right font-medium hidden md:table-cell">
              BREAK-EVEN
            </th>
            <th className="px-4 py-3 text-right font-medium hidden lg:table-cell">
              DELTA
            </th>
            <th className="px-4 py-3 text-right font-medium hidden lg:table-cell">
              IV
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {options.map((option) => {
            const isSelected = selectedId === option.id;
            const atm = isATM(option.strike);
            const payoutRatio =
              option.premium > 0 ? option.strike / option.premium : 0;

            return (
              <tr
                key={option.id}
                onClick={() => onSelect(option)}
                className={cn(
                  "cursor-pointer transition-colors",
                  isSelected
                    ? "bg-primary/10 border-l-2 border-l-primary"
                    : "hover:bg-muted/30",
                  atm && !isSelected && "bg-muted/20"
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold">
                      {formatCurrency(option.strike, 0)}
                    </span>
                    {atm && (
                      <span className="text-xs px-1.5 py-0.5 rounded bg-primary/20 text-primary">
                        ATM
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-mono">
                  {formatCurrency(option.premium)}
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="font-mono text-profit">
                    {formatNumber(payoutRatio, 1)}x
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono hidden md:table-cell">
                  {formatCurrency(
                    option.optionType === "call"
                      ? option.strike + option.premium
                      : option.strike - option.premium,
                    0
                  )}
                </td>
                <td className="px-4 py-3 text-right font-mono hidden lg:table-cell">
                  {formatGreek(option.delta)}
                </td>
                <td className="px-4 py-3 text-right font-mono hidden lg:table-cell">
                  {formatNumber(option.iv, 0)}%
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
