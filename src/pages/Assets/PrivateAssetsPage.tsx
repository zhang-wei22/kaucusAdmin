import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Search,
  Filter,
  Plus,
  Building2,
  Users,
  DollarSign,
  Calendar,
  Eye,
  FileText,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SideDrawer } from "@/components/ui/side-drawer";
import { Shimmer, ShimmerPage } from "@/components/ui/shimmer";
import { usePrivateAssets } from "@/features/privateAssets/model/usePrivateAssets";
import { usePrivateAssetDetails } from "@/features/privateAssets/model/usePrivateAssetDetails";
import type {
  PrivateAssetDetailsItem,
  PrivateAssetItem,
} from "@/features/privateAssets/lib/privateAssets.types";

const isMissing = (value: unknown): boolean => {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === "string") {
    return value.trim().length === 0;
  }

  return false;
};

const MissingValue = ({ className = "h-4 w-20" }: { className?: string }) => (
  <Shimmer className={className} />
);

const MissingText = ({ className = "" }: { className?: string }) => (
  <span className={`text-sm text-muted-foreground ${className}`}>No data found</span>
);

const formatAum = (value: number): string => {
  return `$${(value / 1000000).toFixed(0)}M`;
};

const formatTargetReturn = (value: number): string => {
  return `${value}%`;
};

const formatCurrency = (value: number): string => {
  return `$${new Intl.NumberFormat("en-US").format(value)}`;
};

const renderStatusBadge = (value: string | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-4 w-20" />;
  }

  if (isMissing(value)) {
    return <MissingText />;
  }

  return <span className="text-sm font-medium text-foreground">{value}</span>;
};

const renderTargetReturn = (value: number | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-4 w-16" />;
  }

  if (value === null || value === undefined) {
    return <MissingText />;
  }

  return <span>{formatTargetReturn(value)}</span>;
};

const renderAum = (value: number | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-4 w-16" />;
  }

  if (value === null || value === undefined) {
    return <MissingText />;
  }

  return <span>{formatAum(value)}</span>;
};

const renderInvestors = (value: number | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-4 w-12" />;
  }

  if (value === null || value === undefined) {
    return <MissingText />;
  }

  return <span>{value}</span>;
};

const renderAssetName = (value: string | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-6 w-48" />;
  }

  if (isMissing(value)) {
    return <MissingText />;
  }

  return <span>{value}</span>;
};

const renderAssetSubtitle = (asset: PrivateAssetItem) => {
  const marketType = isMissing(asset.market_type) ? null : asset.market_type;

  if (!marketType) {
    return (
      <div className="flex items-center gap-2">
        <MissingText />
        <span>•</span>
        <MissingText />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span>{marketType}</span>
      <span>•</span>
      <MissingText />
    </div>
  );
};

const renderMarketType = (value: string | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-4 w-20" />;
  }

  if (isMissing(value)) {
    return <MissingText />;
  }

  return <span className="font-medium text-foreground">{value}</span>;
};

const renderSector = (value: string | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-6 w-24" />;
  }

  if (isMissing(value)) {
    return <MissingText />;
  }

  return <span>{value}</span>;
};

const renderMinInvestment = (value: string | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-4 w-24" />;
  }

  if (isMissing(value)) {
    return <MissingText />;
  }

  const numericValue = Number(value);
  if (Number.isFinite(numericValue)) {
    return <span>{formatCurrency(numericValue)}</span>;
  }

  return <span>{value}</span>;
};

const renderLockUpPeriod = (value: number | null, isLoading = false) => {
  if (isLoading) {
    return <MissingValue className="h-4 w-24" />;
  }

  if (value === null || value === undefined) {
    return <MissingText />;
  }

  return <span>{`${value} year${value === 1 ? "" : "s"}`}</span>;
};

