"use client";

import { cn } from "@/lib/utils";
import { UNDERLYING_ASSETS, ASSET_CONFIG, type UnderlyingAsset } from "@/lib/constants";

interface AssetSelectorProps {
  value: UnderlyingAsset;
  onChange: (asset: UnderlyingAsset) => void;
}

export function AssetSelector({ value, onChange }: AssetSelectorProps) {
  return (
    <div className="flex gap-2">
      {UNDERLYING_ASSETS.map((asset) => (
        <button
          key={asset}
          onClick={() => onChange(asset)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all",
            value === asset
              ? "border-primary bg-primary/10 text-foreground"
              : "border-border bg-card hover:border-primary/50"
          )}
        >
          <span className="font-semibold">{ASSET_CONFIG[asset].symbol}</span>
        </button>
      ))}
    </div>
  );
}
