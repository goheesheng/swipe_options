"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui";
import { EXPIRY_OPTIONS } from "@/lib/constants";
import { useAllPeriodCountdowns } from "@/hooks";

interface ExpiryTabsProps {
  value: number;
  onChange: (expiry: number) => void;
  showCountdown?: boolean;
}

export function ExpiryTabs({ value, onChange, showCountdown = true }: ExpiryTabsProps) {
  const countdowns = useAllPeriodCountdowns();

  return (
    <Tabs value={String(value)} onValueChange={(v) => onChange(Number(v))}>
      <TabsList>
        {EXPIRY_OPTIONS.map((option) => {
          const countdown = countdowns[`${option.value}day`];
          return (
            <TabsTrigger
              key={option.value}
              value={String(option.value)}
              className="flex flex-col items-center gap-0.5 py-1.5"
            >
              <span className="text-xs font-medium">{option.label}</span>
              {showCountdown && countdown && (
                <span className="text-[10px] font-mono text-muted-foreground/70">
                  {countdown.formatted}
                </span>
              )}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
