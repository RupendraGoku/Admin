// src/routes/AdminRoutes.jsx

import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import ModuleErrorBoundary from "../components/errors/ModuleErrorBoundary";

/* =============================
   LAZY-LOADED MODULES
============================= */
const Dashboard = lazy(() =>
  import("../modules/dashboard/pages/Dashboard")
);

const Users = lazy(() =>
  import("../modules/users/pages/UsersList")
);

const Orders = lazy(() =>
  import("../modules/orders/pages/OrdersList")
);

const Audit = lazy(() =>
  import("../modules/audit/pages/AuditLog")
);

/* =============================
   ADMIN ROUTES
============================= */
export default function AdminRoutes() {
  return (
    <Suspense
      fallback={
        <div
          className="p-6 text-sm text-gray-500"
          role="status"
          aria-live="polite"
        >
          Loading module…
        </div>
      }
    >
      <Routes>
        <Route path="/admin" element={<AdminLayout />}>
          {/* =============================
              DASHBOARD
          ============================== */}
          <Route
            index
            element={
              <ModuleErrorBoundary name="Dashboard">
                <Dashboard />
              </ModuleErrorBoundary>
            }
          />

          {/* =============================
              USERS
          ============================== */}
          <Route
            path="users"
            element={
              <ModuleErrorBoundary name="Users">
                <Users />
              </ModuleErrorBoundary>
            }
          />

          {/* =============================
              ORDERS
          ============================== */}
          <Route
            path="orders"
            element={
              <ModuleErrorBoundary name="Orders">
                <Orders />
              </ModuleErrorBoundary>
            }
          />

          {/* =============================
              AUDIT LOGS
          ============================== */}
          <Route
            path="audit"
            element={
              <ModuleErrorBoundary name="Audit Logs">
                <Audit />
              </ModuleErrorBoundary>
            }
          />

          {/* =============================
              FALLBACK
          ============================== */}
          <Route
            path="*"
            element={<Navigate to="/admin" replace />}
          />
        </Route>
      </Routes>
    </Suspense>
  );
}
