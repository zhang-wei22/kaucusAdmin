import { Link } from "react-router-dom";
import { Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

const financialStats = [
  {
    label: "Platform Revenue (MTD)",
    value: "$1.24M",
    change: 12.5,
    isPositive: true,
  },
  {
    label: "Broker Fees Collected",
    value: "$890K",
    change: 8.2,
    isPositive: true,
  },
  {
    label: "Pending Settlements",
    value: "$2.1M",
    change: -3.4,
    isPositive: false,
  },
  { label: "Total Payouts", value: "$4.5M", change: 15.8, isPositive: true },
];

const recentTransactions = [
  {
    id: 1,
    type: "Platform Fee",
    entity: "Meridian Capital",
    amount: "$12,450",
    status: "completed",
    date: "2025-01-29",
  },
  {
    id: 2,
    type: "Settlement",
    entity: "Sahara Securities",
    amount: "$89,200",
    status: "pending",
    date: "2025-01-29",
  },
  {
    id: 3,
    type: "Broker Fee",
    entity: "Atlas Issuing House",
    amount: "$5,670",
    status: "completed",
    date: "2025-01-28",
  },
  {
    id: 4,
    type: "Payout",
    entity: "Nile Market Makers",
    amount: "$34,500",
    status: "completed",
    date: "2025-01-28",
  },
  {
    id: 5,
    type: "Platform Fee",
    entity: "Gold Coast Trading",
    amount: "$8,900",
    status: "processing",
    date: "2025-01-27",
  },
];

export default function FinancialsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Financials</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Wallet className="text-primary" />
            Financials
          </h1>
          <p className="text-muted-foreground mt-1">
            Platform-level financial overview and transaction management
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          "Overview",
          "Platform Fees",
          "Broker Fees",
          "Settlements",
          "Payouts",
        ].map((tab) => (
          <button
            key={tab}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {financialStats.map((stat) => (
          <Card key={stat.label} className="hover-lift">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-semibold text-foreground mt-2">
                {stat.value}
              </p>
              <div className="flex items-center gap-1 mt-2 text-sm">
                {stat.isPositive ? (
                  <ArrowUpRight size={14} className="text-success" />
                ) : (
                  <ArrowDownRight size={14} className="text-destructive" />
                )}
                <span
                  className={
                    stat.isPositive ? "text-success" : "text-destructive"
                  }
                >
                  {Math.abs(stat.change)}%
                </span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Entity
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {tx.type}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {tx.entity}
                    </td>
                    <td className="py-4 px-4 text-sm font-medium text-foreground">
                      {tx.amount}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          tx.status === "completed"
                            ? "success"
                            : tx.status === "pending"
                              ? "warning"
                              : "info"
                        }
                        dot
                      >
                        {tx.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
