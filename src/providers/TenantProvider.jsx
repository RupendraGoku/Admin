import { createContext, useContext, useState } from "react";
import { TENANT_CONFIG } from "../config/tenant.config";

const TenantContext = createContext(null);

const MOCK_TENANTS = [
  { id: "tenant_1", name: "Demo Manufacturing Co." },
  { id: "tenant_2", name: "Wholesale Corp" },
];

export function TenantProvider({ children }) {
  const [tenant, setTenant] = useState(MOCK_TENANTS[0]);

  const switchTenant = (tenantId) => {
    const found = MOCK_TENANTS.find(
      (t) => t.id === tenantId
    );
    if (found) setTenant(found);
  };

  // ✅ Attach config based on tenant
  const tenantConfig =
    TENANT_CONFIG[tenant.id] || {};

  return (
    <TenantContext.Provider
      value={{
        tenant,
        tenantConfig,
        tenants: MOCK_TENANTS,
        switchTenant,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export const useTenant = () => {
  const ctx = useContext(TenantContext);
  if (!ctx) {
    throw new Error(
      "useTenant must be used inside TenantProvider"
    );
  }
  return ctx;
};
