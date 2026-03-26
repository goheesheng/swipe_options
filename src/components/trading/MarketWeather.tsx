"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface MarketWeatherProps {
  volatility: number; // Current volatility percentage (e.g., 0.5 for 0.5%)
  asset?: string;
  className?: string;
}

interface WeatherState {
  icon: string;
  label: string;
  className: string;
  badgeClassName: string;
}

const WEATHER_STATES: Record<number, WeatherState> = {
  0: {
    icon: "sun",
    label: "Stable",
    className: "text-green-500",
    badgeClassName: "bg-green-500/20 text-green-400",
  },
  1: {
    icon: "cloud-sun",
    label: "Slight Chop",
    className: "text-yellow-500",
    badgeClassName: "bg-yellow-500/20 text-yellow-400",
  },
  2: {
    icon: "cloud-rain",
    label: "Volatile",
    className: "text-orange-500",
    badgeClassName: "bg-orange-500/20 text-orange-400",
  },
  3: {
    icon: "cloud-lightning",
    label: "Highly Volatile",
    className: "text-red-500",
    badgeClassName: "bg-red-500/20 text-red-400",
  },
};

function getWeatherBucket(volatility: number): number {
  if (volatility <= 0.5) return 0; // Stable
  if (volatility <= 1.0) return 1; // Slight Chop
  if (volatility <= 2.0) return 2; // Volatile
  return 3; // Highly Volatile
}

function WeatherIcon({ type, className }: { type: string; className?: string }) {
  // Simple SVG icons for weather states
  switch (type) {
    case "sun":
      return (
        <svg
          className={cn("h-4 w-4", className)}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      );
    case "cloud-sun":
      return (
        <svg
          className={cn("h-4 w-4", className)}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="M20 12h2" />
          <path d="m19.07 4.93-1.41 1.41" />
          <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
          <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
        </svg>
      );
    case "cloud-rain":
      return (
        <svg
          className={cn("h-4 w-4", className)}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
          <path d="M16 14v6" />
          <path d="M8 14v6" />
          <path d="M12 16v6" />
        </svg>
      );
    case "cloud-lightning":
      return (
        <svg
          className={cn("h-4 w-4", className)}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
          <path d="m13 12-3 5h4l-3 5" />
        </svg>
      );
    default:
      return null;
  }
}

export function MarketWeather({
  volatility,
  asset,
  className,
}: MarketWeatherProps) {
  const bucket = useMemo(() => getWeatherBucket(volatility), [volatility]);
  const weather = WEATHER_STATES[bucket];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium cursor-help transition-all hover:opacity-80",
        weather.badgeClassName,
        className
      )}
      title={`Market conditions: ${weather.label}. Current volatility: ${volatility.toFixed(2)}%`}
    >
      <WeatherIcon type={weather.icon} className={weather.className} />
      <span className="hidden sm:inline">{weather.label}</span>
      <span className="font-mono text-[10px] opacity-80">
        {volatility.toFixed(1)}%
      </span>
    </div>
  );
}
