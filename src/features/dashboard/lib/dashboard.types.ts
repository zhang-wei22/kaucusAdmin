// Comment Interface
export interface Comment {
  id: string;
  author: string;
  date: string;
  message: string;
}

// Document Interface
export interface Document {
  id: string;
  name: string;
  status: string;
}

// License Application Interface
export interface LicenseApplication {
  id: string;
  participantId: string;
  participantName: string;
  participantType: "broker" | "market_maker" | "issuing_house" | "investor";
  licenseType: string;
  jurisdiction: string;
  status: "pending" | "under_review" | "approved" | "rejected" | "expired";
  submittedDate: string;
  reviewedDate?: string;
  expiryDate?: string;
  assignedReviewer?: string;
  documents?: Document[];
  comments?: Comment[];
}

// Compliance Alert Interface
export interface ComplianceAlert {
  id: string;
  type: string;
  message: string;
  severity: "critical" | "high" | "medium" | "low";
  participantId: string;
  participantName: string;
  isResolved: boolean;
  createdAt: string;
}

// Dashboard Stats Interface
export interface DashboardStats {
  activeBrokers: number;
  totalBrokers: number;
  pendingApplications: number;
  activeMarkets: number;
  complianceAlerts: number;
  systemHealth: "healthy" | "degraded" | "critical";
}

// Dashboard API Response Interface
export interface DashboardOverviewResponse {
  stats: DashboardStats;
  applications: LicenseApplication[];
  complianceAlerts: ComplianceAlert[];
}

// Dashboard API Response Wrapper
export interface DashboardApiResponse {
  data: DashboardOverviewResponse;
}
