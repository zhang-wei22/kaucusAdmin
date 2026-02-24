/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * Extended Mock Data for Kaucus Admin Dashboard
 *
 * This file contains simulated data for areas without backend API support.
 * All mock data is clearly isolated and designed to be easily replaceable
 * with real API calls.
 */

// Types
export interface Participant {
  id: string;
  name: string;
  type: "broker" | "issuing_house" | "dealer" | "market_maker";
  status: "active" | "pending" | "suspended" | "inactive";
  licenseStatus:
    | "approved"
    | "pending"
    | "under_review"
    | "rejected"
    | "expired";
  jurisdiction: string;
  registrationDate: string;
  lastActivity: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  documentsSubmitted: number;
  documentsVerified: number;
  KaucusNumber?: string;
  accountNumber?: string;
  // Extended fields for detail pages
  subdomain?: string;
  website?: string;
  totalUsers?: number;
  totalSignups?: number;
  totalSignins?: number;
  monthlyVolume?: string;
  fees?: {
    tradingFee: number;
    withdrawalFee: number;
    depositFee: number;
  };
}

export interface BrokerUser {
  id: string;
  uid: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
  phone: string | null;
  status: "active" | "pending" | "suspended" | "inactive";
  brokerId: string;
  brokerName: string;
  KaucusNumber: string;
  accountNumber: string;
  balance: {
    available: number;
    pending: number;
    currency: string;
  };
  kycLevel: number;
  createdAt: string;
  lastLogin: string;
}

export interface BrokerService {
  id: string;
  serviceName: string;
  serviceDescription: string;
  planName: string;
  status: "active" | "inactive" | "suspended" | "expired" | "pending";
  startedAt: string;
  expiresAt: string;
}

export interface IssuingHouseOffer {
  id: string;
  name: string;
  type: "IPO" | "Rights Issue" | "Private Placement";
  // status: "pending" | "approved" | "ongoing" | "completed" | "cancelled";
  status: string;
  issuer: string;
  targetAmount: number;
  raisedAmount: number;
  currency: string;
  startDate: string;
  endDate: string;
  investorsCount: number;
  underwriters: string[];
}

export interface DealerOrder {
  id: string;
  orderType: "buy" | "sell";
  status: "pending" | "executed" | "cancelled" | "disputed";
  asset: string;
  quantity: number;
  price: number;
  total: number;
  currency: string;
  createdAt: string;
  executedAt?: string;
  clientId: string;
}

export interface MarketMakerPosition {
  id: string;
  market: string;
  asset: string;
  bidPrice: number;
  askPrice: number;
  spread: number;
  volume24h: number;
  status: "active" | "paused";
}

export interface LicenseApplication {
  id: string;
  participantId: string;
  participantName: string;
  participantType: "broker" | "issuing_house" | "dealer" | "market_maker";
  licenseType: string;
  jurisdiction: string;
  status:
    | "pending"
    | "under_review"
    | "approved"
    | "rejected"
    | "suspended"
    | "expired";
  submittedDate: string;
  reviewedDate?: string;
  expiryDate?: string;
  documents: LicenseDocument[];
  comments: ApplicationComment[];
  assignedReviewer?: string;
}

export interface LicenseDocument {
  id: string;
  name: string;
  type: string;
  status: "pending" | "verified" | "rejected";
  uploadedDate: string;
  fileSize: string;
  fileUrl: string;
}

export interface ApplicationComment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  isInternal: boolean;
}

export interface MarketData {
  id: string;
  name: string;
  type: "primary" | "secondary" | "private";
  status: "active" | "suspended" | "maintenance";
  participants: number;
  tradingVolume: string;
  lastUpdated: string;
}

export interface ComplianceAlert {
  id: string;
  type:
    | "expiring_license"
    | "missing_document"
    | "risk_flag"
    | "jurisdiction_violation";
  severity: "low" | "medium" | "high" | "critical";
  message: string;
  participantId?: string;
  participantName?: string;
  createdAt: string;
  isResolved: boolean;
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  actorRole: string;
  target: string;
  targetType: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}

