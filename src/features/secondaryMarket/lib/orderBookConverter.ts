import {
  OrderBookResponse,
  OrderBook,
  OrderBookLevel,
} from "./secondaryMarket.types";

/**
 * Converts API OrderBookResponse to OrderBook format
 * The API returns asks and bids as [price, quantity] tuples
 * This function transforms them into the internal OrderBook format
 */
export const convertOrderBookResponseToOrderBook = (
  response: OrderBookResponse,
  symbol: string,
  lastPrice: number = 0,
): OrderBook => {
  // Convert asks (sell orders) from API format
  const asks: OrderBookLevel[] = response.asks.map((entry) => {
    const price = parseFloat(entry[0]);
    const quantity = parseFloat(entry[1]);
    return {
      price,
      quantity,
      total: price * quantity,
      orders: 1, // API doesn't provide order count, default to 1
    };
  });

  // Convert bids (buy orders) from API format
  const bids: OrderBookLevel[] = response.bids.map((entry) => {
    const price = parseFloat(entry[0]);
    const quantity = parseFloat(entry[1]);
    return {
      price,
      quantity,
      total: price * quantity,
      orders: 1, // API doesn't provide order count, default to 1
    };
  });

  // Calculate spread
  const bestAsk = asks[0]?.price || lastPrice;
  const bestBid = bids[0]?.price || lastPrice;
  const spread = bestAsk - bestBid;
  const spreadPercentage = bestBid > 0 ? (spread / bestBid) * 100 : 0;

  return {
    symbol,
    timestamp: new Date().toISOString(),
    bids,
    asks,
    spread: Math.max(0, spread), // Ensure non-negative spread
    spreadPercentage: Math.max(0, spreadPercentage),
    lastPrice,
  };
};
