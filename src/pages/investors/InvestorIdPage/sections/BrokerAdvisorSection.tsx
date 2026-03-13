import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BrokerAdvisorInfo } from "../types";
import { Users, DollarSign, Trophy } from "lucide-react";

interface BrokerAdvisorSectionProps {
  brokerAdvisor: BrokerAdvisorInfo;
}

export const BrokerAdvisorSection: React.FC<BrokerAdvisorSectionProps> = ({
  brokerAdvisor,
}) => {
  return (
    <Card className="border-l-4 border-l-teal-500">
      <CardHeader className="pb-3">
        <CardTitle>Broker/Advisor Information</CardTitle>
        <CardDescription>
          Assigned broker and account management details
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-teal-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Assigned Broker
              </span>
            </div>
            <p className="text-lg font-semibold text-foreground">
              {brokerAdvisor.assignedBroker}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-teal-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Commission Rate
              </span>
            </div>
            <p className="text-lg font-semibold text-foreground">
              {brokerAdvisor.brokerCommissionRate}%
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Account Manager
            </p>
            <p className="text-lg font-semibold text-foreground">
              {brokerAdvisor.accountManager}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Relationship Manager
            </p>
            <p className="text-lg font-semibold text-foreground">
              {brokerAdvisor.relationshipManager}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-teal-50/50 border border-teal-200/30 dark:bg-teal-950/20">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <span className="text-sm font-medium text-muted-foreground">
              Support Tier
            </span>
          </div>
          <p className="text-lg font-semibold text-foreground">
            {brokerAdvisor.supportTier}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Dedicated support and priority handling
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
