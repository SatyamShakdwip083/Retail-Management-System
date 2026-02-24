import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { api, getVisitorKey } from './api';
import { canAccess } from './config/roles';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import CreateOrder from './pages/CreateOrder';
import Customers from './pages/Customers';
import Inventory from './pages/Inventory';
import TrackOrder from './pages/TrackOrder';
import Analytics from './pages/Analytics';
import Login from './pages/Login';

function ProtectedRoute({ children, feature }) {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const hasAccess = !feature || canAccess(feature, user?.role);
  if (!hasAccess) {
    return <Navigate to="/" replace />;
  }

  return <Layout>{children}</Layout>;
}

function TrackVisitOnLoad() {
  useEffect(() => {
    if (sessionStorage.getItem('visit_sent')) return;
    const ref = new URLSearchParams(window.location.search).get('ref');
    api.track.visit({ visitorKey: getVisitorKey(), source: 'share_link', ref: ref || undefined })
      .then(() => sessionStorage.setItem('visit_sent', '1'))
      .catch(() => {});
  }, []);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <TrackVisitOnLoad />
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route path="/" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            <Route path="/products" element={
              <ProtectedRoute><Products /></ProtectedRoute>
            } />
            <Route path="/products/:id" element={
              <ProtectedRoute><ProductDetail /></ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute><Orders /></ProtectedRoute>
            } />
            <Route path="/orders/:id" element={
              <ProtectedRoute><OrderDetail /></ProtectedRoute>
            } />
            <Route path="/orders/new" element={
              <ProtectedRoute feature="newOrder"><CreateOrder /></ProtectedRoute>
            } />
            <Route path="/customers" element={
              <ProtectedRoute feature="customers"><Customers /></ProtectedRoute>
            } />
            <Route path="/inventory" element={
              <ProtectedRoute feature="inventory"><Inventory /></ProtectedRoute>
            } />
            <Route path="/track" element={
              <ProtectedRoute><TrackOrder /></ProtectedRoute>
            } />
            <Route path="/analytics" element={
              <ProtectedRoute feature="analytics"><Analytics /></ProtectedRoute>
            } />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
