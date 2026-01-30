import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TradingViewResolution =
  | "1"
  | "5"
  | "15"
  | "30"
  | "60"
  | "1D"
  | "1W";

export interface TradingViewLastBar {
  time?: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume?: number;
  isLastBar?: boolean;
  isBarClosed?: boolean;
}

export interface TradingViewSymbolInfo {
  name: string;
  description: string;
  type: string;
  session: string;
  timezone: string;
  ticker: string;
  minmov: number;
  pricescale: number;
  has_intraday: boolean;
  intraday_multipliers: string[];
  supported_resolution: string[];
  base_name: string[];
  legs: string[];
  full_name: string;
  pro_name: string;
  data_status: string;
}

export interface TradingViewStream {
  channelString: string;
  lastBar?: TradingViewLastBar;
  listener: (lastBar: TradingViewLastBar) => void;
  resolution: TradingViewResolution;
  subscribeUID: string;
  symbolInfo: TradingViewSymbolInfo;
}

export interface TradingViewState {
  ready: boolean;
  stream?: TradingViewStream | null;
  resolution: TradingViewResolution;
}

const initialState: TradingViewState = {
  ready: false,
  stream: null,
  resolution:
    (localStorage.getItem("tradingview.resolution") as TradingViewResolution) ||
    "15",
};

export const tradingViewSlice = createSlice({
  name: "tradingView",
  initialState,
  reducers: {
    setReady(state, action: PayloadAction<boolean>) {
      state.ready = action.payload;
    },
    setStream(state, action: PayloadAction<TradingViewStream | null>) {
      console.log("PAGER: stream", action.payload);
      state.stream = action.payload;
    },
    setResolution(state, action: PayloadAction<TradingViewResolution>) {
      state.resolution = action.payload;
      localStorage.setItem("tradingview.resolution", action.payload);
    },
    addUpdateChart(
      state,
      action: PayloadAction<{
        payload: TradingViewLastBar;
        payload_type: "kline" | "trade";
      }>
    ) {
      if (!state.ready || !state.stream) return;

      let lastBar = state.stream.lastBar;
      let resolution = Number(state.resolution);

      if (state.resolution.includes("D")) resolution = 1440;
      else if (state.resolution.includes("W")) resolution = 10080;

      const coeff = resolution * 60;
      const rounded =
        Math.floor((action.payload.payload.time ?? 0) / coeff) * coeff;
      const payload = action.payload.payload;

      if (!lastBar || rounded > (lastBar.time ?? 0) / 1000) {
        lastBar = {
          time: rounded * 1000,
          open: payload.close,
          high: payload.close,
          low: payload.close,
          close: payload.close,
          volume: payload.volume,
        };
      } else {
        if (!lastBar.time) lastBar.time = rounded * 1000;
        if (!lastBar.open) lastBar.open = payload.close;
        if (!lastBar.high) lastBar.high = payload.close;
        if (!lastBar.low) lastBar.low = payload.close;

        lastBar.close = payload.close;
        if (payload.close! < lastBar.low!) lastBar.low = payload.close;
        if (payload.high! > lastBar.high!) lastBar.high = payload.high;
        lastBar.volume = (lastBar.volume ?? 0) + (payload.volume ?? 0);
      }

      state.stream.lastBar = lastBar;
      state.stream.listener(lastBar);
    },
  },
});

export const { setReady, setStream, setResolution, addUpdateChart } =
  tradingViewSlice.actions;

export default tradingViewSlice.reducer;
