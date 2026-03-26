"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type SliderColor = "blue" | "red" | "green" | "purple";

interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  showLabels?: boolean;
  formatLabel?: (value: number) => string;
  color?: SliderColor;
}

const colorMap: Record<SliderColor, { fill: string; thumb: string }> = {
  blue: { fill: "#3b82f6", thumb: "#3b82f6" },
  red: { fill: "#ef4444", thumb: "#ef4444" },
  green: { fill: "#22c55e", thumb: "#22c55e" },
  purple: { fill: "#a855f7", thumb: "#a855f7" },
};

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      value,
      onChange,
      min = 0,
      max = 100,
      step = 1,
      disabled = false,
      className,
      showLabels = false,
      formatLabel = (v) => `${v}%`,
      color = "blue",
    },
    ref
  ) => {
    const percentage = ((value - min) / (max - min)) * 100;
    const colors = colorMap[color];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(Number(e.target.value));
    };

    // Dynamic gradient background for the track
    const trackStyle = {
      background: `linear-gradient(90deg, ${colors.fill} ${percentage}%, rgba(255, 255, 255, 0.1) ${percentage}%)`,
    };

    // Dynamic thumb color via CSS custom property
    const thumbStyle = {
      "--thumb-color": colors.thumb,
    } as React.CSSProperties;

    return (
      <div ref={ref} className={cn("relative w-full", className)}>
        <div
          className="relative h-[5px] w-full rounded-full"
          style={trackStyle}
        >
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            style={thumbStyle}
            className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:h-[17px] [&::-webkit-slider-thumb]:w-[17px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(0,0,0,0.3)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110 [&::-moz-range-thumb]:h-[17px] [&::-moz-range-thumb]:w-[17px] [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-background [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
          />
        </div>
        {showLabels && (
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>{formatLabel(min)}</span>
            <span>{formatLabel(max)}</span>
          </div>
        )}
      </div>
    );
  }
);
Slider.displayName = "Slider";

export { Slider };
export type { SliderColor };
