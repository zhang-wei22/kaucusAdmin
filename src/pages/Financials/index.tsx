import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Wallet } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import PlatformFees from "./components/PlatformFees";
import BrokerFees from "./components/BrokerFees";
import Settlements from "./components/Settlements";
import Payouts from "./components/Payouts";

const tabMap: Record<string, string> = {
  "platform-fees": "platform-fees",
  "broker-fees": "broker-fees",
  "settlements": "settlements",
  "payouts": "payouts",
};

export default function FinancialsPage() {
  const { section } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(
    section && tabMap[section] ? tabMap[section] : "platform-fees"
  );

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    const path = value === "platform-fees" ? "/financials" : `/financials/${value}`;
    navigate(path, { replace: true });
  };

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

      {/* Tabs */}
      <Tabs defaultValue="platform-fees" value={activeTab} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="platform-fees">Platform Fees</TabsTrigger>
          <TabsTrigger value="broker-fees">Broker Fees</TabsTrigger>
          <TabsTrigger value="settlements">Settlements</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="platform-fees">
          <PlatformFees />
        </TabsContent>

        <TabsContent value="broker-fees">
          <BrokerFees />
        </TabsContent>

        <TabsContent value="settlements">
          <Settlements />
        </TabsContent>

        <TabsContent value="payouts">
          <Payouts />
        </TabsContent>
      </Tabs>
    </div>
  );
}
