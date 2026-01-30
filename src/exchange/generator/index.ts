export type Candle = [
  timestamp: number,
  open: number,
  high: number,
  low: number,
  close: number,
  volume: number
];

export type Resolution =
  | "1min"
  | "5min"
  | "15min"
  | "30min"
  | "1hour"
  | "4hour"
  | "1day"
  | "1week"
  | "1month";

/** Convert resolution like '5min' or '1hour' to seconds */
function resolutionToSeconds(res: Resolution): number {
  const map: Record<string, number> = {
    min: 60,
    hour: 3600,
    day: 86400,
    week: 604800,
    month: 2592000,
  };
  const match = res.match(/^(\d+)([a-zA-Z]+)/);
  if (!match) throw new Error(`Invalid resolution: ${res}`);
  const [, v, unit] = match;
  return parseInt(v) * map[unit];
}

/**
 * Generate realistic candles spanning the last month until now,
 * smoothly transitioning from start.close → end.close.
 */
function generateMonthlyCandles(
  resolution: Resolution,
  start: Candle,
  end: Candle
): Candle[] {
  const now = Math.floor(Date.now() / 1000);
  const monthAgo = now - 30 * 86400;
  const step = resolutionToSeconds(resolution);
  const totalSteps = Math.floor((now - monthAgo) / step);

  const startClose = start[4];
  const endClose = end[4];
  const priceDiff = endClose - startClose;
  const startVol = start[5];
  const endVol = end[5];

  const candles: Candle[] = [];
  let prevClose = startClose;

  for (let i = 0; i <= totalSteps; i++) {
    const ts = monthAgo + i * step;
    const progress = i / totalSteps;

    // Smooth transition curve between start and end
    let basePrice = startClose + priceDiff * progress;

    // Add gentle "snake" wave
    const wave = Math.sin(progress * Math.PI * 3) * Math.abs(priceDiff) * 0.04;
    basePrice += wave;

    // Add noise and small reversals
    const directionNoise = (Math.random() - 0.5) * basePrice * 0.01;
    const flip = Math.random() < 0.35 ? -1 : 1;

    const open = prevClose + directionNoise * flip;
    const close = basePrice + (Math.random() - 0.5) * basePrice * 0.004 * flip;

    const high = Math.max(open, close) * (1 + Math.random() * 0.002);
    const low = Math.min(open, close) * (1 - Math.random() * 0.002);

    const volume =
      startVol + (endVol - startVol) * progress + Math.random() * 2;

    candles.push([ts, open, high, low, close, Math.max(volume, 0)]);
    prevClose = close;
  }

  return candles;
}

/** LocalStorage utilities */
function saveToLocal(key: string, candles: Candle[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(candles));
  } catch {}
}

function loadFromLocal(key: string): Candle[] | null {
  try {
    const data = localStorage.getItem(key);
    if (!data) return null;
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed as Candle[];
  } catch {}
  return null;
}

/**
 * Get 1-month chart data for a given resolution.
 * If start/end given → generate new data for last month and save.
 * Otherwise → load from localStorage or fallback to dummy data.
 */
export function getChartData(
  resolution: Resolution,
  start?: Candle,
  end?: Candle
): Candle[] {
  const key = `chartData_${resolution}`;

  if (start && end) {
    const candles = generateMonthlyCandles(resolution, start, end);
    saveToLocal(key, candles);
    return candles;
  }

  const cached = loadFromLocal(key);
  if (cached) return cached;

  // fallback if no input
  const now = Math.floor(Date.now() / 1000);
  const dummyStart: Candle = [now - 2592000, 100, 100, 100, 100, 10];
  const dummyEnd: Candle = [now, 110, 110, 110, 110, 5];
  const candles = generateMonthlyCandles(resolution, dummyStart, dummyEnd);
  saveToLocal(key, candles);
  return candles;
}
