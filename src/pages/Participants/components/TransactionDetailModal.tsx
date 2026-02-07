import {
  X,
  ArrowUpRight,
  ArrowDownLeft,
  Copy,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Deposit } from "@/features/deposit/lib/deposit.types";
import type { Withdraw } from "@/features/withdraws/lib/withdraws.types";

interface TransactionDetailModalProps {
  transaction: Deposit | Withdraw | null;
  type: "deposit" | "withdrawal";
  onClose: () => void;
}

export default function TransactionDetailModal({
  transaction,
  type,
  onClose,
}: TransactionDetailModalProps) {
  if (!transaction) return null;

  const isDeposit = type === "deposit";
  const statusIcon = {
    completed: <CheckCircle size={20} className="text-success" />,
    pending: <Clock size={20} className="text-warning" />,
    failed: <XCircle size={20} className="text-destructive" />,
    cancelled: <XCircle size={20} className="text-destructive" />,
    submitted: <Clock size={20} className="text-warning" />,
    processing: <Clock size={20} className="text-warning" />,
  };

  const statusColor = {
    completed: "bg-success/10 text-success border-success/20",
    pending: "bg-warning/10 text-warning border-warning/20",
    failed: "bg-destructive/10 text-destructive border-destructive/20",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
    submitted: "bg-warning/10 text-warning border-warning/20",
    processing: "bg-warning/10 text-warning border-warning/20",
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg animate-in fade-in-0 zoom-in-95">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-lg ${isDeposit ? "bg-success/10" : "bg-warning/10"}`}
            >
              {isDeposit ? (
                <ArrowDownLeft size={20} className="text-success" />
              ) : (
                <ArrowUpRight size={20} className="text-warning" />
              )}
            </div>
            <CardTitle className="text-lg">
              {isDeposit ? "Deposit" : "Withdrawal"} Details
            </CardTitle>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X size={20} className="text-muted-foreground" />
          </button>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {/* Amount */}
          <div className="text-center p-6 bg-muted/50 rounded-xl">
            <p className="text-sm text-muted-foreground mb-1">Amount</p>
            <p className="text-3xl font-bold text-foreground">
              {transaction.amount} {transaction.currency_id?.toUpperCase()}
            </p>
            {transaction.fee && (
              <p className="text-sm text-muted-foreground mt-2">
                Fee: {transaction.fee} {transaction.currency_id?.toUpperCase()}
              </p>
            )}
            {"sum" in transaction && transaction.sum && (
              <p className="text-sm text-muted-foreground mt-2">
                Sum: {transaction.sum} {transaction.currency_id?.toUpperCase()}
              </p>
            )}
          </div>

          {/* Status */}
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <span className="text-sm text-muted-foreground">Status</span>
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${statusColor[transaction.aasm_state as keyof typeof statusColor] || statusColor.pending}`}
            >
              {statusIcon[transaction.aasm_state as keyof typeof statusIcon] ||
                statusIcon.pending}
              <span className="text-sm font-medium capitalize">
                {transaction.aasm_state}
              </span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">
                Transaction ID
              </span>
              <span className="font-mono text-sm">{transaction.id}</span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Member ID</span>
              <span className="text-sm font-medium">
                {transaction.member_id}
              </span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Type</span>
              <span className="text-sm font-medium capitalize">
                {transaction.type}
              </span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Blockchain</span>
              <span className="text-sm font-medium">
                {transaction.blockchain_key || "N/A"}
              </span>
            </div>

            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Trustee</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs truncate max-w-[150px]">
                  {transaction.trustee}
                </span>
                <button
                  onClick={() => copyToClipboard(transaction.trustee)}
                  className="p-1 hover:bg-muted rounded transition-colors"
                >
                  <Copy size={14} className="text-muted-foreground" />
                </button>
              </div>
            </div>

            {"address" in transaction && transaction.address && (
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">Address</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs truncate max-w-[150px]">
                    {transaction.address}
                  </span>
                  <button
                    onClick={() => copyToClipboard(transaction.address)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <Copy size={14} className="text-muted-foreground" />
                  </button>
                </div>
              </div>
            )}

            {"rid" in transaction && transaction.rid && (
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">
                  Request ID
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs">{transaction.rid}</span>
                  <button
                    onClick={() => copyToClipboard(transaction.rid)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <Copy size={14} className="text-muted-foreground" />
                  </button>
                </div>
              </div>
            )}

            {"txid" in transaction && transaction.txid && (
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">TX ID</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs truncate max-w-[150px]">
                    {transaction.txid}
                  </span>
                  <button
                    onClick={() => copyToClipboard(transaction.txid)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <Copy size={14} className="text-muted-foreground" />
                  </button>
                </div>
              </div>
            )}

            {"tid" in transaction && transaction.tid && (
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">TID</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs truncate max-w-[150px]">
                    {transaction.tid}
                  </span>
                  <button
                    onClick={() => copyToClipboard(transaction.tid)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    <Copy size={14} className="text-muted-foreground" />
                  </button>
                </div>
              </div>
            )}

            {"block_number" in transaction && transaction.block_number && (
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">
                  Block Number
                </span>
                <span className="font-mono text-sm">
                  {transaction.block_number}
                </span>
              </div>
            )}

            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Created</span>
              <span className="text-sm">
                {new Date(transaction.created_at).toLocaleString()}
              </span>
            </div>

            {transaction.updated_at && (
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">Updated</span>
                <span className="text-sm">
                  {new Date(transaction.updated_at).toLocaleString()}
                </span>
              </div>
            )}

            {"completed_at" in transaction && transaction.completed_at && (
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted-foreground">Completed</span>
                <span className="text-sm">
                  {new Date(transaction.completed_at).toLocaleString()}
                </span>
              </div>
            )}

            {"error" in transaction && transaction.error && (
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">Error</span>
                <span className="text-sm text-destructive">
                  {transaction.error}
                </span>
              </div>
            )}

            {"note" in transaction && transaction.note && (
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted-foreground">Note</span>
                <span className="text-sm">{transaction.note}</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors"
            >
              Close
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
