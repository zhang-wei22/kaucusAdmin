import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Users,
  TrendingUp,
  Calendar,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  FileText,
  BarChart3,
  Clock,
  CheckCircle,
  PauseCircle,
  PlayCircle,
  Eye,
  XCircle,
  Briefcase,
  Globe,
} from "lucide-react";
import OfferDetailModal from "./components/OfferDetailModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  getLicenseStatusLabel,
} from "@/components/ui/status-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import {
  mockApi,
  type Participant,
  type IssuingHouseOffer,
  type ChartDataPoint,
} from "@/lib/mock-data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import Notification from "@/components/ui/Notification";

export default function IssuingHouseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [entity, setEntity] = useState<Participant | null>(null);
  const [offers, setOffers] = useState<IssuingHouseOffer[]>([]);
  const [volumeData, setVolumeData] = useState<ChartDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  // Modal states
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [showOfferDetail, setShowOfferDetail] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<IssuingHouseOffer | null>(
    null,
  );
  const [isProcessing, setIsProcessing] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState<
    { message: string; type: "success" | "error"; id: number }[]
  >([]);

  const addNotification = (message: string, type: "success" | "error") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { message, type, id }]);
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const [entityData, offersData, chartData] = await Promise.all([
          mockApi.getParticipantById(id),
          mockApi.getIssuingHouseOffers(id),
          mockApi.getVolumeChartData(),
        ]);

        setEntity(entityData || null);
        setOffers(offersData);
        setVolumeData(chartData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleApproveOffer = async () => {
    if (!selectedOffer) return;

    setIsProcessing(true);
    try {
      // Mock approval
      await new Promise((resolve) => setTimeout(resolve, 1000));
      addNotification(
        `Successfully approved offer: ${selectedOffer.name}`,
        "success",
      );
      setShowApproveModal(false);
      setShowOfferDetail(false);
      setSelectedOffer(null);
    } catch (error) {
      addNotification("Failed to approve offer", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeclineOffer = async () => {
    if (!selectedOffer) return;

    setIsProcessing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      addNotification(
        `Declined offer: ${selectedOffer.name}`,
        "success",
      );
      setShowDeclineModal(false);
      setShowOfferDetail(false);
      setSelectedOffer(null);
    } catch (error) {
      addNotification("Failed to decline offer", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const getOfferStatusIcon = (status: string) => {
    switch (status) {
      case "ongoing":
        return <PlayCircle size={16} className="text-success" />;
      case "completed":
        return <CheckCircle size={16} className="text-primary" />;
      case "pending":
        return <Clock size={16} className="text-warning" />;
      default:
        return <PauseCircle size={16} className="text-muted-foreground" />;
    }
  };

  // Stats calculations
  const pendingOffers = offers.filter((o) => o.status === "pending");
  const ongoingOffers = offers.filter((o) => o.status === "ongoing");
  const completedOffers = offers.filter((o) => o.status === "completed");
  const totalVolume = offers.reduce((acc, o) => acc + o.raisedAmount, 0);
  const totalInvestors = offers.reduce((acc, o) => acc + o.investorsCount, 0);
  const uniqueUnderwriters = [
    ...new Set(offers.flatMap((o) => o.underwriters)),
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!entity) {
    return (
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <div className="text-center py-12">
          <Building2 className="mx-auto text-muted-foreground mb-4" size={48} />
          <p className="text-muted-foreground">Issuing House not found</p>
          <Link
            to="/participants/issuing-houses"
            className="text-primary hover:underline mt-2 inline-block"
          >
            Back to Issuing Houses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Notifications */}
      {notifications.map((n) => (
        <Notification
          key={n.id}
          message={n.message}
          type={n.type}
          onClose={() => removeNotification(n.id)}
        />
      ))}

      {/* Header */}
      <div className="space-y-4">
        <Link
          to="/participants/issuing-houses"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Issuing Houses
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-4 rounded-xl bg-primary/10">
              <Building2 size={32} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">
                {entity.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <StatusBadge variant={getStatusVariant(entity.status)} dot>
                  {entity.status}
                </StatusBadge>
                <StatusBadge variant={getStatusVariant(entity.licenseStatus)}>
                  {getLicenseStatusLabel(entity.licenseStatus)}
                </StatusBadge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin size={14} />
                  {entity.jurisdiction}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {entity.KaucusNumber}
            </span>
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {entity.accountNumber}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingOffers.length}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <PlayCircle size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {ongoingOffers.length}
                </p>
                <p className="text-sm text-muted-foreground">Ongoing</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <CheckCircle size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {completedOffers.length}
                </p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <Users size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalInvestors.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Investors</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <DollarSign size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${(totalVolume / 1000000).toFixed(1)}M
                </p>
                <p className="text-sm text-muted-foreground">Total Raised</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="w-full justify-start">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="offers">Offers</TabsTrigger>
          <TabsTrigger value="investors">Investors</TabsTrigger>
          <TabsTrigger value="underwriters">Underwriters</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab - Enhanced */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.address}</span>
                </div>
              </CardContent>
            </Card>

            {/* Business Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Briefcase size={20} />
                  Business Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Total Offers</p>
                    <p className="text-xl font-bold text-foreground">{offers.length}</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Success Rate</p>
                    <p className="text-xl font-bold text-success">
                      {offers.length > 0 ? ((completedOffers.length / offers.length) * 100).toFixed(0) : 0}%
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Avg Raise</p>
                    <p className="text-xl font-bold text-foreground">
                      ${offers.length > 0 ? (totalVolume / offers.length / 1000000).toFixed(1) : 0}M
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Underwriters</p>
                    <p className="text-xl font-bold text-foreground">{uniqueUnderwriters.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Volume Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 size={20} />
                  Volume by Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={volumeData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-muted"
                      />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString("en-US", {
                            day: "numeric",
                          })
                        }
                        className="text-muted-foreground text-xs"
                      />
                      <YAxis
                        tickFormatter={(value) =>
                          `$${(value / 1000000).toFixed(1)}M`
                        }
                        className="text-muted-foreground text-xs"
                      />
                      <Tooltip
                        formatter={(value: number) => [
                          `$${(value / 1000000).toFixed(2)}M`,
                          "Volume",
                        ]}
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar
                        dataKey="value"
                        fill="hsl(var(--primary))"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.address}</span>
                </div>
              </CardContent>
            </Card>

            {/* Volume Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 size={20} />
                  Volume by Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={volumeData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-muted"
                      />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString("en-US", {
                            day: "numeric",
                          })
                        }
                        className="text-muted-foreground text-xs"
                      />
                      <YAxis
                        tickFormatter={(value) =>
                          `$${(value / 1000000).toFixed(1)}M`
                        }
                        className="text-muted-foreground text-xs"
                      />
                      <Tooltip
                        formatter={(value: number) => [
                          `$${(value / 1000000).toFixed(2)}M`,
                          "Volume",
                        ]}
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar
                        dataKey="value"
                        fill="hsl(var(--primary))"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="offers">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                All Offers ({offers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {offers.length === 0 ? (
                <div className="text-center py-12">
                  <FileText
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">No offers yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {offers.map((offer) => (
                    <div
                      key={offer.id}
                      className="p-4 border border-border rounded-xl hover:border-primary/50 transition-colors cursor-pointer"
                      onClick={() => {
                        setSelectedOffer(offer);
                        setShowOfferDetail(true);
                      }}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex items-start gap-3">
                          {getOfferStatusIcon(offer.status)}
                          <div>
                            <h4 className="font-semibold text-foreground">
                              {offer.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {offer.type} • {offer.issuer}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">
                              Raised / Target
                            </p>
                            <p className="font-semibold text-foreground">
                              ${(offer.raisedAmount / 1000000).toFixed(1)}M / $
                              {(offer.targetAmount / 1000000).toFixed(1)}M
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">
                              Investors
                            </p>
                            <p className="font-semibold text-foreground">
                              {offer.investorsCount.toLocaleString()}
                            </p>
                          </div>
                          <StatusBadge variant={getStatusVariant(offer.status)}>
                            {offer.status}
                          </StatusBadge>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOffer(offer);
                              setShowOfferDetail(true);
                            }}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                          >
                            <Eye size={16} className="text-muted-foreground" />
                          </button>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="mt-4">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>Progress</span>
                          <span>
                            {(
                              (offer.raisedAmount / offer.targetAmount) *
                              100
                            ).toFixed(1)}
                            %
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{
                              width: `${Math.min((offer.raisedAmount / offer.targetAmount) * 100, 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Investors Tab */}
        <TabsContent value="investors">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Investors Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Users
                  className="mx-auto text-muted-foreground mb-4"
                  size={48}
                />
                <p className="text-muted-foreground">
                  Investor details coming soon
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Total investors across all offers:{" "}
                  {totalInvestors.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Underwriters Tab */}
        <TabsContent value="underwriters">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Underwriters ({uniqueUnderwriters.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {uniqueUnderwriters.map((underwriter, idx) => (
                  <div
                    key={idx}
                    className="p-4 border border-border rounded-xl hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Building2 size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {underwriter}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {
                            offers.filter((o) =>
                              o.underwriters.includes(underwriter),
                            ).length
                          }{" "}
                          offers
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp size={20} />
                Volume Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={volumeData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-muted"
                    />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(value) =>
                        new Date(value).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })
                      }
                      className="text-muted-foreground text-xs"
                    />
                    <YAxis
                      tickFormatter={(value) =>
                        `$${(value / 1000000).toFixed(1)}M`
                      }
                      className="text-muted-foreground text-xs"
                    />
                    <Tooltip
                      formatter={(value: number) => [
                        `$${(value / 1000000).toFixed(2)}M`,
                        "Volume",
                      ]}
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary) / 0.2)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Approve Offer Modal */}
      <ConfirmationModal
        isOpen={showApproveModal}
        onClose={() => setShowApproveModal(false)}
        onConfirm={handleApproveOffer}
        title="Approve Offer"
        message={`Are you sure you want to approve the offer "${selectedOffer?.name}"? This will make it available for investors.`}
        type="approve"
        confirmText="Approve Offer"
        isLoading={isProcessing}
      />

      {/* Decline Offer Modal */}
      <ConfirmationModal
        isOpen={showDeclineModal}
        onClose={() => setShowDeclineModal(false)}
        onConfirm={handleDeclineOffer}
        title="Decline Offer"
        message={`Are you sure you want to decline the offer "${selectedOffer?.name}"? This action cannot be undone.`}
        type="reject"
        confirmText="Decline Offer"
        isLoading={isProcessing}
      />

      {/* Offer Detail Modal */}
      {showOfferDetail && selectedOffer && (
        <OfferDetailModal
          offer={selectedOffer}
          onClose={() => {
            setShowOfferDetail(false);
            setSelectedOffer(null);
          }}
          onApprove={() => {
            setShowOfferDetail(false);
            setShowApproveModal(true);
          }}
          onDecline={() => {
            setShowOfferDetail(false);
            setShowDeclineModal(true);
          }}
        />
      )}
    </div>
  );
}
