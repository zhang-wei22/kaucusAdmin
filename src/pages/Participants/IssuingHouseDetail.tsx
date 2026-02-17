/* eslint-disable @typescript-eslint/no-unused-vars */
import ApiClient from "@/exchange/client";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Users,
  TrendingUp,
  // Calendar,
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
  // XCircle,
  Briefcase,
  Globe,
} from "lucide-react";
import OfferDetailModal from "./components/OfferDetailModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  // getLicenseStatusLabel,
} from "@/components/ui/status-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import {
  mockApi,
  type Participant,
  type IssuingHouseOffer,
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
import { GET_ISSUING_HOUSE, GET_ISSUING_HOUSE_OFFERS } from "@/features/issuingHouseDetail/lib/issuingHouseApi";
import type { IssuingHouse } from "@/features/issuingHouseDetail/lib/issuingHouse.types";
import { useIssuingHouseStore } from "@/features/issuingHouseDetail/stores/issuingHouseStore";
import { ChartDataPoint } from "@/features/issuingHouseDetail/lib/issuingHouse.types";

export default function IssuingHouseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [entity, setEntity] = useState<Participant | IssuingHouse | null>(null);
  const issuingHouseStoreEntity = useIssuingHouseStore((state) => state.entity);
  const setStoreEntity = useIssuingHouseStore((state) => state.setEntity);
  const [offers, setOffers] = useState<IssuingHouseOffer[]>([]);
  const [volumeData, setVolumeData] = useState<ChartDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOffersLoading, setIsOffersLoading] = useState(false);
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

  // The API response includes a 'debt' property, but the imported type does not. Add it inline for mapping.
  type IssuingHouseOfferAPIWithDebt = import("@/features/issuingHouseDetail/lib/issuingHouse.types").IssuingHouseOfferAPI & { debt?: { debt_type?: string; debt_amount?: number } };

  const mapApiOfferToUi = (offer: IssuingHouseOfferAPIWithDebt): IssuingHouseOffer => {
    // Map API type to allowed IssuingHouseOffer.type
    let mappedType: "IPO" | "Rights Issue" | "Private Placement" = "IPO";
    const apiType = offer.debt?.debt_type || offer.equity?.equity_type || "";
    if (/right/i.test(apiType)) mappedType = "Rights Issue";
    else if (/private/i.test(apiType)) mappedType = "Private Placement";
    else if (/ipo/i.test(apiType)) mappedType = "IPO";
    // fallback: if not matched, default to "IPO"

    return {
      id: String(offer.id),
      name: offer.issuer?.legal_name || "",
      type: mappedType,
      raisedAmount: offer.debt?.debt_amount || offer.equity?.raise_amount || 0,
      targetAmount: offer.debt?.debt_amount || offer.equity?.raise_amount || 0,
      status: offer.status as any,
      issuer: offer.issuer?.legal_name || "",
      currency: "NGN",
      startDate: offer.created_at,
      endDate: offer.admission_date,
      investorsCount: 0,
      underwriters: [],
    };
  };


  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        // Use store if available
        let apiIssuingHouse: IssuingHouse | null = null;
        if (issuingHouseStoreEntity && issuingHouseStoreEntity.id === id) {
          apiIssuingHouse = issuingHouseStoreEntity;
        } else {
          apiIssuingHouse = await GET_ISSUING_HOUSE(id);
          if (apiIssuingHouse) setStoreEntity(apiIssuingHouse);
        }
        setEntity(apiIssuingHouse || null);

        // Use chart_data from API response
        if (
          apiIssuingHouse &&
          "chart_data" in apiIssuingHouse &&
          apiIssuingHouse.chart_data
        ) {
          setVolumeData(apiIssuingHouse.chart_data);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id, issuingHouseStoreEntity]);

  // Fetch offers only when offers tab is active
  useEffect(() => {
    const fetchOffers = async () => {
      if (activeTab !== "offers" || !entity || !("member_id" in entity) || !entity.member_id) {
        setOffers([]);
        return;
      }
      const memberId = entity.member_id;
      if (typeof memberId === "number" && !isNaN(memberId)) {
        setIsOffersLoading(true);
        try {
          const offersRes = await GET_ISSUING_HOUSE_OFFERS(memberId);
          if (offersRes) {
            setOffers(offersRes.map(mapApiOfferToUi));
          } else {
            setOffers([]);
          }
        } catch (error) {
          setOffers([]);
        } finally {
          setIsOffersLoading(false);
        }
      } else {
        setOffers([]);
      }
    };
    fetchOffers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, entity]);

  // Handle Approve
  const handleApproveOffer = async () => {
    if (!selectedOffer) return;
    setIsProcessing(true);
    try {
      const securityId = selectedOffer.id;
      setIsOffersLoading(true);
      const res = await new ApiClient("broker").post(`/admin/company/institutions/securities/${securityId}/approve`);
      // Use the response to update the offer in the list
      const updatedUi = mapApiOfferToUi(res.data.data || res.data);
      setOffers((prev) => prev.map((o) => (o.id === updatedUi.id ? updatedUi : o)));
      setSelectedOffer((prev) => (prev && prev.id === updatedUi.id ? updatedUi : prev));
      addNotification(`Successfully approved offer: ${selectedOffer.name}`, "success");
      setShowApproveModal(false);
      setShowOfferDetail(false);
      setSelectedOffer(null);
    } catch (error) {
      addNotification("Failed to approve offer", "error");
    } finally {
      setIsProcessing(false);
      setIsOffersLoading(false);
    }
  };

  const handleDeclineOffer = async () => {
    if (!selectedOffer) return;
    setIsProcessing(true);
    try {
      const securityId = selectedOffer.id;
      setIsOffersLoading(true);
      const res = await new ApiClient("broker").post(`/admin/company/institutions/securities/${securityId}/status`, {
        status: "declined",
      });

      // Use the response to update the offer in the list 
      const updatedUi = mapApiOfferToUi(res.data.data || res.data);
      setOffers((prev) => prev.map((o) => (o.id === updatedUi.id ? updatedUi : o)));
      setSelectedOffer((prev) => (prev && prev.id === updatedUi.id ? updatedUi : prev));
      addNotification(`Declined offer: ${selectedOffer.name}`, "success");
      setShowDeclineModal(false);
      setShowOfferDetail(false);
      setSelectedOffer(null);
    } catch (error) {
      addNotification("Failed to decline offer", "error");
    } finally {
      setIsProcessing(false);
      setIsOffersLoading(false);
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

  // Remove page-level spinner. Only show skeleton for offers tab below.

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
                {entity && "kyc" in entity && entity.kyc && (
                  <StatusBadge
                    variant={getStatusVariant(entity.kyc.verification_status)}
                  >
                    {entity.kyc.verification_status}
                  </StatusBadge>
                )}
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin size={14} />
                  {"country" in entity ? entity.country : entity.jurisdiction}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {entity &&
              "registration_number" in entity &&
              entity.registration_number && (
                <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
                  {entity.registration_number}
                </span>
              )}
            {entity && "kyc" in entity && entity.kyc?.license_number && (
              <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
                {entity.kyc.license_number}
              </span>
            )}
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
                  {entity && "overview" in entity && entity.overview
                    ? entity.overview.pending
                    : "—"}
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
                  {entity && "overview" in entity && entity.overview
                    ? entity.overview.ongoing
                    : "—"}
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
                  {entity && "overview" in entity && entity.overview
                    ? entity.overview.completed
                    : "—"}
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
                  {entity && "overview" in entity && entity.overview
                    ? entity.overview.investors
                    : "—"}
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
                  {entity && "overview" in entity && entity.overview
                    ? entity.overview.total_raised
                    : "—"}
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
          <TabsTrigger value="fees">Fees</TabsTrigger>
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
                {entity &&
                  "contact_information" in entity &&
                  entity.contact_information ? (
                  <>
                    <div className="flex items-center gap-3">
                      <Mail size={18} className="text-muted-foreground" />
                      <span className="text-sm">
                        {entity.contact_information.contact_email}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={18} className="text-muted-foreground" />
                      <span className="text-sm">
                        {entity.contact_information.contact_phone}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin size={18} className="text-muted-foreground" />
                      <span className="text-sm">
                        {entity.contact_information.address}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe size={18} className="text-muted-foreground" />
                      <a
                        href={entity.contact_information.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                      >
                        {entity.contact_information.website}
                      </a>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No contact information available
                  </p>
                )}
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
                    <p className="text-xs text-muted-foreground mb-1">
                      Total Offers
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      {entity && "statistics" in entity && entity.statistics
                        ? entity.statistics.total_offerings
                        : "—"}
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Success Rate
                    </p>
                    <p className="text-xl font-bold text-success">
                      {entity && "statistics" in entity && entity.statistics
                        ? entity.statistics.success_rate
                        : "—"}
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Avg Raise
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      {entity && "statistics" in entity && entity.statistics
                        ? entity.statistics.total_capital_raised
                        : "—"}
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Total Investors
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      {entity && "statistics" in entity && entity.statistics
                        ? entity.statistics.total_investors.toLocaleString()
                        : "—"}
                    </p>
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

        {/* Offers Tab */}
        <TabsContent value="offers">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                All Offers ({offers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isOffersLoading ? (
                <div className="space-y-4">
                  {[...Array(4)].map((_, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-sm"
                    >
                      <div className="space-y-3">
                        <div className="h-4 w-1/3 rounded-md bg-muted" />
                        <div className="h-3 w-1/4 rounded-md bg-muted" />
                        <div className="h-3 w-1/2 rounded-md bg-muted" />
                      </div>

                      {/* Shimmer overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.35),transparent)] bg-[length:200%_100%] animate-[shimmer_1.4s_infinite]" />
                    </div>
                  ))}

                </div>
              ) : offers.length === 0 ? (
                <div className="text-center py-12">
                  <FileText
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">No offers yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {offers.map((offer) => {
                    return (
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
                                ₦{(offer.raisedAmount / 1000000).toFixed(1)}M /
                                ₦{(offer.targetAmount / 1000000).toFixed(1)}M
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
                            <StatusBadge
                              variant={getStatusVariant(offer.status)}
                            >
                              {offer.status.charAt(0).toUpperCase() + offer.status.slice(1).toLowerCase()}
                            </StatusBadge>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedOffer(offer);
                                setShowOfferDetail(true);
                              }}
                              className="p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                              <Eye
                                size={16}
                                className="text-muted-foreground"
                              />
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
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Investors Tab */}
        <TabsContent value="investors">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users size={20} />
                Investors
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!entity ||
                !("investors" in entity) ||
                !entity.investors ||
                entity.investors.length === 0 ? (
                <div className="text-center py-12">
                  <Users
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">
                    No investor records available
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Name
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Type
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Email
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          KYC Status
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Subscriptions
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Total Invested
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Last Activity
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {entity.investors.map((investor) => (
                        <tr
                          key={investor.id}
                          className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                        >
                          <td className="py-4 px-4">
                            <span className="font-medium text-foreground">
                              {investor.name}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            <span className="px-2 py-1 bg-muted rounded text-xs">
                              {investor.type}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            {investor.email}
                          </td>
                          <td className="py-4 px-4">
                            <StatusBadge
                              variant={
                                investor.kyc_status === "Verified"
                                  ? "success"
                                  : "warning"
                              }
                            >
                              {investor.kyc_status}
                            </StatusBadge>
                          </td>
                          <td className="py-4 px-4 text-sm text-foreground">
                            {investor.subscriptions}
                          </td>
                          <td className="py-4 px-4 text-sm font-medium text-foreground">
                            {(investor.total_invested / 1000000).toFixed(1)}M
                          </td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            {new Date(
                              investor.last_activity,
                            ).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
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

        {/* Fees Tab */}
        <TabsContent value="fees">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <DollarSign size={20} />
                Fee Configurations
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!entity ||
                !("fee_configuration" in entity) ||
                !entity.fee_configuration ? (
                <div className="text-center py-12">
                  <DollarSign
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">
                    No fee configurations available
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="bg-muted/30 border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          IPO Commission
                        </span>
                      </div>
                      <p className="text-2xl font-bold">
                        {entity.fee_configuration.ipo_commission || "—"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/30 border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          Underwriting Fee
                        </span>
                      </div>
                      <p className="text-2xl font-bold">
                        {entity.fee_configuration.underwriting_fee || "—"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/30 border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          Advisory Fee
                        </span>
                      </div>
                      <p className="text-2xl font-bold">
                        {entity.fee_configuration.advisory_fee || "—"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/30 border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          Bond Issue Fee
                        </span>
                      </div>
                      <p className="text-2xl font-bold">
                        {entity.fee_configuration.bond_issue_fee || "—"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/30 border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          Rights Issue Fee
                        </span>
                      </div>
                      <p className="text-2xl font-bold">
                        {entity.fee_configuration.rights_issue_fee || "—"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/30 border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                          Minimum Fee
                        </span>
                      </div>
                      <p className="text-2xl font-bold">
                        {entity.fee_configuration.minimum_fee || "—"}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}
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
