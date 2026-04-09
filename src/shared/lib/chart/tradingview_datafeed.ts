import { mainStore } from "@/app/stores";
import ApiClient from "@/exchange/client";
import { PublicController } from "@/exchange/controllers/public";
import { Candle, getChartData } from "@/exchange/generator";
import { setStream } from "@/exchange/slice/tradingViewSlice";

// TradingView placeholder - actual library should be loaded externally
const TradingView: any = {};

const supportedResolutions = [
  "1",
  "3",
  "5",
  "15",
  "30",
  "60",
  "120",
  "240",
  "D",
  "W",
  "M",
];

interface DataFeedConfig {
  supported_resolutions: string[];
  exchanges: any[];
  symbols_types: any[];
}

const configurationData: DataFeedConfig = {
  supported_resolutions: supportedResolutions,
  exchanges: [],
  symbols_types: [],
};

class TradingViewDataFeed {
  private lastBar: any = null;
  private subscribers: Map<string, any> = new Map();

  onReady(callback: (config: DataFeedConfig) => void) {
    setTimeout(() => callback(configurationData), 0);
  }

  searchSymbols(
    userInput: string,
    exchange: string,
    symbolType: string,
    onResult: (results: any[]) => void,
  ) {
    onResult([]);
  }

  resolveSymbol(
    symbolName: string,
    onSymbolResolvedCallback: (symbolInfo: any) => void,
    onResolveErrorCallback: (error: string) => void,
  ) {
    const symbolInfo = {
      name: symbolName,
      description: symbolName,
      type: "crypto",
      session: "24x7",
      timezone: "Etc/UTC",
      minmov: 1,
      pricescale: 100,
      has_intraday: true,
      has_weekly_and_monthly: true,
      supported_resolutions: supportedResolutions,
      volume_precision: 8,
      data_status: "streaming",
    };
    setTimeout(() => onSymbolResolvedCallback(symbolInfo), 0);
  }

  getBars(
    symbolInfo: any,
    resolution: string,
    periodParams: any,
    onHistoryCallback: (bars: any[], meta: { noData: boolean }) => void,
    onErrorCallback: (error: string) => void,
  ) {
    // Placeholder implementation
    onHistoryCallback([], { noData: true });
  }

  subscribeBars(
    symbolInfo: any,
    resolution: string,
    onRealtimeCallback: (bar: any) => void,
    subscriberUID: string,
    onResetCacheNeededCallback: () => void,
  ) {
    this.subscribers.set(subscriberUID, {
      symbolInfo,
      resolution,
      callback: onRealtimeCallback,
    });
  }

  unsubscribeBars(subscriberUID: string) {
    this.subscribers.delete(subscriberUID);
  }
}

export default TradingViewDataFeed;