export interface DashboardStats {
  totalBrokers: number;
  activeBrokers: number;
  pendingApplications: number;
  activeMarkets: number;
  complianceAlerts: number;
  systemHealth: "healthy" | "degraded" | "critical";
}

// export interface ChartDataPoint {
//   date: string;
//   value: number;
//   label?: string;
// }

// Mock Data Generators

export const mockParticipants: Participant[] = [
  {
    id: "P001",
    name: "Meridian Capital Partners",
    type: "broker",
    status: "active",
    licenseStatus: "approved",
    jurisdiction: "Nigeria",
    registrationDate: "2024-01-15",
    lastActivity: "2025-01-29",
    contactEmail: "compliance@meridian.ng",
    contactPhone: "+234 1 234 5678",
    address: "12 Victoria Island, Lagos, Nigeria",
    documentsSubmitted: 12,
    documentsVerified: 12,
    KaucusNumber: "NA-BRK-001",
    accountNumber: "ACC-2024-001",
    subdomain: "meridian.Kaucus.com",
    website: "https://meridian.ng",
    totalUsers: 15420,
    totalSignups: 1250,
    totalSignins: 8540,
    monthlyVolume: "$4.2M",
    fees: { tradingFee: 0.1, withdrawalFee: 0.5, depositFee: 0 },
  },
  {
    id: "P002",
    name: "Sahara Securities Ltd",
    type: "broker",
    status: "pending",
    licenseStatus: "under_review",
    jurisdiction: "Kenya",
    registrationDate: "2025-01-10",
    lastActivity: "2025-01-28",
    contactEmail: "info@saharasec.ke",
    contactPhone: "+254 20 123 4567",
    address: "45 Nairobi Business District, Kenya",
    documentsSubmitted: 8,
    documentsVerified: 5,
    KaucusNumber: "NA-BRK-002",
    accountNumber: "ACC-2025-002",
    subdomain: "sahara.Kaucus.com",
    totalUsers: 0,
    totalSignups: 0,
    totalSignins: 0,
    monthlyVolume: "$0",
    fees: { tradingFee: 0.15, withdrawalFee: 0.5, depositFee: 0 },
  },
  {
    id: "P003",
    name: "Atlas Issuing House",
    type: "issuing_house",
    status: "active",
    licenseStatus: "approved",
    jurisdiction: "South Africa",
    registrationDate: "2023-06-20",
    lastActivity: "2025-01-29",
    contactEmail: "legal@atlasih.za",
    contactPhone: "+27 11 987 6543",
    address: "78 Sandton City, Johannesburg, South Africa",
    documentsSubmitted: 15,
    documentsVerified: 15,
    KaucusNumber: "NA-ISH-001",
    accountNumber: "ACC-2023-003",
    monthlyVolume: "$12.5M",
  },
  {
    id: "P004",
    name: "Nile Market Makers",
    type: "market_maker",
    status: "active",
    licenseStatus: "approved",
    jurisdiction: "Egypt",
    registrationDate: "2024-03-01",
    lastActivity: "2025-01-29",
    contactEmail: "ops@nilemm.eg",
    contactPhone: "+20 2 345 6789",
    address: "23 Smart Village, Cairo, Egypt",
    documentsSubmitted: 10,
    documentsVerified: 10,
    KaucusNumber: "NA-MM-001",
    accountNumber: "ACC-2024-004",
    monthlyVolume: "$8.3M",
  },
  {
    id: "P005",
    name: "Zambezi Dealers",
    type: "dealer",
    status: "pending",
    licenseStatus: "pending",
    jurisdiction: "Zambia",
    registrationDate: "2024-08-15",
    lastActivity: "2025-01-15",
    contactEmail: "admin@zambezidealers.zm",
    contactPhone: "+260 211 234 567",
    address: "56 Cairo Road, Lusaka, Zambia",
    documentsSubmitted: 9,
    documentsVerified: 6,
    KaucusNumber: "NA-DLR-001",
    accountNumber: "ACC-2024-005",
    monthlyVolume: "$1.2M",
  },
  {
    id: "P006",
    name: "Gold Coast Trading",
    type: "dealer",
    status: "active",
    licenseStatus: "approved",
    jurisdiction: "Ghana",
    registrationDate: "2024-05-10",
    lastActivity: "2025-01-29",
    contactEmail: "info@goldcoast.gh",
    contactPhone: "+233 30 123 4567",
    address: "12 Independence Ave, Accra, Ghana",
    documentsSubmitted: 10,
    documentsVerified: 10,
    KaucusNumber: "NA-DLR-002",
    accountNumber: "ACC-2024-006",
    monthlyVolume: "$3.8M",
  },
];

