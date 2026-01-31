import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Search,
  Plus,
  Edit,
  FileText,
  Building2,
  Users,
  Globe,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockJurisdictions = [
  {
    id: "JUR001",
    name: "Nigeria",
    code: "NG",
    regulator: "Securities and Exchange Commission (SEC)",
    entities: 45,
    activeLicenses: 38,
    requirements: [
      "Capital Requirement: ₦300M",
      "Annual Audit",
      "Quarterly Reports",
      "AML Compliance",
    ],
    licenseTypes: [
      "Broker-Dealer",
      "Issuing House",
      "Market Maker",
      "Fund Manager",
    ],
    lastUpdated: "2025-01-15",
    status: "active",
  },
  {
    id: "JUR002",
    name: "Kenya",
    code: "KE",
    regulator: "Capital Markets Authority (CMA)",
    entities: 23,
    activeLicenses: 20,
    requirements: [
      "Capital Requirement: KES 50M",
      "Annual License Renewal",
      "Quarterly Compliance Reports",
    ],
    licenseTypes: ["Stockbroker", "Investment Advisor", "Fund Manager"],
    lastUpdated: "2025-01-10",
    status: "active",
  },
  {
    id: "JUR003",
    name: "South Africa",
    code: "ZA",
    regulator: "Financial Sector Conduct Authority (FSCA)",
    entities: 18,
    activeLicenses: 18,
    requirements: [
      "Capital Adequacy",
      "FAIS License",
      "Annual Compliance Officer Report",
      "FICA Compliance",
    ],
    licenseTypes: [
      "Financial Services Provider",
      "Authorized User",
      "Market Maker",
    ],
    lastUpdated: "2025-01-20",
    status: "active",
  },
  {
    id: "JUR004",
    name: "Egypt",
    code: "EG",
    regulator: "Financial Regulatory Authority (FRA)",
    entities: 12,
    activeLicenses: 10,
    requirements: [
      "Minimum Capital EGP 10M",
      "Annual Audit",
      "Monthly Reports to FRA",
    ],
    licenseTypes: [
      "Brokerage License",
      "Market Maker License",
      "Custody License",
    ],
    lastUpdated: "2025-01-18",
    status: "active",
  },
  {
    id: "JUR005",
    name: "Ghana",
    code: "GH",
    regulator: "Securities and Exchange Commission Ghana",
    entities: 8,
    activeLicenses: 7,
    requirements: [
      "Paid-up Capital GHS 1M",
      "Professional Indemnity Insurance",
      "Annual Returns",
    ],
    licenseTypes: ["Broker-Dealer", "Investment Advisor", "Custodian"],
    lastUpdated: "2024-12-15",
    status: "active",
  },
];

export default function JurisdictionRulesPage() {
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<
    (typeof mockJurisdictions)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const totalEntities = mockJurisdictions.reduce(
    (sum, j) => sum + j.entities,
    0,
  );
  const totalLicenses = mockJurisdictions.reduce(
    (sum, j) => sum + j.activeLicenses,
    0,
  );

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Compliance & Risk</span>
          <span>/</span>
          <span className="text-foreground">Jurisdiction Rules</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <MapPin className="text-primary" />
              Jurisdiction Rules
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage regulatory requirements by jurisdiction
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Jurisdiction
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Globe size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {mockJurisdictions.length}
                </p>
                <p className="text-sm text-muted-foreground">Jurisdictions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Building2 size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {totalEntities}
                </p>
                <p className="text-sm text-muted-foreground">Total Entities</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <FileText size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {totalLicenses}
                </p>
                <p className="text-sm text-muted-foreground">Active Licenses</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <Users size={20} className="text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {Math.round(totalEntities / mockJurisdictions.length)}
                </p>
                <p className="text-sm text-muted-foreground">
                  Avg per Jurisdiction
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search jurisdictions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
      </div>

      {/* Jurisdiction Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockJurisdictions.map((jurisdiction) => (
          <Card
            key={jurisdiction.id}
            className="hover-lift cursor-pointer"
            onClick={() => setSelectedJurisdiction(jurisdiction)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">
                    {jurisdiction.code}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {jurisdiction.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {jurisdiction.regulator}
                    </p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-muted-foreground" />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Entities</p>
                  <p className="text-lg font-semibold text-foreground">
                    {jurisdiction.entities}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    Active Licenses
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    {jurisdiction.activeLicenses}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">
                  License Types
                </p>
                <div className="flex flex-wrap gap-1">
                  {jurisdiction.licenseTypes.slice(0, 2).map((type, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded"
                    >
                      {type}
                    </span>
                  ))}
                  {jurisdiction.licenseTypes.length > 2 && (
                    <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded">
                      +{jurisdiction.licenseTypes.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={!!selectedJurisdiction}
        onClose={() => setSelectedJurisdiction(null)}
        title="Jurisdiction Details"
        subtitle={selectedJurisdiction?.regulator}
      >
        {selectedJurisdiction && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                {selectedJurisdiction.code}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedJurisdiction.name}
                </h3>
                <p className="text-muted-foreground">
                  {selectedJurisdiction.regulator}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Registered Entities
                </p>
                <p className="text-2xl font-semibold text-foreground">
                  {selectedJurisdiction.entities}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Active Licenses</p>
                <p className="text-2xl font-semibold text-foreground">
                  {selectedJurisdiction.activeLicenses}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">License Types</h4>
              <div className="space-y-2">
                {selectedJurisdiction.licenseTypes.map((type, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <FileText size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{type}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">
                Regulatory Requirements
              </h4>
              <div className="space-y-2">
                {selectedJurisdiction.requirements.map((req, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <span className="text-sm text-foreground">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-border">
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Last Updated</span>
                <span className="font-medium text-foreground">
                  {new Date(
                    selectedJurisdiction.lastUpdated,
                  ).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Status</span>
                <StatusBadge variant="success" dot>
                  Active
                </StatusBadge>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Edit size={16} /> Edit Rules
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <Users size={16} /> View Entities
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
