/**
 * Market Maker Detail Dummy Data
 * Generates comprehensive realistic dummy data for market makers
 */

import type { MarketMakerDetail } from "../types/market-maker-detail.types";

export function getMarketMakerDetailDummyData(mmId: string): MarketMakerDetail {
  const mmNames = [
    "Goldman Sachs Market Making",
    "JP Morgan Electronic Markets",
    "Citadel Securities",
    "Virtu Financial",
    "Susquehanna International",
    "Optiver Americas",
    "IMC",
    "Wintermute",
  ];

  const selectedName = mmNames[Math.floor(Math.random() * mmNames.length)];
  const timestamp = new Date().toISOString();

  return {
    identification: {
      id: mmId,
      legalName: selectedName,
      tradingName: `${selectedName} - Trading Division`,
      mmCode: `MM${mmId.toUpperCase().substring(0, 4)}`,
      mmid: `${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      status: "active",
      registrationDate: "2018-03-15",
      registrationType: "nasdaq",
      headquarters: {
        street: "123 Financial Plaza",
        city: "New York",
        state: "NY",
        country: "United States",
        postalCode: "10005",
      },
      operatingMarkets: ["NASDAQ", "NYSE", "CBOE", "EDGX", "EDGA", "CHX", "BX"],
      website: `https://${selectedName.toLowerCase().replace(/\s+/g, "")}.com`,
    },

    company: {
      foundedYear: 2010,
      employees: 1250,
      specializations: ["Equities", "Options", "ETFs", "Fixed Income"],
      geographicReach: "multi-jurisdictional",
      entityType: "Investment Bank / Securities Firm",
      parentCompany: selectedName.split(" ")[0],
    },

    contact: {
      primaryContact: "John Mitchell",
      title: "Head of Market Making",
      email: "john.mitchell@example.com",
      phone: "+1-212-555-1234",
      tradingDeskEmail: "trading-desk@example.com",
      tradingDeskPhone: "+1-212-555-5678",
      supportEmail: "support@example.com",
    },

    quotations: {
      activeQuotes: 2847,
      totalDailyVolume: 3250000000,
      quoteRefreshRate: 50,
      lastUpdateTimestamp: timestamp,
      activeHours: "09:30 - 16:00 ET",
      timezone: "America/New_York",
    },

    spreads: {
      averageSpread: 0.025,
      medianSpread: 0.02,
      minSpread: 0.005,
      maxSpread: 0.15,
      bestSpreads: [
        {
          security: "Apple Inc.",
          ticker: "AAPL",
          spread: 0.005,
          bidPrice: 179.45,
          askPrice: 179.455,
        },
        {
          security: "Microsoft Corp.",
          ticker: "MSFT",
          spread: 0.006,
          bidPrice: 420.85,
          askPrice: 420.856,
        },
        {
          security: "Amazon.com Inc.",
          ticker: "AMZN",
          spread: 0.008,
          bidPrice: 181.25,
          askPrice: 181.258,
        },
      ],
      widestSpreads: [
        {
          security: "Small Cap Corp",
          ticker: "SCAP",
          spread: 0.15,
          bidPrice: 25.0,
          askPrice: 25.15,
        },
        {
          security: "Low Liquidity Inc",
          ticker: "LLIQ",
          spread: 0.12,
          bidPrice: 12.5,
          askPrice: 12.62,
        },
      ],
    },

    quoteQuality: {
      quotePercent: 45.8,
      effectiveSpread: 0.022,
      realizedSpread: 0.018,
      priceImprovementPercent: 62.3,
    },

    inventory: {
      totalValue: 2847500000,
      byAssetClass: [
        {
          assetClass: "Equities",
          value: 1687500000,
          percentOfTotal: 59.3,
          count: 2847,
        },
        {
          assetClass: "Options",
          value: 748250000,
          percentOfTotal: 26.3,
          count: 1240,
        },
        {
          assetClass: "ETFs",
          value: 342750000,
          percentOfTotal: 12.0,
          count: 456,
        },
        {
          assetClass: "Fixed Income",
          value: 69000000,
          percentOfTotal: 2.4,
          count: 128,
        },
      ],
      longPositionsValue: 1523750000,
      shortPositionsValue: 1323750000,
      inventoryConcentration: 8.5,
      turnoverRate: 12.4,
    },

    positions: [
      {
        id: "pos-001",
        security: "Apple Inc.",
        ticker: "AAPL",
        quantity: 125000,
        avgCost: 175.5,
        currentPrice: 179.45,
        totalValue: 22431250,
        unrealizedPnL: 486250,
        holdingPeriod: "3 days",
        entryTime: "2026-03-08",
        status: "active",
      },
      {
        id: "pos-002",
        security: "Microsoft Corp.",
        ticker: "MSFT",
        quantity: 85000,
        avgCost: 418.25,
        currentPrice: 420.85,
        totalValue: 35772250,
        unrealizedPnL: 220250,
        holdingPeriod: "2 days",
        entryTime: "2026-03-09",
        status: "active",
      },
      {
        id: "pos-003",
        security: "Amazon.com Inc.",
        ticker: "AMZN",
        quantity: 45000,
        avgCost: 180.0,
        currentPrice: 181.25,
        totalValue: 8156250,
        unrealizedPnL: 56250,
        holdingPeriod: "1 day",
        entryTime: "2026-03-10",
        status: "active",
      },
      {
        id: "pos-004",
        security: "Tesla Inc.",
        ticker: "TSLA",
        quantity: -15000,
        avgCost: 245.75,
        currentPrice: 242.3,
        totalValue: -3634500,
        unrealizedPnL: 51750,
        holdingPeriod: "5 days",
        entryTime: "2026-03-06",
        status: "active",
      },
      {
        id: "pos-005",
        security: "Nvidia Corp.",
        ticker: "NVDA",
        quantity: 55000,
        avgCost: 875.5,
        currentPrice: 889.25,
        totalValue: 48908750,
        unrealizedPnL: 761750,
        holdingPeriod: "4 days",
        entryTime: "2026-03-07",
        status: "paused",
      },
    ],

    riskMetrics: {
      averageHoldingPeriod: "3.2 days",
      inventoryVariance: 245.8,
      realizedPnL: 3847250,
      unrealizedPnL: 1576000,
      largestPosition: {
        id: "pos-005",
        security: "Nvidia Corp.",
        ticker: "NVDA",
        quantity: 55000,
        avgCost: 875.5,
        currentPrice: 889.25,
        totalValue: 48908750,
        unrealizedPnL: 761750,
        holdingPeriod: "4 days",
        entryTime: "2026-03-07",
        status: "paused",
      },
      positionAging: "Most positions 1-5 days old",
    },

    trading: {
      volumeAnalysis: {
        shareVolume24h: 847500000,
        dollarVolume24h: 3250000000,
        tradeCount24h: 12847,
        averageTradeSize: 65890,
        largestTrade: 2500000,
        volumeTrend7d: 8.5,
        volumeTrend30d: 12.3,
        peakHours: ["10:00-11:00", "14:00-15:00", "15:30-16:00"],
        volumeByAsset: [
          { asset: "AAPL", volume: 185000000, percentOfTotal: 21.8 },
          { asset: "MSFT", volume: 158500000, percentOfTotal: 18.7 },
          { asset: "AMZN", volume: 125400000, percentOfTotal: 14.8 },
          { asset: "NVDA", volume: 98750000, percentOfTotal: 11.6 },
          { asset: "TSLA", volume: 87650000, percentOfTotal: 10.3 },
          { asset: "Others", volume: 192200000, percentOfTotal: 22.8 },
        ],
      },

      pricePerformance: {
        executionQualityScore: 94.5,
        priceImprovementRatio: 2.847,
        adverseSelectionRate: 8.3,
        directionalBias: "neutral",
        reversalStats: {
          reversalCount: 2847,
          reversalPercent: 22.1,
        },
      },

      profitabilityMetrics: {
        grossTradingRevenue: 8750000,
        transactionCosts: 1250000,
        netTradingRevenue: 7500000,
        revenuePerQuote: 2.45,
        profitabilityByHour: [
          { hour: 9, revenue: 450000 },
          { hour: 10, revenue: 750000 },
          { hour: 11, revenue: 680000 },
          { hour: 12, revenue: 520000 },
          { hour: 13, revenue: 480000 },
          { hour: 14, revenue: 920000 },
          { hour: 15, revenue: 1100000 },
          { hour: 16, revenue: 600000 },
        ],
        winRate: 67.8,
        profitFactor: 7.0,
      },
    },

    marketQuality: {
      liquidity: {
        averageQuoteSize: 15000,
        orderFulfillmentRate: 98.5,
        quoteStability: 92.3,
        depthContribution: 85.7,
        liquidityScore: 94.2,
      },

      marketImpact: {
        quoteAcceptanceRate: 87.3,
        marketImpact: 0.012,
        competitionLevel: 45,
        marketShare: 12.8,
        priceDiscoveryRole: "Major contributor to price discovery",
      },
    },

    regulatory: {
      registration: {
        secRegistered: true,
        secRegType: "Broker-Dealer",
        secStatus: "Active",
        finraMember: true,
        finraMemberType: "Self-Regulatory Organization",
        exchangeMemberships: ["NASDAQ", "NYSE", "CBOE"],
        licenses: [
          {
            name: "SEC Registration",
            jurisdiction: "United States",
            issuedDate: "2018-03-15",
            expirationDate: "2026-12-31",
            status: "approved",
          },
          {
            name: "FINRA License",
            jurisdiction: "United States",
            issuedDate: "2018-03-15",
            expirationDate: "2026-12-31",
            status: "approved",
          },
          {
            name: "Nasdaq Market Maker",
            jurisdiction: "United States",
            issuedDate: "2018-03-20",
            expirationDate: "2027-03-20",
            status: "approved",
          },
        ],
      },

      performance: {
        auditResults: [
          {
            date: "2025-08-15",
            type: "Compliance Audit",
            outcome: "passed",
            findings: "Minor discrepancies in record keeping",
          },
          {
            date: "2024-11-20",
            type: "Financial Audit",
            outcome: "passed",
            findings: "No material findings",
          },
        ],
        violationsHistory: [
          {
            date: "2024-02-10",
            description: "Late submission of trading reports",
            severity: "minor",
            resolution: "Fine of $5,000 paid",
          },
        ],
        finesHistory: [
          {
            date: "2024-02-10",
            amount: 5000,
            reason: "Late report submission",
            settled: true,
          },
        ],
        regulatoryActions: [
          {
            date: "2024-02-10",
            action: "Warning",
            status: "Resolved",
            details: "Instructed to improve reporting processes",
          },
        ],
        lastExaminationDate: "2025-08-15",
        nextExaminationDue: "2026-08-15",
      },

      complianceMetrics: {
        quoteRuleCompliance: 99.8,
        bestExecutionScore: 98.5,
        orderHandlingScore: 99.2,
        reportingCompliance: 99.5,
      },
    },

    operations: {
      infrastructure: {
        tradingPlatforms: [
          "Goldman Sachs REDI+",
          "FIX API",
          "WebSocket API",
          "REST API",
        ],
        latencyPerformance: 150,
        systemUptime: 99.98,
        backupSystems: [
          "Redundant data centers in multiple regions",
          "Automatic failover systems",
          "Disaster recovery procedures",
        ],
        orderProcessingSpeed: 25,
        connectivity: [
          "Direct NASDAQ connection",
          "Direct NYSE connection",
          "CBOE Gateway",
        ],
      },

      riskManagement: {
        hasRiskLimits: true,
        positionLimit: 100000000,
        lossLimit: 5000000,
        realTimeMonitoring: true,
        hedgingCapabilities: [
          "Options hedging",
          "Futures hedging",
          "Cross-asset hedging",
        ],
        stopLossAutomation: true,
        stressTestingCapability: true,
      },

      staffing: {
        tradingTeamSize: 145,
        operationsStaffSize: 78,
        geographicPresence: [
          "New York",
          "Chicago",
          "London",
          "Hong Kong",
          "Singapore",
        ],
        primaryTradingHours: "24/5 (US, EU, APAC coverage)",
        keyPersonnel: [
          {
            name: "John Mitchell",
            title: "Head of Market Making",
            experience: 18,
          },
          {
            name: "Sarah Chen",
            title: "Head of Technology",
            experience: 15,
          },
          {
            name: "Michael Rodriguez",
            title: "Head of Risk",
            experience: 12,
          },
        ],
      },
    },

    financial: {
      capitalization: {
        allocatedCapital: 500000000,
        availableCapital: 145000000,
        leverageRatio: 8.5,
        borrowingCapacity: 2000000000,
        profitability: 28.5,
      },

      feeStructure: {
        exchangeFees: 1250000,
        clearingCosts: 375000,
        borrowingCosts: 225000,
        technologyCosts: 450000,
        operatingMargin: 45.2,
      },
    },

    competitive: {
      position: {
        marketShare: 12.8,
        competitivenessRank: 3,
        shareGrowth: 2.1,
        competitiveAdvantages: [
          "Low latency infrastructure",
          "Large capital allocation",
          "Experienced trading team",
          "Multi-asset capabilities",
        ],
        competitiveDisadvantages: [
          "Higher operating costs",
          "Regulatory scrutiny due to size",
        ],
      },

      benchmarking: {
        spreadVsCompetitors: -0.003,
        volumeVsCompetitors: 1.15,
        executionQualityVsCompetitors: 0.8,
        profitabilityVsCompetitors: 1.2,
      },
    },

    communication: {
      clientRelationships: {
        keyAccounts: [
          "Blackstone",
          "Vanguard",
          "Fidelity",
          "State Street",
          "JP Morgan Chase",
        ],
        accountTypes: [
          "Institutional",
          "Hedge Funds",
          "Mutual Funds",
          "Insurance Companies",
          "Retail (via brokers)",
        ],
        supportChannels: ["Phone", "Email", "Chat", "FIX API", "REST API"],
        primaryAccountManager: "John Mitchell",
        escalationProcess:
          "Direct to Head of Market Making within 30 minutes of issue report",
      },

      dataFeeds: [
        {
          name: "Real-time Quote Feed",
          type: "Market Data",
          availability: "24/7",
          reliability: 99.99,
          historicalDataAvailable: true,
          historicalDataDays: 5,
          dataQuality: 99.8,
        },
        {
          name: "Tick Data Feed",
          type: "Trade Data",
          availability: "trading_hours",
          reliability: 99.95,
          historicalDataAvailable: true,
          historicalDataDays: 30,
          dataQuality: 99.5,
        },
        {
          name: "Order Book Feed",
          type: "Depth Data",
          availability: "trading_hours",
          reliability: 99.9,
          historicalDataAvailable: true,
          historicalDataDays: 5,
          dataQuality: 99.2,
        },
      ],
    },

    activityLog: {
      recentTransactions: [
        {
          timestamp: "2026-03-11T16:45:32Z",
          type: "trade",
          description: "Sold 50,000 shares of AAPL",
          details: {
            security: "AAPL",
            side: "sell",
            quantity: 50000,
            price: 179.45,
            value: 8972500,
          },
        },
        {
          timestamp: "2026-03-11T16:44:15Z",
          type: "quote_change",
          description: "Updated bid-ask for MSFT",
          details: {
            security: "MSFT",
            previousBid: 420.8,
            newBid: 420.85,
            previousAsk: 420.91,
            newAsk: 420.856,
          },
        },
        {
          timestamp: "2026-03-11T16:43:00Z",
          type: "position_update",
          description: "Position update for NVDA",
          details: {
            security: "NVDA",
            previousQuantity: 60000,
            newQuantity: 55000,
            change: -5000,
          },
        },
      ],

      auditTrail: [
        {
          timestamp: "2026-03-11T15:00:00Z",
          action: "Risk limit exceeded",
          user: "System",
          details: {
            limitType: "loss_limit",
            threshold: 5000000,
            current: 4985000,
          },
        },
        {
          timestamp: "2026-03-11T14:30:00Z",
          action: "Manual override applied",
          user: "John Mitchell",
          details: {
            overrideType: "position_increase",
            security: "AAPL",
            justification: "Special client request",
          },
        },
      ],

      performanceHistory: [
        {
          date: "2026-03-11",
          spreads: 0.024,
          volume: 850000000,
          pnl: 1250000,
          executionQuality: 94.2,
        },
        {
          date: "2026-03-10",
          spreads: 0.026,
          volume: 925000000,
          pnl: 1450000,
          executionQuality: 93.8,
        },
        {
          date: "2026-03-09",
          spreads: 0.023,
          volume: 800000000,
          pnl: 1180000,
          executionQuality: 95.1,
        },
        {
          date: "2026-03-08",
          spreads: 0.028,
          volume: 780000000,
          pnl: 950000,
          executionQuality: 92.5,
        },
        {
          date: "2026-03-07",
          spreads: 0.025,
          volume: 920000000,
          pnl: 1320000,
          executionQuality: 94.8,
        },
      ],
    },

    advancedAnalytics: {
      predictiveAnalytics: {
        volumePrediction: 875000000,
        spreadPrediction: 0.024,
        riskScore: 35.8,
        performanceForecast: 96.2,
      },

      behaviorAnalysis: {
        quotingStrategy: "Market maker with slight aggressive positioning",
        inventoryStyle: "neutral",
        competitionResponse:
          "Proactive - responds to competitor quotes within 2 seconds",
        anomalies: [
          "Unusual volume spike in TSLA at 14:23 UTC",
          "Lower spread volatility in morning hours",
        ],
      },

      customReports: [
        {
          name: "Daily Performance Report",
          generatedDate: "2026-03-11T16:00:00Z",
          type: "daily",
          summary:
            "Strong performance with $1.25M net revenue, 94.2% execution quality",
        },
        {
          name: "Weekly Volatility Analysis",
          generatedDate: "2026-03-10T17:00:00Z",
          type: "weekly",
          summary:
            "Volatility increased 8.5% week-over-week, spreads widened accordingly",
        },
      ],
    },

    integrations: [
      {
        name: "Bloomberg Terminal",
        type: "Market Data",
        status: "connected",
        lastSync: "2026-03-11T16:45:00Z",
        dataPoints: 2847,
      },
      {
        name: "Refinitiv/Eikon",
        type: "Market Data",
        status: "connected",
        lastSync: "2026-03-11T16:44:30Z",
        dataPoints: 1500,
      },
      {
        name: "AlgoTrade Risk Management",
        type: "Risk Management",
        status: "connected",
        lastSync: "2026-03-11T16:45:15Z",
        dataPoints: 847,
      },
      {
        name: "SEC EDGAR",
        type: "Regulatory",
        status: "connected",
        lastSync: "2026-03-10T00:00:00Z",
        dataPoints: 120,
      },
    ],
  };
}
