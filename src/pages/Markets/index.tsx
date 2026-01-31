import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { TrendingUp } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import PrimaryMarket from "./components/PrimaryMarket";
import SecondaryMarket from "./components/SecondaryMarket";
import PrivateMarket from "./components/PrivateMarket";

const tabMap: Record<string, string> = {
  primary: "primary",
  secondary: "secondary",
  private: "private",
};

export default function MarketsPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(type && tabMap[type] ? tabMap[type] : "primary");

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    const path = value === "primary" ? "/markets" : `/markets/${value}`;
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
          <span className="text-foreground">Markets</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <TrendingUp className="text-primary" />
            Markets
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage primary, secondary, and private market infrastructure
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="primary" value={activeTab} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="primary">Primary Market</TabsTrigger>
          <TabsTrigger value="secondary">Secondary Market</TabsTrigger>
          <TabsTrigger value="private">Private Market</TabsTrigger>
        </TabsList>

        <TabsContent value="primary">
          <PrimaryMarket />
        </TabsContent>

        <TabsContent value="secondary">
          <SecondaryMarket />
        </TabsContent>

        <TabsContent value="private">
          <PrivateMarket />
        </TabsContent>
      </Tabs>
    </div>
  );
}
