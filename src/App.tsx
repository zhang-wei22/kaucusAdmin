import { Route, Routes } from "react-router-dom";
import "./App.css";

// New Admin Layout and Pages
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./pages/Dashboard";
import ParticipantsPage from "./pages/Participants";
import BrokerDetailPage from "./pages/Participants/BrokerDetail";
import IssuingHouseDetailPage from "./pages/Participants/IssuingHouseDetail";
import OffersDetailsPage from "./pages/Participants/OffersDetails";
import DealerDetailPage from "./pages/Participants/DealerDetail";
import MarketMakerDetailPage from "./pages/Participants/MarketMakerDetail";
import AllEntitiesPage from "./pages/AllEntities";
import LicensingPage from "./pages/Licensing";
import LoginPage from "./pages/Login";
import ServicesPage from "./features/services/ui/Services";
import ServicePlansPage from "./features/servicePlans/ui/ServicePlans";

// Markets Pages
import PrimaryMarketPage from "./pages/Markets/PrimaryMarketPage";
import SecondaryMarketPage from "./pages/Markets/SecondaryMarketPage";
import PrivateMarketPage from "./pages/Markets/PrivateMarketPage";

// Assets Pages
import AssetRegistryPage from "./pages/Assets/AssetRegistryPage";
import IPOListingsPage from "./pages/Assets/IPOListingsPage";
import PrivateAssetsPage from "./pages/Assets/PrivateAssetsPage";
import CorporateActionsPage from "./pages/Assets/CorporateActionsPage";

// Infrastructure Pages
import SystemHealthPage from "./pages/Infrastructure/SystemHealthPage";
import MatchingEnginePage from "./pages/Infrastructure/MatchingEnginePage";
import WalletsTreasuryPage from "./pages/Infrastructure/WalletsTreasuryPage";
import SettlementPage from "./pages/Infrastructure/SettlementPage";
import ApisWebhooksPage from "./pages/Infrastructure/ApisWebhooksPage";

// Compliance Pages
import DocumentVaultPage from "./pages/Compliance/DocumentVaultPage";
import ExpiringLicensesPage from "./pages/Compliance/ExpiringLicensesPage";
import JurisdictionRulesPage from "./pages/Compliance/JurisdictionRulesPage";
import RiskFlagsPage from "./pages/Compliance/RiskFlagsPage";

// Financials Pages
import PlatformFeesPage from "./pages/Financials/PlatformFeesPage";
import BrokerFeesPage from "./pages/Financials/BrokerFeesPage";
import SettlementsPage from "./pages/Financials/SettlementsPage";
import PayoutsPage from "./pages/Financials/PayoutsPage";

// Admin & Governance Pages
import AdminUsersPage from "./pages/AdminGovernance/AdminUsersPage";
import RolesPermissionsPage from "./pages/AdminGovernance/RolesPermissionsPage";
import ApprovalPoliciesPage from "./pages/AdminGovernance/ApprovalPoliciesPage";
import SystemControlsPage from "./pages/AdminGovernance/SystemControlsPage";

// Audit Pages
import UserActionsPage from "./pages/Audit/UserActionsPage";
import AdminActionsPage from "./pages/Audit/AdminActionsPage";
import LicenseDecisionsPage from "./pages/Audit/LicenseDecisionsPage";
import DocumentAccessPage from "./pages/Audit/DocumentAccessPage";
import SystemEventsPage from "./pages/Audit/SystemEventsPage";
import MetricsPage from "./pages/Audit/MetricsPage";

// Auth layout
import Public from "./Layout/Public";
import Broadcasts from "./Dashboard/Broadcasts";
import TeamManagement from "./Dashboard/TeamManagement";
import BlockchainComponent from "./Dashboard/Blockchain";
import FeesSchedule from "./Dashboard/FeesSchedule";
import AuditPage from "./pages/Audit";
import SecondaryMarketId from "./pages/Markets/components/SecondaryMarketId";
import PrivateMarketId from "./pages/Markets/components/PrivateMarketId";
import PrimaryMarketId from "./pages/Markets/components/PrimaryMarketId";
import InvestorId from "./pages/investors/InvestorId";

