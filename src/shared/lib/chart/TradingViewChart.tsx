import { RootState } from "@/app/stores";
import { ChartController } from "@/exchange/controllers/chart";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import colors from "./colors";
import config from "./config";
import TradingViewDataFeed from "./tradingview_datafeed";

// Simple UUID generator fallback
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

interface TradingViewChartProps {
  ticker?: string; // optional prop, e.g., "DGT/NGN"
}

const TradingViewChart: React.FC<TradingViewChartProps> = ({ ticker }) => {
  console.log("DG:", ticker);
  const elementId = useMemo(() => generateUUID(), []);
  const tvWidgetRef = useRef<any>(null);
  const [loading, setLoading] = useState(true);
  const { trading_view_rendering } = useSelector(
    (state: RootState) => (state as any).public
  );

  // Get default ticker from store (e.g., "DGT/NGN")
  const defaultTicker = useSelector((state: RootState) => {
    const markets = (state as any).public?.market;
    return markets && markets.length > 0 ? markets[0]?.name : undefined;
  });

  const activeTicker = ticker ?? defaultTicker;

  useEffect(() => {
    if (!activeTicker) return;

    let tvWidget: any;
    let studies: any[] = [];

    const initWidget = async () => {
      if (typeof window === "undefined") return;

      try {
        // TradingView widget initialization would go here
        // This is a placeholder since the charting library is external
        console.log("TradingView init for ticker:", activeTicker);
        setLoading(false);
      } catch (error) {
        console.error("Failed to initialize TradingView:", error);
        setLoading(false);
      }
    };

    initWidget();

    return () => {
      if (tvWidget) {
        try {
          tvWidget.remove();
        } catch (e) {
          console.error("Error removing widget:", e);
        }
      }
    };
  }, [activeTicker, elementId]);

  if (!activeTicker) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>No market selected</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80">
          <p>Loading chart...</p>
        </div>
      )}
      <div id={elementId} className="w-full h-full" />
    </div>
  );
};

export default TradingViewChart;
