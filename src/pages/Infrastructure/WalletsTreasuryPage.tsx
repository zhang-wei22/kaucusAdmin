import { Link } from "react-router-dom";
import { Server } from "lucide-react";
import WalletsTreasury from "./components/WalletsTreasury";

export default function WalletsTreasuryPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Infrastructure</span>
          <span>/</span>
          <span className="text-foreground">Wallets & Treasury</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Server className="text-primary" />
            Wallets & Treasury
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage treasury wallets and platform liquidity
          </p>
        </div>
      </div>

      <WalletsTreasury />
    </div>
  );
}
