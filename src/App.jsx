import { Route, Routes } from "react-router-dom";
import Landing_Page from "./components/Landing_Page";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm ";
import Dashboard from "./Pages/Dashboard";
import ClientDashboard from "./Pages/components/ClientDashboard";
import Transactions from "./Pages/components/Transactions";
import Customers from "./Pages/components/Customers";
import Suppliers from "./Pages/components/Suppliers";
import Statements from "./Pages/components/Statements";
import Company from "./Pages/components/Company";
import Documents from "./Pages/components/Documents";
import SupplierDetails from "./Pages/components/SupplierDetails";
import CustomerDetails from "./Pages/components/CustomerDetails";

export default function App() {
  return (
    <div>
      <Routes>
        {/* <Route path="/" element={<Landing_Page />} /> */}
        <Route path="/" element={<Dashboard />}>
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
