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
import MarketsPage from "./pages/Markets";
import AssetsPage from "./pages/Assets";
import InfrastructurePage from "./pages/Infrastructure";
import CompliancePage from "./pages/Compliance";
import FinancialsPage from "./pages/Financials";
import AdminGovernancePage from "./pages/AdminGovernance";
import AuditPage from "./pages/Audit";
import LoginPage from "./pages/Login";
import ServicesPage from "./features/services/ui/Services";
import ServicePlansPage from "./features/servicePlans/ui/ServicePlans";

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

        {/* Markets */}
        <Route path="/markets" element={<MarketsPage />} />
        <Route path="/markets/:type" element={<MarketsPage />} />

        {/* Assets & Listings */}
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/assets/:category" element={<AssetsPage />} />

        {/* Infrastructure */}
        <Route path="/infrastructure" element={<InfrastructurePage />} />
        <Route
          path="/infrastructure/:section"
          element={<InfrastructurePage />}
        />

        {/* Compliance & Risk */}
        <Route path="/compliance" element={<CompliancePage />} />
        <Route path="/compliance/:section" element={<CompliancePage />} />

        {/* Financials */}
        <Route path="/financials" element={<FinancialsPage />} />
        <Route path="/financials/:section" element={<FinancialsPage />} />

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
