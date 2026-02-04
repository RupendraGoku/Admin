import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

import ProtectedRoute from "./ProtectedRoute";
import PermissionEditor from "../modules/admin/pages/PermissionEditor";
import { useAuth } from "../providers/AuthProvider";

// Layouts
import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";
import EmptyLayout from "../layouts/EmptyLayout";

// Error Boundary
import ErrorBoundary from "../components/ErrorBoundary";

// Pages
import Unauthorized from "../pages/Unauthorized";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import RolesManagement from "../pages/RolesManagement";
import IndustryConfiguration from "../pages/IndustryConfiguration";

// Lazy-loaded modules
const UsersList = lazy(() =>
  import("../modules/users/pages/UsersList")
);
const ProductsList = lazy(() =>
  import("../modules/products/pages/ProductsList")
);
const InventoryList = lazy(() =>
  import("../modules/inventory/pages/InventoryList")
);
const PricingList = lazy(() =>
  import("../modules/pricing/pages/PricingList")
);
const OrdersList = lazy(() =>
  import("../modules/orders/pages/OrdersList")
);
const ApprovalsQueue = lazy(() =>
  import("../modules/approvals/pages/ApprovalsQueue")
);
const AuditLog = lazy(() =>
  import("../modules/audit/pages/AuditLog")
);
const ModulesSettings = lazy(() =>
  import("../modules/admin/pages/ModulesSettings")
);

// Simple loader (replace later with skeleton)
function Loader({ text = "Loading..." }) {
  return (
    <div className="p-6 text-center text-gray-500">
      {text}
    </div>
  );
}

export default function AppRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
      </Route>

      {/* Unauthorized */}
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected Admin Routes */}
      <Route
        path="/admin"
        element={
          isAuthenticated ? (
            <ErrorBoundary>
              <AdminLayout />
            </ErrorBoundary>
          ) : (
            <Navigate to="/auth/login" replace />
          )
        }
      >
        <Route index element={<Dashboard />} />

        <Route
          path="users"
          element={
            <ProtectedRoute permission="user.read">
              <Suspense fallback={<Loader text="Loading users..." />}>
                <UsersList />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="roles"
          element={
            <ProtectedRoute permission="role.read">
              <RolesManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="products"
          element={
            <ProtectedRoute permission="product.read">
              <Suspense fallback={<Loader text="Loading products..." />}>
                <ProductsList />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="inventory"
          element={
            <ProtectedRoute permission="inventory.read">
              <Suspense fallback={<Loader text="Loading inventory..." />}>
                <InventoryList />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="pricing"
          element={
            <ProtectedRoute permission="pricing.read">
              <Suspense fallback={<Loader text="Loading pricing..." />}>
                <PricingList />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="orders"
          element={
            <ProtectedRoute permission="order.read">
              <Suspense fallback={<Loader text="Loading orders..." />}>
                <OrdersList />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="approvals"
          element={
            <ProtectedRoute permission="order.approve">
              <Suspense fallback={<Loader text="Loading approvals..." />}>
                <ApprovalsQueue />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="audit"
          element={
            <ProtectedRoute permission="audit.read">
              <Suspense fallback={<Loader text="Loading audit logs..." />}>
                <AuditLog />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="admin/modules"
          element={
            <ProtectedRoute permission="admin.config">
              <Suspense fallback={<Loader text="Loading settings..." />}>
                <ModulesSettings />
              </Suspense>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="admin/config"
          element={
            <ProtectedRoute permission="system.settings">
              <IndustryConfiguration />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Fallbacks */}
      <Route 
        path="/" 
        element={
          isAuthenticated ? (
            <Navigate to="/admin" replace />
          ) : (
            <Navigate to="/auth/login" replace />
          )
        } 
      />
      <Route path="*" element={<EmptyLayout />} />
    </Routes>
  );
}
