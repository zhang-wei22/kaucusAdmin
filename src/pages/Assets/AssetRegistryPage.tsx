import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  Edit,
  Eye,
  Filter,
  MoreHorizontal,
  Plus,
  Search,
  Trash2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import { ShimmerPage } from "@/components/ui/shimmer";
import { useAssetRegistry } from "@/features/assetRegistry/model/useAssetRegistry";
import type { AssetRegistryItem } from "@/features/assetRegistry/lib/assetRegistry.types";

type BadgeVariant = "success" | "warning" | "destructive";

const isMissing = (value: unknown): boolean => {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === "string") {
    return value.trim().length === 0;
  }

  return false;
};

const formatStatus = (status: string): string => status.toUpperCase();

const getStatusVariant = (status: string): BadgeVariant | null => {
  const normalized = status.toLowerCase();

  if (normalized === "active") {
    return "success";
  }

  if (normalized === "pending" || normalized === "draft") {
    return "warning";
  }

  if (normalized === "suspended") {
    return "destructive";
  }

  return null;
};

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

const compactFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 2,
});

const formatCurrency = (value: number): string => {
  return `$${numberFormatter.format(value)}`;
};

const formatCompactCurrency = (value: number): string => {
  return `$${compactFormatter.format(value)}`;
};

const formatChange = (value: number): string => {
  const sign = value > 0 ? "+" : "";
  return `${sign}${numberFormatter.format(value)}%`;
};

const formatDate = (value: string): string => {
  return new Date(value).toLocaleDateString();
};

const MissingValue = ({ className = "h-4 w-20" }: { className?: string }) => (
  <span
    className={`inline-block animate-pulse bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] rounded ${className}`}
  />
);

const StatusValue = ({ status }: { status: string | null }) => {
  if (isMissing(status)) {
    return <MissingValue className="h-6 w-20 rounded-full" />;
  }

  const safeStatus = status as string;
  const label = formatStatus(safeStatus);
  const variant = getStatusVariant(safeStatus);

  if (!variant) {
    return <span className="text-sm font-medium text-muted-foreground">{label}</span>;
  }

  return (
    <StatusBadge variant={variant} dot>
      {label}
    </StatusBadge>
  );
};

