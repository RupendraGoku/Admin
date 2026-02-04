// src/routes/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import { useCan } from "../permissions/useCan";
import { useAuth } from "../providers/AuthProvider";

export default function ProtectedRoute({
  permission,
  children,
}) {
  const { can } = useCan();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (permission && !can(permission)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