export const mockBrokerUsers: BrokerUser[] = [
  {
    id: "U001",
    uid: "uid-001-abc",
    email: "john.doe@email.com",
    firstName: "John",
    lastName: "Doe",
    username: "johndoe",
    phone: "+234 801 234 5678",
    status: "active",
    brokerId: "P001",
    brokerName: "Meridian Capital Partners",
    KaucusNumber: "NA-USR-000001",
    accountNumber: "ACC-USR-001",
    balance: { available: 15420.5, pending: 500, currency: "USD" },
    kycLevel: 3,
    createdAt: "2024-06-15",
    lastLogin: "2025-01-29",
  },
  {
    id: "U002",
    uid: "uid-002-def",
    email: "jane.smith@email.com",
    firstName: "Jane",
    lastName: "Smith",
    username: "janesmith",
    phone: "+234 802 345 6789",
    status: "active",
    brokerId: "P001",
    brokerName: "Meridian Capital Partners",
    KaucusNumber: "NA-USR-000002",
    accountNumber: "ACC-USR-002",
    balance: { available: 8750.25, pending: 0, currency: "USD" },
    kycLevel: 2,
    createdAt: "2024-08-20",
    lastLogin: "2025-01-28",
  },
  {
    id: "U003",
    uid: "uid-003-ghi",
    email: "mike.johnson@email.com",
    firstName: "Mike",
    lastName: "Johnson",
    username: "mikej",
    phone: "+27 82 123 4567",
    status: "pending",
    brokerId: "P001",
    brokerName: "Meridian Capital Partners",
    KaucusNumber: "NA-USR-000003",
    accountNumber: "ACC-USR-003",
    balance: { available: 0, pending: 1000, currency: "USD" },
    kycLevel: 1,
    createdAt: "2025-01-25",
    lastLogin: "2025-01-25",
  },
];

export const mockBrokerServices: BrokerService[] = [
  {
    id: "BS001",
    serviceName: "Trading Platform",
    serviceDescription: "Full trading platform with spot and margin trading",
    planName: "Enterprise",
    status: "active",
    startedAt: "2024-01-15",
    expiresAt: "2025-01-15",
  },
  {
    id: "BS002",
    serviceName: "API Access",
    serviceDescription: "REST and WebSocket API for trading integrations",
    planName: "Pro",
    status: "active",
    startedAt: "2024-03-01",
    expiresAt: "2025-03-01",
  },
  {
    id: "BS003",
    serviceName: "Custody Services",
    serviceDescription: "Secure custody for digital assets",
    planName: "Premium",
    status: "suspended",
    startedAt: "2024-06-01",
    expiresAt: "2024-12-01",
  },
];

export const mockIssuingHouseOffers: IssuingHouseOffer[] = [
  {
    id: "IHO001",
    name: "TechCorp Africa IPO",
    type: "IPO",
    status: "ongoing",
    issuer: "TechCorp Africa Ltd",
    targetAmount: 50000000,
    raisedAmount: 32500000,
    currency: "USD",
    startDate: "2025-01-15",
    endDate: "2025-02-28",
    investorsCount: 1250,
    underwriters: ["Atlas Issuing House", "First Bank Capital"],
  },
  {
    id: "IHO002",
    name: "Green Energy Rights Issue",
    type: "Rights Issue",
    status: "pending",
    issuer: "Green Energy Holdings",
    targetAmount: 25000000,
    raisedAmount: 0,
    currency: "USD",
    startDate: "2025-02-01",
    endDate: "2025-03-15",
    investorsCount: 0,
    underwriters: ["Atlas Issuing House"],
  },
  {
    id: "IHO003",
    name: "Private Placement - FinTech Startup",
    type: "Private Placement",
    status: "completed",
    issuer: "FinTech Innovations",
    targetAmount: 10000000,
    raisedAmount: 10000000,
    currency: "USD",
    startDate: "2024-11-01",
    endDate: "2024-12-15",
    investorsCount: 45,
    underwriters: ["Atlas Issuing House"],
  },
];

