import type { ChartDataPoint } from "@/lib/mock-data";

// Mock analytics data
export const mockAnalyticsData = {
  totalUsers: 15420,
  activeUsers: 12350,
  inactiveUsers: 3070,
  avgRegistrationPerMonth: 1285,
  totalDeposits: 4250000,
  totalWithdrawals: 1850000,
  trades24h: 4521,
  volume24h: 2150000,
  allTimeTrades: 125420,
  allTimeVolume: 89500000,
};

// Mock volume chart data for analytics
export const mockVolumeData: ChartDataPoint[] = [
  { date: "2025-01-20", value: 1200000 },
  { date: "2025-01-21", value: 1450000 },
  { date: "2025-01-22", value: 980000 },
  { date: "2025-01-23", value: 2100000 },
  { date: "2025-01-24", value: 1850000 },
  { date: "2025-01-25", value: 1620000 },
  { date: "2025-01-26", value: 2400000 },
  { date: "2025-01-27", value: 2150000 },
  { date: "2025-01-28", value: 2800000 },
  { date: "2025-01-29", value: 3100000 },
];

// Mock trades data
export const mockTradesData: ChartDataPoint[] = [
  { date: "2025-01-20", value: 3200 },
  { date: "2025-01-21", value: 3850 },
  { date: "2025-01-22", value: 2980 },
  { date: "2025-01-23", value: 4500 },
  { date: "2025-01-24", value: 4120 },
  { date: "2025-01-25", value: 3800 },
  { date: "2025-01-26", value: 5200 },
  { date: "2025-01-27", value: 4800 },
  { date: "2025-01-28", value: 5100 },
  { date: "2025-01-29", value: 4521 },
];
