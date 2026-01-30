// Global ContixsTypes namespace for legacy compatibility
// These types are used throughout the exchange slice files

declare global {
  namespace ContixsTypes {
    interface Market {
      id: string;
      name: string;
      base_unit: string;
      quote_unit: string;
      [key: string]: any;
    }

    interface Trade {
      id: string;
      price: number;
      amount: number;
      [key: string]: any;
    }

    interface PublicTrade {
      id: string;
      price: number;
      amount: number;
      taker_type: string;
      created_at: string;
      [key: string]: any;
    }

    interface OrderBook {
      asks: [string, string][];
      bids: [string, string][];
      [key: string]: any;
    }

    interface Ticker {
      at: number;
      avg_price: string;
      high: string;
      low: string;
      last: string;
      open: string;
      price_change_percent: string;
      vol: string;
      [key: string]: any;
    }

    interface Tickers {
      [market: string]: Ticker;
    }

    interface Balance {
      currency: string;
      balance: string;
      locked: string;
      [key: string]: any;
    }

    interface Order {
      id: number;
      side: "buy" | "sell";
      ord_type: string;
      price: string;
      state: string;
      market: string;
      origin_volume: string;
      remaining_volume: string;
      executed_volume: string;
      [key: string]: any;
    }

    interface Currency {
      id: string;
      code: string;
      name: string;
      type: string;
      precision: number;
      [key: string]: any;
    }

    interface TradingFee {
      id: string;
      group: string;
      market_id: string;
      maker: string;
      taker: string;
      [key: string]: any;
    }

    interface Liquidity {
      [key: string]: any;
    }
  }
}

export {};
