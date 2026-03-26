"use client";

import { useState, useMemo } from "react";
import { useAccount } from "wagmi";
import { RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import {
  AssetSelector,
  ExpiryTabs,
  OptionTypeToggle,
  StrikeTable,
  StrikeSlider,
  TradeSlider,
  TradePreview,
  MarketWeather,
  RangerSelector,
} from "@/components/trading";
import type { RangerOption } from "@/components/trading";
import { useTradingStore } from "@/store";
import { useOptions, useMarketPrice, useVolatility } from "@/hooks";
import { formatCurrency } from "@/lib/utils";
import type { Option } from "@/types";

// Mock ranger options for demo
const generateMockRangers = (spotPrice: number, expiry: number): RangerOption[] => {
  const ranges = [
    [-100, -50, 50, 100],
    [-50, 0, 50, 100],
    [0, 50, 100, 150],
  ];

  return ranges.map((offsets, i) => {
    const strikes = offsets.map((o) => Math.round((spotPrice + o) / 50) * 50) as [number, number, number, number];
    const k = strikes[1] - strikes[0];
    const premium = k / (2 + Math.random());

    return {
      id: `ranger-${i}-${expiry}`,
      strikes,
      premium: Math.round(premium * 100) / 100,
      expiry: Date.now() + expiry * 24 * 60 * 60 * 1000,
      maxPayout: k,
    };
  });
};

export default function TradePage() {
  const { isConnected } = useAccount();
  const { data: spotPrice, isLoading: priceLoading } = useMarketPrice("ETH");

  // Trading state from store
  const {
    selectedAsset,
    selectedExpiry,
    selectedOptionType,
    selectedOption,
    sliderPercent,
    setAsset,
    setExpiry,
    setOptionType,
    setSelectedOption,
    setSliderPercent,
  } = useTradingStore();

  // Fetch options for selected asset and expiry
  const { data: options, isLoading: optionsLoading, refetch } = useOptions(
    selectedAsset,
    selectedExpiry
  );

  // Get current spot price for selected asset
  const { data: currentPrice } = useMarketPrice(selectedAsset);

  // Get volatility data for market weather
  const { data: volatilityData } = useVolatility(selectedAsset);

  // Mock balance for now (in production, fetch from SDK)
  const [userBalance] = useState(1000);

  // View mode: slider or table
  const [viewMode, setViewMode] = useState<"slider" | "table">("slider");

  // Selected ranger for range bets
  const [selectedRanger, setSelectedRanger] = useState<RangerOption | null>(null);

  // Filter options by type
  const filteredOptions = useMemo(() => {
    if (!options) return [];
    if (selectedOptionType === "range") return []; // Rangers handled separately
    return options
      .filter((opt) => opt.optionType === selectedOptionType)
      .sort((a, b) => a.strike - b.strike);
  }, [options, selectedOptionType]);

  // Generate mock rangers
  const mockRangers = useMemo(() => {
    if (!currentPrice) return [];
    return generateMockRangers(currentPrice, selectedExpiry);
  }, [currentPrice, selectedExpiry]);

  // Calculate trade amount
  const tradeAmount = (sliderPercent / 100) * userBalance;

  // Handle strike selection from slider
  const handleStrikeSelect = (strike: number, option: Option) => {
    setSelectedOption(option);
    setSelectedRanger(null);
  };

  // Handle ranger selection
  const handleRangerSelect = (ranger: RangerOption) => {
    setSelectedRanger(ranger);
    setSelectedOption(null);
  };

  // Handle trade confirmation
  const handleConfirmTrade = () => {
    if ((!selectedOption && !selectedRanger) || !isConnected) return;

    if (selectedRanger) {
      console.log("Ranger trade confirmed:", {
        ranger: selectedRanger,
        amount: tradeAmount,
      });
    } else {
      console.log("Option trade confirmed:", {
        option: selectedOption,
        amount: tradeAmount,
      });
    }

    alert("Trade functionality will be implemented with SDK integration!");
  };

  // Get the active option for preview (either directional or ranger)
  const activeOption: Option | null = selectedRanger
    ? {
        id: selectedRanger.id,
        underlying: selectedAsset,
        optionType: "range",
        strike: (selectedRanger.strikes[1] + selectedRanger.strikes[2]) / 2,
        expiry: selectedRanger.expiry,
        premium: selectedRanger.premium,
        iv: 50,
        delta: 0,
        gamma: 0,
        theta: 0,
        vega: 0,
        bidPrice: selectedRanger.premium * 0.95,
        askPrice: selectedRanger.premium * 1.05,
        volume: 0,
        openInterest: 0,
      }
    : selectedOption;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Trade Options</h1>
          <p className="text-muted-foreground">
            Select your position and trade with up to 2000x leverage
          </p>
        </div>

        {/* Current Price & Weather Display */}
        <div className="flex items-center gap-4">
          {/* Market Weather */}
          {volatilityData && (
            <MarketWeather
              volatility={volatilityData.current}
              asset={selectedAsset}
            />
          )}

          <div className="text-right">
            <div className="text-xs text-muted-foreground">
              {selectedAsset} Spot Price
            </div>
            <div className="text-xl font-mono font-bold">
              {priceLoading ? "..." : formatCurrency(currentPrice || 0)}
            </div>
          </div>
          <button
            onClick={() => refetch()}
            className="p-2 rounded-lg border border-border hover:bg-muted transition-colors"
          >
            <RefreshCw
              className={`h-4 w-4 ${optionsLoading ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Trading Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Asset Selection */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Asset:</span>
              <AssetSelector value={selectedAsset} onChange={setAsset} />
            </div>

            {/* Expiry Selection with Countdown */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Expiry:</span>
              <ExpiryTabs value={selectedExpiry} onChange={setExpiry} showCountdown />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Option Type Toggle (with Ranger) */}
      <div className="flex justify-center py-2">
        <OptionTypeToggle
          value={selectedOptionType}
          onChange={(type) => {
            setOptionType(type);
            setSelectedOption(null);
            setSelectedRanger(null);
          }}
          showRanger
        />
      </div>

      {/* Main Trading Interface */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Strike Selection & Trade Controls - Takes 2 columns on large screens */}
        <div className="lg:col-span-2 space-y-4">
          {/* Strike/Ranger Selection */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>
                  {selectedOptionType === "range"
                    ? "Select Range Zone"
                    : "Select Strike"}
                </span>
                {selectedOptionType !== "range" && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => setViewMode("slider")}
                      className={`px-3 py-1 text-xs rounded transition-colors ${
                        viewMode === "slider"
                          ? "bg-white/10 text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Slider
                    </button>
                    <button
                      onClick={() => setViewMode("table")}
                      className={`px-3 py-1 text-xs rounded transition-colors ${
                        viewMode === "table"
                          ? "bg-white/10 text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Table
                    </button>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedOptionType === "range" ? (
                <RangerSelector
                  rangers={mockRangers}
                  spotPrice={currentPrice || 0}
                  selectedId={selectedRanger?.id || null}
                  onSelect={handleRangerSelect}
                />
              ) : viewMode === "slider" ? (
                <StrikeSlider
                  options={filteredOptions}
                  spotPrice={currentPrice || 0}
                  selectedStrike={selectedOption?.strike || null}
                  onSelectStrike={handleStrikeSelect}
                />
              ) : (
                <>
                  {filteredOptions.length > 0 ? (
                    <StrikeTable
                      options={filteredOptions}
                      selectedId={selectedOption?.id || null}
                      onSelect={setSelectedOption}
                      spotPrice={currentPrice || 0}
                    />
                  ) : (
                    <div className="flex items-center justify-center py-12 text-muted-foreground">
                      {optionsLoading ? "Loading options..." : "No options available"}
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Trade Slider - Always visible */}
          <Card>
            <CardContent className="pt-5 pb-4">
              <TradeSlider
                value={sliderPercent}
                onChange={setSliderPercent}
                balance={userBalance}
                premium={activeOption?.premium || 0}
                optionType={selectedOptionType === "range" ? "call" : selectedOptionType}
                strike={activeOption?.strike}
              />
            </CardContent>
          </Card>
        </div>

        {/* Trade Preview - Right column */}
        <div className="lg:col-span-1">
          <TradePreview
            option={activeOption}
            amount={tradeAmount}
            balance={userBalance}
            spotPrice={currentPrice || 0}
            onConfirm={handleConfirmTrade}
            isConnected={isConnected}
          />
        </div>
      </div>
    </div>
  );
}
