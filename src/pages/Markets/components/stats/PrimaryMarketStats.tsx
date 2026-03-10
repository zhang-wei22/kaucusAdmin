import { Activity, DollarSign, TrendingUp, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PrimaryMarketStatsProps {
  totalAssets: number;
  totalMarketCap: string;
  totalVolume: string;
  totalParticipants: number;
}

export default function PrimaryMarketStats({
  totalAssets,
  totalMarketCap,
  totalVolume,
  totalParticipants,
}: PrimaryMarketStatsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="hover-lift">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Activity size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {totalAssets}
              </p>
              <p className="text-sm text-muted-foreground">Listed Assets</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="hover-lift">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-success/10">
              <DollarSign size={20} className="text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                ₦{totalMarketCap}
              </p>
              <p className="text-sm text-muted-foreground">Total Market Cap</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="hover-lift">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent">
              <TrendingUp size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                ₦{totalVolume}
              </p>
              <p className="text-sm text-muted-foreground">24h Volume</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="hover-lift">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-warning/10">
              <Users size={20} className="text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {totalParticipants}
              </p>
              <p className="text-sm text-muted-foreground">
                Total Participants
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
