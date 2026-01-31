import { Link } from "react-router-dom";
import { Server } from "lucide-react";
import SystemHealth from "./components/SystemHealth";

export default function SystemHealthPage() {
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
          <span className="text-foreground">System Health</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Server className="text-primary" />
            System Health
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor system performance and incidents
          </p>
        </div>
      </div>

      <SystemHealth />
    </div>
  );
}
