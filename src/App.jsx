import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Common components
import NavbarComponent from "./Components/Common/NavbarComponent.jsx";


// Auth Page
import LoginPage from "./pages/auth/LoginPage.jsx";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import Shipments from "./pages/admin/Shipments.jsx";
import ShipmentDetails from "./pages/admin/ShipmentDetails.jsx";
import AddShipment from "./pages/admin/AddShipment.jsx";
import Warehouse from "./pages/admin/Warehouse.jsx";
import AssignDriver from "./pages/admin/AssignDriver.jsx";
import Reports from "./pages/admin/Reports.jsx";

// Warehouse Manager Pages
import WarehouseDashboard from "./pages/WarehouseManager/WarehouseDashboard.jsx";
import Inventory from "./pages/WarehouseManager/Inventory.jsx";
import orders from "./pages/WarehouseManager/orders.jsx";
import Settings from "./pages/WarehouseManager/Settings.jsx";

// Delivery Staff Pages
import DeliveryDashboard from "./pages/DeliveryStaff/DeliveryDashboard.jsx";

// User Pages
import UserDashboard from "./pages/user/UserDashboard.jsx";
import UserProfile from "./components/User/UserProfile.jsx";
import AddressUpdateForm from "./components/User/AddressUpdateForm.jsx";
import Orders from "./pages/WarehouseManager/orders.jsx";

function App() {
  return (
    <Router>
      {/* Navbar visible on all pages */}
      <NavbarComponent />

      
        <Routes>
          {/* Auth Route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/shipments" element={<Shipments />} />
          <Route path="/admin/shipments/add" element={<AddShipment />} />
          <Route path="/admin/shipments/:id" element={<ShipmentDetails />} />
          <Route path="/admin/warehouse" element={<Warehouse />} />
          <Route path="/admin/assign-driver" element={<AssignDriver />} />
          <Route path="/admin/reports" element={<Reports />} />

          {/* Warehouse Manager Routes */}
          <Route path="/warehouse-dashboard" element={<WarehouseDashboard />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/assign-driver" element={<AssignDriver />} />

          {/* Delivery Staff Routes */}
          <Route path="/delivery" element={<DeliveryDashboard />} />

          {/* User Routes */}
          <Route path="/user" element={<UserDashboard />} />
          <Route path="/user/profile" element={<UserProfile />} />
          <Route path="/user/address-update" element={<AddressUpdateForm />} />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      
    </Router>
  );
}

export default App;