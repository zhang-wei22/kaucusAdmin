import { Link } from "react-router-dom";
import { Server, Activity, Clock, Zap, ArrowLeftRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MatchingEnginePage() {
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
          <span className="text-foreground">Matching Engine</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Server className="text-primary" />
            Matching Engine
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor order matching performance and throughput
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Activity size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">99.99%</p>
                <p className="text-sm text-muted-foreground">Uptime</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">0.3ms</p>
                <p className="text-sm text-muted-foreground">Avg Latency</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Zap size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">50K</p>
                <p className="text-sm text-muted-foreground">Orders/sec</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <ArrowLeftRight size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1.2M</p>
                <p className="text-sm text-muted-foreground">Matched Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content */}
      <Card>
        <CardHeader>
          <CardTitle>Engine Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="p-4 rounded-full bg-success/10 mb-4">
              <Activity size={48} className="text-success" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              All Systems Operational
            </h3>
            <p className="text-muted-foreground max-w-md">
              The matching engine is running smoothly with no reported issues.
              Order matching is processing at optimal speed.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