export const mockDealerOrders: DealerOrder[] = [
  {
    id: "DO001",
    orderType: "buy",
    status: "executed",
    asset: "AAPL",
    quantity: 100,
    price: 185.5,
    total: 18550,
    currency: "USD",
    createdAt: "2025-01-29T10:30:00Z",
    executedAt: "2025-01-29T10:30:05Z",
    clientId: "C001",
  },
  {
    id: "DO002",
    orderType: "sell",
    status: "pending",
    asset: "GOOGL",
    quantity: 50,
    price: 142.3,
    total: 7115,
    currency: "USD",
    createdAt: "2025-01-29T11:15:00Z",
    clientId: "C002",
  },
  {
    id: "DO003",
    orderType: "buy",
    status: "disputed",
    asset: "MSFT",
    quantity: 75,
    price: 410.25,
    total: 30768.75,
    currency: "USD",
    createdAt: "2025-01-28T14:00:00Z",
    clientId: "C003",
  },
];

export const mockMarketMakerPositions: MarketMakerPosition[] = [
  {
    id: "MMP001",
    market: "NASDAQ Africa",
    asset: "BTC/USD",
    bidPrice: 42150.0,
    askPrice: 42200.0,
    spread: 50,
    volume24h: 1250000,
    status: "active",
  },
  {
    id: "MMP002",
    market: "NASDAQ Africa",
    asset: "ETH/USD",
    bidPrice: 2450.0,
    askPrice: 2455.0,
    spread: 5,
    volume24h: 850000,
    status: "active",
  },
];

export const mockLicenseApplications: LicenseApplication[] = [
  {
    id: "LA001",
    participantId: "P002",
    participantName: "Sahara Securities Ltd",
    participantType: "broker",
    licenseType: "Full Broker License",
    jurisdiction: "Kenya",
    status: "pending",
    submittedDate: "2025-01-10",
    documents: [
      {
        id: "D001",
        name: "Certificate of Incorporation",
        type: "pdf",
        status: "verified",
        uploadedDate: "2025-01-10",
        fileSize: "2.4 MB",
        fileUrl: "#",
      },
      {
        id: "D002",
        name: "Board Resolution",
        type: "pdf",
        status: "verified",
        uploadedDate: "2025-01-10",
        fileSize: "1.1 MB",
        fileUrl: "#",
      },
      {
        id: "D003",
        name: "Financial Statements",
        type: "pdf",
        status: "pending",
        uploadedDate: "2025-01-10",
        fileSize: "5.8 MB",
        fileUrl: "#",
      },
      {
        id: "D004",
        name: "AML Policy Document",
        type: "pdf",
        status: "pending",
        uploadedDate: "2025-01-10",
        fileSize: "890 KB",
        fileUrl: "#",
      },
    ],
    comments: [
      {
        id: "C001",
        author: "System",
        content: "Application received and queued for review.",
        createdAt: "2025-01-10T09:00:00Z",
        isInternal: false,
      },
    ],
  },
  {
    id: "LA002",
    participantId: "P006",
    participantName: "Gold Coast Trading",
    participantType: "dealer",
    licenseType: "Dealer License",
    jurisdiction: "Ghana",
    status: "under_review",
    submittedDate: "2025-01-05",
    assignedReviewer: "John Adeyemi",
    documents: [
      {
        id: "D005",
        name: "Certificate of Incorporation",
        type: "pdf",
        status: "verified",
        uploadedDate: "2025-01-05",
        fileSize: "2.1 MB",
        fileUrl: "#",
      },
      {
        id: "D006",
        name: "Director ID Documents",
        type: "pdf",
        status: "verified",
        uploadedDate: "2025-01-05",
        fileSize: "3.4 MB",
        fileUrl: "#",
      },
      {
        id: "D007",
        name: "Compliance Manual",
        type: "pdf",
        status: "verified",
        uploadedDate: "2025-01-05",
        fileSize: "4.2 MB",
        fileUrl: "#",
      },
    ],
    comments: [
      {
        id: "C002",
        author: "John Adeyemi",
        content: "All documents verified. Proceeding with compliance check.",
        createdAt: "2025-01-08T14:30:00Z",
        isInternal: true,
      },
    ],
  },
  {
    id: "LA003",
    participantId: "P007",
    participantName: "Victoria Markets",
    participantType: "market_maker",
    licenseType: "Market Maker License",
    jurisdiction: "Tanzania",
    status: "approved",
    submittedDate: "2024-12-15",
    reviewedDate: "2025-01-20",
    expiryDate: "2026-01-20",
    documents: [
      {
        id: "D008",
        name: "All Required Documents",
        type: "bundle",
        status: "verified",
        uploadedDate: "2024-12-15",
        fileSize: "15.6 MB",
        fileUrl: "#",
      },
    ],
    comments: [],
  },
];

