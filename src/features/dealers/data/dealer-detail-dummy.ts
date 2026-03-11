/**
 * Comprehensive Dealer Detail Dummy Data
 * Provides realistic mock data for all dealer detail sections
 */

import type {
  DealerDetail,
  ChartDataPoint,
} from "../types/dealer-detail.types";

// Helper function to generate chart data
const generateChartData = (
  days: number,
  baseValue: number,
): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const variance = (Math.random() - 0.5) * baseValue * 0.2;
    data.push({
      date: date.toISOString().split("T")[0],
      value: Math.round(baseValue + variance),
      label: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    });
  }
  return data;
};

// Helper to generate dates
const getDateOffset = (daysOffset: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split("T")[0];
};

const getTodayDate = (): string => new Date().toISOString().split("T")[0];

/**
 * Get comprehensive dealer detail by ID
 * In production, this would be replaced with an API call
 */
export const getDealerDetailDummyData = (dealerId: string): DealerDetail => {
  const dealerName = `GlobalTrade ${dealerId.slice(-3).toUpperCase()}`;

  return {
    identification: {
      dealerId: dealerId,
      dealerCode: `DLR-${dealerId.slice(-4).toUpperCase()}`,
      legalName: `${dealerName} Limited Liability Corporation`,
      tradingName: `${dealerName} Trading`,
      status: "active",
      registrationDate: "2020-03-15",
      expirationDate: "2027-03-15",
      dealerType: "institutional",
      contactEmail: `contact@${dealerName.toLowerCase().replace(/\s+/g, "")}.com`,
      contactPhone: "+1 (555) 123-4567",
      address: "250 Park Avenue, New York, NY 10177, USA",
      secondaryContactEmail: `support@${dealerName.toLowerCase().replace(/\s+/g, "")}.com`,
      secondaryContactPhone: "+1 (555) 987-6543",
      website: `https://www.${dealerName.toLowerCase().replace(/\s+/g, "")}.com`,
      logoUrl: "https://via.placeholder.com/200x100?text=Logo",
    },

    kycCompliance: {
      kycStatus: "complete",
      kycCompletionDate: "2020-04-01",
      kycExpirationDate: "2025-04-01",
      amlRiskLevel: "low",
      amlStatus: "cleared",
      sanctionsCheckStatus: "passed",
      complianceOfficer: "Sarah Mitchell",
      complianceOfficerEmail: "sarah.mitchell@example.com",
      lastAuditDate: "2025-09-15",
      auditResult: "pass",
      documentVerificationStatus: "verified",
      beneficialOwnershipDisclosed: true,
      regulatoryApprovals: [
        "SEC Registration",
        "FINRA Approval",
        "State Licenses",
      ],
    },

    company: {
      registrationNumber: "REG-2020-001234",
      taxId: "98-7654321",
      companyType: "corporation",
      incorporationDate: "2019-08-20",
      incorporationJurisdiction: "Delaware, USA",
      employeeCount: 450,
      companySize: "enterprise",
      industrySector: "Financial Services",
      businessDescription:
        "Multi-asset dealer providing institutional trading, market making, and portfolio management services across equities, fixed income, and derivatives markets.",
      yearsInOperation: 5,
      parentCompany: "GlobalFinance Holdings Inc.",
      subsidiaries: [
        "GlobalTrade Europe Limited",
        "GlobalTrade Asia Pacific Pte Ltd",
      ],
      officeLocations: [
        {
          type: "headquarters",
          address: "250 Park Avenue",
          city: "New York",
          country: "USA",
          postalCode: "10177",
        },
        {
          type: "branch",
          address: "30 Crown Place",
          city: "London",
          country: "United Kingdom",
          postalCode: "EC2A 4ES",
        },
        {
          type: "branch",
          address: "101 Cecil Street",
          city: "Singapore",
          country: "Singapore",
          postalCode: "069534",
        },
      ],
      bankAccount: {
        accountHolder: `${dealerName} Corp`,
        accountNumber: "1234567890",
        bankName: "JPMorgan Chase Bank",
        swiftCode: "CHASUS33",
        iban: "US12345678901234567890",
      },
    },

    financial: {
      creditRating: "A+",
      creditLimit: 50000000,
      creditUtilization: 32500000,
      netWorth: 250000000,
      annualRevenue: 125000000,
      profitability: "profitable",
      defaultHistory: 0,
      accountBalance: [
        {
          currency: "USD",
          total: 15000000,
          locked: 3000000,
          available: 12000000,
          interestEarned: 45000,
        },
        {
          currency: "EUR",
          total: 8500000,
          locked: 1500000,
          available: 7000000,
          interestEarned: 22500,
        },
        {
          currency: "GBP",
          total: 5200000,
          locked: 1000000,
          available: 4200000,
          interestEarned: 15600,
        },
      ],
      settlementStatus: [
        {
          date: getTodayDate(),
          amount: 2500000,
          currency: "USD",
          status: "settled",
        },
        {
          date: getDateOffset(-1),
          amount: 1800000,
          currency: "EUR",
          status: "settled",
        },
        {
          date: getDateOffset(-2),
          amount: 950000,
          currency: "GBP",
          status: "settled",
        },
      ],
    },

    portfolio: {
      totalValue: 85300000,
      fiatBalances: [
        {
          currency: "USD",
          balance: 15000000,
          locked: 3000000,
          available: 12000000,
          interestEarned: 45000,
        },
        {
          currency: "EUR",
          balance: 8500000,
          locked: 1500000,
          available: 7000000,
          interestEarned: 22500,
        },
        {
          currency: "GBP",
          balance: 5200000,
          locked: 1000000,
          available: 4200000,
          interestEarned: 15600,
        },
      ],
      assets: [
        {
          assetId: "AAPL",
          assetName: "Apple Inc.",
          assetType: "Equity",
          quantity: 50000,
          currentPrice: 182.45,
          currentValue: 9122500,
          costBasis: 8750000,
          unrealizedPnl: 372500,
          realizedPnlYtd: 125000,
          realizedPnlAllTime: 850000,
        },
        {
          assetId: "MSFT",
          assetName: "Microsoft Corporation",
          assetType: "Equity",
          quantity: 35000,
          currentPrice: 380.25,
          currentValue: 13308750,
          costBasis: 12800000,
          unrealizedPnl: 508750,
          realizedPnlYtd: 200000,
          realizedPnlAllTime: 1200000,
        },
        {
          assetId: "US10Y",
          assetName: "US 10-Year Treasury Bond",
          assetType: "Fixed Income",
          quantity: 10000000,
          currentPrice: 97.5,
          currentValue: 9750000,
          costBasis: 10000000,
          unrealizedPnl: -250000,
          realizedPnlYtd: -50000,
          realizedPnlAllTime: 150000,
        },
        {
          assetId: "SPY",
          assetName: "SPDR S&P 500 ETF",
          assetType: "ETF",
          quantity: 45000,
          currentPrice: 475.3,
          currentValue: 21388500,
          costBasis: 20500000,
          unrealizedPnl: 888500,
          realizedPnlYtd: 350000,
          realizedPnlAllTime: 2100000,
        },
        {
          assetId: "BND",
          assetName: "Vanguard Total Bond Market ETF",
          assetType: "ETF",
          quantity: 100000,
          currentPrice: 79.8,
          currentValue: 7980000,
          costBasis: 8200000,
          unrealizedPnl: -220000,
          realizedPnlYtd: -40000,
          realizedPnlAllTime: 180000,
        },
      ],
      collateral: [
        {
          assetId: "SPY",
          assetName: "SPDR S&P 500 ETF",
          quantity: 25000,
          value: 11875000,
          haircutRate: 0.2,
          availableCollateral: 9500000,
        },
        {
          assetId: "US10Y",
          assetName: "US 10-Year Treasury Bond",
          quantity: 5000000,
          value: 4875000,
          haircutRate: 0.05,
          availableCollateral: 4631250,
        },
      ],
    },

    offers: {
      total: 245,
      active: 32,
      pending: 18,
      completed: 185,
      disputed: 8,
      cancelled: 2,
      successRate: 75.5,
      averageValue: 850000,
      totalValue: 208250000,
      statistics: {
        totalMade: 130,
        totalReceived: 115,
        acceptanceRate: 68.5,
        rejectionRate: 18.3,
        averageResponseTime: 2.5,
        byAssetType: [
          {
            assetType: "Equities",
            count: 125,
            value: 95000000,
          },
          {
            assetType: "Fixed Income",
            count: 65,
            value: 78000000,
          },
          {
            assetType: "ETFs",
            count: 40,
            value: 28500000,
          },
          {
            assetType: "Derivatives",
            count: 15,
            value: 6750000,
          },
        ],
        topOfferedAssets: [
          {
            assetId: "MSFT",
            assetName: "Microsoft Corporation",
            count: 28,
            totalValue: 42000000,
          },
          {
            assetId: "AAPL",
            assetName: "Apple Inc.",
            count: 25,
            totalValue: 38500000,
          },
          {
            assetId: "SPY",
            assetName: "SPDR S&P 500 ETF",
            count: 18,
            totalValue: 21200000,
          },
        ],
        topRequestedAssets: [
          {
            assetId: "US10Y",
            assetName: "US 10-Year Treasury Bond",
            count: 32,
            totalValue: 31000000,
          },
          {
            assetId: "GLD",
            assetName: "Gold ETF",
            count: 22,
            totalValue: 18500000,
          },
        ],
      },
      offers: [
        {
          offerId: "OFR-001",
          assetId: "MSFT",
          assetName: "Microsoft Corporation",
          assetType: "Equity",
          quantity: 10000,
          offeredPrice: 378.5,
          currentMarketPrice: 380.25,
          priceDifference: -0.46,
          expirationDate: getDateOffset(7),
          datePosted: getDateOffset(-2),
          counterparty: "Strategic Partners LLC",
          counterpartyRating: 4.8,
          status: "active",
          createdDate: getDateOffset(-2),
        },
        {
          offerId: "OFR-002",
          assetId: "AAPL",
          assetName: "Apple Inc.",
          assetType: "Equity",
          quantity: 5000,
          offeredPrice: 181.2,
          currentMarketPrice: 182.45,
          priceDifference: -0.68,
          expirationDate: getDateOffset(5),
          datePosted: getDateOffset(-1),
          counterparty: "Capital Ventures Inc.",
          counterpartyRating: 4.6,
          status: "pending",
          createdDate: getDateOffset(-1),
        },
        {
          offerId: "OFR-003",
          assetId: "US10Y",
          assetName: "US 10-Year Treasury Bond",
          assetType: "Fixed Income",
          quantity: 500000,
          offeredPrice: 96.8,
          currentMarketPrice: 97.5,
          priceDifference: -0.72,
          expirationDate: getDateOffset(3),
          datePosted: getTodayDate(),
          counterparty: "Bond Traders Association",
          counterpartyRating: 4.9,
          status: "active",
          createdDate: getTodayDate(),
        },
      ],
    },

    orders: {
      total: 1250,
      buyOrders: 650,
      sellOrders: 600,
      active: 45,
      pending: 12,
      completed: 1180,
      disputed: 10,
      cancelled: 3,
      successRate: 94.4,
      averageValue: 425000,
      totalValue: 531250000,
      statistics: {
        volumeOverTime: generateChartData(30, 45),
        valueOverTime: generateChartData(30, 425000),
        buyVsSellRatio: 1.08,
        averageExecutionTime: 0.5,
        fillRate: 92.5,
        partialFillRate: 6.8,
        cancelledRate: 0.7,
        byAssetType: [
          {
            assetType: "Equities",
            count: 580,
            value: 315000000,
          },
          {
            assetType: "Fixed Income",
            count: 420,
            value: 185000000,
          },
          {
            assetType: "ETFs",
            count: 180,
            value: 21250000,
          },
          {
            assetType: "Derivatives",
            count: 70,
            value: 10000000,
          },
        ],
        topTradedAssets: [
          {
            assetId: "SPY",
            assetName: "SPDR S&P 500 ETF",
            count: 145,
            totalValue: 68925000,
          },
          {
            assetId: "MSFT",
            assetName: "Microsoft Corporation",
            count: 128,
            totalValue: 48512000,
          },
          {
            assetId: "AAPL",
            assetName: "Apple Inc.",
            count: 115,
            totalValue: 21022500,
          },
        ],
      },
      orders: [
        {
          orderId: "ORD-001",
          orderType: "buy",
          assetId: "SPY",
          assetName: "SPDR S&P 500 ETF",
          quantity: 1000,
          filledQuantity: 1000,
          remainingQuantity: 0,
          pricePerUnit: 475.25,
          totalOrderValue: 475250,
          placedDate: getDateOffset(-1),
          status: "filled",
          validity: "gtc",
          expirationDate: getDateOffset(89),
          executionDate: getTodayDate(),
          executionPrice: 475.3,
          actualFillPrice: 475.28,
          slippage: 0.03,
          fees: 950,
          netPnl: -950,
          settlementDate: getDateOffset(2),
          settlementStatus: "pending_settlement",
        },
        {
          orderId: "ORD-002",
          orderType: "sell",
          assetId: "MSFT",
          assetName: "Microsoft Corporation",
          quantity: 500,
          filledQuantity: 250,
          remainingQuantity: 250,
          pricePerUnit: 380.0,
          totalOrderValue: 190000,
          placedDate: getTodayDate(),
          status: "partially_filled",
          validity: "day",
          expirationDate: getTodayDate(),
        },
        {
          orderId: "ORD-003",
          orderType: "buy",
          assetId: "US10Y",
          assetName: "US 10-Year Treasury Bond",
          quantity: 100000,
          filledQuantity: 0,
          remainingQuantity: 100000,
          pricePerUnit: 97.0,
          totalOrderValue: 9700000,
          placedDate: getTodayDate(),
          status: "open",
          validity: "ioc",
          expirationDate: getTodayDate(),
        },
      ],
    },

    performance: {
      totalVolume: 1250,
      totalValue: 531250000,
      winRate: 68.5,
      averageProfit: 425000,
      largestWin: 8850000,
      largestLoss: -1250000,
      profitFactor: 3.42,
      sharpeRatio: 1.85,
      volatility: 12.3,
      maxDrawdown: -18.5,
      roi: 45.3,
      ytdPerformance: 18.2,
      mtdPerformance: 3.5,
      benchmarkComparison: 5.2,
    },

    riskExposure: {
      riskLevel: "medium",
      counterpartyRisk: 32.5,
      marketRisk: 45.2,
      liquidityRisk: 18.7,
      creditRiskScore: 85,
      currentLeverageRatio: 1.3,
      maxLeverageAllowed: 2.5,
      concentrationRisk: 28.5,
      geographicRisk: 15.2,
      valueAtRisk: 2150000,
      openPositions: 45,
      hedgePositions: 12,
    },

    settlement: {
      settlementFrequency: "daily",
      lastSettlementDate: getDateOffset(-1),
      nextSettlementDate: getTodayDate(),
      currentMonthStatus: 87.5,
      pendingSettlements: 850000,
      failedSettlementsCount: 0,
      settlementInstructions: {
        accountHolder: `${dealerName} Corp`,
        accountNumber: "1234567890",
        bankName: "JPMorgan Chase Bank",
        swiftCode: "CHASUS33",
        iban: "US12345678901234567890",
      },
      paymentMethodsAccepted: ["Wire Transfer", "ACH", "International Wire"],
      averageSettlementDelay: 0.5,
    },

    communication: {
      accountManager: "Robert Chen",
      accountManagerEmail: "robert.chen@example.com",
      lastCommunicationDate: getDateOffset(-1),
      messagesCount: 245,
      openSupportTickets: 3,
      escalationsCount: 0,
      preferredContactMethod: "email",
    },

    regulatory: {
      approvals: [
        {
          jurisdiction: "United States (SEC)",
          approvalDate: "2020-03-15",
          approvalId: "SEC-2020-001234",
          status: "active",
        },
        {
          jurisdiction: "United Kingdom (FCA)",
          approvalDate: "2020-06-01",
          approvalId: "FCA-2020-005678",
          status: "active",
        },
        {
          jurisdiction: "Singapore (MAS)",
          approvalDate: "2021-01-15",
          approvalId: "MAS-2021-009012",
          status: "active",
        },
      ],
      licenses: [
        {
          licenseNumber: "SEC-65",
          jurisdiction: "United States",
          type: "Registered Investment Advisor",
          issueDate: "2020-03-15",
          expirationDate: "2027-03-15",
          status: "active",
        },
        {
          licenseNumber: "FCA-123456",
          jurisdiction: "United Kingdom",
          type: "Authorised Fund Manager",
          issueDate: "2020-06-01",
          expirationDate: "2026-06-01",
          status: "active",
        },
      ],
      recentFilings: [
        {
          filingId: "FILING-001",
          filingType: "Annual Report",
          filingDate: getDateOffset(-30),
          status: "submitted",
        },
        {
          filingId: "FILING-002",
          filingType: "Quarterly Compliance Report",
          filingDate: getTodayDate(),
          status: "submitted",
        },
      ],
      violations: [],
      restrictions: [],
      watchlistStatus: "none",
      investigationStatus: "none",
    },

    activityLog: [
      {
        logId: "LOG-001",
        timestamp: getTodayDate(),
        action: "User Login",
        category: "login",
        details: "Account manager logged in from New York office",
        performedBy: "Robert Chen",
        ipAddress: "203.0.113.42",
        location: "New York, USA",
      },
      {
        logId: "LOG-002",
        timestamp: getDateOffset(-1),
        action: "Large Trade Executed",
        category: "transaction",
        details: "Sold 10,000 shares of MSFT at $380.25",
        performedBy: "Trading System",
        ipAddress: "203.0.113.100",
        location: "New York, USA",
      },
      {
        logId: "LOG-003",
        timestamp: getDateOffset(-2),
        action: "Credit Limit Updated",
        category: "account_change",
        details: "Credit limit increased from $45M to $50M",
        performedBy: "Risk Manager",
        ipAddress: "203.0.113.50",
        location: "New York, USA",
      },
    ],

    // Phase 3 - Notifications
    notifications: [
      {
        notificationId: "NOTIF-001",
        type: "alert",
        title: "High Risk Position Detected",
        message: "Portfolio concentration in AAPL exceeded 35% threshold",
        timestamp: getDateOffset(-0.5),
        read: false,
        priority: "critical",
        actionUrl: "/portfolio/risk",
      },
      {
        notificationId: "NOTIF-002",
        type: "warning",
        title: "Settlement Delayed",
        message: "Settlement for order #ORD-45221 delayed by 1 business day",
        timestamp: getDateOffset(-2),
        read: false,
        priority: "high",
      },
      {
        notificationId: "NOTIF-003",
        type: "info",
        title: "Monthly Report Available",
        message: "Your monthly performance report is ready for download",
        timestamp: getDateOffset(-3),
        read: true,
        priority: "medium",
        actionUrl: "/reports/monthly",
      },
      {
        notificationId: "NOTIF-004",
        type: "success",
        title: "KYC Approval Complete",
        message: "All KYC documents have been verified and approved",
        timestamp: getDateOffset(-5),
        read: true,
        priority: "low",
      },
    ],

    // Phase 3 - Advanced Analytics
    advancedAnalytics: {
      predictedRisk: 62,
      anomalyDetectionScore: 35,
      behaviorAnalysis: [
        {
          metric: "Trading Frequency",
          score: 72,
          trend: "increasing",
          lastUpdated: getDateOffset(-0.1),
        },
        {
          metric: "Order Size Variance",
          score: 45,
          trend: "stable",
          lastUpdated: getDateOffset(-0.1),
        },
        {
          metric: "Settlement Timeliness",
          score: 88,
          trend: "decreasing",
          lastUpdated: getDateOffset(-0.1),
        },
      ],
      predictiveTrends: [
        {
          prediction: "Increased market volatility expected",
          confidence: 78,
          timeframe: "Next 2 weeks",
          impact: "negative",
        },
        {
          prediction: "Likely increase in trading volume",
          confidence: 65,
          timeframe: "Next 30 days",
          impact: "positive",
        },
      ],
      correlationAnalysis: [
        {
          asset1: "AAPL",
          asset2: "MSFT",
          correlationCoefficient: 0.82,
          significance: 0.95,
        },
        {
          asset1: "AAPL",
          asset2: "GOOG",
          correlationCoefficient: 0.71,
          significance: 0.89,
        },
      ],
      customMetrics: [
        {
          name: "Liquidity Ratio",
          value: 3.45,
          unit: "x",
          threshold: 1.5,
          status: "normal",
        },
        {
          name: "Debt Coverage",
          value: 2.8,
          unit: "x",
          threshold: 2.0,
          status: "normal",
        },
        {
          name: "Concentration Risk",
          value: 38,
          unit: "%",
          threshold: 35,
          status: "warning",
        },
      ],
    },

    // Phase 3 - Reports
    reports: [
      {
        reportId: "REP-001",
        reportType: "performance",
        title: "Q1 2024 Performance Report",
        generatedDate: getDateOffset(-1),
        reportPeriod: "Jan 1 - Mar 31, 2024",
        status: "generated",
        fileSize: 2457600,
        downloadUrl: "/reports/download/REP-001",
      },
      {
        reportId: "REP-002",
        reportType: "risk",
        title: "Risk Assessment Report",
        generatedDate: getDateOffset(-3),
        reportPeriod: "Mar 2024",
        status: "generated",
        fileSize: 1835008,
        downloadUrl: "/reports/download/REP-002",
      },
      {
        reportId: "REP-003",
        reportType: "compliance",
        title: "Regulatory Compliance Report",
        generatedDate: getDateOffset(-5),
        reportPeriod: "Q1 2024",
        status: "generated",
        fileSize: 3145728,
        downloadUrl: "/reports/download/REP-003",
      },
      {
        reportId: "REP-004",
        reportType: "custom",
        title: "Custom Analysis - Asset Allocation",
        generatedDate: getDateOffset(-0.5),
        reportPeriod: "On Demand",
        status: "pending",
        fileSize: 0,
      },
    ],

    // Phase 3 - Integrations
    integrations: [
      {
        integrationId: "INT-001",
        integrationName: "Banking System Integration",
        provider: "Bank of America",
        status: "active",
        lastSync: getDateOffset(-0.04),
        nextSync: getTodayDate(),
        syncStatus: "success",
        recordCount: 1542,
      },
      {
        integrationId: "INT-002",
        integrationName: "Trading Platform Sync",
        provider: "Bloomberg",
        status: "active",
        lastSync: getDateOffset(-0.02),
        nextSync: getDateOffset(0.02),
        syncStatus: "success",
        recordCount: 8934,
      },
      {
        integrationId: "INT-003",
        integrationName: "Market Data Feed",
        provider: "Reuters",
        status: "active",
        lastSync: getDateOffset(-0.01),
        nextSync: getDateOffset(0.01),
        syncStatus: "success",
        recordCount: 54321,
      },
      {
        integrationId: "INT-004",
        integrationName: "CRM System Sync",
        provider: "Salesforce",
        status: "active",
        lastSync: getDateOffset(-0.5),
        nextSync: getDateOffset(0.5),
        syncStatus: "partial",
        recordCount: 234,
      },
      {
        integrationId: "INT-005",
        integrationName: "Risk Management System",
        provider: "MSCI",
        status: "error",
        lastSync: getDateOffset(-2),
        nextSync: getDateOffset(1),
        syncStatus: "failed",
        recordCount: 0,
      },
    ],
  };
};
