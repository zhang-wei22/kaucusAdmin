import { mainStore } from "@/app/stores";
import ApiClient from "@/exchange/client";
import {
  setChartState,
  setCurrencies,
  setNewTrades,
  setPubMarket,
  setTickers,
  setTradingFee,
  updateLPool,
  updateTickerPrice,
} from "@/exchange/slice/publicSlice";

export class PublicController {
  store = mainStore;

  static async fetchConfig() {
    try {
      const { data } = await new ApiClient("trade").pubGet("public/config");
      console.error("data to fetch config:", data);
      mainStore.dispatch(setCurrencies(data.currencies));
      mainStore.dispatch(setTradingFee(data.trading_fees));
      mainStore.dispatch(setTickers(data.tickers));
      mainStore.dispatch(setPubMarket(data.markets));
    } catch (error) {
      console.error("Failed to fetch config:", error);
    }
  }
  static checkState(): boolean {
    const state = mainStore.getState().public;
    return (
      !!state.market &&
      !!state.tickers &&
      !!state.currencies &&
      Object.keys(state.tickers).length > 0
    );
  }

  static getTickers() {
    const state = mainStore.getState().public;

    const tickers = structuredClone(state.tickers);
    const markets = state.market || [];
    const currencies = state.currencies || [];

    for (const id in tickers) {
      const ticker = tickers[id];
      const market = markets.find((m: any) => m.id === id);

      if (market) {
        const currency = currencies.find((m: any) => m.id === market.base_unit);
        tickers[id] = {
          ...ticker,
          id: market.id,
          name: market.name,
          base_unit: market.base_unit,
          quote_unit: market.quote_unit,
          image: currency!.icon_url,
          real_name: currency!.name,
        };
      }
    }

    return tickers;
  }

  static async fetch_tickers() {
    try {
      const { data } = await new ApiClient("trade").pubGet(
        "public/markets/tickers?limit=1000"
      );
      const tickers: Record<string, any> = {};
      for (const id in data) {
        tickers[id] = data[id].ticker;
      }

      mainStore.dispatch(setTickers(tickers));
    } catch (error) {
      console.error("Failed to fetch tickers:", error);
      throw error;
    }
  }

  static async tradingViewUpdate(state: boolean) {
    mainStore.dispatch(setChartState(state));
  }

  static async get_session() {
    return new ApiClient("auth").get("resource/users/me");
  }

  static update_ticker_price(market: string, price: number) {
    mainStore.dispatch(updateTickerPrice({ market, price }));
  }
  static updateLP(baseB: string, quoteB: string) {
    mainStore.dispatch(updateLPool({ baseB, quoteB }));
  }
  static async getPublicTrades(market_id: string, limit = 100) {
    try {
      const { data } = await new ApiClient("trade").get(
        "public/markets/" + market_id + "/trades",
        { limit: limit }
      );

      const market = mainStore
        .getState()
        .public.market!.find((market) => market.id === market_id);

      data.map((trade: ContixsTypes.PublicTrade) => {
        trade.price = parseFloat(trade.price.toFixed(market!.price_precision));
        trade.amount = parseFloat(
          trade.amount.toFixed(market!.amount_precision)
        );
        trade.total = parseFloat(trade.total.toFixed(market!.total_precision));

        return trade;
      });

      mainStore.dispatch(setNewTrades(data));
    } catch (error) {
      console.log("-----------------error---------------");
      console.log(error);
      return error;
    }
  }
}
