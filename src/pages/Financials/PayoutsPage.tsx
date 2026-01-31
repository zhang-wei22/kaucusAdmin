import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";
import Payouts from "./components/Payouts";

export default function PayoutsPage() {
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
          <span>/</span>
          <span className="text-foreground">Payouts</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Wallet className="text-primary" />
            Payouts
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage payout requests and bank verifications
          </p>
        </div>
      </div>

      <Payouts />
    </div>
  );
}
