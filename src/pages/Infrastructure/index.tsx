import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Server } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import WalletsTreasury from "./components/WalletsTreasury";
import Settlement from "./components/Settlement";
import ApisWebhooks from "./components/ApisWebhooks";
import SystemHealth from "./components/SystemHealth";

const tabMap: Record<string, string> = {
  "matching-engine": "matching-engine",
  "wallets": "wallets",
  "settlement": "settlement",
  "apis": "apis",
  "health": "health",
};

export default function InfrastructurePage() {
  const { section } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(section && tabMap[section] ? tabMap[section] : "health");

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    const path = value === "health" ? "/infrastructure" : `/infrastructure/${value === "wallets" ? "wallets" : value}`;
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
          <span className="text-foreground">Infrastructure</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Server className="text-primary" />
            Infrastructure
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor system health, performance, and infrastructure components
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="health" value={activeTab} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="health">System Health</TabsTrigger>
          <TabsTrigger value="matching-engine">Matching Engine</TabsTrigger>
          <TabsTrigger value="wallets">Wallets & Treasury</TabsTrigger>
          <TabsTrigger value="settlement">Settlement</TabsTrigger>
          <TabsTrigger value="apis">APIs & Webhooks</TabsTrigger>
        </TabsList>

        <TabsContent value="health">
          <SystemHealth />
        </TabsContent>

        <TabsContent value="matching-engine">
          <div className="flex items-center justify-center h-[400px] text-muted-foreground">
            Matching Engine content coming soon...
          </div>
        </TabsContent>

        <TabsContent value="wallets">
          <WalletsTreasury />
        </TabsContent>

        <TabsContent value="settlement">
          <Settlement />
        </TabsContent>

        <TabsContent value="apis">
          <ApisWebhooks />
        </TabsContent>
      </Tabs>
    </div>
  );
}