export const mockMarkets: MarketData[] = [
  {
    id: "M001",
    name: "Primary Equity Market",
    type: "primary",
    status: "active",
    participants: 45,
    tradingVolume: "$2.4B",
    lastUpdated: "2025-01-29",
  },
  {
    id: "M002",
    name: "Secondary Trading Platform",
    type: "secondary",
    status: "active",
    participants: 128,
    tradingVolume: "$890M",
    lastUpdated: "2025-01-29",
  },
  {
    id: "M003",
    name: "Private Placement Market",
    type: "private",
    status: "active",
    participants: 23,
    tradingVolume: "$156M",
    lastUpdated: "2025-01-29",
  },
];

export const mockComplianceAlerts: ComplianceAlert[] = [
  {
    id: "CA001",
    type: "expiring_license",
    severity: "high",
    message: "License expiring in 30 days",
    participantId: "P001",
    participantName: "Meridian Capital Partners",
    createdAt: "2025-01-28",
    isResolved: false,
  },
  {
    id: "CA002",
    type: "missing_document",
    severity: "medium",
    message: "Annual financial report not submitted",
    participantId: "P004",
    participantName: "Nile Market Makers",
    createdAt: "2025-01-27",
    isResolved: false,
  },
  {
    id: "CA003",
    type: "risk_flag",
    severity: "critical",
    message: "Unusual trading pattern detected",
    participantId: "P005",
    participantName: "Zambezi Dealers",
    createdAt: "2025-01-25",
    isResolved: false,
  },
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: "AL001",
    action: "License Approved",
    actor: "Admin User",
    actorRole: "Super Admin",
    target: "Victoria Markets",
    targetType: "Participant",
    details: "Market Maker License approved for Tanzania jurisdiction",
    timestamp: "2025-01-20T16:45:00Z",
    ipAddress: "192.168.1.100",
  },
  {
    id: "AL002",
    action: "Document Verified",
    actor: "John Adeyemi",
    actorRole: "Compliance Officer",
    target: "Gold Coast Trading",
    targetType: "Document",
    details: "Certificate of Incorporation verified",
    timestamp: "2025-01-08T14:30:00Z",
    ipAddress: "192.168.1.105",
  },
  {
    id: "AL003",
    action: "Participant Suspended",
    actor: "System",
    actorRole: "Automated",
    target: "Zambezi Dealers",
    targetType: "Participant",
    details: "Auto-suspended due to compliance violation",
    timestamp: "2025-01-15T09:00:00Z",
    ipAddress: "N/A",
  },
];

export const mockDashboardStats: DashboardStats = {
  totalBrokers: 156,
  activeBrokers: 142,
  pendingApplications: 23,
  activeMarkets: 3,
  complianceAlerts: 7,
  systemHealth: "healthy",
};

export const mockSignupChartData: ChartDataPoint[] = [
  { date: "2025-01-01", value: 45 },
  { date: "2025-01-02", value: 52 },
  { date: "2025-01-03", value: 48 },
  { date: "2025-01-04", value: 70 },
  { date: "2025-01-05", value: 65 },
  { date: "2025-01-06", value: 58 },
  { date: "2025-01-07", value: 80 },
  { date: "2025-01-08", value: 72 },
  { date: "2025-01-09", value: 85 },
  { date: "2025-01-10", value: 95 },
];