function App() {
  return (
    <Routes>
      {/* New Admin Dashboard Routes */}
      <Route element={<AdminLayout />}>
        {/* Dashboard */}
        <Route path="/" element={<DashboardPage />} />
        <Route path="/home" element={<DashboardPage />} />

        {/* Participants */}
        <Route path="/participants" element={<ParticipantsPage />} />
        <Route path="/participants/:type" element={<ParticipantsPage />} />
        <Route
          path="/participants/brokers/:id"
          element={<BrokerDetailPage />}
        />
        <Route
          path="/participants/issuing-houses/:id"
          element={<IssuingHouseDetailPage />}
        />
        <Route
          path="/participants/offers/:code"
          element={<OffersDetailsPage />}
        />
        <Route
          path="/participants/dealers/:id"
          element={<DealerDetailPage />}
        />
        <Route
          path="/participants/market-makers/:id"
          element={<MarketMakerDetailPage />}
        />

        {/* All Users */}
        <Route path="/all-entities" element={<AllEntitiesPage />} />

        {/* Services */}
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/service-plans/:id" element={<ServicePlansPage />} />

        {/* Licensing & Approvals */}
        <Route path="/licensing" element={<LicensingPage />} />
        <Route path="/licensing/:status" element={<LicensingPage />} />

        {/* Markets */}
        <Route path="/markets" element={<PrimaryMarketPage />} />

        {/* Primary Market */}
        <Route path="/markets/primary" element={<PrimaryMarketPage />} />
        <Route path="/markets/primary/:symbol" element={<PrimaryMarketId />} />
        <Route
          path="/markets/primary/:symbol/investor/:id"
          element={<InvestorId />}
        />

        {/* Secondary Market */}
        <Route path="/markets/secondary" element={<SecondaryMarketPage />} />
        <Route
          path="/markets/secondary/:symbol"
          element={<SecondaryMarketId />}
        />
        <Route
          path="/markets/secondary/:symbol/investor/:id"
          element={<InvestorId />}
        />

        {/* Private Market */}
        <Route path="/markets/private" element={<PrivateMarketPage />} />
        <Route path="/markets/private/:symbol" element={<PrivateMarketId />} />
        <Route
          path="/markets/private/:symbol/investor/:id"
          element={<InvestorId />}
        />

        {/* Assets & Listings */}
        <Route path="/assets" element={<AssetRegistryPage />} />
        <Route path="/assets/registry" element={<AssetRegistryPage />} />
        <Route path="/assets/ipo" element={<IPOListingsPage />} />
        <Route path="/assets/private" element={<PrivateAssetsPage />} />
        <Route
          path="/assets/corporate-actions"
          element={<CorporateActionsPage />}
        />

        {/* Infrastructure */}
        <Route path="/infrastructure" element={<SystemHealthPage />} />
        <Route path="/infrastructure/health" element={<SystemHealthPage />} />
        <Route
          path="/infrastructure/matching-engine"
          element={<MatchingEnginePage />}
        />
        <Route
          path="/infrastructure/wallets"
          element={<WalletsTreasuryPage />}
        />
        <Route path="/infrastructure/settlement" element={<SettlementPage />} />
        <Route path="/infrastructure/apis" element={<ApisWebhooksPage />} />

        {/* Compliance & Risk */}
        <Route path="/compliance" element={<DocumentVaultPage />} />
        <Route path="/compliance/documents" element={<DocumentVaultPage />} />
        <Route path="/compliance/expiring" element={<ExpiringLicensesPage />} />
        <Route
          path="/compliance/jurisdictions"
          element={<JurisdictionRulesPage />}
        />
        <Route path="/compliance/risks" element={<RiskFlagsPage />} />

        {/* Financials */}
        <Route path="/financials" element={<PlatformFeesPage />} />
        <Route
          path="/financials/platform-fees"
          element={<PlatformFeesPage />}
        />
        <Route path="/financials/broker-fees" element={<BrokerFeesPage />} />
        <Route path="/financials/settlements" element={<SettlementsPage />} />
        <Route path="/financials/payouts" element={<PayoutsPage />} />

        {/* Admin & Governance */}
        <Route path="/admin" element={<AdminUsersPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/roles" element={<RolesPermissionsPage />} />
        <Route path="/admin/policies" element={<ApprovalPoliciesPage />} />
        <Route path="/admin/controls" element={<SystemControlsPage />} />

        {/* Audit & Logs */}
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/audit/:category" element={<AuditPage />} />

        {/* Settings */}
        <Route path="/settings/broadcast" element={<Broadcasts />} />
        <Route path="/settings/team-management" element={<TeamManagement />} />
        <Route path="/settings/blockchain" element={<BlockchainComponent />} />
        <Route path="/settings/fees-schedule" element={<FeesSchedule />} />
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/audit/user-actions" element={<UserActionsPage />} />
        <Route path="/audit/admin-actions" element={<AdminActionsPage />} />
        <Route
          path="/audit/license-decisions"
          element={<LicenseDecisionsPage />}
        />
        <Route path="/audit/document-access" element={<DocumentAccessPage />} />
        <Route path="/audit/system-events" element={<SystemEventsPage />} />
        <Route path="/audit/metrics" element={<MetricsPage />} />
      </Route>

      {/* Public Routes */}
      <Route path="" element={<Public />}>
        <Route path="login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}

export default App;
