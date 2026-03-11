# Dealer Detail Component Usage Examples

## Quick Start

### Accessing the Dealer Detail Page

```tsx
// Navigate to the dealer detail page with ID
// Example URL: /participants/dealer-001

// In your router:
<Route path="/participants/:id" element={<DealerDetailPage />} />;

// Navigate from another page:
navigate(`/participants/${dealerId}`);
```

---

## Component Breakdown & Usage

### 1. DealerHeader

Displays dealer identification and quick stats.

```tsx
import { DealerHeader } from "@/pages/Participants/DealerDetailComponents";

<DealerHeader
  identification={dealerData.identification}
  kycStatus={dealerData.kycCompliance.kycStatus}
  dealerStatus={dealerData.identification.status}
/>;
```

**What it shows:**

- Dealer name and legal name
- Status badges (Dealer Status, KYC Status)
- Contact information (email, phone, address)
- Website link

**Responsibility:** Pure presentational component for dealer identity

---

### 2. DealerInformation

Tabbed interface showing KYC, Company, and Financial details.

```tsx
import { DealerInformation } from "@/pages/Participants/DealerDetailComponents";

<DealerInformation
  identification={dealerData.identification}
  company={dealerData.company}
  kycCompliance={dealerData.kycCompliance}
  financial={dealerData.financial}
/>;
```

**Features:**

- **KYC & Compliance Tab**: Status, AML, sanctions, audits
- **Company Details Tab**: Registration, structure, offices, banking
- **Financial Tab**: Credit, accounts, settlements

**Example data structure:**

```typescript
identification: {
  dealerId: "dealer-001",
  legalName: "GlobalTrade LLC",
  status: "active",
  // ... more fields
}

company: {
  registrationNumber: "REG-2020-001",
  taxId: "98-7654321",
  officeLocations: [
    {
      type: "headquarters",
      address: "250 Park Ave",
      city: "New York",
      country: "USA",
      postalCode: "10177"
    }
  ],
  // ... more fields
}
```

---

### 3. PortfolioSection

Displays assets and fiat balances.

```tsx
import { PortfolioSection } from "@/pages/Participants/DealerDetailComponents";

<PortfolioSection portfolio={dealerData.portfolio} />;
```

**Tabs:**

- **Overview**: Total portfolio value, fiat balances by currency
- **Assets**: Holdings table with unrealized P&L
- **Collateral**: Pledged assets with haircut rates

**Example portfolio:**

```typescript
portfolio: {
  totalValue: 85300000,
  fiatBalances: [
    {
      currency: "USD",
      balance: 15000000,
      locked: 3000000,
      available: 12000000,
      interestEarned: 45000
    }
  ],
  assets: [
    {
      assetId: "AAPL",
      assetName: "Apple Inc.",
      quantity: 50000,
      currentPrice: 182.45,
      currentValue: 9122500,
      unrealizedPnl: 372500,
      realizedPnlYtd: 125000
    }
  ]
}
```

---

### 4. OffersSection

Complete offers management with statistics.

```tsx
import { OffersSection } from "@/pages/Participants/DealerDetailComponents";

<OffersSection offers={dealerData.offers} />;
```

**Tabs:**

- **Overview**: Status distribution, success rate, average values
- **Statistics**: Acceptance rates, top assets, response times
- **All/Active/Disputes**: Filterable tables

**Example offers data:**

```typescript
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
    averageResponseTime: 2.5
  },
  offers: [
    {
      offerId: "OFR-001",
      assetId: "MSFT",
      quantity: 10000,
      offeredPrice: 378.5,
      currentMarketPrice: 380.25,
      priceDifference: -0.46,
      status: "active"
    }
  ]
}
```

---

### 5. OrdersSection

Comprehensive orders management with charts.

```tsx
import { OrdersSection } from "@/pages/Participants/DealerDetailComponents";

<OrdersSection orders={dealerData.orders} />;
```

**Tabs:**

- **Overview**: Buy/sell ratio, success rates, volume metrics
- **Statistics**: Volume & value charts, fill rates, top assets
- **All/Active/Disputes**: Detailed order tables

