import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface SecurityDetail {
  security: {
    symbol: string;
    status: string;
    issuer?: {
      legal_name?: string;
      brand_name?: string;
    };
  };
}

interface MarketIdHeaderProps {
  securityDetail: SecurityDetail;
}

const MarketIdHeader = ({ securityDetail }: MarketIdHeaderProps) => {
  const navigate = useNavigate();

  const statusColors: Record<string, string> = {
    approved: "bg-green-100 text-green-700",
    halted: "bg-yellow-100 text-yellow-700",
    info: "bg-blue-100 text-blue-700",
  };

  const statusColor =
    statusColors[securityDetail.security.status] || statusColors.info;

  return (
    <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        {/* Back Button & Title */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/markets/secondary")}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-muted-foreground" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">
                {securityDetail.security.symbol}
              </h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}
              >
                {securityDetail.security.status}
              </span>
            </div>
            <p className="text-muted-foreground">
              {securityDetail.security.issuer?.legal_name ||
                securityDetail.security.issuer?.brand_name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketIdHeader;
