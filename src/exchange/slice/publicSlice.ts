import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Local type definitions to avoid global namespace issues
interface Market {
  id: string;
  name: string;
  [key: string]: any;
}

interface Currency {
  id: string;
  code: string;
  name: string;
  [key: string]: any;
}

interface TradingFee {
  [key: string]: any;
}

interface Ticker {
  last: string;
  low: string;
  high: string;
  open: string;
  price_change_percent: string;
  [key: string]: any;
}

interface Tickers {
  [market: string]: Ticker;
}

interface Liquidity {
  BalanceBase?: string;
  BalanceQuote?: string;
  [key: string]: any;
}

interface PublicTrade {
  id: string;
  price: number | string;
  amount: number | string;
  total?: number | string;
  market?: string;
  created_at: string;
  taker_type: string;
  [key: string]: any;
}

export interface PublicState {
  trading_view_rendering: boolean;
  market: Market[] | null;
  currencies: Currency[] | null;
  trading_fees: TradingFee[] | null;
  tickers: Tickers | null;
  liquidity: Liquidity | null;
  trades: PublicTrade[] | null;
}

const initialState: PublicState = {
  market: null,
  currencies: null,
  trading_fees: null,
  tickers: null,
  liquidity: null,
  trades: null,
  trading_view_rendering: true,
};

export const publicSlice = createSlice({
  name: "public",
  initialState,
  reducers: {
    updateLPool: (
      state,
      action: PayloadAction<{ baseB: string; quoteB: string }>,
    ) => {
      const { baseB, quoteB } = action.payload;
      const liquidity = state.liquidity;
      if (!liquidity) return;
      liquidity.BalanceBase = baseB;
      liquidity.BalanceQuote = quoteB;
    },
    updateTickerPrice: (
      state,
      action: PayloadAction<{ market: string; price: number }>,
    ) => {
      const { market, price } = action.payload;
      if (!state.tickers) return;
      const ticker = state.tickers[market];

      if (!ticker) return;
      const fPrice = Number(price);
      const fLow = Number(ticker.low);
      const fHigh = Number(ticker.high);

      ticker.last = fPrice.toString();

      if (fPrice < fLow) {
        ticker.low = fPrice.toString();
      } else if (fPrice > fHigh) {
        ticker.high = fPrice.toString();
      }

      const changePercent =
        ((Number(price) - Number(ticker.open)) / Number(ticker.open)) * 100;
      const price_change_percent = `${
        changePercent >= 0 ? "+" : ""
      }${changePercent.toFixed(2)}%`;
      ticker.price_change_percent = price_change_percent.toString();
    },
    addTrade: (state, action: PayloadAction<PublicTrade>) => {
      if (!state.trades) state.trades = [];
      state.trades.unshift({
        id: action.payload.id,
        price: action.payload.price,
        amount: action.payload.amount,
        total: action.payload.total,
        market: action.payload.market,
        created_at: action.payload.created_at,
        taker_type: action.payload.taker_type,
      });

      if (state.trades.length > 100) {
        state.trades.pop();
      }
    },
    setPubMarket: (state, { payload }: PayloadAction<Market[]>) => {
      state.market = payload;
    },
    setChartState: (state, { payload }: PayloadAction<boolean>) => {
      state.trading_view_rendering = payload;
    },
    setNewTrades: (state, { payload }: PayloadAction<PublicTrade[]>) => {
      state.trades = payload;
    },
    setLiquidity: (state, { payload }: PayloadAction<Liquidity>) => {
      state.liquidity = payload;
    },

    setCurrencies: (state, { payload }: PayloadAction<Currency[]>) => {
      state.currencies = payload;
    },

    setTradingFee: (state, { payload }: PayloadAction<TradingFee[]>) => {
      state.trading_fees = payload;
    },

    setTickers: (state, { payload }: PayloadAction<Tickers>) => {
      state.tickers = payload;
    },

    updateMarket: (state, { payload }: PayloadAction<Partial<Market>>) => {
      if (state.market) {
        state.market = { ...state.market, ...payload } as any;
      }
    },
    clearMarket: (state) => {
      state.market = null;
    },
  },
});

export const {
  setTickers,
  setTradingFee,
  setCurrencies,
  setPubMarket,
  updateMarket,
  clearMarket,
  setLiquidity,
  setNewTrades,
  setChartState,
  updateTickerPrice,
  updateLPool,
  addTrade,
} = publicSlice.actions;

export default publicSlice.reducer;