export default function PrivateAssetsPage() {
  const {
    items,
    isLoading,
    error,
    page,
    total,
    totalPages,
    nextPage,
    prevPage,
  } = usePrivateAssets();
  const {
    item: selectedAssetDetail,
    isLoading: isDetailLoading,
    error: detailError,
    fetchBySecurityId,
    clear,
  } = usePrivateAssetDetails();
  const [selectedAssetId, setSelectedAssetId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAssets = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return items;
    }

    return items.filter((asset) => {
      const name = (asset.name ?? "").toLowerCase();
      const sector = (asset.sector ?? "").toLowerCase();
      const securityId = String(asset.security_id);

      return (
        name.includes(normalizedSearch) ||
        sector.includes(normalizedSearch) ||
        securityId.includes(normalizedSearch)
      );
    });
  }, [items, searchTerm]);

  const stats = useMemo(() => {
    const totalAUM = items.reduce((sum, asset) => sum + (asset.aum ?? 0), 0);
    const totalInvestors = items.reduce(
      (sum, asset) => sum + (asset.total_investors ?? 0),
      0,
    );
    return {
      total,
      totalAUM,
      totalInvestors,
    };
  }, [items, total]);

  const selectedListAsset = useMemo<PrivateAssetItem | null>(() => {
    if (selectedAssetId === null) {
      return null;
    }

    return items.find((item) => item.security_id === selectedAssetId) ?? null;
  }, [items, selectedAssetId]);

  const handleSelectAsset = useCallback(
    (securityId: number) => {
      setSelectedAssetId(securityId);
      void fetchBySecurityId(securityId);
    },
    [fetchBySecurityId],
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedAssetId(null);
    clear();
  }, [clear]);

  if (isLoading && items.length === 0) {
    return <ShimmerPage />;
  }

  const canGoPrev = page > 1 && !isLoading;
  const canGoNext = page < totalPages && !isLoading;

  const drawerAsset: PrivateAssetDetailsItem | PrivateAssetItem | null =
    selectedAssetDetail ?? selectedListAsset;

  const drawerSubtitle = isMissing(drawerAsset?.market_type)
    ? undefined
    : drawerAsset?.market_type ?? undefined;

  const isDrawerLoading = isDetailLoading && selectedAssetDetail === null;

  const statValueClass = "text-2xl font-semibold text-foreground mt-1";
  const detailRowClass = "flex justify-between py-2 border-b border-border";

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
          <span className="text-foreground">Private Assets</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Lock className="text-primary" />
              Private Assets
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage private placements and alternative investments
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Private Asset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Funds</p>
            <p className={statValueClass}>
              {stats.total === null ? <MissingValue className="h-8 w-12" /> : stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total AUM</p>
            <p className={statValueClass}>{formatAum(stats.totalAUM)}</p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Investors</p>
            <p className={statValueClass}>{stats.totalInvestors}</p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Open Funds</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {isLoading ? <MissingValue className="h-8 w-14" /> : "unavailable"}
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
            placeholder="Search private assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <Card key={`private-loading-${idx}`} className="hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Lock size={24} className="text-primary" />
                      </div>
                      <div className="space-y-2">
                        <MissingValue className="h-5 w-52" />
                        <MissingValue className="h-4 w-36" />
                      </div>
                    </div>
                    <MissingValue className="h-6 w-16 rounded-full" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">AUM</p>
                      <p className="text-sm font-semibold text-foreground">
                        <MissingValue className="h-4 w-14 mt-1" />
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Investors</p>
                      <p className="text-sm font-semibold text-foreground">
                        <MissingValue className="h-4 w-12 mt-1" />
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Return</p>
                      <p className="text-sm font-semibold text-foreground">
                        <MissingValue className="h-4 w-14 mt-1" />
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          : filteredAssets.map((asset) => (
              <Card
                key={asset.security_id}
                className="hover-lift cursor-pointer"
                onClick={() => handleSelectAsset(asset.security_id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Lock size={24} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {renderAssetName(asset.name)}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {renderAssetSubtitle(asset)}
                        </p>
                      </div>
                    </div>
                    {renderStatusBadge(null)}
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">AUM</p>
                      <p className="text-sm font-semibold text-foreground">{renderAum(asset.aum)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Investors</p>
                      <p className="text-sm font-semibold text-foreground">
                        {renderInvestors(asset.total_investors)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Return</p>
                      <p className="text-sm font-semibold text-foreground">
                        {renderTargetReturn(asset.target_return)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
      </div>

      {!isLoading && filteredAssets.length === 0 && (
        <div className="py-8 text-center text-sm text-muted-foreground">
          No private assets found for the current filters.
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
          {total !== null && ` • ${total} total assets`}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void prevPage()}
            disabled={!canGoPrev}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-input text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors"
          >
            <ChevronLeft size={14} />
            Previous
          </button>
          <button
            type="button"
            onClick={() => void nextPage()}
            disabled={!canGoNext}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-input text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted transition-colors"
          >
            Next
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <SideDrawer
        isOpen={selectedAssetId !== null}
        onClose={handleCloseDrawer}
        title="Private Asset Details"
        subtitle={drawerSubtitle}
      >
        {selectedAssetId !== null && (
          <div className="space-y-6">
            {detailError && (
              <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                {detailError}
              </div>
            )}

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lock size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {renderAssetName(drawerAsset?.name ?? null, isDrawerLoading)}
                </h3>
                <p className="text-muted-foreground"><MissingText /></p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <DollarSign size={14} />
                  <span className="text-sm">AUM</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {renderAum(drawerAsset?.aum ?? null, isDrawerLoading)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Users size={14} />
                  <span className="text-sm">Investors</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {renderInvestors(drawerAsset?.total_investors ?? null, isDrawerLoading)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar size={14} />
                  <span className="text-sm">Vintage</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  <MissingText />
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Building2 size={14} />
                  <span className="text-sm">Sector</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {renderSector(drawerAsset?.sector ?? null, isDrawerLoading)}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Fund Details</h4>
              <div className="space-y-2">
                <div className={detailRowClass}>
                  <span className="text-muted-foreground">Type</span>
                  {renderMarketType(drawerAsset?.market_type ?? null, isDrawerLoading)}
                </div>
                <div className={detailRowClass}>
                  <span className="text-muted-foreground">Target Return</span>
                  <span className="font-medium text-foreground">
                    {renderTargetReturn(drawerAsset?.target_return ?? null, isDrawerLoading)}
                  </span>
                </div>
                <div className={detailRowClass}>
                  <span className="text-muted-foreground">Min Investment</span>
                  {renderMinInvestment(
                    selectedAssetDetail?.min_investment ?? null,
                    isDrawerLoading,
                  )}
                </div>
                <div className={detailRowClass}>
                  <span className="text-muted-foreground">Lock-up Period</span>
                  {renderLockUpPeriod(
                    selectedAssetDetail?.lock_up_period ?? null,
                    isDrawerLoading,
                  )}
                </div>
                <div className={detailRowClass}>
                  <span className="text-muted-foreground">Distributions</span>
                  <MissingText />
                </div>
                <div className={detailRowClass}>
                  <span className="text-muted-foreground">Status</span>
                  {renderStatusBadge(selectedAssetDetail?.status ?? null, isDrawerLoading)}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Eye size={16} /> View Investors
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <FileText size={16} /> Documents
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
