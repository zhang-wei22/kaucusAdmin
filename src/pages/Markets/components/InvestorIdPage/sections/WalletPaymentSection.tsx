import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { WalletPayment } from "../types";
import {
  Wallet,
  Building2,
  CreditCard,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface WalletPaymentSectionProps {
  walletPayment: WalletPayment;
}

export const WalletPaymentSection: React.FC<WalletPaymentSectionProps> = ({
  walletPayment,
}) => {
  const [expandedSection, setExpandedSection] = useState<
    "wallets" | "banks" | "limits" | null
  >("wallets");

  return (
    <Card className="border-l-4 border-l-pink-500">
      <CardHeader className="pb-3">
        <CardTitle>Wallet & Payment Methods</CardTitle>
        <CardDescription>
          Digital wallets and payment configuration
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Preferred Deposit Method */}
        <div className="p-4 rounded-lg bg-pink-50/50 border border-pink-200/30 dark:bg-pink-950/20">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Preferred Deposit Method
          </p>
          <p className="text-lg font-semibold text-foreground capitalize">
            {walletPayment.preferredDepositMethod.replace("_", " ")}
          </p>
        </div>

        {/* Wallets */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() =>
              setExpandedSection(
                expandedSection === "wallets" ? null : "wallets",
              )
            }
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Wallet className="w-5 h-5 text-pink-500" />
              <span className="font-semibold text-foreground">
                Digital Wallets ({walletPayment.wallets.length})
              </span>
            </div>
          </button>
          {expandedSection === "wallets" && (
            <div className="p-4 space-y-3">
              {walletPayment.wallets.map((wallet) => (
                <div
                  key={wallet.id}
                  className="p-3 rounded-lg bg-muted/30 border border-border/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-foreground">
                        {wallet.currency} Wallet
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Balance: ₦{wallet.balance.toLocaleString()}
                      </p>
                      {wallet.address && (
                        <p className="text-xs text-muted-foreground mt-1 font-mono truncate">
                          {wallet.address}
                        </p>
                      )}
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bank Accounts */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() =>
              setExpandedSection(expandedSection === "banks" ? null : "banks")
            }
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5 text-blue-500" />
              <span className="font-semibold text-foreground">
                Bank Accounts ({walletPayment.bankAccounts.length})
              </span>
            </div>
          </button>
          {expandedSection === "banks" && (
            <div className="p-4 space-y-3">
              {walletPayment.bankAccounts.map((account) => (
                <div
                  key={account.id}
                  className="p-3 rounded-lg bg-muted/30 border border-border/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-foreground">
                        {account.bankName}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {account.accountType} • {account.accountNumber}
                      </p>
                    </div>
                    {account.verified ? (
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment Methods */}
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Payment Methods ({walletPayment.paymentMethods.length})
          </h3>
          {walletPayment.paymentMethods.map((method) => (
            <div
              key={method.id}
              className="p-3 rounded-lg bg-muted/30 border border-border/50 flex items-center justify-between"
            >
              <span className="font-medium text-foreground capitalize">
                {method.type.replace("_", " ")}
              </span>
              {method.verified ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-yellow-500" />
              )}
            </div>
          ))}
        </div>

        {/* Transaction Limits */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() =>
              setExpandedSection(expandedSection === "limits" ? null : "limits")
            }
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <span className="font-semibold text-foreground">
              Transaction Limits
            </span>
          </button>
          {expandedSection === "limits" && (
            <div className="p-4 space-y-3">
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">
                  Maximum Deposit
                </p>
                <p className="font-semibold text-foreground">
                  ₦
                  {(
                    walletPayment.transactionLimits.maxDeposit / 1000000
                  ).toFixed(1)}
                  M
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">
                  Maximum Withdrawal
                </p>
                <p className="font-semibold text-foreground">
                  ₦
                  {(
                    walletPayment.transactionLimits.maxWithdrawal / 1000000
                  ).toFixed(1)}
                  M
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">
                  Daily Limit
                </p>
                <p className="font-semibold text-foreground">
                  ₦
                  {(
                    walletPayment.transactionLimits.dailyLimit / 1000000
                  ).toFixed(1)}
                  M
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