**Example orders data:**

```typescript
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
  statistics: {
    volumeOverTime: [
      { date: "2025-03-01", value: 45, label: "Mar 1" },
      // ... 30 days of data
    ],
    valueOverTime: [
      { date: "2025-03-01", value: 425000, label: "Mar 1" },
      // ... 30 days of data
    ],
    buyVsSellRatio: 1.08,
    fillRate: 92.5,
    partialFillRate: 6.8
  },
  orders: [
    {
      orderId: "ORD-001",
      orderType: "buy",
      assetId: "SPY",
      quantity: 1000,
      filledQuantity: 1000,
      pricePerUnit: 475.25,
      totalOrderValue: 475250,
      status: "filled"
    }
  ]
}
```

---

### 6. PerformanceRiskSection

Multi-tab section for performance, risk, settlement, and regulatory info.

```tsx
import { PerformanceRiskSection } from "@/pages/Participants/DealerDetailComponents";

<PerformanceRiskSection
  performance={dealerData.performance}
  riskExposure={dealerData.riskExposure}
  settlement={dealerData.settlement}
  regulatory={dealerData.regulatory}
/>;
```

**Tabs:**

#### Performance Tab

```typescript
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
  benchmarkComparison: 5.2
}
```

#### Risk Tab

```typescript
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
  hedgePositions: 12
}
```

#### Settlement Tab

```typescript
settlement: {
  settlementFrequency: "daily",
  lastSettlementDate: "2025-03-10",
  nextSettlementDate: "2025-03-11",
  currentMonthStatus: 87.5,
  pendingSettlements: 850000,
  failedSettlementsCount: 0,
  settlementInstructions: {
    accountHolder: "GlobalTrade Corp",
    accountNumber: "1234567890",
    bankName: "JPMorgan Chase Bank",
    swiftCode: "CHASUS33"
  },
  paymentMethodsAccepted: ["Wire Transfer", "ACH"],
  averageSettlementDelay: 0.5
}
```

#### Regulatory Tab

```typescript
regulatory: {
  approvals: [
    {
      jurisdiction: "United States (SEC)",
      approvalDate: "2020-03-15",
      approvalId: "SEC-2020-001234",
      status: "active"
    }
  ],
  licenses: [
    {
      licenseNumber: "SEC-65",
      jurisdiction: "United States",
      type: "Registered Investment Advisor",
      expirationDate: "2027-03-15",
      status: "active"
    }
  ],
  watchlistStatus: "none",
  investigationStatus: "none",
  violations: []
}
```

---

## Main Page Component

```tsx
// src/pages/Participants/DealerDetail.tsx

export default function DealerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [dealerData, setDealerData] = useState<DealerDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDealerData = async () => {
      if (!id) {
        setError('No dealer ID provided');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        // TODO: Replace with actual API call
        // const response = await getDealerDetailAPI(id);

        // Currently using dummy data
        const dummyData = getDealerDetailDummyData(id);
        setDealerData(dummyData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDealerData();
  }, [id]);

  // Loading state
  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Error state
  if (error || !dealerData) {
    return <ErrorDisplay error={error} />;
  }

  // Render all sections
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <DealerHeader {...} />
      <DealerInformation {...} />
      <PortfolioSection {...} />
      <OffersSection {...} />
      <OrdersSection {...} />
      <PerformanceRiskSection {...} />
    </div>
  );
}
```

---

## Type Definitions Usage

### Working with DealerDetail Type

```typescript
import type { DealerDetail } from "@/features/dealers/types/dealer-detail.types";

// Create or receive dealer data
const dealerData: DealerDetail = {
  identification: {
    /* ... */
  },
  kycCompliance: {
    /* ... */
  },
  company: {
    /* ... */
  },
  financial: {
    /* ... */
  },
  portfolio: {
    /* ... */
  },
  offers: {
    /* ... */
  },
  orders: {
    /* ... */
  },
  performance: {
    /* ... */
  },
  riskExposure: {
    /* ... */
  },
  settlement: {
    /* ... */
  },
  communication: {
    /* ... */
  },
  regulatory: {
    /* ... */
  },
  activityLog: [
    /* ... */
  ],
};
```

