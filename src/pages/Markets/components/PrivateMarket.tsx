/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import { useState, useEffect } from "react";
import {
  Lock,
  Users,
  DollarSign,
  Clock,
  Building2,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import { useNavigate } from "react-router-dom";

interface PrivateDeal {
  id: string;
  dealName: string;
  issuer: string;
  dealType: string;
  targetAmount: string;
  raisedAmount: string;
  minInvestment: string;
  investors: number;
  maxInvestors: number;
  status: string;
  deadline: string;
  createdAt: string;
  description: string;
  symbol: string;
}

export const GET_PRIVATE_MARKET = async () => {
  const { data } = await new ApiClient("broker").get(
    "/admin/market/private-market"
  );
  return data;
};

export default function PrivateMarket() {
  const navigate = useNavigate()
  const [selectedDeal, setSelectedDeal] = useState<PrivateDeal | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [deals, setDeals] = useState<PrivateDeal[]>([]);
  const [approvalAction, setApprovalAction] = useState<"approve" | "reject">("approve",);
  const [openDeals, setOpenDeals] = useState(0);
  const [totalDeals, setTotalDeals] = useState(0);
  const [totalInvestors, setTotalInvestors] = useState(0);
  const [totalRaised, setTotalRaised] = useState(0);

  useEffect(() => {
    GET_PRIVATE_MARKET().then((res) => {
      if (res?.securities) {
        const adapted = res.securities.map((s: any) => ({
          id: s.id,
          dealName: s.security_name,
          issuer: s.issuer,
          dealType: s.security_type.toLowerCase(),
          targetAmount: `$${s.target.toLocaleString()}`,
          raisedAmount: `$${s.funded.toLocaleString()}`,
          minInvestment: `$${s.minimum_investment.toLocaleString()}`,
          investors: s.number_of_investors,
          maxInvestors: s.max_investors,
          status: s.status,
          deadline: s.deadline,
          createdAt: s.created_at,
          description: s.description,
          symbol: s.symbol
        }));

        setDeals(adapted);
        setOpenDeals(res.open_deals);
        setTotalDeals(res.total_deals);
        setTotalInvestors(res.total_investors);
        setTotalRaised(res.total_raised)
      }
    });
  }, []);


  const getDealTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      equity: "Equity",
      debt: "Debt",
      // convertible: "Convertible",
      // real_estate: "Real Estate",
    };
    return labels[type] || type;
  };

  const getProgress = (raised: string, target: string) => {
    const raisedNum = parseFloat(raised.replace(/[$,]/g, ""));
    const targetNum = parseFloat(target.replace(/[$,]/g, ""));
    return Math.min((raisedNum / targetNum) * 100, 100);
  };

  const handleApproval = () => {
    // Handle approval/rejection logic
    setShowApprovalModal(false);
    setSelectedDeal(null);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Lock size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalDeals}
                </p>
                <p className="text-sm text-muted-foreground">Total Deals</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Clock size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {openDeals}
                </p>
                <p className="text-sm text-muted-foreground">Open Deals</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <DollarSign size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${Number(totalRaised).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Total Raised</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Users size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalInvestors}
                </p>
                <p className="text-sm text-muted-foreground">Total Investors</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {deals.map((deal) => (
          <Card
            key={deal.id}
            className="hover-lift cursor-pointer"
            onClick={() => navigate(`/markets/private/${deal.symbol}`)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Building2 size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {deal.dealName}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {deal.issuer}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  variant={
                    deal.status === "approved"
                      ? "success"
                      : deal.status === "closing"
                        ? "warning"
                        : deal.status === "pending_approval"
                          ? "info"
                          : "muted"
                  }
                >
                  {deal.status}
                </StatusBadge>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Target</span>
                  <span className="font-medium text-foreground">
                    {deal.targetAmount}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{
                        width: `${getProgress(deal.raisedAmount, deal.targetAmount)}%`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {getProgress(
                        deal.raisedAmount,
                        deal.targetAmount,
                      ).toFixed(0)}
                      % funded
                    </span>
                    <span className="text-muted-foreground">
                      {deal.raisedAmount}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users size={12} />
                    <span>
                      {deal.investors}/{deal.maxInvestors}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-muted rounded text-xs font-medium">
                    {getDealTypeLabel(deal.dealType)}
                    {/* {deal.dealType} */}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Deal Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedDeal}
        onClose={() => setSelectedDeal(null)}
        title={selectedDeal?.dealName}
        subtitle={selectedDeal?.issuer}
        width="lg"
      >
        {selectedDeal && (
          <div className="p-6 space-y-6">
            {/* Progress */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Raised</p>
                    <p className="text-2xl font-bold text-foreground">
                      {selectedDeal.raisedAmount}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Target</p>
                    <p className="text-xl font-semibold text-foreground">
                      {selectedDeal.targetAmount}
                    </p>
                  </div>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{
                      width: `${getProgress(selectedDeal.raisedAmount, selectedDeal.targetAmount)}%`,
                    }}
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {getProgress(
                    selectedDeal.raisedAmount,
                    selectedDeal.targetAmount,
                  ).toFixed(0)}
                  % funded
                </p>
              </CardContent>
            </Card>

            {/* Description */}
            <div className="p-4 bg-muted/50 rounded-xl">
              <p className="text-sm text-foreground">
                {selectedDeal.description}
              </p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Deal Type</p>
                <p className="font-semibold text-foreground">
                  {getDealTypeLabel(selectedDeal.dealType)}
                  {/* {selectedDeal.dealType} */}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Min Investment</p>
                <p className="font-semibold text-foreground">
                  {selectedDeal.minInvestment}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Investors</p>
                <p className="font-semibold text-foreground">
                  {selectedDeal.investors} / {selectedDeal.maxInvestors}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Deadline</p>
                <p className="font-semibold text-foreground">
                  {selectedDeal.deadline}
                </p>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between p-4 border border-border rounded-xl">
              <span className="text-sm font-medium text-foreground">
                Deal Status
              </span>
              <StatusBadge
                variant={
                  selectedDeal.status === "approved"
                    ? "success"
                    : selectedDeal.status === "closing"
                      ? "warning"
                      : selectedDeal.status === "pending_approval"
                        ? "info"
                        : "muted"
                }
                dot
              >
                {selectedDeal.status.replace("_", " ")}
              </StatusBadge>
            </div>

            {/* Actions */}
            {selectedDeal.status === "pending_approval" && (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setApprovalAction("approve");
                    setShowApprovalModal(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-success text-success-foreground rounded-lg font-medium hover:bg-success/90 transition-colors"
                >
                  <CheckCircle size={18} />
                  Approve Deal
                </button>
                <button
                  onClick={() => {
                    setApprovalAction("reject");
                    setShowApprovalModal(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-destructive text-destructive rounded-lg font-medium hover:bg-destructive/10 transition-colors"
                >
                  <XCircle size={18} />
                  Reject Deal
                </button>
              </div>
            )}
            {selectedDeal.status === "open" && (
              <button className="w-full px-4 py-3 border border-warning text-warning rounded-lg font-medium hover:bg-warning/10 transition-colors">
                Close Deal Early
              </button>
            )}
          </div>
        )}
      </SideDrawer>

      {/* Approval Modal */}
      <ConfirmationModal
        isOpen={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
        onConfirm={handleApproval}
        title={approvalAction === "approve" ? "Approve Deal" : "Reject Deal"}
        message={`Are you sure you want to ${approvalAction === "approve" ? "approve" : "reject"
          } this private placement deal?`}
        type={approvalAction === "approve" ? "approve" : "reject"}
        confirmText={approvalAction === "approve" ? "Approve" : "Reject"}
      />
    </div>
  );
}
