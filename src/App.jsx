import { Route, Routes } from "react-router-dom";
import LandingPage from "./components/ui/LandingPage";
import LoginForm from "./components/ui/LoginForm";
import SignupForm from "./components/ui/SignupForm ";
import Dashboard from "./pages/Dashboard";
import ClientDashboard from "./pages/ClientDashboard";
import Transactions from "./pages/Transactions";
import Customers from "./pages/Customers";
import Company from "./pages/Company";
import SupplierDetails from "./Pages/SupplierDetails";
import Suppliers from "./Pages/Suppliers";
import CustomerDetails from "./Pages/CustomerDetails";
import Statements from "./Pages/Statements";
import Documents from "./Pages/Documents";

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<ClientDashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customers/:id" element={<CustomerDetails />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="suppliers/:id" element={<SupplierDetails />} />
          <Route path="statements" element={<Statements />} />
          <Route path="company" element={<Company />} />
          <Route path="documents" element={<Documents />} />
        </Route>
        <Route path="/continue" element={<LoginForm />} />
        <Route path="/APPU" element={<SignupForm />} />
      </Routes>
    </div>
  );
}