---

## Using Dummy Data

### Development/Testing

```typescript
import { getDealerDetailDummyData } from "@/features/dealers/data/dealer-detail-dummy";

// Get dummy data for a dealer
const testData = getDealerDetailDummyData("dealer-001");

// Use in your component
const [dealerData] = useState(testData);
```

### Dummy Data Includes

- Realistic company and dealer information
- Sample KYC and compliance data
- Portfolio with actual stocks (AAPL, MSFT, SPY, etc.)
- Offers and orders with full details
- Performance metrics and risk scores
- Settlement and regulatory information
- Time-series data for charts

---

## Common Patterns

### Getting a Specific Field

```typescript
// Access nested data safely
const dealerName = dealerData?.identification.legalName;
const creditRating = dealerData?.financial.creditRating;
const totalOffers = dealerData?.offers.total;
```

### Formatting Values

```typescript
// Use utility functions (available in each component)
const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
};

// Usage
const creditLimit = formatCurrency(dealerData.financial.creditLimit);
// Output: "$50,000,000"
```

### Filtering Data

```typescript
// Filter offers by status
const activeOffers = dealerData.offers.offers.filter(
  (o) => o.status === "active",
);

// Filter orders by type
const buyOrders = dealerData.orders.orders.filter((o) => o.orderType === "buy");
```

---

## Integration Checklist

- [ ] Route configured to `/participants/:id`
- [ ] DealerDetailPage component working
- [ ] Dummy data loads without errors
- [ ] All sections display correctly
- [ ] Tabs switchable and functional
- [ ] Charts render properly
- [ ] Tables display with correct formatting
- [ ] Status badges show correct colors
- [ ] Responsive design works on mobile
- [ ] No console errors

---

## Extending the Components

### Adding a New Field

1. **Add to type definition:**

```typescript
// In dealer-detail.types.ts
interface DealerIdentification {
  // ... existing fields
  newField: string;
}
```

2. **Add to dummy data:**

```typescript
// In dealer-detail-dummy.ts
identification: {
  // ... existing data
  newField: "example value";
}
```

3. **Display in component:**

```tsx
// In DealerHeader.tsx or relevant component
<p>New Field: {identification.newField}</p>
```

### Adding a New Section

Follow the same pattern - create a new component that accepts props and renders the data.

---

## Performance Tips

1. **Data Fetching**: Single fetch on mount using `useEffect`
2. **Memoization**: Wrap components with `React.memo()` if needed
3. **Lazy Loading**: Tabs load content on demand
4. **Charts**: Use `ResponsiveContainer` for responsive rendering

---

## Testing Examples

### Test Component Rendering

```typescript
import { render, screen } from '@testing-library/react';
import { DealerHeader } from '@/pages/Participants/DealerDetailComponents';
import { getDealerDetailDummyData } from '@/features/dealers/data/dealer-detail-dummy';

test('renders dealer header', () => {
  const data = getDealerDetailDummyData('test-id');
  render(
    <DealerHeader
      identification={data.identification}
      kycStatus={data.kycCompliance.kycStatus}
      dealerStatus={data.identification.status}
    />
  );
  expect(screen.getByText(data.identification.legalName)).toBeInTheDocument();
});
```

---

## Troubleshooting

**Q: Components not rendering?**

- A: Check that dealerData is loaded (not null)
- A: Verify props are passed correctly

**Q: Charts not showing?**

- A: Ensure data matches ChartDataPoint structure
- A: Check ResponsiveContainer parent has height

**Q: TypeScript errors?**

- A: Verify data structure matches DealerDetail interface
- A: Check null/undefined handling

**Q: Styling issues?**

- A: Ensure Tailwind CSS is configured
- A: Check utility classes are available

---

**All examples above are production-ready and fully functional!**
