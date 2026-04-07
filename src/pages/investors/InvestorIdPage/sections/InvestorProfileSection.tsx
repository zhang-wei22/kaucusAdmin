import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { InvestorProfile } from "../types";
import { Calendar, Badge, Shield } from "lucide-react";

interface InvestorProfileSectionProps {
  profile: InvestorProfile;
}

const getRiskProfileColor = (
  risk: "conservative" | "moderate" | "aggressive",
) => {
  switch (risk) {
    case "conservative":
      return "bg-green-100 text-green-800 border-green-300";
    case "moderate":
      return "bg-yellow-100 text-yellow-800 border-yellow-300";
    case "aggressive":
      return "bg-red-100 text-red-800 border-red-300";
    default:
      return "bg-gray-100 text-gray-800 border-gray-300";
  }
};

const getTierColor = (tier: string) => {
  const colors: Record<string, string> = {
    accredited: "bg-purple-100 text-purple-800 border-purple-300",
    institutional: "bg-blue-100 text-blue-800 border-blue-300",
    "high-net-worth": "bg-amber-100 text-amber-800 border-amber-300",
    retail: "bg-slate-100 text-slate-800 border-slate-300",
  };
  return colors[tier.toLowerCase()] || colors.retail;
};

export const InvestorProfileSection: React.FC<InvestorProfileSectionProps> = ({
  profile,
}) => {
  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-2xl">Investor Profile</CardTitle>
            <CardDescription>Core identity and classification</CardDescription>
          </div>
          <StatusBadge
            variant={profile.kycStatus === "verified" ? "success" : "warning"}
          >
            {profile.kycStatus.charAt(0).toUpperCase() +
              profile.kycStatus.slice(1)}
          </StatusBadge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Profile Header */}
        <div className="flex items-center gap-6">
          <img
            src={profile.profilePhoto}
            alt={profile.legalName}
            className="w-24 h-24 rounded-xl object-cover border-2 border-border"
          />
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground">
              {profile.legalName}
            </h2>
            <p className="text-muted-foreground mt-1">ID: {profile.id}</p>
            <div className="flex gap-2 mt-3 flex-wrap">
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                {profile.investorType}
              </span>
            </div>
          </div>
        </div>

        {/* Profile Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Registration Date */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm font-medium text-muted-foreground">
                Registration Date
              </p>
            </div>
            <p className="text-lg font-semibold text-foreground">
              {new Date(profile.registrationDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>

          {/* Risk Profile */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm font-medium text-muted-foreground">
                Risk Profile
              </p>
            </div>
            <div
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getRiskProfileColor(
                profile.riskProfile,
              )}`}
            >
              {profile.riskProfile.charAt(0).toUpperCase() +
                profile.riskProfile.slice(1)}
            </div>
          </div>

          {/* Investor Tier */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Badge className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm font-medium text-muted-foreground">Tier</p>
            </div>
            <div
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getTierColor(
                profile.investorTier,
              )}`}
            >
              {profile.investorTier.replace("-", " ").toUpperCase()}
            </div>
          </div>

          {/* KYC Status */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              KYC Status
            </p>
            <StatusBadge
              variant={
                profile.kycStatus === "verified"
                  ? "success"
                  : profile.kycStatus === "pending"
                    ? "warning"
                    : "destructive"
              }
            >
              {profile.kycStatus.charAt(0).toUpperCase() +
                profile.kycStatus.slice(1)}
            </StatusBadge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
