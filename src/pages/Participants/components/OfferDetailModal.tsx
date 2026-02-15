import {
  X,
  DollarSign,
  Users,
  Calendar,
  Building2,
  FileText,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import type { IssuingHouseOffer } from "@/lib/mock-data";

interface Props {
  offer: IssuingHouseOffer;
  onClose: () => void;
  onApprove?: () => void;
  onDecline?: () => void;
}

export default function OfferDetailModal({
  offer,
  onClose,
  onApprove,
  onDecline,
}: Props) {
  const progress = (offer.raisedAmount / offer.targetAmount) * 100;

  // Helper to format date or show N/A
  const formatDate = (date: string | null | undefined) => {
    if (!date) return "N/A";
    const d = new Date(date);
    if (isNaN(d.getTime())) return "N/A";
    // Format: Mon, Feb 2, 2027
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  console.log(offer);


  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="bg-background w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <FileText size={24} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {offer.name}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-muted-foreground">
                  {offer.type}
                </span>
                <span className="text-muted-foreground">•</span>
                <StatusBadge variant={getStatusVariant(offer.status)}>
                  {offer.status}
                </StatusBadge>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Issuer Info */}
          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
            <Building2 size={20} className="text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Issuer</p>
              <p className="font-medium text-foreground">{offer.issuer}</p>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted/50 rounded-xl">
              <div className="flex items-center gap-2 text-muted-foreground mb-1"> 
                <DollarSign size={16} />
                <span className="text-sm">Target Amount</span>
              </div>
              <p className="text-xl font-bold text-foreground">
                ₦{(offer.targetAmount / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <DollarSign size={16} />
                <span className="text-sm">Amount Raised</span>
              </div>
              <p className="text-xl font-bold text-success">
                ₦{(offer.raisedAmount / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Users size={16} />
                <span className="text-sm">Investors</span>
              </div>
              <p className="text-xl font-bold text-foreground">
                {offer.investorsCount.toLocaleString()}
              </p>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Calendar size={16} />
                <span className="text-sm">Duration</span>
              </div>
              <p className="text-sm font-medium text-foreground">
                {formatDate(offer.startDate)} - {formatDate(offer.endDate)}
              </p>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Funding Progress</span>
              <span className="font-medium text-foreground">
                {progress.toFixed(1)}%
              </span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>

          {/* Underwriters */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-foreground">
              Underwriters
            </h3>
            <div className="flex flex-wrap gap-2">
              {offer.underwriters.map((underwriter, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-muted text-muted-foreground text-sm rounded-full"
                >
                  {underwriter}
                </span>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-xl">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Start Date</p>
              <p className="text-sm font-medium text-foreground">
                {formatDate(offer.startDate)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">End Date</p>
              <p className="text-sm font-medium text-foreground">
                {formatDate(offer.endDate)}
              </p>
            </div>
          </div>
        </div>

        {/* Actions for pending offers */}
        {offer.status === "submitted" && (
          <div className="flex items-center gap-3 p-6 border-t border-border">
            <button
              onClick={onDecline}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-destructive text-destructive rounded-xl hover:bg-destructive/10 transition-colors font-medium"
            >
              <XCircle size={18} />
              Decline Offer
            </button>
            <button
              onClick={onApprove}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-success text-success-foreground rounded-xl hover:bg-success/90 transition-colors font-medium"
            >
              <CheckCircle size={18} />
              Approve Offer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