export const mockVolumeChartData: ChartDataPoint[] = [
  { date: "2025-01-01", value: 1200000 },
  { date: "2025-01-02", value: 1450000 },
  { date: "2025-01-03", value: 980000 },
  { date: "2025-01-04", value: 2100000 },
  { date: "2025-01-05", value: 1850000 },
  { date: "2025-01-06", value: 1620000 },
  { date: "2025-01-07", value: 2400000 },
  { date: "2025-01-08", value: 2150000 },
  { date: "2025-01-09", value: 2800000 },
  { date: "2025-01-10", value: 3100000 },
];

// Mock API functions (to be replaced with real API calls)

export const mockApi = {
  // Dashboard
  getDashboardStats: async (): Promise<DashboardStats> => {
    return new Promise((resolve) =>
      setTimeout(() => resolve(mockDashboardStats), 500),
    );
  },

  // Participants
  getParticipants: async (type?: string): Promise<Participant[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = type
          ? mockParticipants.filter((p) => p.type === type)
          : mockParticipants;
        resolve(filtered);
      }, 500);
    });
  },

  getParticipantById: async (id: string): Promise<Participant | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockParticipants.find((p) => p.id === id)), 300);
    });
  },

  // Broker-specific
  getBrokerUsers: async (brokerId: string): Promise<BrokerUser[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = mockBrokerUsers.filter((u) => u.brokerId === brokerId);
        resolve(users);
      }, 500);
    });
  },

  getBrokerServices: async (_brokerId: string): Promise<BrokerService[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockBrokerServices), 500);
    });
  },

  getSignupChartData: async (_brokerId: string): Promise<ChartDataPoint[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockSignupChartData), 500);
    });
  },

  // Issuing House
  getIssuingHouseOffers: async (
    _issuingHouseId: string,
  ): Promise<IssuingHouseOffer[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockIssuingHouseOffers), 500);
    });
  },

  getVolumeChartData: async (): Promise<ChartDataPoint[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockVolumeChartData), 500);
    });
  },

  // Dealer
  getDealerOrders: async (_dealerId: string): Promise<DealerOrder[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockDealerOrders), 500);
    });
  },

  // Market Maker
  getMarketMakerPositions: async (
    _marketMakerId: string,
  ): Promise<MarketMakerPosition[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockMarketMakerPositions), 500);
    });
  },

  // All Users
  getAllUsers: async (): Promise<BrokerUser[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockBrokerUsers), 500);
    });
  },

  // License Applications
  getLicenseApplications: async (
    status?: string,
  ): Promise<LicenseApplication[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = status
          ? mockLicenseApplications.filter((a) => a.status === status)
          : mockLicenseApplications;
        resolve(filtered);
      }, 500);
    });
  },

  approveLicense: async (id: string): Promise<boolean> => {
    console.log(`[MOCK] Approving license: ${id}`);
    return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
  },

  rejectLicense: async (id: string, reason: string): Promise<boolean> => {
    console.log(`[MOCK] Rejecting license: ${id}, reason: ${reason}`);
    return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
  },

  requestMoreInfo: async (id: string, message: string): Promise<boolean> => {
    console.log(`[MOCK] Requesting more info for: ${id}, message: ${message}`);
    return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
  },

  // Markets
  getMarkets: async (): Promise<MarketData[]> => {
    return new Promise((resolve) =>
      setTimeout(() => resolve(mockMarkets), 500),
    );
  },

  // Compliance
  getComplianceAlerts: async (): Promise<ComplianceAlert[]> => {
    return new Promise((resolve) =>
      setTimeout(() => resolve(mockComplianceAlerts), 500),
    );
  },

  // Audit
  getAuditLogs: async (): Promise<AuditLog[]> => {
    return new Promise((resolve) =>
      setTimeout(() => resolve(mockAuditLogs), 500),
    );
  },
};
