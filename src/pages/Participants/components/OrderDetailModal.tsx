import {
  X,
  DollarSign,
  Clock,
  User,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Copy,
} from "lucide-react";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import type { DealerOrder } from "@/lib/mock-data";
import { useState } from "react";

interface Props {
  order: DealerOrder;
  onClose: () => void;
}

export default function OrderDetailModal({ order, onClose }: Props) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusIcon = () => {
    switch (order.status) {
      case "executed":
        return <CheckCircle size={20} className="text-success" />;
      case "cancelled":
        return <XCircle size={20} className="text-muted-foreground" />;
      case "disputed":
        return <AlertTriangle size={20} className="text-destructive" />;
      default:
        return <Clock size={20} className="text-warning" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-background w-full max-w-lg rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border">
          <div className="flex items-start gap-4">
            <div
              className={`p-3 rounded-xl ${
                order.orderType === "buy"
                  ? "bg-success/10"
                  : "bg-destructive/10"
              }`}
            >
              <DollarSign
                size={24}
                className={
                  order.orderType === "buy"
                    ? "text-success"
                    : "text-destructive"
                }
              />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {order.orderType.toUpperCase()} Order
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-mono text-sm text-muted-foreground">
                  {order.id}
                </span>
                <button
                  onClick={() => copyToClipboard(order.id)}
                  className="p-1 hover:bg-muted rounded transition-colors"
                >
                  <Copy
                    size={12}
                    className={
                      copied ? "text-success" : "text-muted-foreground"
                    }
                  />
                </button>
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
          {/* Status */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
            <div className="flex items-center gap-3">
              {getStatusIcon()}
              <span className="font-medium text-foreground">Order Status</span>
            </div>
            <StatusBadge variant={getStatusVariant(order.status)}>
              {order.status}
            </StatusBadge>
          </div>

          {/* Order Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">
              Order Details
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Asset</p>
                <p className="font-semibold text-primary text-lg">
                  {order.asset}
                </p>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Quantity</p>
                <p className="font-semibold text-foreground text-lg">
                  {order.quantity.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Price</p>
                <p className="font-semibold text-foreground text-lg">
                  ${order.price.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">
                  Total Value
                </p>
                <p className="font-semibold text-success text-lg">
                  ${order.total.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Client Info */}
          <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl">
            <User size={18} className="text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Client ID</p>
              <p className="font-mono text-sm text-foreground">
                {order.clientId}
              </p>
            </div>
          </div>

          {/* Timestamps */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground">Timeline</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Created</span>
                <span className="font-medium text-foreground">
                  {new Date(order.createdAt).toLocaleString()}
                </span>
              </div>
              {order.executedAt && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Executed</span>
                  <span className="font-medium text-success">
                    {new Date(order.executedAt).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Dispute Warning */}
          {order.status === "disputed" && (
            <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl">
              <AlertTriangle size={18} className="text-destructive mt-0.5" />
              <div>
                <p className="font-medium text-destructive text-sm">
                  Order Under Dispute
                </p>
                <p className="text-xs text-destructive/80 mt-1">
                  This order has been flagged for review. Please contact the
                  compliance team for more information.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
