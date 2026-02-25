import { useState, useEffect, useCallback } from "react";
import {
  DollarSign,
  TrendingUp,
  Filter,
  Download,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import { FeesFilter } from "./FeesFilter";
import { exportToCSV } from "@/components/ExportToCsv";
import { BouncingDotsLoader } from "@/assets/icons/BouncingDots";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  GET_PLATFORM_STATS,
  GET_PLATFORM_FEES,
} from "@/features/platformFees/platformFeesApi";
import {
  Data,
  ChartData,
  PlatformFeesQueryParams,
} from "@/features/platformFees/platformFees.types";

interface PlatformFee extends Data {
  entity: string;
}

export default function PlatformFees() {
  const [selectedFee, setSelectedFee] = useState<PlatformFee | null>(null);
  const [fees, setFees] = useState<PlatformFee[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [statsData, setStatsData] = useState([
    { label: "Total Revenue (MTD)", value: "$0", change: "+0%" },
    { label: "Collected", value: "$0", change: "+0%" },
    { label: "Pending", value: "$0", change: "+0%" },
    { label: "Overdue", value: "$0", change: "+0%" },
  ]);
  const [loading, setLoading] = useState(true);
  const [showFilter, setShowFilter] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentFilters, setCurrentFilters] = useState<PlatformFeesQueryParams>(
    {},
  );

  const fetchData = useCallback(
    async (params?: PlatformFeesQueryParams, page: number = 1) => {
      try {
        setLoading(true);

        // Build query params with pagination and filters
        const queryParams: PlatformFeesQueryParams = {
          page,
          limit: perPage,
          ...params,
        };

        // Fetch both stats and fees in parallel
        const [statsResponse, feesResponse] = await Promise.all([
          GET_PLATFORM_STATS(),
          GET_PLATFORM_FEES(queryParams),
        ]);

        // Process stats response
        if (statsResponse) {
          setChartData(statsResponse.chart_data);

          // Update stats with real data
          setStatsData([
            {
              label: "Total Revenue (MTD)",
              value: `$${statsResponse.metrics.total_rev_mtd.toLocaleString()}`,
              change: `${statsResponse.metrics.total_rev_change >= 0 ? "+" : ""}${statsResponse.metrics.total_rev_change.toFixed(2)}%`,
            },
            {
              label: "Collected",
              value: `$${statsResponse.metrics.collected.toLocaleString()}`,
              change: `${statsResponse.metrics.collected_change >= 0 ? "+" : ""}${statsResponse.metrics.collected_change}%`,
            },
            {
              label: "Pending",
              value: `$${statsResponse.metrics.pending.toLocaleString()}`,
              change: `${statsResponse.metrics.pending_change >= 0 ? "+" : ""}${statsResponse.metrics.pending_change}%`,
            },
            {
              label: "Overdue",
              value: `$${statsResponse.metrics.overdue.toLocaleString()}`,
              change: `${statsResponse.metrics.overdue_change >= 0 ? "+" : ""}${statsResponse.metrics.overdue_change}%`,
            },
          ]);
        }

        // Process fees response
        if (feesResponse) {
          setFees(feesResponse.fees as PlatformFee[]);
          setCurrentPage(feesResponse.page || 1);
          setTotalPages(feesResponse.total_pages || 1);
          setTotal(feesResponse.total || 0);
          setPerPage(feesResponse.per_page || 10);
        }
      } catch (error) {
        console.error("Error fetching platform fees:", error);
      } finally {
        setLoading(false);
      }
    },
    [perPage],
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      fetchData(currentFilters, page);
    }
  };

  const handleFilterApply = (filters: PlatformFeesQueryParams) => {
    setCurrentFilters(filters);
    setCurrentPage(1);
    setShowFilter(false);
    fetchData(filters, 1);
  };

  const handleExportCSV = () => {
    if (fees.length === 0) {
      alert("No fees to export");
      return;
    }

    const exportData = fees.map((fee) => ({
      id: fee.id,
      entity: fee.entity || fee.entity_id,
      entity_type: fee.entity_type,
      fee_type: fee.fee_type,
      amount: `${fee.currency} ${fee.amount}`,
      paid_amount: `${fee.currency} ${fee.paid_amount}`,
      status: fee.status,
      period: fee.period,
      due_date: new Date(fee.due_date).toLocaleDateString(),
      description: fee.description,
    }));

    exportToCSV(
      exportData,
      `platform-fees-${new Date().toISOString().split("T")[0]}`,
    );
  };

  const getEntityTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      broker: "Broker",
      dealer: "Dealer",
      issuing_house: "Issuing House",
      market_maker: "Market Maker",
    };
    return labels[type] || type;
  };

  const getFeeTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      trading_fee: "Trading Fee",
      listing_fee: "Listing Fee",
      settlement_fee: "Settlement Fee",
      subscription_fee: "Subscription Fee",
      membership_fee: "Membership Fee",
      ipo_fee: "IPO Fee",
      connectivity_fee: "Connectivity Fee",
      infrastructure_fee: "Infrastructure Fee",
      market_data_fee: "Market Data Fee",
      regulatory_fee: "Regulatory Fee",
      annual_license_fee: "Annual License Fee",
      trading: "Trading Fee",
      listing: "Listing Fee",
      settlement: "Settlement Fee",
      subscription: "Subscription Fee",
    };
    return labels[type] || type;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <BouncingDotsLoader
          size={60}
          color="currentColor"
          className="text-blue-600"
        />
        <p className="text-muted-foreground">Loading platform fees data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, idx) => (
          <Card key={stat.label} className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {stat.value}
                  </p>
                </div>
                {idx === 0 && (
                  <div className="p-2 rounded-lg bg-primary/10">
                    <DollarSign size={20} className="text-primary" />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 mt-2 text-sm">
                <ArrowUpRight
                  size={14}
                  className={
                    stat.change.startsWith("+")
                      ? "text-success"
                      : "text-destructive"
                  }
                />
                <span
                  className={
                    stat.change.startsWith("+")
                      ? "text-success"
                      : "text-destructive"
                  }
                >
                  {stat.change}
                </span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={18} />
            Revenue Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [
                    `$${value.toLocaleString()}`,
                    "Revenue",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary)/0.2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <h3 className="font-semibold text-foreground">Fee Transactions</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilter(true)}
            className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors"
          >
            <Filter size={14} />
            Filters
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors"
          >
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Fees Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Entity
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Fee Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Period
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Due Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee) => (
                  <tr
                    key={fee.id}
                    onClick={() => setSelectedFee(fee)}
                    className="border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {fee.entity || fee.entity_id}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {getEntityTypeLabel(fee.entity_type)}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {getFeeTypeLabel(fee.fee_type)}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {fee.currency} {fee.amount}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {fee.period}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          fee.status === "paid" || fee.status === "settled"
                            ? "success"
                            : fee.status === "overdue"
                              ? "destructive"
                              : fee.status === "generated"
                                ? "primary"
                                : fee.status === "archived"
                                  ? "muted"
                                  : "warning"
                        }
                        dot
                      >
                        {fee.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(fee.due_date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
        <div className="text-sm text-muted-foreground">
          Showing {fees.length > 0 ? (currentPage - 1) * perPage + 1 : 0} to{" "}
          {Math.min(currentPage * perPage, total)} of {total} entries
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center gap-1 px-3 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? "bg-primary text-primary-foreground"
                    : "border border-input hover:bg-muted"
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1 px-3 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Fee Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedFee}
        onClose={() => setSelectedFee(null)}
        title={selectedFee?.entity || selectedFee?.entity_id}
        subtitle={
          selectedFee ? getFeeTypeLabel(selectedFee.fee_type) : undefined
        }
        width="lg"
      >
        {selectedFee && (
          <div className="p-6 space-y-6">
            {/* Status */}
            <Card
              className={`${
                selectedFee.status === "paid" ||
                selectedFee.status === "settled"
                  ? "bg-success/5 border-success/20"
                  : selectedFee.status === "overdue"
                    ? "bg-destructive/5 border-destructive/20"
                    : selectedFee.status === "archived"
                      ? "bg-muted/5 border-muted/20"
                      : "bg-warning/5 border-warning/20"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-lg font-semibold text-foreground capitalize">
                      {selectedFee.status}
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {selectedFee.currency} {selectedFee.amount}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Entity Type</p>
                <p className="font-medium text-foreground">
                  {getEntityTypeLabel(selectedFee.entity_type)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Fee Type</p>
                <p className="font-medium text-foreground">
                  {getFeeTypeLabel(selectedFee.fee_type)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Period</p>
                <p className="font-medium text-foreground">
                  {selectedFee.period}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Currency</p>
                <p className="font-medium text-foreground">
                  {selectedFee.currency}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Due Date</p>
                <p className="font-medium text-foreground">
                  {new Date(selectedFee.due_date).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Paid Amount</p>
                <p className="font-medium text-foreground">
                  {selectedFee.currency} {selectedFee.paid_amount}
                </p>
              </div>
              {selectedFee.description && (
                <div className="p-4 bg-muted/50 rounded-xl col-span-2">
                  <p className="text-xs text-muted-foreground">Description</p>
                  <p className="font-medium text-foreground">
                    {selectedFee.description}
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            {selectedFee.status !== "paid" &&
              selectedFee.status !== "settled" &&
              selectedFee.status !== "archived" && (
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    Record Payment
                  </button>
                  <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                    Send Reminder
                  </button>
                </div>
              )}
          </div>
        )}
      </SideDrawer>

      {/* Filter Modal */}
      {showFilter && (
        <FeesFilter
          onFilterChange={handleFilterApply}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  );
}
