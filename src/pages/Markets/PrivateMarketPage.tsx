import { Link } from "react-router-dom";
import { TrendingUp } from "lucide-react";
import PrivateMarket from "./components/PrivateMarket";

export default function PrivateMarketPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Markets</span>
          <span>/</span>
          <span className="text-foreground">Private Market</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <TrendingUp className="text-primary" />
            Private Market
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage private placement deals and offerings
          </p>
        </div>
      </div>

      <PrivateMarket />
    </div>
  );
}
