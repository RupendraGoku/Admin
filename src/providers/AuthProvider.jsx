import { createContext, useContext, useEffect, useState } from "react";
import { AuditLogger } from "../services/auditLogger";

const AuthContext = createContext(null);

/**
 * 🔐 Mock users (frontend-only)
 * Backend will replace this later
 */
const MOCK_USERS = {
  superadmin: {
    id: "u_001",
    name: "Super Admin",
    email: "admin@demo.com",
    role: "SuperAdmin",
    tenantId: "tenant_1",
    permissions: ["*"],
  },
  manufacturer: {
    id: "u_002",
    name: "Manufacturer Admin",
    email: "mfg@demo.com",
    role: "ManufacturerAdmin",
    tenantId: "tenant_1",
    permissions: ["user.read", "user.create", "user.update", "role.read", "product.read", "product.create", "inventory.read", "inventory.update", "pricing.read", "pricing.update", "order.read", "order.approve", "audit.read"],
  },
  wholesaler: {
    id: "u_003",
    name: "Wholesaler Admin",
    email: "wh@demo.com",
    role: "WholesalerAdmin",
    tenantId: "tenant_1",
    permissions: ["user.read", "user.create", "role.read", "product.read", "inventory.read", "pricing.read", "order.read", "audit.read"],
  },
  seller: {
    id: "u_004",
    name: "Seller Admin",
    email: "seller@demo.com",
    role: "SellerAdmin",
    tenantId: "tenant_1",
    permissions: ["product.read", "order.read", "order.create", "customer.read", "audit.read"],
  },
  customer: {
    id: "u_005",
    name: "Customer Admin",
    email: "customer@demo.com",
    role: "CustomerAdmin",
    tenantId: "tenant_1",
    permissions: ["customer.read", "customer.create", "customer.update", "customer.delete", "customer.activate", "customer.reset_password", "customer.categories", "customer.tags", "order.read", "order.create", "order.status_change", "order.cancel", "order.refund", "product.read", "analytics.read", "audit.read"],
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * 🔁 Bootstrap auth from storage
   */
  useEffect(() => {
    const stored = localStorage.getItem("auth");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed.user);
        setAccessToken(parsed.accessToken);
      } catch {
        localStorage.removeItem("auth");
      }
    }
    setLoading(false);
  }, []);

  /**
   * 🔄 Token refresh strategy (mock-safe)
   * Runs only when logged in
   */
  useEffect(() => {
    if (!accessToken || !user) return;

    const interval = setInterval(() => {
      // MOCK refresh token logic
      const newAccessToken =
        "mock_access_" + Date.now();

      setAccessToken(newAccessToken);

      localStorage.setItem(
        "auth",
        JSON.stringify({
          user,
          accessToken: newAccessToken,
        })
      );
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(interval);
  }, [accessToken, user]);

  /**
   * 🔐 Mock role-based login (dev only)
   */
  const loginAs = (roleKey) => {
    const selectedUser = MOCK_USERS[roleKey];
    if (!selectedUser) return;

    const token = "mock_access_" + Date.now();

    setUser(selectedUser);
    setAccessToken(token);

    // Store session start time
    sessionStorage.setItem('sessionStart', Date.now().toString());

    localStorage.setItem(
      "auth",
      JSON.stringify({
        user: selectedUser,
        accessToken: token,
      })
    );

    // Log the login action
    AuditLogger.logLogin(selectedUser);
  };

  /**
   * 🚪 Logout (clears everything)
   */
  const logout = () => {
    if (user) {
      // Log the logout action before clearing user
      AuditLogger.logLogout(user);
    }
    
    setUser(null);
    setAccessToken(null);
    localStorage.removeItem("auth");
    sessionStorage.removeItem('sessionStart');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loginAs,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * 🔎 Hook guard
 */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }
  return ctx;
};
