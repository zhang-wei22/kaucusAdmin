import { DollarSign, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import type { Deposit } from "@/features/deposit/lib/deposit.types";
import type { Withdraw } from "@/features/withdraws/lib/withdraws.types";

interface AccountingTabProps {
  deposits: Deposit[];
  withdrawals: Withdraw[];
  accountingSubTab: string;
  onAccountingSubTabChange: (value: string) => void;
  onSelectTransaction: (
    transaction: Deposit | Withdraw,
    type: "deposit" | "withdrawal",
  ) => void;
}

export function AccountingTab({
  deposits,
  withdrawals,
  accountingSubTab,
  onAccountingSubTabChange,
  onSelectTransaction,
}: AccountingTabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <DollarSign size={20} />
          Accounting Records
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs
          defaultValue="deposits"
          value={accountingSubTab}
          onValueChange={onAccountingSubTabChange}
        >
          <TabsList>
            <TabsTrigger value="deposits">
              Deposits ({deposits.length})
            </TabsTrigger>
            <TabsTrigger value="withdrawals">
              Withdrawals ({withdrawals.length})
            </TabsTrigger>
          </TabsList>

          {/* Deposits SubTab */}
          <TabsContent value="deposits" className="mt-4">
            {deposits.length === 0 ? (
              <div className="text-center py-12">
                <DollarSign
                  className="mx-auto text-muted-foreground mb-4"
                  size={48}
                />
                <p className="text-muted-foreground">No deposits found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        ID
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Member ID
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Currency
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Fee
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Address
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Created At
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {deposits.map((deposit) => (
                      <tr
                        key={deposit.id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => onSelectTransaction(deposit, "deposit")}
                      >
                        <td className="py-4 px-4 text-sm font-mono">
                          {deposit.id}
                        </td>
                        <td className="py-4 px-4 text-sm font-medium">
                          {deposit.member_id}
                        </td>
                        <td className="py-4 px-4 text-sm font-medium">
                          {deposit.currency_id}
                        </td>
                        <td className="py-4 px-4 text-sm font-medium">
                          {deposit.amount}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {deposit.fee}
                        </td>
                        <td className="py-4 px-4 text-sm">
                          <StatusBadge
                            variant={getStatusVariant(deposit.aasm_state)}
                            dot
                          >
                            {deposit.aasm_state}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground truncate max-w-xs">
                          {deposit.address}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {new Date(deposit.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-4">
                          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                            <Eye size={16} className="text-muted-foreground" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          {/* Withdrawals SubTab */}
          <TabsContent value="withdrawals" className="mt-4">
            {withdrawals.length === 0 ? (
              <div className="text-center py-12">
                <DollarSign
                  className="mx-auto text-muted-foreground mb-4"
                  size={48}
                />
                <p className="text-muted-foreground">No withdrawals found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        ID
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Member ID
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Currency
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Fee
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Sum
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        RID
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Created At
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {withdrawals.map((withdrawal) => (
                      <tr
                        key={withdrawal.id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() =>
                          onSelectTransaction(withdrawal, "withdrawal")
                        }
                      >
                        <td className="py-4 px-4 text-sm font-mono">
                          {withdrawal.id}
                        </td>
                        <td className="py-4 px-4 text-sm font-medium">
                          {withdrawal.member_id}
                        </td>
                        <td className="py-4 px-4 text-sm font-medium">
                          {withdrawal.currency_id}
                        </td>
                        <td className="py-4 px-4 text-sm font-medium">
                          {withdrawal.amount}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {withdrawal.fee}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {withdrawal.sum}
                        </td>
                        <td className="py-4 px-4 text-sm">
                          <StatusBadge
                            variant={getStatusVariant(withdrawal.aasm_state)}
                            dot
                          >
                            {withdrawal.aasm_state}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4 text-sm font-mono">
                          {withdrawal.rid}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {new Date(withdrawal.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-4">
                          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                            <Eye size={16} className="text-muted-foreground" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
