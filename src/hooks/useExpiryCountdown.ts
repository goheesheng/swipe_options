"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getNextSettlementTime,
  getSettlementTimeForDays,
  formatCountdown,
  getSecondsUntilExpiry,
} from "@/lib/constants";

interface CountdownState {
  formatted: string;
  seconds: number;
  isExpired: boolean;
}

// Hook for countdown to a specific expiry timestamp
export function useExpiryCountdown(expiryTimestamp: number | null): CountdownState {
  const [state, setState] = useState<CountdownState>({
    formatted: "--:--:--",
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    if (!expiryTimestamp) {
      setState({ formatted: "--:--:--", seconds: 0, isExpired: false });
      return;
    }

    const updateCountdown = () => {
      const seconds = getSecondsUntilExpiry(expiryTimestamp);
      setState({
        formatted: formatCountdown(seconds),
        seconds,
        isExpired: seconds <= 0,
      });
    };

    // Initial update
    updateCountdown();

    // Update every second
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [expiryTimestamp]);

  return state;
}

// Hook for countdown to next settlement (for expiry period buttons)
export function useSettlementCountdown(days: number = 1): CountdownState {
  const [state, setState] = useState<CountdownState>({
    formatted: "--:--:--",
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const settlementTime = days === 1
        ? getNextSettlementTime()
        : getSettlementTimeForDays(days);

      const expiryTimestamp = Math.floor(settlementTime.getTime() / 1000);
      const seconds = getSecondsUntilExpiry(expiryTimestamp);

      setState({
        formatted: formatCountdown(seconds),
        seconds,
        isExpired: seconds <= 0,
      });
    };

    // Initial update
    updateCountdown();

    // Update every second
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [days]);

  return state;
}

// Hook for multiple period countdowns at once
export function useAllPeriodCountdowns(): Record<string, CountdownState> {
  const [countdowns, setCountdowns] = useState<Record<string, CountdownState>>({
    "1day": { formatted: "--:--:--", seconds: 0, isExpired: false },
    "2day": { formatted: "--:--:--", seconds: 0, isExpired: false },
    "3day": { formatted: "--:--:--", seconds: 0, isExpired: false },
  });

  useEffect(() => {
    const updateAll = () => {
      const newCountdowns: Record<string, CountdownState> = {};

      for (let i = 1; i <= 3; i++) {
        const key = `${i}day`;
        const settlementTime = getSettlementTimeForDays(i);
        const expiryTimestamp = Math.floor(settlementTime.getTime() / 1000);
        const seconds = getSecondsUntilExpiry(expiryTimestamp);

        newCountdowns[key] = {
          formatted: formatCountdown(seconds),
          seconds,
          isExpired: seconds <= 0,
        };
      }

      setCountdowns(newCountdowns);
    };

    updateAll();
    const interval = setInterval(updateAll, 1000);
    return () => clearInterval(interval);
  }, []);

  return countdowns;
}
