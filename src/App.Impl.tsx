import { Route, Routes } from "react-router-dom";
import "./App.css";
import Layout from "./Dashboard/layout";
import AdministratorsTable from "./components/AdminTable";
import Home from "./Dashboard/Home";
import ListingsPage from "./Dashboard/listing";
import TradingPairs from "./Dashboard/DerivativeModule/tradingPairs";
import TradePairDetailsPage from "./Dashboard/DerivativeModule/tradingDetails";
import ProductContact from "./Dashboard/DerivativeModule/ProductContract";
import ProductContractDetailsPage from "./Dashboard/DerivativeModule/productContractDetails";
import AllUsers from "./Dashboard/UserManagement/AllUsers";
import FlaggedUsers from "./Dashboard/UserManagement/FlaggedUsers";
import UserDetailsPage from "./Dashboard/UserManagement/AllUsersDetail";
// ✅ NEW: Import implementation component with GET_USER_BY_UID integration
// import UserDetailsPageImpl from "./Dashboard/UserManagement/AllUsersDetail.Impl";
import FlaggedUserDetailsPage from "./Dashboard/UserManagement/FlaggedUserDetail";
import TradingMonitoring from "./Dashboard/tradingMonitoring";
import TradingAnalytics from "./Dashboard/ReportAndAnalytics";
import Document from "./Dashboard/Document";
import ApiDev from "./Dashboard/ApiDeveloper";
import MarketMarker from "./Dashboard/MarketMarker";
import PrivateMarket from "./Dashboard/privateMarket";
import PrivateDetailPage from "./Dashboard/privateMarket/PrivateDetailsPage";
import OverView from "./Dashboard/WalletTreasury/overView";
import WalletMonitoring from "./Dashboard/WalletTreasury/WalletMonitoring";
import FundMovement from "./Dashboard/WalletTreasury/Fundmovement";
import Messaging from "./Dashboard/Messaging";
import Public from "./Layout/Public";
import Login from "./features/auth/login/ui/AuthForm";
import Permissions from "./features/permissions/ui/Permissions";
import CurrencyPage from "./features/currencies/ui/Currencies";
import ServicesPage from "./features/services/ui/Services";
import ServicePlansPage from "./features/servicePlans/ui/ServicePlans";
import CompanyKyc from "./features/companyKyc/ui/companyKyc";
import Bond from "./features/bond/ui/bond";
import TeamManagement from "./Dashboard/TeamManagement";
import Broadcasts from "./Dashboard/Broadcasts";
import Blockchain from "./Dashboard/Blockchain";
import Create from "./Dashboard/Blockchain/Create";

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/dashboard/Admin" element={<AdministratorsTable />} />
                <Route path="/listing" element={<ListingsPage />} />
                <Route path="/currencies" element={<CurrencyPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/service-plans/:id" element={<ServicePlansPage />} />
                <Route path="/company-kyc" element={<CompanyKyc />} />
                <Route path="/bond" element={<Bond />} />
                <Route path="/Tradingpairs" element={<TradingPairs />} />
                <Route path="/ProductContact" element={<ProductContact />} />
                <Route
                    path="/ProductContact/:id"
                    element={<ProductContractDetailsPage />}
                />
                <Route
                    path="/TradePairDetailsPage/:id"
                    element={<TradePairDetailsPage />}
                />
                <Route path="/AllUsers" element={<AllUsers />} />
                {/* ✅ ORIGINAL: Legacy route without API integration */}
                <Route path="/AllUsersDetails/:id" element={<UserDetailsPage />} />
                {/* ✅ NEW: Enhanced route with GET_USER_BY_UID API integration */}
                {/* <Route path="/AllUsersDetailsImpl/:id" element={<UserDetailsPageImpl />} /> */}
                <Route path="/FlaggedUsers" element={<FlaggedUsers />} />
                <Route path="/Permissions" element={<Permissions />} />
                <Route
                    path="/FlaggedUsersDetails"
                    element={<FlaggedUserDetailsPage />}
                />
                <Route path="/TradingMonitoring" element={<TradingMonitoring />} />
                <Route path="/TradingAnalytics" element={<TradingAnalytics />} />
                <Route path="/Documents" element={<Document />} />
                <Route path="/ApiDev" element={<ApiDev />} />
                <Route path="/MarketMarker" element={<MarketMarker />} />
                <Route path="/PrivateMarket" element={<PrivateMarket />} />
                <Route
                    path="/PrivateMarketDetail/:id"
                    element={<PrivateDetailPage />}
                />
                <Route path="/overview" element={<OverView />} />
                <Route path="/WalletMonitoring" element={<WalletMonitoring />} />
                <Route path="/FundMovement" element={<FundMovement />} />
                <Route path="/Message" element={<Messaging />} />
                {/* <Route path="/Setting" element={<Setting />} /> */}
                <Route path="/TeamManagement" element={<TeamManagement />} />
                <Route path="/Broadcasts" element={<Broadcasts />} />
                <Route path="/Blockchains" element={<Blockchain />} />
                <Route path="/Blockchain/Create" element={<Create />} />
            </Route>

            <Route path="" element={<Public />}>
                <Route path="login" element={<Login />} />
            </Route>
        </Routes>
    );
}

export default App;
