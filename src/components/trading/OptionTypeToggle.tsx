"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Target } from "lucide-react";
import type { OptionType } from "@/lib/constants";

interface OptionTypeToggleProps {
  value: OptionType;
  onChange: (type: OptionType) => void;
  showRanger?: boolean;
}

export function OptionTypeToggle({ value, onChange, showRanger = true }: OptionTypeToggleProps) {
  return (
    <div className="flex items-center justify-center gap-1">
      {/* Puts Button */}
      <button
        onClick={() => onChange("put")}
        className={cn(
          "flex items-center gap-1 px-4 py-2 rounded-l-lg border transition-all",
          value === "put"
            ? "border-red-500 bg-red-500/10 text-red-400"
            : "border-border bg-card hover:border-red-500/50"
        )}
      >
        <ChevronLeft className="h-4 w-4" />
        <ChevronLeft className="h-4 w-4 -ml-3" />
        <span className="font-semibold ml-1">PUTS</span>
      </button>

      {/* Ranger Button (optional) */}
      {showRanger && (
        <button
          onClick={() => onChange("range")}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 border-y transition-all",
            value === "range"
              ? "border-purple-500 bg-purple-500/10 text-purple-400"
              : "border-border bg-card hover:border-purple-500/50"
          )}
        >
          <Target className="h-4 w-4" />
          <span className="font-semibold">RANGE</span>
        </button>
      )}

      {/* Calls Button */}
      <button
        onClick={() => onChange("call")}
        className={cn(
          "flex items-center gap-1 px-4 py-2 rounded-r-lg border transition-all",
          value === "call"
            ? "border-green-500 bg-green-500/10 text-green-400"
            : "border-border bg-card hover:border-green-500/50"
        )}
      >
        <span className="font-semibold mr-1">CALLS</span>
        <ChevronRight className="h-4 w-4" />
        <ChevronRight className="h-4 w-4 -ml-3" />
      </button>
    </div>
  );
}
