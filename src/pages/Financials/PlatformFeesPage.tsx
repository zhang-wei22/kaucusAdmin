import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";
import PlatformFees from "./components/PlatformFees";

export default function PlatformFeesPage() {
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
          <span className="text-foreground">Platform Fees</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Wallet className="text-primary" />
            Platform Fees
          </h1>
          <p className="text-muted-foreground mt-1">
            Track platform fee revenue and analytics
          </p>
        </div>
      </div>

      <PlatformFees />
    </div>
  );
}
