// Dummy chart data for 24-hour price history
export interface ChartDataPoint {
  time: string;
  price: number;
}

export const generateDummyChartData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  // Generate 24 hourly data points
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);

    // Create realistic price variation with trend
    const trendFactor = (23 - i) / 23; // Slight upward trend
    const randomVariation = (Math.random() - 0.5) * basePrice * 0.08;
    const price = basePrice * (0.98 + trendFactor * 0.04) + randomVariation;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

// Generate dummy data for multiple timeframes
export const generateDummyChartDataByTimeframe = (
  basePrice: number,
): Record<string, ChartDataPoint[]> => {
  return {
    "1m": generateDummy1MinData(basePrice),
    "5m": generateDummy5MinData(basePrice),
    "10m": generateDummy10MinData(basePrice),
    "15m": generateDummy15MinData(basePrice),
    "30m": generateDummy30MinData(basePrice),
    "1h": generateDummy1HourData(basePrice),
    "4h": generateDummy4HourData(basePrice),
    "1d": generateDummyChartData(basePrice),
    "1w": generateDummy1WeekData(basePrice),
  };
};

const generateDummy1MinData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 59; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60000);
    const variation = (Math.random() - 0.5) * basePrice * 0.02;
    const price = basePrice + variation;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

const generateDummy5MinData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5 * 60000);
    const variation = (Math.random() - 0.5) * basePrice * 0.04;
    const price = basePrice + variation;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

const generateDummy10MinData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 10 * 60000);
    const variation = (Math.random() - 0.5) * basePrice * 0.05;
    const price = basePrice + variation;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

const generateDummy15MinData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 15 * 60000);
    const variation = (Math.random() - 0.5) * basePrice * 0.06;
    const price = basePrice + variation;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

const generateDummy30MinData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 30 * 60000);
    const variation = (Math.random() - 0.5) * basePrice * 0.07;
    const price = basePrice + variation;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

const generateDummy1HourData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    const variation = (Math.random() - 0.5) * basePrice * 0.08;
    const price = basePrice + variation;

    data.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

const generateDummy4HourData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 29; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 4 * 3600000);
    const trendFactor = (29 - i) / 29;
    const variation = (Math.random() - 0.5) * basePrice * 0.1;
    const price = basePrice * (0.97 + trendFactor * 0.06) + variation;

    data.push({
      time: time.toLocaleString("en-US", {
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};

const generateDummy1WeekData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 29; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 24 * 3600000);
    const trendFactor = (29 - i) / 29;
    const variation = (Math.random() - 0.5) * basePrice * 0.12;
    const price = basePrice * (0.95 + trendFactor * 0.1) + variation;

    data.push({
      time: time.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
      }),
      price: parseFloat(price.toFixed(2)),
    });
  }

  return data;
};
