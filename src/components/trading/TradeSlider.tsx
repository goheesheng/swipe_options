"use client";

import { Slider } from "@/components/ui";
import type { SliderColor } from "@/components/ui/slider";
import { formatCurrency, formatNumber } from "@/lib/utils";
import type { OptionType } from "@/types";

interface TradeSliderProps {
  value: number;
  onChange: (value: number) => void;
  balance: number;
  premium: number;
  optionType: OptionType;
  strike?: number;
}

export function TradeSlider({
  value,
  onChange,
  balance,
  premium,
  optionType,
  strike = 0,
}: TradeSliderProps) {
  const amount = (value / 100) * balance;
  const contracts = premium > 0 ? amount / premium : 0;
  const leverage = premium > 0 ? Math.round(strike / premium) : 0;
  const maxPayout = contracts * strike;

  // Color based on option type
  const sliderColor: SliderColor = optionType === "call" ? "blue" : "red";

  const presets = [
    { pct: 10, label: "10%" },
    { pct: 25, label: "25%" },
    { pct: 50, label: "50%" },
    { pct: 75, label: "75%" },
    { pct: 100, label: "MAX" },
  ];

  return (
    <div className="space-y-3">
      {/* Header Row */}
      <div className="flex items-start justify-between">
        <span className="text-sm text-muted-foreground">Trade Amount / Size</span>
        <div className="text-right">
          <div className="font-mono font-semibold text-base">
            {formatCurrency(amount)}
          </div>
          <div className="text-[11px] text-muted-foreground/60">
            Balance: {formatCurrency(balance)}
          </div>
        </div>
      </div>

      {/* Slider */}
      <Slider
        value={value}
        onChange={onChange}
        min={1}
        max={100}
        step={1}
        color={sliderColor}
      />

      {/* Preset Buttons */}
      <div className="flex gap-1">
        {presets.map(({ pct, label }) => (
          <button
            key={pct}
            onClick={() => onChange(pct)}
            className={`flex-1 py-1 px-2 text-[11px] font-semibold rounded transition-all ${
              value === pct
                ? "bg-white/10 text-foreground"
                : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Trade Info Row */}
      <div className="flex justify-between items-center py-2 px-3 bg-black/20 rounded-lg text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground uppercase tracking-wide text-[10px]">Payout</span>
          <span className="font-mono font-semibold text-green-400">
            {formatCurrency(maxPayout)}
          </span>
        </div>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground uppercase tracking-wide text-[10px]">Leverage</span>
          <span className="font-mono font-semibold text-primary">
            {leverage}x
          </span>
        </div>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground uppercase tracking-wide text-[10px]">Qty</span>
          <span className="font-mono font-semibold">
            {formatNumber(contracts, 2)}
          </span>
        </div>
      </div>
    </div>
  );
}