const renderChangeValue = (value: number | null | undefined) => {
  if (value === null || value === undefined) {
    return <MissingValue className="h-4 w-14" />;
  }

  return (
    <span
      className={`flex items-center gap-1 text-sm font-medium ${value >= 0 ? "text-success" : "text-destructive"}`}
    >
      {value >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
      {formatChange(value)}
    </span>
  );
};

export default function AssetRegistryPage() {
  const {
    items,
    isLoading,
    error,
    page,
    total,
    totalPages,
    nextPage,
    prevPage,
  } = useAssetRegistry();

  const [selectedAsset, setSelectedAsset] = useState<AssetRegistryItem | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const availableTypes = useMemo(() => {
    const types = new Set<string>();

    for (const item of items) {
      const securityType = item.market_data?.security_type;
      if (!isMissing(securityType)) {
        types.add((securityType as string).toLowerCase());
      }
    }

    return Array.from(types);
  }, [items]);

  const filteredAssets = useMemo(() => {
    return items.filter((asset) => {
      const name = (asset.name ?? "").toLowerCase();
      const symbol = (asset.symbol ?? "").toLowerCase();
      const matchesSearch =
        name.includes(searchTerm.toLowerCase()) ||
        symbol.includes(searchTerm.toLowerCase());

      const securityType = (asset.market_data?.security_type ?? "").toLowerCase();
      const matchesType = filterType === "all" || securityType === filterType;

      return matchesSearch && matchesType;
    });
  }, [items, searchTerm, filterType]);

  const stats = useMemo(() => {
    const active = items.filter((item) => item.status?.toLowerCase() === "active")
      .length;
    const pending = items.filter((item) => {
      const status = item.status?.toLowerCase();
      return status === "pending" || status === "draft";
    }).length;
    const suspended = items.filter(
      (item) => item.status?.toLowerCase() === "suspended",
    ).length;

    return {
      total,
      active,
      pending,
      suspended,
    };
  }, [items, total]);

  useEffect(() => {
    if (!selectedAsset) {
      return;
    }

    const exists = items.some((item) => item.security_id === selectedAsset.security_id);

    if (!exists) {
      setSelectedAsset(null);
    }
  }, [items, selectedAsset]);

  if (isLoading && items.length === 0) {
    return <ShimmerPage />;
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Assets & Listings</span>
          <span>/</span>
          <span className="text-foreground">Asset Registry</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Coins className="text-primary" />
              Asset Registry
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage all registered assets and securities
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Asset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Assets</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total === null ? (
                <MissingValue className="h-8 w-20" />
              ) : (
                stats.total
              )}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-semibold text-success mt-1">{stats.active}</p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-semibold text-warning mt-1">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Suspended</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {stats.suspended}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Types</option>
          {availableTypes.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>

        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          More Filters
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Registered Assets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Asset
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Symbol
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Sector
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Change
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Market Cap
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading
                  ? Array.from({ length: 8 }).map((_, idx) => (
                      <tr key={`loading-${idx}`} className="border-b border-border">
                        <td className="py-4 px-4">
                          <MissingValue className="h-4 w-40" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-4 w-20" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-4 w-16" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-4 w-24" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-4 w-16" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-4 w-14" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-4 w-20" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-6 w-20 rounded-full" />
                        </td>
                        <td className="py-4 px-4">
                          <MissingValue className="h-8 w-8 rounded-lg" />
                        </td>
                      </tr>
                    ))
                  : filteredAssets.map((asset) => (
                      <tr
                        key={asset.security_id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => setSelectedAsset(asset)}
                      >
                        <td className="py-4 px-4 font-medium text-foreground">
                          {isMissing(asset.name) ? (
                            <MissingValue className="h-4 w-40" />
                          ) : (
                            asset.name
                          )}
                        </td>
                        <td className="py-4 px-4 text-sm font-mono text-muted-foreground">
                          {isMissing(asset.symbol) ? (
                            <MissingValue className="h-4 w-20" />
                          ) : (
                            asset.symbol
                          )}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {isMissing(asset.market_data?.security_type) ? (
                            <MissingValue className="h-4 w-16" />
                          ) : (
                            asset.market_data?.security_type
                          )}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {isMissing(asset.sector) ? (
                            <MissingValue className="h-4 w-24" />
                          ) : (
                            asset.sector
                          )}
                        </td>
                        <td className="py-4 px-4 text-sm font-medium text-foreground">
                          {asset.market_data?.last_price === null ||
                          asset.market_data?.last_price === undefined ? (
                            <MissingValue className="h-4 w-16" />
                          ) : (
                            formatCurrency(asset.market_data.last_price)
                          )}
                        </td>
                        <td className="py-4 px-4">
                          {renderChangeValue(asset.market_data?.price_change_24h)}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {asset.market_data?.market_cap === null ||
                          asset.market_data?.market_cap === undefined ? (
                            <MissingValue className="h-4 w-20" />
                          ) : (
                            formatCompactCurrency(asset.market_data.market_cap)
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <StatusValue status={asset.status} />
                        </td>
                        <td className="py-4 px-4">
                          <button
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedAsset(asset);
                            }}
                          >
                            <MoreHorizontal
                              size={16}
                              className="text-muted-foreground"
                            />
                          </button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          {!isLoading && filteredAssets.length === 0 && (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No assets found for the current filters.
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
            <p className="text-sm text-muted-foreground">
              Page {page} of {totalPages}
              {total !== null && ` • ${total} total assets`}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void prevPage()}
                disabled={page <= 1 || isLoading}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-input text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors"
              >
                <ChevronLeft size={14} />
                Previous
              </button>
              <button
                type="button"
                onClick={() => void nextPage()}
                disabled={page >= totalPages || isLoading}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-input text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors"
              >
                Next
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <SideDrawer
        isOpen={!!selectedAsset}
        onClose={() => setSelectedAsset(null)}
        title="Asset Details"
        subtitle={selectedAsset?.symbol || undefined}
      >
        {selectedAsset && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Coins size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {isMissing(selectedAsset.name) ? (
                    <MissingValue className="h-6 w-48" />
                  ) : (
                    selectedAsset.name
                  )}
                </h3>
                <p className="text-muted-foreground">
                  {isMissing(selectedAsset.symbol) ? (
                    <MissingValue className="h-4 w-24" />
                  ) : (
                    selectedAsset.symbol
                  )}
                  {!isMissing(selectedAsset.symbol) && " • "}
                  {isMissing(selectedAsset.market_data?.security_type) ? (
                    <MissingValue className="h-4 w-14 inline-block align-middle" />
                  ) : (
                    selectedAsset.market_data?.security_type
                  )}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Eye size={16} /> View Chart
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <Edit size={16} /> Edit
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Current Price</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.market_data?.last_price === null ||
                  selectedAsset.market_data?.last_price === undefined ? (
                    <MissingValue className="h-6 w-20" />
                  ) : (
                    formatCurrency(selectedAsset.market_data.last_price)
                  )}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">24h Change</p>
                <div className="text-lg font-semibold">
                  {renderChangeValue(selectedAsset.market_data?.price_change_24h)}
                </div>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Market Cap</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.market_data?.market_cap === null ||
                  selectedAsset.market_data?.market_cap === undefined ? (
                    <MissingValue className="h-6 w-24" />
                  ) : (
                    formatCompactCurrency(selectedAsset.market_data.market_cap)
                  )}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.market_data?.volume_24h === null ||
                  selectedAsset.market_data?.volume_24h === undefined ? (
                    <MissingValue className="h-6 w-20" />
                  ) : (
                    formatCompactCurrency(selectedAsset.market_data.volume_24h)
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Asset Information</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Sector</span>
                  <span className="font-medium text-foreground">
                    {isMissing(selectedAsset.sector) ? (
                      <MissingValue className="h-4 w-28" />
                    ) : (
                      selectedAsset.sector
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Listed Date</span>
                  <span className="font-medium text-foreground">
                    {isMissing(selectedAsset.created_at) ? (
                      <MissingValue className="h-4 w-24" />
                    ) : (
                      formatDate(selectedAsset.created_at as string)
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Status</span>
                  <StatusValue status={selectedAsset.status} />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <button className="flex items-center gap-2 text-destructive hover:text-destructive/80 transition-colors text-sm">
                <Trash2 size={16} /> Suspend Asset
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
