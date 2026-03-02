import { OrderBook } from "../lib/secondaryMarket.types";

// Dummy order book data for various securities
export const getDummyOrderBook = (symbol: string): OrderBook => {
  const now = new Date().toISOString();
  const basePrice = Math.random() * 50000 + 10000; // Random price between 10,000 and 60,000

  // Generate realistic bid/ask levels with decreasing quantity as price moves away
  const generateLevels = (isAsk: boolean) => {
    const levels = [];
    for (let i = 0; i < 5; i++) {
      const priceOffset = (i + 1) * (basePrice * 0.001); // 0.1% spread per level
      const price = isAsk ? basePrice + priceOffset : basePrice - priceOffset;
      const quantity = Math.floor(Math.random() * 5000) + 1000;
      levels.push({
        price: parseFloat(price.toFixed(2)),
        quantity,
        total: parseFloat((quantity * price).toFixed(2)),
        orders: Math.floor(Math.random() * 10) + 2,
      });
    }
    return levels;
  };

  const bids = generateLevels(false);
  const asks = generateLevels(true);

  const spread = asks[0].price - bids[0].price;
  const spreadPercentage = (spread / basePrice) * 100;

  return {
    symbol,
    timestamp: now,
    bids: bids.sort((a, b) => b.price - a.price), // Highest bid first
    asks: asks.sort((a, b) => a.price - b.price), // Lowest ask first
    spread: parseFloat(spread.toFixed(2)),
    spreadPercentage: parseFloat(spreadPercentage.toFixed(4)),
    lastPrice: parseFloat(basePrice.toFixed(2)),
  };
};

// Generate multiple snapshots for different securities
export const orderBookSnapshots: Record<string, OrderBook> = {
  "BUA-14": getDummyOrderBook("BUA-14"),
  "FBN-18": getDummyOrderBook("FBN-18"),
  "NB-21": getDummyOrderBook("NB-21"),
  "DANGSUGAR-25": getDummyOrderBook("DANGSUGAR-25"),
  "GUARANTY-30": getDummyOrderBook("GUARANTY-30"),
};

// Get order book for a specific symbol
export const getOrderBookBySymbol = (symbol: string): OrderBook => {
  return orderBookSnapshots[symbol] || getDummyOrderBook(symbol);
};
