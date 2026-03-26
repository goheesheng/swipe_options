"use client";

import { useMemo, useCallback, useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { Option } from "@/types";

interface StrikeSliderProps {
  options: Option[];
  spotPrice: number;
  selectedStrike: number | null;
  onSelectStrike: (strike: number, option: Option) => void;
  className?: string;
}

// 10,000 step resolution for smooth dragging (like Odette)
const SLIDER_RESOLUTION = 10000;
const THUMB_RADIUS = 8;

function formatStrikeCompact(strike: number): string {
  if (strike >= 1000) {
    const k = strike / 1000;
    return k % 1 === 0 ? `${k}k` : `${k.toFixed(1)}k`;
  }
  return strike.toString();
}

export function StrikeSlider({
  options,
  spotPrice,
  selectedStrike,
  onSelectStrike,
  className,
}: StrikeSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Observe container width for responsive tick visibility
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      setContainerWidth(entries[0].contentRect.width);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Get unique strikes sorted
  const strikes = useMemo(() => {
    const uniqueStrikes = [...new Set(options.map((o) => o.strike))].sort(
      (a, b) => a - b
    );
    return uniqueStrikes;
  }, [options]);

  // Calculate min/max and spot position
  const { minStrike, maxStrike, strikeRange } = useMemo(() => {
    if (strikes.length === 0) {
      return { minStrike: 0, maxStrike: 100, strikeRange: 100 };
    }
    const min = strikes[0];
    const max = strikes[strikes.length - 1];
    return { minStrike: min, maxStrike: max, strikeRange: max - min };
  }, [strikes]);

  // Spot price position as percentage
  const spotPercent = useMemo(() => {
    if (strikeRange === 0) return 50;
    return Math.max(0, Math.min(100, ((spotPrice - minStrike) / strikeRange) * 100));
  }, [spotPrice, minStrike, strikeRange]);

  // Convert strike to slider value (price-linear mapping)
  const strikeToSliderValue = useCallback(
    (strike: number) => {
      if (strikeRange === 0) return SLIDER_RESOLUTION / 2;
      return Math.round(((strike - minStrike) / strikeRange) * SLIDER_RESOLUTION);
    },
    [minStrike, strikeRange]
  );

  // Convert slider value to nearest strike index
  const sliderValueToStrikeIndex = useCallback(
    (value: number) => {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < strikes.length; i++) {
        const sv = strikeToSliderValue(strikes[i]);
        const dist = Math.abs(value - sv);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    },
    [strikes, strikeToSliderValue]
  );

  // Current slider value
  const sliderValue = useMemo(() => {
    if (!selectedStrike || strikes.length === 0) {
      return SLIDER_RESOLUTION / 2;
    }
    return strikeToSliderValue(selectedStrike);
  }, [selectedStrike, strikes, strikeToSliderValue]);

  // Handle slider change
  const handleSliderChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Number(e.target.value);
      const idx = sliderValueToStrikeIndex(val);
      const strike = strikes[idx];
      const option = options.find((o) => o.strike === strike);
      if (option) {
        onSelectStrike(strike, option);
      }
    },
    [strikes, options, onSelectStrike, sliderValueToStrikeIndex]
  );

  // Handle tick click
  const handleTickClick = useCallback(
    (strike: number) => {
      const option = options.find((o) => o.strike === strike);
      if (option) {
        onSelectStrike(strike, option);
      }
    },
    [options, onSelectStrike]
  );

  // Determine tick visibility based on container width
  const visibleTicks = useMemo(() => {
    const minSpacing = 50; // Minimum pixels between ticks
    const maxTicks = Math.max(3, Math.floor(containerWidth / minSpacing));

    if (strikes.length <= maxTicks) return strikes;

    // Show subset of ticks
    const step = Math.ceil(strikes.length / maxTicks);
    return strikes.filter((_, i) => i % step === 0 || i === strikes.length - 1);
  }, [strikes, containerWidth]);

  // Dynamic gradient based on spot price position
  const gradientStyle = useMemo(() => {
    return {
      background: `linear-gradient(to right,
        rgba(248, 113, 113, 0.9) 0%,
        rgba(248, 113, 113, 0.4) ${spotPercent * 0.7}%,
        rgba(248, 113, 113, 0.08) ${spotPercent}%,
        rgba(134, 239, 172, 0.08) ${spotPercent}%,
        rgba(134, 239, 172, 0.4) ${spotPercent + (100 - spotPercent) * 0.3}%,
        rgba(134, 239, 172, 0.9) 100%)`,
    };
  }, [spotPercent]);

  if (strikes.length === 0) {
    return (
      <div className={cn("py-4 text-center text-muted-foreground", className)}>
        No strikes available
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn("space-y-2", className)}>
      {/* Labels */}
      <div className="flex justify-between text-[11px] font-medium tracking-wide">
        <span className="text-red-400">PUTS</span>
        <span className="text-green-400">CALLS</span>
      </div>

      {/* Slider Track */}
      <div className="relative pt-2 pb-8">
        {/* Gradient track */}
        <div
          className="relative h-2 w-full rounded"
          style={gradientStyle}
        >
          {/* Range input */}
          <input
            type="range"
            min={0}
            max={SLIDER_RESOLUTION}
            step={1}
            value={sliderValue}
            onChange={handleSliderChange}
            className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent z-10
              [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-none
              [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.3)]
              [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4
              [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-none
              [&::-moz-range-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.3)]"
          />
        </div>

        {/* Spot Price Indicator */}
        {spotPrice > 0 && spotPercent >= 0 && spotPercent <= 100 && (
          <div
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none"
            style={{ left: `${spotPercent}%` }}
          >
            <div className="w-0.5 h-4 bg-yellow-400/80" />
            <div className="mt-0.5 px-1.5 py-0.5 bg-yellow-400/20 rounded text-[9px] font-medium text-yellow-400 whitespace-nowrap">
              Spot: ${spotPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </div>
          </div>
        )}

        {/* Tick Marks */}
        <div className="absolute left-0 right-0 top-3">
          {visibleTicks.map((strike) => {
            const percent = strikeRange > 0
              ? ((strike - minStrike) / strikeRange) * 100
              : 50;
            const isCall = strike >= spotPrice;
            const isActive = strike === selectedStrike;

            // Calculate thumb offset correction (like Odette)
            const normalizedPos = percent / 100;
            const pxOffset = (1 - 2 * normalizedPos) * THUMB_RADIUS;

            return (
              <button
                key={strike}
                onClick={() => handleTickClick(strike)}
                className="absolute flex flex-col items-center -translate-x-1/2 transition-all"
                style={{ left: `calc(${percent}% + ${pxOffset}px)` }}
              >
                {/* Tick line */}
                <div
                  className={cn(
                    "w-px h-4 transition-all",
                    isActive ? "bg-white/80" : "bg-white/30 hover:bg-white/50"
                  )}
                />
                {/* Label */}
                <span
                  className={cn(
                    "text-[10px] mt-1 transition-all whitespace-nowrap",
                    isActive && "font-bold text-[11px]",
                    isCall
                      ? isActive
                        ? "text-green-400"
                        : "text-green-400/60 hover:text-green-400/80"
                      : isActive
                      ? "text-red-400"
                      : "text-red-400/60 hover:text-red-400/80"
                  )}
                >
                  ${formatStrikeCompact(strike)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Strike Display */}
      {selectedStrike && (
        <div className="flex items-center justify-center gap-2 text-xs">
          <span className="text-muted-foreground">Selected:</span>
          <span
            className={cn(
              "font-mono font-semibold px-2 py-0.5 rounded",
              selectedStrike >= spotPrice
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            )}
          >
            ${selectedStrike.toLocaleString()} {selectedStrike >= spotPrice ? "CALL" : "PUT"}
          </span>
        </div>
      )}
    </div>
  );
}
