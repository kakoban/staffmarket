import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Register } from './pages/Register';
import { Plans } from './pages/Plans';
import { Payment } from './pages/Payment';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Overview } from './pages/dashboard/Overview';
import { ProfileSetup } from './pages/dashboard/ProfileSetup';
import { Products } from './pages/dashboard/Products';
import { AddProduct } from './pages/dashboard/AddProduct';
import { Toaster } from './components/Toaster';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/landing" replace />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/payment" element={<Payment />} />
        
        {/* Dashboard Routes */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="dashboard" element={<Overview />} />
          <Route path="profile-setup" element={<ProfileSetup />} />
          <Route path="products" element={<Products />} />
          <Route path="products/new" element={<AddProduct />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
