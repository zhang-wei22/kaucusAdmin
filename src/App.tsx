import { Route, Routes } from "react-router-dom";
import "./App.css";

// New Admin Layout and Pages
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./pages/Dashboard";
import ParticipantsPage from "./pages/Participants";
import BrokerDetailPage from "./pages/Participants/BrokerDetail";
import IssuingHouseDetailPage from "./pages/Participants/IssuingHouseDetail";
import DealerDetailPage from "./pages/Participants/DealerDetail";
import MarketMakerDetailPage from "./pages/Participants/MarketMakerDetail";
import AllUsersPage from "./pages/AllUsers";
import LicensingPage from "./pages/Licensing";
import AssetsPage from "./pages/Assets";
import CompliancePage from "./pages/Compliance";
import AdminGovernancePage from "./pages/AdminGovernance";
import AuditPage from "./pages/Audit";
import LoginPage from "./pages/Login";
import ServicesPage from "./features/services/ui/Services";
import ServicePlansPage from "./features/servicePlans/ui/ServicePlans";

// Markets Pages
import PrimaryMarketPage from "./pages/Markets/PrimaryMarketPage";
import SecondaryMarketPage from "./pages/Markets/SecondaryMarketPage";
import PrivateMarketPage from "./pages/Markets/PrivateMarketPage";

// Infrastructure Pages
import SystemHealthPage from "./pages/Infrastructure/SystemHealthPage";
import MatchingEnginePage from "./pages/Infrastructure/MatchingEnginePage";
import WalletsTreasuryPage from "./pages/Infrastructure/WalletsTreasuryPage";
import SettlementPage from "./pages/Infrastructure/SettlementPage";
import ApisWebhooksPage from "./pages/Infrastructure/ApisWebhooksPage";

// Financials Pages
import PlatformFeesPage from "./pages/Financials/PlatformFeesPage";
import BrokerFeesPage from "./pages/Financials/BrokerFeesPage";
import SettlementsPage from "./pages/Financials/SettlementsPage";
import PayoutsPage from "./pages/Financials/PayoutsPage";

// Auth layout
import Public from "./Layout/Public";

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

        {/* Participant Detail Pages */}
        <Route
          path="/participants/brokers/:id"
          element={<BrokerDetailPage />}
        />
        <Route
          path="/participants/issuing-houses/:id"
          element={<IssuingHouseDetailPage />}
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
        <Route path="/all-users" element={<AllUsersPage />} />

        {/* Services */}
        <Route path="/services" element={<ServicesPage />} />

        {/*  Service Plans */}
        <Route path="/service-plans/:id" element={<ServicePlansPage />} />

        {/* Licensing & Approvals */}
        <Route path="/licensing" element={<LicensingPage />} />
        <Route path="/licensing/:status" element={<LicensingPage />} />

        {/* Markets - Individual Routes */}
        <Route path="/markets" element={<PrimaryMarketPage />} />
        <Route path="/markets/primary" element={<PrimaryMarketPage />} />
        <Route path="/markets/secondary" element={<SecondaryMarketPage />} />
        <Route path="/markets/private" element={<PrivateMarketPage />} />

        {/* Assets & Listings */}
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/assets/:category" element={<AssetsPage />} />

        {/* Infrastructure - Individual Routes */}
        <Route path="/infrastructure" element={<SystemHealthPage />} />
        <Route path="/infrastructure/health" element={<SystemHealthPage />} />
        <Route path="/infrastructure/matching-engine" element={<MatchingEnginePage />} />
        <Route path="/infrastructure/wallets" element={<WalletsTreasuryPage />} />
        <Route path="/infrastructure/settlement" element={<SettlementPage />} />
        <Route path="/infrastructure/apis" element={<ApisWebhooksPage />} />

        {/* Compliance & Risk */}
        <Route path="/compliance" element={<CompliancePage />} />
        <Route path="/compliance/:section" element={<CompliancePage />} />

        {/* Financials - Individual Routes */}
        <Route path="/financials" element={<PlatformFeesPage />} />
        <Route path="/financials/platform-fees" element={<PlatformFeesPage />} />
        <Route path="/financials/broker-fees" element={<BrokerFeesPage />} />
        <Route path="/financials/settlements" element={<SettlementsPage />} />
        <Route path="/financials/payouts" element={<PayoutsPage />} />

        {/* Admin & Governance */}
        <Route path="/admin" element={<AdminGovernancePage />} />
        <Route path="/admin/:section" element={<AdminGovernancePage />} />

        {/* Audit & Logs */}
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/audit/:category" element={<AuditPage />} />
      </Route>

      {/* Public Routes */}
      <Route path="" element={<Public />}>
        <Route path="login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}

export default App;
